(function () {
  const reports = (window.REPORTS || []).slice();
  const FILTERS = ["전체", "국내", "해외", "산업", "매크로"];
  let active = "전체";
  let query = "";

  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");
  const filterBox = document.getElementById("filters");
  const search = document.getElementById("search");
  document.getElementById("year").textContent = new Date().getFullYear();

  // 날짜가 있는 항목은 최신순, 없는 항목은 입력 순서대로 뒤에
  reports.forEach((r, i) => (r._i = i));
  reports.sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return a._i - b._i;
  });

  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  FILTERS.forEach((f) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = f;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", f === active);
    b.addEventListener("click", () => {
      active = f;
      filterBox.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x.textContent === f));
      render();
    });
    filterBox.appendChild(b);
  });

  search.addEventListener("input", (e) => {
    query = e.target.value.trim().toLowerCase();
    render();
  });

  function card(r) {
    const op = (r.opinion || "").toLowerCase();
    const opBadge = ["buy", "neutral", "sell"].includes(op) ? `<span class="op ${op}">${esc(r.opinion)}</span>` : "";
    const fileBtn = (path, label, style, showTag = true) => {
      if (!path) return "";
      const ext = (path.split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
      const isPpt = ext === "ppt" || ext === "pptx";
      const tag = isPpt ? "PPT" : ext.toUpperCase();
      const attrs = isPpt ? "download" : 'target="_blank" rel="noopener"';
      return `<a class="btn ${style}" href="${esc(path)}" ${attrs}>${label}${tag && showTag ? ` <small>${esc(tag)}</small>` : ""}</a>`;
    };
    // PPT(검정)는 항상 왼쪽, 리포트(흰색)는 항상 오른쪽
    const reportPath = r.report || r.file || "";
    const buttons = fileBtn(r.slides, "PPT", "dark", false) + fileBtn(reportPath, "리포트", "light");
    const action = buttons || `<span class="btn disabled">준비 중</span>`;
    return `<li class="card">
      <div class="meta">
        ${opBadge}
        <span class="tag">${esc(r.market)}</span>
        ${r.sector ? `<span class="tag">${esc(r.sector)}</span>` : ""}
        ${r.date ? `<span class="date">${esc(r.date)}</span>` : ""}
      </div>
      <h3>${esc(r.title)}</h3>
      ${r.ticker ? `<p class="ticker">${esc(r.ticker)}</p>` : ""}
      <p class="summary">${esc(r.summary)}</p>
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}
      <div class="actions">${action}</div>
    </li>`;
  }

  function render() {
    const list = reports.filter((r) => {
      if (active !== "전체" && r.market !== active) return false;
      if (!query) return true;
      return [r.title, r.ticker, r.sector, r.summary, r.note].join(" ").toLowerCase().includes(query);
    });
    grid.innerHTML = list.map(card).join("");
    empty.hidden = list.length > 0;
    count.textContent = `${list.length}편`;
  }

  render();
})();
