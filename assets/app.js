(function () {
  "use strict";
  const PER_PAGE = 10;
  const FILTERS = ["전체", "국내", "해외", "산업", "매크로"];
  const MM = "/market-monitor/"; // 마켓 모니터 주소 (같은 도메인)
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ── 테마: 마켓 모니터와 같은 키 "dk.theme" 를 써서 두 사이트가 같은 테마를 유지 ── */
  document.querySelectorAll(".theme button").forEach((b) =>
    b.addEventListener("click", () => {
      document.documentElement.dataset.theme = b.dataset.t;
      try { localStorage.setItem("dk.theme", b.dataset.t); } catch (e) { /* 저장 불가 */ }
    }));
  $("year").textContent = new Date().getFullYear();

  /* ── 리포트 ── */
  const reports = (window.REPORTS || []).slice();
  reports.forEach((r, i) => (r._i = i));
  // 날짜가 있는 항목은 최신순, 같은 달이면 입력 순서, 날짜 없는 항목은 뒤로
  reports.sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) return b.date.localeCompare(a.date);
    if (a.date && !b.date) return -1;
    if (!a.date && b.date) return 1;
    return a._i - b._i;
  });
  const newest = reports[0];
  $("last-date").textContent = (newest && newest.date) || "–";
  $("count").textContent = reports.length;

  let active = "전체";
  let query = "";
  let page = 1;

  const filterBox = $("filters");
  function drawFilters() {
    filterBox.innerHTML = FILTERS.map((f) => {
      const n = f === "전체" ? reports.length : reports.filter((r) => r.market === f).length;
      return `<button type="button" data-f="${f}" aria-pressed="${f === active}">${f} <span class="n">(${n})</span></button>`;
    }).join("");
  }
  filterBox.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    active = b.dataset.f; page = 1;
    drawFilters(); render();
  });
  $("search").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); page = 1; render(); });

  function fileBtn(path, label, cls) {
    if (!path) return "";
    const ext = (path.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
    const attrs = ext === "ppt" || ext === "pptx" ? "download" : 'target="_blank" rel="noopener"';
    return `<a class="btn ${cls}" href="${esc(path)}" ${attrs}>${label}</a>`;
  }

  const DOC = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/></svg>';
  const SLIDE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4M8 21h8"/></svg>';
  function row(r) {
    const opCell = r.opinion
      ? `<span class="pill">${esc(r.opinion)}</span>` +
        (r.target ? `<div class="tp">${esc(r.target)}${r.targetYear ? ` <i>${esc(r.targetYear)}</i>` : ""}</div>` : "")
      : `<span class="dash">—</span>`;
    const files = fileBtn(r.report || r.file, DOC + "리포트", "") + fileBtn(r.slides, SLIDE + "PPT", "");
    return `<article class="rrow">
      <div class="r-date"><span class="num">${esc(r.date || "")}</span>${r === newest ? '<span class="new">NEW</span>' : ""}</div>
      <div class="r-main"><div class="r-title"><h3>${esc(r.title)}</h3>${r.ticker ? `<span class="code">${esc(r.ticker)}</span>` : ""}</div>
        <div class="tags"><span>${esc(r.market)}</span>${r.sector ? `<span>${esc(r.sector)}</span>` : ""}${r.note ? `<span class="note">${esc(r.note)}</span>` : ""}</div></div>
      <div class="r-op">${opCell}</div>
      <div class="r-files">${files || '<span class="btn off">준비 중</span>'}</div>
    </article>`;
  }

  function render() {
    const list = reports.filter((r) => {
      if (active !== "전체" && r.market !== active) return false;
      if (!query) return true;
      return [r.title, r.ticker, r.sector, r.summary, r.note].join(" ").toLowerCase().includes(query);
    });
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    page = Math.min(page, pages);
    $("rows").innerHTML = list.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(row).join("");
    $("empty").hidden = list.length > 0;

    const pager = $("pager");
    pager.hidden = pages < 2;
    if (pages < 2) { pager.innerHTML = ""; return; }
    let html = `<button type="button" data-p="${page - 1}" aria-label="이전 페이지" ${page === 1 ? "disabled" : ""}>‹</button>`;
    for (let i = 1; i <= pages; i++) html += `<button type="button" data-p="${i}" ${i === page ? 'aria-current="page"' : ""}>${i}</button>`;
    html += `<button type="button" data-p="${page + 1}" aria-label="다음 페이지" ${page === pages ? "disabled" : ""}>›</button>`;
    pager.innerHTML = html;
  }
  $("pager").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    page = +b.dataset.p; render();
    $("reports").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  drawFilters();
  render();

  /* ── 상단 지수 띠: 마켓 모니터 데이터 ── */
  const getJSON = (url) => fetch(url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const fmt = (x, d) => (typeof x === "number" && isFinite(x) ? x.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d }) : "–");
  const chg = (p) => (typeof p === "number" && isFinite(p) ? `<span class="${p > 0 ? "up" : p < 0 ? "down" : ""}">${p > 0 ? "+" : ""}${p.toFixed(2)}%</span>` : "");
  const last = (s) => {
    if (!s || !s.v || !s.v.length) return null;
    const v = s.v, n = v.length;
    return { value: v[n - 1], pct: n > 1 ? (v[n - 1] / v[n - 2] - 1) * 100 : null };
  };

  let timer = null;
  async function drawStrip() {
    const cfg = window.MM_CONFIG || {};
    const [m, mc, live] = await Promise.all([
      getJSON(MM + "data/market.json"), getJSON(MM + "data/macro.json"),
      cfg.QUOTES_URL ? getJSON(cfg.QUOTES_URL) : Promise.resolve(null),
    ]);
    const items = [];
    const liveMap = {};
    (live && live.items || []).forEach((q) => (liveMap[q.key] = q));
    for (const k of ["KOSPI", "KOSDAQ"]) {
      if (liveMap[k]) items.push([k, liveMap[k].value, liveMap[k].chg_pct, 2]);
      else { const l = last(m && m.index && m.index[k]); if (l) items.push([k, l.value, l.pct, 2]); }
    }
    for (const [label, key, d] of [["S&P500", "S&P 500", 2], ["NASDAQ", "나스닥 종합", 2], ["USD/KRW", "원/달러", 1]]) {
      const l = last(mc && mc[key]); if (l) items.push([label, l.value, l.pct, d]);
    }
    if (!items.length) return;
    const isLive = live && live.session === "open" && Object.keys(liveMap).length;
    $("strip-in").innerHTML = items.map(([n, v, p, d]) => `<span>${n}<b>${fmt(v, d)}</b>${chg(p)}</span>`).join("") +
      (isLive ? '<span class="live">● LIVE</span>' : m && m.asof ? `<span class="asof">종가 기준 ${esc(m.asof)}</span>` : "");
    $("strip").hidden = false;
    clearTimeout(timer);
    if (cfg.QUOTES_URL) timer = setTimeout(drawStrip, (isLive ? cfg.POLL_SEC || 15 : 120) * 1000);
  }

  async function paintRegime() {
    const rg = await getJSON(MM + "data/regime.json");
    const sc = rg && rg.score;
    if (typeof sc !== "number") return;
    const [lab, cls] = sc >= 60 ? ["공격", "att"] : sc >= 40 ? ["중립", "mid"] : ["방어", "def"];
    const el = $("mm-pill");
    el.textContent = `${lab} ${Math.round(sc)}점`; el.className = "pill " + cls; el.hidden = false;
  }
  drawStrip();
  paintRegime();

  /* ── 시황: 시황 봇이 마켓 모니터에 올린 아침·저녁 시황 (data/briefs.json) ── */
  const linkify = (s) => esc(s).replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\//, "").slice(0, 40)}</a>`);
  async function drawNotes() {
    const cfg = window.MM_CONFIG || {};
    if (cfg.TELEGRAM_LINK) $("notes-sub").href = cfg.TELEGRAM_LINK;
    const d = await getJSON(MM + "data/briefs.json");
    const list = (d && d.briefs || []).slice(0, 3);
    if (!list.length) return;
    $("notes-list").innerHTML = list.map((b, i) => {
      const lines = b.text.split("\n");
      const day = (/\[(.+?)\]/.exec(lines[0]) || [])[1] || b.date;
      const body = lines.slice(1).filter((l) => l.trim() && !l.trim().startsWith("※")).slice(0, 6).join("\n");
      return `<details class="note"${i === 0 ? " open" : ""}><summary><span class="note-tag ${b.mode === "pm" ? "pm" : ""}">${esc(b.label)}</span><b>${esc(day)}</b></summary>` +
        `<p class="note-text">${linkify(body)}</p><a class="note-more" href="${MM}#kr">전체 보기 →</a></details>`;
    }).join("");
    $("notes").hidden = false;
  }
  drawNotes();
})();
