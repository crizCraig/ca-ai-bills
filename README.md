# California Frontier AI Bills, 2027–28 Session

An interactive tracker of public reactions to California's frontier-AI bills, introduced December 7, 2026. Filter reactions by lab or category, sort by reach, and mark what you've read without needing an account. It also includes a neutral, descriptive summary of the bills themselves.

**Live page:** https://crizcraig.github.io/ca-ai-bills/ 

The bills covered:

- **AB 1**, the AI Safety Standards, Uniform Review, and Enforcement (ASSURE) Act (Asm. Bauer-Kahan)
- **SB 27**, very large frontier developers: R&D compute limits and reports (Sen. Becker; announced as the "Keeping Human Control of AI Act")
- **SB 11**, moratorium on automated self-improvement (Sen. McNerney)
- A table of other AI bills introduced the same day, and a timeline

The bill summaries describe the introduced text and make no recommendations. Official text: [leginfo.legislature.ca.gov](https://leginfo.legislature.ca.gov).

## Files

- `index.html` — the page (no build step; serve the folder, see below).
- `reactions.json` — the discussion feed: public statements by lab employees, AI safety organizations, policy groups, legislators and press. Each item links to its source and is marked `verified` (the original post or page was read) or `secondhand` (quoted in another source, linked in `source_url`).
- `scripts/update_metrics.py` — refreshes post text, quoted posts, posting time and counts (views, likes, replies, reposts, author followers) for X posts via the public fxtwitter API. A normal run refreshes all X items (for reposts, the original post's text and attribution, without metrics); `--only-missing` fetches only X items lacking text or metrics. A run in which every request succeeded sets `updated` (and `last_added` for `--only-missing`, or `counts_complete` for a normal run). A run with any failure, in either mode, changes none of those, records `counts_partial`, and exits 2 (1 if more than half failed). The page shows the newest of `updated`, `last_added` and `counts_complete` as "Last updated", plus a partial-refresh notice when `counts_partial` is newer than `counts_complete`. After every run the script re-applies editorial redactions (regex rules in the feed's `redactions` list, plus built-in patterns for Signal usernames, emails and phone numbers) to each item's text, excerpt and quoted post, so a refresh cannot restore removed contact details. Add rules as patterns, never as the raw strings being removed.

## Running locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

The page loads `reactions.json` with `fetch`, so open it through a local server rather than as a `file://` URL.

"Mark viewed" state is stored in the browser (`localStorage`); each mark is merged into the stored set, so tabs open at the same time keep each other's marks and update live. When the page is hosted as a Claude artifact, it is also synced privately to the viewer's account, when signed in to Claude and sync succeeds.

## License

MIT (see `LICENSE`). Quoted posts and articles belong to their authors and are excerpted with links to the originals. Bill text is public record.

## Corrections

Quotes are excerpts from public posts and pages. If something is misattributed or out of date, please open an issue with a link.
