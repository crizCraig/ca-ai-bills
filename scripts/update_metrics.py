"""Refresh X posts in reactions.json: full post text (and any quoted post), posting time,
and counts (views, likes, replies, reposts, author followers).

Reads each X post through the public fxtwitter API (api.fxtwitter.com), with a
2-second delay between requests. Items whose URL is not an X status URL are skipped.

A normal run refreshes every X item. For reposts (items with "repost" or "repost_of") it
refreshes the original post's text and attribution ("repost_of") but writes no metrics or
posting time, since those belong to the original post, not the reposter.

Usage: python3 scripts/update_metrics.py [path/to/reactions.json] [--only-missing]

--only-missing fetches just the X items lacking text, or lacking metrics (reposts excepted).

Timestamps (Pacific time) written to the file:
  updated          last run, in either mode, in which every request succeeded (and at least one ran)
  last_added       last such --only-missing run
  counts_complete  last such full run (the counts of every X item were refreshed)
  counts_partial   last run, in either mode, in which any request failed
A run with any failure changes none of the first three, sets "counts_partial", warns, and exits 2
(1 if more than half of the requests failed). A complete full run removes "counts_partial".
The page shows the newest of updated/last_added/counts_complete as "Last updated", and a
partial-refresh notice when counts_partial is newer than counts_complete.

Length caps: quoted posts and news/press text are trimmed to 250 words with a link to the
original; each reacting person's own X post is kept in full.

Editorial redactions: fetched text would overwrite edits made to the file, so after every run
the regex rules in the file's "redactions" list (each {"pattern", "replace"}), plus the
built-in DEFAULT_REDACTIONS below, are applied to every item's "text", "quote" and
"quoted.text". Add patterns there, never the raw strings being removed.
"""
import datetime
import json
import os
import re
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from zoneinfo import ZoneInfo

ARGS = [a for a in sys.argv[1:] if not a.startswith("--")]
ONLY_MISSING = "--only-missing" in sys.argv
PATH = ARGS[0] if ARGS else "reactions.json"
X_HOSTS = {"x.com", "twitter.com", "www.x.com", "www.twitter.com", "mobile.twitter.com"}
HANDLE = re.compile(r"^[A-Za-z0-9_]{1,15}$")
STATUS_PATH = re.compile(r"^/([^/]+)/status/(\d+)$")
REMOVED = "[contact details removed]"
# Generic contact-detail patterns (Signal usernames are name.NN). Always applied, in addition
# to the file's own "redactions" list.
_SIGNAL_USER = r"@?\b[A-Za-z][A-Za-z0-9_]{1,31}\.\d{2,}\b"
DEFAULT_REDACTIONS = [
    # "on Signal (name.12 and other.34)"
    {"pattern": r"(?i)(\bsignal\b[^\n().!?]{0,20}?)\([^()\n]*?" + _SIGNAL_USER + r"[^()\n]*\)", "replace": r"\1" + REMOVED},
    # "on Signal at name.12", "Signal: @name.12"
    {"pattern": r"(?i)(\bsignal\b[^\n.!?]{0,20}?)" + _SIGNAL_USER, "replace": r"\1" + REMOVED},
    {"pattern": r"(?i)\bhttps?://(?:signal\.me|signal\.group)/\S+", "replace": REMOVED},
    # email addresses
    {"pattern": r"(?<![\w.%+-])[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b", "replace": REMOVED},
    # North American phone numbers with separators
    {"pattern": r"(?<![\w/.-])(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]\d{3}[ .-]\d{4}(?![\w/-])", "replace": REMOVED},
]


def redaction_rules(data):
    """Compile the file's redaction rules plus the defaults; exit before any request if one is invalid."""
    extra = data.get("redactions", [])
    if not isinstance(extra, list):
        sys.exit("error: 'redactions' must be a list of {pattern, replace}")
    rules, seen = [], set()
    for r in DEFAULT_REDACTIONS + extra:
        if isinstance(r, dict) and (r.get("pattern"), r.get("replace", REMOVED)) in seen:
            continue
        if isinstance(r, dict):
            seen.add((r.get("pattern"), r.get("replace", REMOVED)))
        try:
            rules.append((re.compile(r["pattern"]), r.get("replace", REMOVED)))
        except (TypeError, KeyError, re.error) as exc:
            sys.exit(f"error: invalid redaction rule {r!r}: {exc}")
    return rules


def redact(text, rules):
    if not isinstance(text, str):
        return text
    for rx, rep in rules:
        text = rx.sub(rep, text)
    return text


def apply_redactions(items, rules):
    """Apply the rules to every item's text, quote and quoted text; return how many fields changed."""
    changed = 0
    for item in items:
        targets = [(item, "text"), (item, "quote")]
        if isinstance(item.get("quoted"), dict):
            targets.append((item["quoted"], "text"))
        for obj, key in targets:
            if key in obj:
                new = redact(obj[key], rules)
                if new != obj[key]:
                    obj[key] = new
                    changed += 1
    return changed


QUOTE_WORD_CAP = 250


def cap_words(text, cap=QUOTE_WORD_CAP):
    """Trim third-party text to `cap` words, ending at a sentence boundary when one is close."""
    words = (text or "").split()
    if len(words) <= cap:
        return text, False
    cut = " ".join(words[:cap])
    end = max(cut.rfind(". "), cut.rfind("? "), cut.rfind("! "))
    if end > len(cut) * 0.6:
        cut = cut[: end + 1]
    return cut.rstrip() + " …", True


def apply_caps(items):
    """Cap quoted posts, reposted posts and news/press paragraphs (a person's own X post stays full)."""
    capped = 0
    for item in items:
        q = item.get("quoted")
        if isinstance(q, dict) and isinstance(q.get("text"), str):
            q["text"], cut = cap_words(q["text"])
            if cut:
                q["truncated"] = True
                capped += 1
        is_repost = item.get("repost") or item.get("repost_of")
        if (item.get("platform") != "X" or is_repost) and isinstance(item.get("text"), str):
            item["text"], cut = cap_words(item["text"])
            if cut:
                item["truncated"] = True
                capped += 1
    return capped


def parse_x_url(url):
    """Return (handle, status_id) for a valid X/Twitter status URL, else None."""
    try:
        parts = urllib.parse.urlparse(url or "")
    except ValueError:
        return None
    if parts.scheme not in ("http", "https") or (parts.hostname or "").lower() not in X_HOSTS:
        return None
    m = STATUS_PATH.match(parts.path)
    if not m or not HANDLE.match(m.group(1)):
        return None
    return m.group(1), m.group(2)


def fetch(handle, status_id, retries=4):
    """Fetch one post; retry with exponential backoff on HTTP 429/5xx and network errors."""
    req = urllib.request.Request(
        f"https://api.fxtwitter.com/{handle}/status/{status_id}",
        headers={"User-Agent": "Mozilla/5.0"},
    )
    delay = 5
    for attempt in range(retries + 1):
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                return json.load(resp)["tweet"]
        except urllib.error.HTTPError as exc:
            retryable = exc.code == 429 or exc.code >= 500
            if not retryable or attempt == retries:
                raise
        except (urllib.error.URLError, TimeoutError):
            if attempt == retries:
                raise
        time.sleep(delay)
        delay *= 2


def pacific_stamp():
    now = datetime.datetime.now(ZoneInfo("America/Los_Angeles"))
    return now.strftime("%b %-d, %Y, %-I:%M%p PT")


def main():
    with open(PATH, encoding="utf-8") as f:
        data = json.load(f)
    rules = redaction_rules(data)
    ok = skipped = failed = 0
    for item in data["items"]:
        match = parse_x_url(item.get("url", ""))
        if ONLY_MISSING and item.get("text") and (item.get("metrics") or item.get("repost") or item.get("repost_of")):
            continue
        is_repost = bool(item.get("repost") or item.get("repost_of"))
        if not match:
            item.pop("metrics", None)
            skipped += 1
            continue
        try:
            tweet = fetch(*match)
        except Exception as exc:  # network errors, deleted posts, rate limits
            print(f"failed: {item.get('who')}: {exc}", file=sys.stderr)
            failed += 1
            time.sleep(10)  # back off after a failure before the next request
            continue
        else:
            author = tweet.get("author") or {}
            item["text"] = tweet.get("text") or ""
            q = tweet.get("quote")
            if q:
                qa = q.get("author") or {}
                item["quoted"] = {"text": q.get("text") or "", "name": qa.get("name"), "handle": qa.get("screen_name"), "url": q.get("url")}
            else:
                item.pop("quoted", None)
            if is_repost:
                # The URL points at the original post; the counts and time belong to it, not the reposter.
                item["repost_of"] = {"name": author.get("name"), "handle": author.get("screen_name")}
                item.pop("metrics", None)
                ok += 1
                time.sleep(2)
                continue
            ts = tweet.get("created_timestamp")
            if ts:
                item["posted"] = datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            item["metrics"] = {
                "views": tweet.get("views"),
                "likes": tweet.get("likes"),
                "replies": tweet.get("replies"),
                "reposts": tweet.get("retweets"),
                "followers": (tweet.get("author") or {}).get("followers"),
                "as_of": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
            }
            ok += 1
        time.sleep(2)
    redacted = apply_redactions(data["items"], rules)
    apply_caps(data["items"])
    now = pacific_stamp()
    if failed:
        data["counts_partial"] = now
    elif ok:
        data["updated"] = now
        if ONLY_MISSING:
            data["last_added"] = now
        else:
            data["counts_complete"] = now
            data.pop("counts_partial", None)
    fd, tmp = tempfile.mkstemp(dir=os.path.dirname(os.path.abspath(PATH)), suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
        os.chmod(tmp, 0o644)
        os.replace(tmp, PATH)
    except BaseException:
        if os.path.exists(tmp):
            os.unlink(tmp)
        raise
    print(f"updated {ok}, skipped {skipped}, failed {failed}, redacted {redacted} field(s)")
    if failed:
        attempted = ok + failed
        print(f"warning: {failed} of {attempted} requests failed; partial refresh: set 'counts_partial', "
              "left 'updated', 'last_added' and 'counts_complete' unchanged", file=sys.stderr)
        sys.exit(1 if failed * 2 > attempted else 2)


if __name__ == "__main__":
    main()
