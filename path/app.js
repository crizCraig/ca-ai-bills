(() => {
  "use strict";
  const D = window.AB1;
  const ui = D.ui;
  const members = window.PATH_MEMBERS.members;
  const geo = window.AB1_GEO;
  const byId = new Map(members.map(m => [m.id, m]));
  const chambers = Object.keys(D.houses);
  const bills = Object.keys(D.bills);
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const esc = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const html = (id, s) => { document.getElementById(id).innerHTML = s; };
  const pairs = (obj, fn) => Object.entries(obj).map(([k, v]) => fn(k, v)).join("");
  const icons = {
    people: "M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-3.8a4 4 0 0 1 0 7.6m2 3.4a5 5 0 0 1 4 4.8v2",
    dots: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM15 17l2.5 2.5L22 14",
    sliders: "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
    route: "M3 21h18M2 9h20L12 3zM4 18h16M6 12v6m6-6v6m6-6v6",
    pen: "m4 16-1 5 5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0ZM14 6l4 4M12 21h9",
    book: "M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14",
    sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
    moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
    menu: "M3 5h18M3 12h18M3 19h18",
    close: "M5 5l14 14M19 5 5 19",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    external: "M5 19 19 5M6 5h13v13",
    info: "M12 11v5m0-9v.5M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0",
    link: "M9 15l6-6M10 6l2-2a5.7 5.7 0 0 1 8 8l-2 2M14 18l-2 2a5.7 5.7 0 0 1-8-8l2-2",
    check: "M4 12l5 5L20 6",
    copy: "M9 9h12v12H9zM5 15H3V3h12v2",
    minus: "M5 12h14"
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
  const external = (url, label, classes = "", aria = "") =>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${classes}" ${aria ? `aria-label="${esc(aria)}"` : ""}>${esc(label)}${icon("external")}</a>`;
  const ref = (key, label, classes) => external(D.refs[key][1], label || D.refs[key][0], classes);
  const markup = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[\[(\w+)\|(.+?)\]\]/g, (_, id, label) => ref(id, label));
  const paragraphs = list => list.map(p => `<p>${markup(p)}</p>`).join("");
  const heading = id => `<h2 id="${id}-h" tabindex="-1">${D.sections.find(t => t[0] === id)[2]}</h2>`;
  const option = (value, text) => `<option value="${value}">${esc(text)}</option>`;
  const details = (label, content, cls = "") =>
    `<details class="${cls}"><summary>${label}</summary><div class="details-body">${content}</div></details>`;

  // Omit the locator maps’ 75-unit padding to keep the state at full logo size.
  const mark = `<svg class="mark" viewBox="0 0 870 1000" aria-hidden="true">
    <path fill="currentColor" fill-rule="evenodd" d="${geo.state}"/>
  </svg>`;
  const drawer = $("#drawer");
  function navigation() {
    const brand = `<a class="brand" href="#main">${mark}<span><b>${D.name}</b><span>${D.shortTitle}</span></span></a>`;
    const panel = mobile => `<div class="nav-content">
      <div class="back-row"><a class="back" href="../index.html">${ui.back}</a>
        ${mobile ? `<button class="square" id="close-menu" aria-label="Close navigation">${icon("close")}</button>` : ""}</div>
      ${brand}
      <nav aria-label="Page sections">${D.sections.map(([id, label, , symbol]) =>
        `<a href="#${id}">${icon(symbol)}${label}</a>`).join("")}</nav>
      <div class="nav-bottom">
        <div class="reading"><span>${ui.reading}</span><span class="progress-label" aria-hidden="true"></span></div>
        <progress max="100" value="0" aria-label="${ui.reading}"></progress>
        <div class="theme-picker" role="group" aria-label="Theme">
          <button data-theme-choice="light">${icon("sun")}${ui.light}</button>
          <button data-theme-choice="dark">${icon("moon")}${ui.dark}</button>
        </div>
      </div></div>`;
    html("sidebar", panel(false));
    html("drawer", panel(true));
    html("mobile-bar", `<button id="open-menu" aria-expanded="false" aria-haspopup="dialog" aria-controls="drawer">${icon("menu")}${ui.menu}</button>
      <a class="mobile-brand" href="#main">${D.name} <span>·</span> ${D.shortTitle}</a><button id="mobile-theme" class="square"></button>`);
    // The root page shares the same theme preference. Storage can be disabled on file URLs.
    const root = document.documentElement;
    const theme = () => root.dataset.theme || "dark";
    function setTheme(name) {
      root.dataset.theme = name;
      $$("[data-theme-choice]").forEach(b => b.setAttribute("aria-pressed", b.dataset.themeChoice === name));
      const next = name === "light" ? "dark" : "light";
      $("#mobile-theme").setAttribute("aria-label", `Use ${next} theme`);
      html("mobile-theme", icon(next === "light" ? "sun" : "moon"));
    }
    function chooseTheme(name) {
      setTheme(name);
      try { localStorage.setItem("theme", name); } catch {}
    }
    setTheme(theme());
    $$("[data-theme-choice]").forEach(b => b.onclick = () => chooseTheme(b.dataset.themeChoice));
    $("#mobile-theme").onclick = () => chooseTheme(theme() === "light" ? "dark" : "light");
    const menu = $("#open-menu");
    menu.onclick = () => {
      menu.setAttribute("aria-expanded", "true");
      drawer.showModal();
      $("#close-menu").focus();
    };
    drawer.onclose = () => menu.setAttribute("aria-expanded", "false");
    drawer.onclick = e => {
      if (e.target === drawer || e.target.closest("#close-menu,a")) drawer.close();
    };
    const mobile = matchMedia("(max-width: 900px)");
    mobile.onchange = () => { if (!mobile.matches && drawer.open) drawer.close(); };
    $$('a[href^="#"]', document).forEach(a => a.addEventListener("click", e => {
      const target = $("section" + a.hash + " h2") || $(a.hash);
      requestAnimationFrame(() => {
        if (!e.defaultPrevented) target?.focus({ preventScroll: true });
      });
    }));

    const sections = $$("main > section");
    let frame = 0;
    function update() {
      frame = 0;
      const total = root.scrollHeight - innerHeight;
      const progress = total > 0 ? Math.max(0, Math.min(scrollY / total, 1)) : 0;
      const top = mobile.matches ? 114 : 76;
      let active = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= top) active = section;
      if (progress >= .999) active = sections.at(-1);
      $$("nav a").forEach(a => {
        if (a.hash === "#" + active.id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      $$("progress").forEach(p => p.value = progress * 100);
      $$(".progress-label").forEach(p => p.textContent = Math.round(progress * 100) + "%");
      $("#mobile-bar").style.setProperty("--read", (progress * 100) + "%");
    }
    function schedule() { frame ||= requestAnimationFrame(update); }
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    new ResizeObserver(schedule).observe($("#main"));
    schedule();
  }

  // Tabs share one panel per group. Keep keyboard focus on the active tab as content changes.
  function tabs(id, title, labels, render) {
    const bar = $("#" + id);
    const panel = $("#" + id + "-panel");
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", title);
    panel.setAttribute("role", "tabpanel");
    panel.tabIndex = 0;
    bar.innerHTML = pairs(labels, (key, label) => `<button id="${id}-${key}" role="tab" data-value="${key}" aria-controls="${panel.id}">${label}</button>`);
    const buttons = $$("button", bar);
    function select(button) {
      buttons.forEach(b => {
        b.tabIndex = b === button ? 0 : -1;
        b.setAttribute("aria-selected", b === button);
      });
      panel.setAttribute("aria-labelledby", button.id);
      render(button.dataset.value, panel);
    }
    buttons.forEach((b, i) => {
      b.onclick = () => select(b);
      b.onkeydown = e => {
        const dest = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: buttons.length - 1 }[e.key];
        if (dest === undefined) return;
        e.preventDefault();
        const next = buttons[(dest + buttons.length) % buttons.length];
        select(next);
        next.focus();
      };
    });
    select(buttons[0]);
  }

  const code = v => v ? v.split("-")[0] : "absent";
  const record = (m, key) => {
    const house = m[key]?.split("-")[1];
    return D.records[code(m[key])] + (house ? ` (${D.houses[house].name})` : "");
  };
  const seat = m => `${D.houses[m.h].name} ${m.d}`;
  const office = m => D.offices[m.h].replace("{district}", m.id.slice(2));
  const contact = (m, label = ui.contact) => external(office(m), label, "contact", `${label} · ${m.name}`);
  const inspect = (id, label) => `<a href="#count" data-inspect="${id}" title="${ui.inspect}">${esc(label)}</a>`;
  const inHouse = h => members.filter(m => m.h === h);
  const defaultPreset = "projected";
  const state = {
    votes: new Map(), departed: true, color: "party", preset: defaultPreset,
    selected: {}, amendments: new Set()
  };
  const seated = (m, departed) => !m.vacant && !(departed && m.id === "SD11");
  const active = m => seated(m, state.departed);

  // Vacancies affect the voters available, never the two-thirds threshold.
  for (const h of chambers) {
    const house = D.houses[h];
    house.seats = inHouse(h).length;
    house.target = Math.ceil(2 * house.seats / 3);
  }
  function projectSB53(roster) {
    const ayes = roster.filter(m => code(m.sb53) === "aye").length;
    const noes = roster.filter(m => code(m.sb53) === "no").sort((a, b) => a.d - b.d);
    const switched = new Set(noes.slice(0, Math.floor(noes.length / 2)));
    return { ayes, noes: noes.length, switched, total: ayes + switched.size };
  }
  const currentSB53 = Object.fromEntries(chambers.map(h => [h, projectSB53(inHouse(h).filter(m => !m.vacant))]));
  const afterDeparture = projectSB53(inHouse("S").filter(m => seated(m, true)));
  const projection = h => h === "S" && state.departed ? afterDeparture : currentSB53[h];

  function person(m, linked = false) {
    const { path, point: [x, y], region } = geo.districts[m.id];
    const label = `Map: ${D.houses[m.h].name} District ${m.d}, ${region}, California`;
    const title = active(m) ? m.name : `${seat(m)} · ${ui.vacant}`;
    return `<div class="person">
      <svg class="locator" viewBox="${geo.viewBox}" role="img" aria-label="${esc(label)}">
        <path class="california" d="${geo.state}"/>
        <path d="${path}"/>
        <circle cx="${x}" cy="${y}" r="75"/>
      </svg>
      <div>${linked ? inspect(m.id, title) : `<h4>${esc(title)}</h4>`}
        <small>${active(m) ? `${seat(m)} · ${D.party[m.p]}` : ""}
          <span>${esc(region)}</span></small>
      </div></div>`;
  }

  // Display actual seat counts, highlighted only to illustrate the constitutional thresholds.
  function chamberDiagram({ rows, target }) {
    const points = rows.flatMap(n => Array.from({ length: n }, (_, j) => {
      const angle = Math.PI * (j + .5) / n;
      const radius = 88 * (n - 1) / (rows.at(-1) - 1);
      return { angle, x: 96 - radius * Math.cos(angle), y: 96 - radius * Math.sin(angle) };
    })).sort((a, b) => a.angle - b.angle);
    return `<svg viewBox="0 0 192 98" class="diagram" aria-hidden="true">${points.map(({ x, y }, i) =>
      `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${rows.length === 3 ? 6.25 : 4.9}" fill="${i < target ? "currentColor" : "var(--empty)"}"/>`).join("")}</svg>`;
  }

  function hero() {
    const t = D.hero;
    const departure = t.departure.replace("{before}", currentSB53.S.ayes).replace("{after}", afterDeparture.ayes);
    $("#hero").insertAdjacentHTML("afterbegin", `<div class="hero-text"><div class="kicker">${D.session}</div>
      <h1>${t.title} <em>${D.name}</em></h1><p>${markup(t.lead)}</p></div>`);
    $("#hero").insertAdjacentHTML("afterend", `<div class="math">
      ${pairs(D.houses, (h, house) => {
        const ms = inHouse(h).filter(m => !m.vacant);
        const counts = [`${ms.filter(m => m.p === "D").length} ${t.democrats}`,
          `${ms.filter(m => m.p === "R").length} ${t.republicans}`];
        const empty = house.seats - ms.length;
        if (empty) counts.push(empty + " vacant");
        const { ayes, noes } = currentSB53[h];
        return `<div class="threshold">
          ${chamberDiagram(house)}
          <div class="requirement"><div class="chamber-name">${house.name}</div>
            <div class="numeric"><b>${house.target}</b> ${ui.of} ${house.seats} ${ui.needed}</div>
            <a class="split" href="${D.refs[house.roster][1]}" target="_blank" rel="noopener noreferrer" aria-label="${house.name} roster, ${counts.join(", ")}">
              ${counts.map(s => `<span>${s}</span>`).join("")}${icon("external")}</a>
          </div>
          <div class="roll-call"><div>${t.members} · ${ref("sb53", D.bills.sb53)}</div>
            <span><b>${ayes}</b> ${t.votedFor}</span><span><b>${noes}</b> ${t.votedAgainst}</span>
          </div></div>`;
      })}
      <div class="projection">
        <h2>${t.projection}</h2>
        <p>${t.assumption}</p>
        <div id="projection-totals"></div>
        <p>${markup(departure)} <span id="other-senate"></span></p>
      </div>
      </div><div class="threshold-note">${icon("info")}<div>${t.rule} ${markup(t.citation)}</div></div>`);
  }
  function projectionTotals() {
    html("projection-totals", pairs(D.houses, (h, house) => {
      const { ayes, switched, total } = projection(h);
      return `<div><strong>${house.name}</strong>
        <span>${ayes} + ${switched.size} = <b>${total} ${ui.ayes}</b></span>
        <span class="status${total >= house.target ? " reached" : ""}">${gap(house.target - total)}</span></div>`;
    }));
    const { ayes, switched, total } = state.departed ? currentSB53.S : afterDeparture;
    const margin = gap(D.houses.S.target - total).toLowerCase();
    html("other-senate", `${state.departed ? D.hero.filled : D.hero.vacant} <span>${ayes} + ${switched.size} = ${total} (${margin}).</span>`);
  }

  // Within each group, list the Assembly first and use district order in each chamber.
  const authorIds = new Set(D.authors.map(a => a.id));
  const eligible = members.filter(m => !m.vacant && !authorIds.has(m.id))
    .sort((a, b) => a.h.localeCompare(b.h) || a.d - b.d);
  const democrats = eligible.filter(m => m.p === "D");
  const tiers = {
    first: democrats.filter(m => !m.sb1047),
    republicans: eligible.filter(m => m.p === "R" && code(m.sb53) === "aye"),
    hesitation: [
      ...democrats.filter(m => code(m.sb1047) === "no"),
      ...democrats.filter(m => code(m.sb1047) === "nv"),
      ...democrats.filter(m => code(m.sb1047) === "aye" && code(m.sb53) === "nv")
    ]
  };
  const swings = Object.values(tiers).flat();
  function reason(m) {
    const why = D.swing.why;
    const prior = code(m.sb1047);
    const later = code(m.sb53);
    if (m.p === "R") return prior === "no" ? why.split : why.republican;
    if (prior === "absent") return later === "aye" ? why.transparency : why.new;
    if (prior === "no") return why.no;
    if (prior === "nv") return later === "nv" ? why.both : why.earlier;
    return why.confirm;
  }
  const badge = (m, key) => {
    const v = code(m[key]);
    const symbol = { no: "close", aye: "check", nv: "minus" }[v];
    const label = D.records[v];
    const old = m[key]?.split("-")[1];
    return `<span class="record"><span class="sr-only">${D.bills[key]} </span><span class="bill-label" aria-hidden="true">${D.bills[key]}</span>
      <span class="badge ${v}">${symbol ? icon(symbol) : ""}${label}</span>
      ${old ? `<small>in ${D.houses[old].name}</small>` : ""}</span>`;
  };
  function ranking(key, list) {
    const t = D.swing;
    return `<div class="ranking">
      <div class="rank-head"><span>${ui.legislator}</span>
        <span>${ref("sb1047", D.bills.sb1047)}</span><span>${ref("sb53", D.bills.sb53)}</span>
        <span>${ui.why}</span><span>${ui.outreach}</span></div>
      <ol id="rows-${key}">${list.map(m => `<li class="rank-row">
          ${person(m, true)}
          ${bills.map(k => badge(m, k)).join("")}
          <span class="reason">${reason(m)}</span>
          ${contact(m)}</li>`).join("")}</ol>
      ${list.length > 3 ? `<button class="tier-toggle" aria-controls="rows-${key}" aria-expanded="false">
        <span>${t.show} ${list.length}</span><span>${t.less}</span></button>` : ""}</div>`;
  }
  function swingSummary() {
    const t = D.swing;
    $("#swing-scenario").textContent = state.preset ? D.counter.presets[state.preset][0] : ui.count;
    html("swing-summary", pairs(D.houses, (h, house) => {
      const yes = tally(h);
      const listed = swings.filter(m => active(m) && m.h === h);
      const count = vote => listed.filter(m => state.votes.get(m.id) === vote).length;
      const no = count("no");
      return `<div class="swing-house">
        <div><h3>${house.name}</h3>${h === "S" && state.departed ? ref("departure", t.vacancy) : ""}
          <strong class="status${yes >= house.target ? " reached" : ""}">${gap(house.target - yes)}</strong></div>
        <p><b>${yes}</b> ${yesLabel(yes)} · ${t.need} ${house.target}</p>
        <p class="fine">${t.outreachList} · ${count("und")} ${t.undecided} · ${count("aye")} ${t.confirm}${no ? ` · ${no} no` : ""}</p>
      </div>`;
    }));
  }
  function swingList() {
    const t = D.swing;
    html("swing", `<div class="section-top">${heading("swing")}<div class="tabs" id="chambers"></div></div>
      <div class="method-line"><span id="swing-scenario"></span><span>${t.disclaimer}</span>
        <button id="explain" aria-expanded="false" aria-controls="explanation">${t.explain}</button></div>
      <div id="explanation" class="explanation" hidden>${paragraphs(t.method)}</div>
      <div id="swing-summary"></div>
      <p class="gap-note">${t.gapNote}</p>
      <div id="chambers-panel"></div>
      <div class="list-links"><a href="#count" class="btn primary">${t.try} ${icon("arrow")}</a>
      <span>${ref("sb1047", ui.past.sb1047)} &nbsp; ${ref("sb53", ui.past.sb53)}</span></div>
      <aside class="authors" aria-labelledby="authors-h">
        <h3 id="authors-h">${t.authorsTitle}</h3>
        <ul>${D.authors.map(a => `<li>${inspect(a.id, a.label)} <span>${esc(a.role)}</span></li>`).join("")}</ul>
      </aside>
      <aside class="deciders" aria-labelledby="deciders-h">
        <h2 id="deciders-h" tabindex="-1">${t.decisionTitle}</h2>
        <ul>${t.decisions.map(([role, name, line]) => `<li>
          <span>${role}</span><h3>${markup(name)}</h3><p>${markup(line)}</p></li>`).join("")}</ul>
      </aside>`);
    $("#explain").onclick = e => {
      const block = $("#explanation");
      block.hidden = !block.hidden;
      e.currentTarget.setAttribute("aria-expanded", !block.hidden);
    };
    const labels = { all: `${ui.all} <span>${swings.length}</span>` };
    chambers.forEach(h => labels[h] = `${D.houses[h].name} <span>${swings.filter(m => m.h === h).length}</span>`);
    tabs("chambers", "Filter outreach by chamber", labels, (filter, panel) => {
      panel.innerHTML = Object.entries(tiers).map(([key, group], i) => {
        const list = group.filter(m => filter === "all" || m.h === filter);
        const [title, intro] = t.tiers[key];
        return `<section class="tier" aria-labelledby="tier-${key}">
          <h3 id="tier-${key}"><span class="kicker">${t.tier} ${i + 1}</span>${title} <small>${list.length}</small></h3>
          <p>${list.length ? intro : t.empty} ${key === "first" ? t.work : ""}</p>
          ${list.length ? ranking(key, list) : ""}
        </section>`;
      }).join("");
    });
    $("#swing").addEventListener("click", e => {
      const toggle = e.target.closest(".tier-toggle");
      if (toggle) {
        const open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", !open);
        if (open) toggle.closest(".tier").scrollIntoView();
        else if (!e.detail) $("li:nth-child(4) a", toggle.closest(".ranking")).focus();
        return;
      }
      const a = e.target.closest("[data-inspect]");
      if (!a) return;
      e.preventDefault();
      jumpToSeat(byId.get(a.dataset.inspect));
    });
    $(".list-links a").onclick = () => applyPreset(defaultPreset);
  }

  let toastTimer;
  function notify(msg) {
    const box = $("#toast");
    box.textContent = msg;
    box.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove("visible"), 3200);
  }
  async function copy(text, message, fallback) {
    try {
      await navigator.clipboard.writeText(text);
      notify(message);
    } catch {
      fallback.hidden = false;
      const field = fallback.matches("textarea") ? fallback : $("input", fallback);
      field.value = text;
      field.focus();
      field.select();
      notify(ui.copyFallback);
    }
  }

  // Retain the original counter's 2-bit seat order and allow a list of selected amendment IDs.
  const voteKeys = ["und", "aye", "no"];
  const colors = { party: "p", sb1047: "7", sb53: "5" };
  function shareHash(section) {
    const bytes = new Uint8Array(Math.ceil(members.length / 4));
    members.forEach((m, i) => { bytes[i >> 2] |= voteKeys.indexOf(state.votes.get(m.id)) << (2 * (i % 4)); });
    const seats = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
    const selected = [...state.amendments].join(",");
    return `#${section}=u${+state.departed}${colors[state.color]}.${seats}${selected ? "." + selected : ""}`;
  }
  function syncHash(section) {
    const hash = shareHash(section);
    $("#link-fallback").hidden = true;
    if (location.hash !== hash) {
      try { history.replaceState(null, "", hash); } catch { /* The copy button still builds a full link. */ }
    }
    return location.href.split("#")[0] + hash;
  }
  function restore() {
    const match = /^#(count|amend)=u([01])([p75])\.([a-zA-Z0-9_-]{40})(?:\.([a-z,]+))?$/.exec(location.hash);
    if (!match) return false;
    const bin = atob(match[4].replaceAll("-", "+").replaceAll("_", "/"));
    members.forEach((m, i) => {
      const value = (bin.charCodeAt(i >> 2) >> (2 * (i % 4))) & 3;
      state.votes.set(m.id, m.vacant ? "und" : voteKeys[value] || "und");
    });
    state.preset = null;
    state.departed = match[2] === "1";
    state.color = Object.keys(colors).find(k => colors[k] === match[3]);
    const ids = (match[5] || "").split(",");
    state.amendments = new Set(D.amendments.filter(a => ids.includes(a.id)).map(a => a.id));
    return match[1];
  }
  const presetVote = (m, id) => {
    if (m.vacant || id === "blank") return "und";
    if (id === defaultPreset) {
      if (projection(m.h).switched.has(m)) return "aye";
      id = "sb53";
    }
    if (id === "swing") return authorIds.has(m.id) || (m.p === "D" && code(m.sb1047) === "aye") ? "aye" : "und";
    if (id === "dems" || id === "party") return m.p === "D" ? "aye" : id === "party" ? "no" : "und";
    const v = code(m[id]);
    return voteKeys.includes(v) ? v : "und";
  };
  function applyPreset(id, initial = false) {
    state.preset = id;
    members.forEach(m => state.votes.set(m.id, presetVote(m, id)));
    if (!initial) refresh();
  }
  const dots = new Map();
  const tally = h => inHouse(h).filter(m => active(m) && state.votes.get(m.id) === "aye").length;
  const gap = need => need <= 0 ? (need ? `${-need} ${ui.spare}` : ui.met) : `${need} ${ui.short}`;
  const yesLabel = n => n === 1 ? "yes vote" : ui.ayes;
  const voteStatus = (n, target) => `${n} ${yesLabel(n)} · ${gap(target - n)}`;
  const memberOptions = () => chambers.map(h =>
    `<optgroup label="${D.houses[h].name}">${inHouse(h).filter(m => !m.vacant).map(m =>
      option(m.id, `${m.id} · ${m.name} (${m.p})`)).join("")}</optgroup>`).join("");
  function setupCount() {
    const t = D.counter;
    html("count", `<div class="section-top">${heading("count")}
        <button class="btn" id="copylink">${icon("link")}${t.copy}</button></div>
      <label id="link-fallback" hidden>${t.fallback}<input readonly></label>
      <p class="intro">${t.intro}</p>
      <div class="control-box">
        <div class="preset-line"><strong>${ui.preset}</strong>
        <div id="presets" role="group" aria-label="Vote presets">${pairs(t.presets, (id, [label]) =>
          `<button data-preset="${id}">${label}</button>`)}</div></div>
        <p class="fine" id="preset-note" role="status"></p>
        <div class="control-row">
          <label>${ui.color} <select id="colorby">${pairs(t.color, option)}</select></label>
          <label>${ui.lookup} <select id="member-pick">${option("", ui.district) + memberOptions()}</select></label>
          <label class="check"><input type="checkbox" id="after-jan3"><span>${markup(t.vacancy)}</span></label>
        </div>
      </div>
      <p class="how">${t.help} <span>${markup(t.keyboard)}</span></p>
      <div id="legend"></div>
      <div id="houses">${pairs(D.houses, (h, house) => `<div class="house" id="house-${h}">
        <div class="house-top">
          <h3>${house.name} <span>· ${house.target} ${ui.of} ${house.seats} ${ui.needed}</span></h3>
          <span class="status" aria-live="polite"></span>
        </div>
        <div class="track" aria-hidden="true"><div></div><i style="left:${house.target / house.seats * 100}%"></i></div>
        <div class="board">
          <div class="lanes" role="group" aria-label="${house.name} votes">
            ${pairs(t.votes, (v, name) => `<div class="lane" data-vote="${v}">
              <div class="lane-name">${name} <b></b></div><div class="dots"></div></div>`)}
            <div class="vacancies"></div>
          </div>
          <div class="inspector"></div>
        </div>
      </div>`)}</div>
      ${details(t.roster, `<p>${t.past}</p><div id="member-table"></div>`, "full-roster")}`);
    for (const m of members) {
      const dot = document.createElement("button");
      dot.dataset.seat = m.id;
      dots.set(m.id, dot);
      dot.addEventListener("click", () => {
        selectMember(m);
        if (matchMedia("(max-width: 700px)").matches) {
          $(".inspector", dot.closest(".house")).scrollIntoView({ block: "nearest" });
        }
      });
      dot.addEventListener("keydown", e => moveFocus(e, m));
      dot.addEventListener("pointerdown", e => startDrag(e, m));
      dot.addEventListener("contextmenu", e => e.preventDefault());
    }
    for (const h of chambers) {
      state.selected[h] = swings.find(m => m.h === h);
      $("#house-" + h + " .inspector").onclick = e => {
        const b = e.target.closest("[data-set]");
        if (b) setVote(state.selected[h], b.dataset.set);
      };
    }
    $$("[data-preset]").forEach(b => b.onclick = () => applyPreset(b.dataset.preset));
    $("#after-jan3").onchange = e => {
      state.departed = e.target.checked;
      if (state.preset === defaultPreset) applyPreset(defaultPreset);
      else refresh();
    };
    $("#colorby").onchange = e => { state.color = e.target.value; refresh(); };
    $("#member-pick").onchange = e => {
      const m = byId.get(e.target.value);
      if (m) jumpToSeat(m);
      e.target.value = "";
    };
    $(".full-roster").ontoggle = renderRoster;
    $("#copylink").onclick = () => copy(syncHash("count"), t.copied, $("#link-fallback"));
  }

  function dotStyle(m) {
    if (!active(m)) return ["vacant", "×"];
    if (state.color === "party") return [m.p, m.p];
    const v = code(m[state.color]);
    return [v, { aye: "A", no: "N", nv: "–", absent: "·" }[v]];
  }
  function legend() {
    const entries = state.color === "party" ? { D: ["D", D.party.D], R: ["R", D.party.R] } :
      { aye: ["A", D.records.aye], no: ["N", D.records.no], nv: ["–", D.records.nv], absent: ["·", D.records.absent] };
    entries.vacant = ["×", ui.vacant];
    html("legend", pairs(entries, (cls, [symbol, label]) =>
      `<span><i class="dot ${cls}" aria-hidden="true">${symbol}</i>${label}</span>`) +
      `<span><i class="dot ring" aria-hidden="true"></i>${D.swing.ring}</span>`);
  }
  function renderHouse(h) {
    const box = $("#house-" + h);
    const house = D.houses[h];
    const grouped = { aye: [], und: [], no: [], vacant: [] };
    for (const m of inHouse(h)) {
      const dot = dots.get(m.id);
      const [cls, text] = dotStyle(m);
      const vote = state.votes.get(m.id);
      const label = active(m)
        ? `${m.name}, ${seat(m)}, ${D.party[m.p]}. ${D.counter.votes[vote]}. ${bills.map(k => D.bills[k] + " " + record(m, k)).join(". ")}.`
        : seat(m) + ", vacant";
      dot.className = "dot " + cls + (swings.includes(m) ? " ring" : "");
      dot.textContent = text;
      dot.title = label;
      dot.setAttribute("aria-label", label);
      grouped[active(m) ? vote : "vacant"].push(dot);
    }
    for (const [key, group] of Object.entries(grouped)) {
      if (key === "vacant") {
        $(".vacancies", box).replaceChildren(...group, ...group.map(d => byId.get(d.dataset.seat).id + " vacant"));
      } else {
        const lane = $(`[data-vote="${key}"]`, box);
        $(".dots", lane).replaceChildren(...group);
        $("b", lane).textContent = group.length;
      }
    }
    const n = grouped.aye.length;
    const status = $(".status", box);
    status.classList.toggle("reached", n >= house.target);
    status.textContent = voteStatus(n, house.target);
    $(".track div", box).style.width = (n / house.seats * 100) + "%";
    selectMember(state.selected[h]);
  }
  function selectMember(m) {
    const h = m.h;
    state.selected[h] = m;
    const box = $("#house-" + h);
    for (const b of $$(".dot", box)) {
      const selected = b.dataset.seat === m.id;
      b.tabIndex = selected ? 0 : -1;
      b.setAttribute("aria-pressed", selected);
    }
    const card = $(".inspector", box);
    if (!active(m)) {
      card.innerHTML = `${person(m)}<p>${m.id === "SD11" ? markup(D.hero.vacancy) : D.hero.rule}</p>`;
      return;
    }
    card.innerHTML = `${person(m)}
      <div class="record-pair">${bills.map(key => badge(m, key)).join("")}</div>
      <div class="set-vote" role="group" aria-label="Your count for ${esc(m.name)}">
        ${pairs(D.counter.votes, (v, label) => `<button data-set="${v}" aria-pressed="${state.votes.get(m.id) === v}">${label}</button>`)}
      </div>${contact(m)}`;
  }
  function jumpToSeat(m) {
    selectMember(m);
    const dot = dots.get(m.id);
    dot.focus({ preventScroll: true });
    // On phones the recorded votes sit below the dots, at the end of the chamber.
    if (matchMedia("(max-width: 700px)").matches) dot.closest(".house").scrollIntoView({ block: "end" });
    else dot.scrollIntoView({ block: "center" });
  }
  function moveFocus(e, m) {
    const key = e.key.toLowerCase();
    const v = { a: "aye", n: "no", u: "und" }[key];
    if (v && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault();
      setVote(m, v);
      return;
    }
    const all = $$(".dot", $("#house-" + m.h));
    const i = all.indexOf(e.currentTarget);
    let next;
    if (key === "home") next = all[0];
    else if (key === "end") next = all.at(-1);
    else if (key === "arrowright") next = all[i + 1];
    else if (key === "arrowleft") next = all[i - 1];
    else if (key === "arrowdown" || key === "arrowup") {
      const here = all[i].getBoundingClientRect();
      let best = Infinity;
      for (const d of all) {
        const r = d.getBoundingClientRect();
        const y = (r.top - here.top) * (key === "arrowdown" ? 1 : -1);
        const distance = y * 4 + Math.abs(r.left - here.left);
        if (y > 2 && distance < best) { next = d; best = distance; }
      }
    } else return;
    e.preventDefault();
    if (next) {
      selectMember(byId.get(next.dataset.seat));
      next.focus();
    }
  }
  function setVote(m, vote) {
    if (!active(m)) return;
    const focus = document.activeElement;
    const returnTo = focus.closest(".set-vote") ? focus.dataset.set : null;
    const keyboard = focus === dots.get(m.id);
    state.selected[m.h] = m;
    if (state.votes.get(m.id) !== vote) state.preset = null;
    state.votes.set(m.id, vote);
    refresh();
    if (returnTo) $(`#house-${m.h} [data-set="${returnTo}"]`).focus({ preventScroll: true });
    else if (keyboard) dots.get(m.id).focus();
  }

  // Pointer capture keeps touch and mouse drags in one chamber, even across empty rows.
  function startDrag(e, m) {
    if (!active(m) || e.button !== 0 || !e.isPrimary) return;
    const dot = e.currentTarget;
    const house = dot.closest(".house");
    let ghost, lane;
    dot.setPointerCapture(e.pointerId);
    dot.onpointermove = ev => {
      if (!ghost && Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 6) return;
      if (!ghost) {
        ghost = document.createElement("span");
        ghost.className = dot.className + " ghost";
        ghost.setAttribute("aria-hidden", "true");
        ghost.textContent = dot.textContent;
        document.body.append(ghost);
        dot.classList.add("dragging");
      }
      ghost.style.left = ev.clientX + "px";
      ghost.style.top = ev.clientY + "px";
      lane?.classList.remove("over");
      const hit = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(".lane");
      lane = hit && house.contains(hit) ? hit : null;
      lane?.classList.add("over");
    };
    const stop = ev => {
      dot.onpointermove = dot.onpointerup = dot.onpointercancel = dot.onlostpointercapture = null;
      dot.classList.remove("dragging");
      ghost?.remove();
      lane?.classList.remove("over");
      if (lane && ev.type === "pointerup") setVote(m, lane.dataset.vote);
    };
    dot.onpointerup = dot.onpointercancel = dot.onlostpointercapture = stop;
  }
  function renderRoster() {
    if (!$(".full-roster").open) return;
    html("member-table", chambers.map(h => `<h3>${D.houses[h].name}</h3>
      <div class="roster-head"><span>${ui.seatTitle}</span><span>${D.bills.sb1047}</span><span>${D.bills.sb53}</span><span>${ui.count}</span></div>
      ${inHouse(h).map(m => `<div class="roster-row"><span><b>${m.id}</b> ${active(m) ? external(office(m), m.name) + " · " + m.p : ui.vacant}</span>
        ${active(m) ? `${bills.map(k => badge(m, k)).join("")}<span><span class="bill-label">${ui.count} </span>${D.counter.votes[state.votes.get(m.id)]}</span>` : ""}</div>`).join("")}`).join(""));
  }
  function refresh(updateLink = true) {
    const t = D.counter;
    $$("[data-preset]").forEach(b => b.setAttribute("aria-pressed", b.dataset.preset === state.preset));
    $("#preset-note").textContent = state.preset ? t.presets[state.preset][1] : t.custom;
    $("#colorby").value = state.color;
    $("#after-jan3").checked = state.departed;
    projectionTotals();
    swingSummary();
    legend();
    chambers.forEach(renderHouse);
    renderRoster();
    estimate();
    if (updateLink) syncHash("count");
  }

  const range = (lo, hi) => lo === hi ? String(lo) : `${lo}–${hi}`;
  const band = ([lo, hi]) => lo === hi ? D.safety[lo] : `${D.safety[lo]} to ${D.safety[hi].toLowerCase()}`;
  const selectedAmendments = () => D.amendments.filter(a => state.amendments.has(a.id));
  const helps = (a, group) => group === "safety" ? a.safety[1] > 0 : D.passage[a.passage].A[1] > 0;

  function voteEstimate({ A, S }) {
    if (A[0] === 0 && A[1] === 0) return "We expect no change in Assembly or Senate votes.";
    const loss = A[0] < 0;
    const votes = ([lo, hi]) => loss ? range(-hi, -lo) : range(lo, hi);
    return `Could ${loss ? "cost" : "win"} ${votes(A)} Assembly votes and ${votes(S)} Senate votes.`;
  }

  function safetyEstimate(safety) {
    if (!safety[1]) return "No direct safety gain expected.";
    if (!safety[0]) return "Little or no safety gain expected.";
    return `${band(safety)} safety gain expected.`;
  }

  function amendmentCard(a) {
    const line = (label, text) => `<p><strong>${esc(label)}:</strong> ${esc(text)}</p>`;
    return `<article class="amend-card">
      <label class="switch-row">
        <input type="checkbox" role="switch" data-change="${a.id}" ${state.amendments.has(a.id) ? "checked" : ""}>
        <span>${a.title}</span>
      </label>
      ${line(D.package.now, a.now)}
      ${line(D.package.change, a.change)}
      ${line(...a.whyVotes)}
      ${line(...a.whySafety)}
      ${a.safeguards ? `<aside class="safeguards"><strong>How the pause would work</strong>
        <ul>${a.safeguards.map(s => `<li>${esc(s)}</li>`).join("")}</ul></aside>` : ""}
      <div class="effects">
        <strong>${voteEstimate(D.passage[a.passage])} ${a.confidence} confidence.</strong>
        ${safetyEstimate(a.safety)}
      </div>
      <div class="basis">${markup(a.basis)}</div>
    </article>`;
  }
  function setupAmendments() {
    const t = D.package;
    html("amend", `${heading("amend")}
      <div class="amend-layout">
        <aside class="package">
          <div class="package-header"><h3>${t.heading} <span id="num-selected"></span></h3>
            <button id="reset-changes">${ui.clear}</button></div>
          <div class="fine">${t.caption}</div>
          <div id="estimate" aria-live="polite" aria-atomic="true"></div>
          <div class="package-detail">
            <div id="chosen"></div>
            <p>${t.note}</p>
            <a href="#count">${ui.edit}</a> · <a href="#act">${ui.write}</a>
          </div>
        </aside>
        <div class="changes">
          <div id="goals" class="tabs"></div>
          <div id="goals-panel"></div>
        </div>
      </div>
      ${details(t.detail, paragraphs(t.method), "est-method")}`);
    const labels = {};
    for (const [k, title] of Object.entries(t.groups)) {
      labels[k] = `${title} <span>${D.amendments.filter(a => helps(a, k)).length}</span>`;
    }
    tabs("goals", "Amendment goals", labels, (group, panel) => {
      panel.innerHTML = D.amendments.filter(a => helps(a, group)).map(amendmentCard).join("");
    });
    $("#goals-panel").onchange = e => {
      if (e.target.checked) state.amendments.add(e.target.dataset.change);
      else state.amendments.delete(e.target.dataset.change);
      estimate();
      syncHash("amend");
    };
    $("#reset-changes").onclick = () => {
      state.amendments.clear();
      estimate();
      syncHash("amend");
    };
  }
  function estimate() {
    const chosen = selectedAmendments();
    $("#num-selected").textContent = chosen.length;
    $("#reset-changes").disabled = !chosen.length;
    $$("[data-change]").forEach(input => input.checked = state.amendments.has(input.dataset.change));
    const safety = [0, 1].map(i => Math.max(0, ...chosen.map(a => a.safety[i])));
    const houses = pairs(D.houses, (h, house) => {
      const base = tally(h);
      const limits = chosen.map(a => D.passage[a.passage][h]);
      const occupied = inHouse(h).filter(active).length;
      const [min, max] = [0, 1].map(i => {
        const effects = limits.map(v => v[i]);
        const adjusted = base + Math.min(0, ...effects) + Math.max(0, ...effects);
        return Math.max(0, Math.min(occupied, adjusted));
      });
      const need = house.target;
      const summary = min >= need ? ui.meets : max < need
        ? `${range(need - max, need - min)} ${ui.short}` : ui.possible;
      return `<div class="house-estimate"><span>${house.name}</span>
        <div><strong>${range(min, max)}</strong> / ${need}</div>
        <small>${ui.from} ${base} · ${summary}</small></div>`;
    });
    const lowConfidence = chosen.some(a => a.confidence === "Low");
    html("estimate", houses + `<div class="safe-estimate"><span>${D.package.meter}</span><strong>${band(safety)}</strong>
      <div class="safety-meter" aria-hidden="true">${[1, 2, 3].map(n =>
        `<i class="${n <= safety[0] ? "solid" : n <= safety[1] ? "possible" : ""}"></i>`).join("")}</div></div>
      ${lowConfidence ? `<p class="confidence">${D.package.low}</p>` : ""}`);
    html("chosen", chosen.length ? `<ul>${chosen.map(a => `<li>${a.title}</li>`).join("")}</ul>` : "");
    const packageOption = $("#idea option[value=package]");
    const wasSelected = packageOption.selected;
    packageOption.disabled = !chosen.length;
    packageOption.textContent = `${D.action.selected} (${chosen.length})`;
    if (wasSelected) {
      if (!chosen.length) $("#idea").value = D.amendments[0].id;
      compose();
    }
  }

  function routes() {
    const t = D.route;
    html("route", `${heading("route")}<p class="intro">${markup(t.intro)}</p>
      <p>${markup(t.precedent)}</p>
      <ol class="steps">${t.steps.map(([name, text], i) => `<li><span>${i + 1}</span><div><h3>${name}</h3><p>${markup(text)}</p></div></li>`).join("")}</ol>
      <div class="routes">${t.options.map(route => `<article>
        <div class="kicker">${route.label}</div>
        <h3>${route.title}</h3><strong>${route.votes}</strong><p>${route.detail}</p>
        <p class="when">${route.when}</p><div class="basis">${markup(route.sources)}</div></article>`).join("")}</div>
      <p class="basis">${markup(t.limit)}</p>
      <div class="callout"><h3>${t.title}</h3><p>${t.referendum}</p><div class="basis">${markup(t.sources)}</div></div>`);
  }

  let edited = false;
  function compose(replace = false) {
    const t = D.action;
    const m = byId.get($("#recipient").value);
    const idea = $("#idea").value;
    const requests = idea === "package" ? selectedAmendments() : D.amendments.filter(a => a.id === idea);
    const ask = requests.map(a => a.ask).join("\n\n");
    const salutation = m ? t.salutation[m.h].replace("{name}", m.last) : t.salutation.unknown;
    const text = [salutation, t.roles[$("#role").value][1], t.positions[$("#position").value][1],
      ask, t.prompt, t.signature].join("\n\n");
    html("recipient-link", m ? contact(m, t.open) : ref("find", t.findLink));
    const draft = $("#draft");
    if (edited && !replace) {
      $("#regenerate").hidden = draft.value === text;
      return;
    }
    edited = false;
    $("#regenerate").hidden = true;
    draft.value = text;
  }
  function action() {
    const t = D.action;
    html("act", `${heading("act")}<p class="intro">${t.intro}</p>
      <div class="find"><div>${ref("find", t.findLink, "btn primary")}</div><p>${t.find}</p></div>
      <div class="builder">
        <h3>${t.title}</h3>
        <div class="fields">
          <label>${ui.recipient}<select id="recipient">${option("", ui.choose) + memberOptions()}</select></label>
          <label>${ui.role}<select id="role">${pairs(t.roles, (k, [label]) => option(k, label))}</select></label>
          <label>${ui.position}<select id="position">${pairs(t.positions, (k, [label]) => option(k, label))}</select></label>
          <label>${ui.idea}<select id="idea">${option("package", t.selected) + D.amendments.map(a => option(a.id, a.title)).join("")}</select></label>
        </div>
        <label for="draft">${ui.draft}</label>
        <p class="fine" id="draft-note">${t.note}</p>
        <button class="btn" id="regenerate" hidden>${t.replace}</button>
        <textarea id="draft" rows="11" aria-describedby="draft-note"></textarea>
        <div class="buttons"><button id="copy-message" class="btn primary">${icon("copy")}${t.copy}</button>
          <span id="recipient-link"></span></div>
      </div>
      <div class="letter"><h3>${t.letter}</h3><p>${t.portal}</p>${ref("portal", t.portalLink, "btn")}</div>`);
    $("#idea").value = D.amendments[0].id;
    $$(".fields select").forEach(s => s.onchange = () => compose());
    $("#draft").oninput = () => { edited = true; };
    $("#regenerate").onclick = () => compose(true);
    $("#copy-message").onclick = () => copy($("#draft").value, t.copied, $("#draft"));
    compose();
  }

  function sources() {
    const t = D.method;
    const { source, url, generated } = geo.meta;
    const date = new Date(generated + "T00:00:00").toLocaleDateString("en-US", { dateStyle: "medium" });
    html("sources", `${heading("sources")}<p class="intro">${t.disclosure}</p>
      <div class="notes"><div><h3>${t.title}</h3>${paragraphs(t.notes)}
        <a href="#amend" id="assumptions">${D.package.detail}</a></div>
        <div><h3>${t.caveatTitle}</h3>${paragraphs(t.caveats)}</div></div>
      <h3>${t.sourceTitle}</h3>
      ${t.groups.map(([name, keys]) => `<div class="sources-row"><strong>${name}</strong><div>${keys.map(key => ref(key)).join("")}</div></div>`).join("")}
      <div class="sources-row"><strong>${t.mapTitle}</strong>
        <div>${external(url, source)}<p>${t.mapMethod.replace("{date}", date)}</p></div></div>`);
    $("#assumptions").onclick = e => {
      e.preventDefault();
      const method = $(".est-method");
      method.open = true;
      $("summary", method).focus({ preventScroll: true });
      method.scrollIntoView();
    };
    html("footer", `<a href="../index.html">${ui.back}</a><span>${ui.updated} ${D.updated}</span><a href="#main">${ui.top}</a>`);
  }

  const initialSection = restore();
  if (!initialSection) applyPreset(defaultPreset, true);
  hero();
  swingList();
  setupCount();
  setupAmendments();
  routes();
  action();
  sources();
  refresh(false);
  navigation();
  const scrollToSection = id => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  if (initialSection) scrollToSection(initialSection);
  else if (location.hash) scrollToSection(location.hash.slice(1));
  addEventListener("hashchange", () => {
    const id = restore();
    if (id) { refresh(false); scrollToSection(id); }
  });
})();
