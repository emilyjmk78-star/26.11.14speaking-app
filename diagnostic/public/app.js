// EJ English 진단 테스트 — 학부모 화면
(function () {
  const N = 25;
  const GRADES = ["초등 4학년", "초등 5학년", "초등 6학년", "중학교 1학년", "기타"];
  const PARTS = [
    { name: "Part A · 초등 기초 문법", from: 1, to: 6, c: "var(--A)" },
    { name: "Part B · 중학교 1학년 핵심 문법", from: 7, to: 20, c: "var(--B)" },
    { name: "Part C · 실전 종합", from: 21, to: 25, c: "var(--C)" },
  ];
  const CIRCLED = ["", "①", "②", "③", "④", "⑤"];
  const $ = (id) => document.getElementById(id);
  const esc = window.EJReport.esc;

  const st = { code: "", name: "", grade: "", answers: Array(N).fill(0) };
  const draftKey = () => "ejdiag:" + st.code;
  const saveDraft = () => { try { localStorage.setItem(draftKey(), JSON.stringify({ name: st.name, grade: st.grade, answers: st.answers })); } catch {} };

  // 공통 머리
  const top = `${window.EJReport.BRAND}<div class="tag">Pre-Middle School Grammar Diagnostic</div>`;
  $("brand1").innerHTML = top; $("brand2").innerHTML = top;
  document.querySelector(".stripe-slot").outerHTML = window.EJReport.STRIPE;

  function show(id) {
    document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
    window.scrollTo(0, 0);
  }

  async function api(path, body) {
    const res = await fetch("/api/" + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    let data = {};
    try { data = await res.json(); } catch {}
    if (!res.ok) throw new Error(data.error || "연결에 문제가 있어요. 잠시 후 다시 시도해 주세요.");
    return data;
  }

  function modal(title, bodyHtml, buttons) {
    $("m-title").textContent = title;
    $("m-body").innerHTML = bodyHtml;
    $("m-btns").innerHTML = "";
    buttons.forEach((b) => {
      const el = document.createElement("button");
      el.className = "btn " + (b.cls || "");
      el.textContent = b.text;
      el.onclick = () => { $("modal").hidden = true; b.onClick && b.onClick(); };
      $("m-btns").appendChild(el);
    });
    $("modal").hidden = false;
    return $("m-body");
  }

  function showReport(result, notice) {
    try { localStorage.removeItem("ejdiag:" + result.code); } catch {}
    const el = $("s-report");
    show("s-report");
    window.EJReport.render(el, result, { toolbar: `<button type="button" onclick="window.print()">인쇄 · PDF 저장</button>` });
    history.replaceState(null, "", location.pathname);
    if (notice) setTimeout(() => modal("안내", `<p>${esc(notice)}</p>`, [{ text: "확인" }]), 300);
  }

  // 1. 코드
  const codeInput = $("code");
  codeInput.addEventListener("input", () => { codeInput.value = codeInput.value.replace(/\D/g, "").slice(0, 6); $("code-err").textContent = ""; });
  $("f-code").addEventListener("submit", async (e) => {
    e.preventDefault();
    const digits = codeInput.value.trim();
    if (digits.length < 4) { $("code-err").textContent = "코드 숫자 4자리를 입력해 주세요."; return; }
    const btn = e.submitter || e.target.querySelector("button");
    btn.disabled = true;
    try {
      const data = await api("start", { code: "EJ-" + digits });
      st.code = data.code;
      if (data.status === "used") return showReport(data.result, "이미 제출된 코드예요. 처음 제출한 결과를 다시 보여 드릴게요.");
      try {
        const d = JSON.parse(localStorage.getItem(draftKey()) || "null");
        if (d) { st.name = d.name || ""; st.grade = d.grade || ""; if (Array.isArray(d.answers) && d.answers.length === N) st.answers = d.answers; }
      } catch {}
      $("name").value = st.name;
      renderGrades();
      show("s-info");
    } catch (err) {
      $("code-err").textContent = err.message;
    } finally {
      btn.disabled = false;
    }
  });

  // 2. 학생 정보
  function renderGrades() {
    $("grades").innerHTML = GRADES.map((g) => `<button type="button" aria-pressed="${st.grade === g}" data-g="${g}">${g}</button>`).join("");
  }
  $("grades").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-g]");
    if (!b) return;
    st.grade = b.dataset.g; renderGrades(); $("info-err").textContent = "";
  });
  $("f-info").addEventListener("submit", (e) => {
    e.preventDefault();
    st.name = $("name").value.trim();
    if (!st.name) { $("info-err").textContent = "학생 이름을 입력해 주세요."; $("name").focus(); return; }
    if (!st.grade) { $("info-err").textContent = "학년을 골라 주세요."; return; }
    saveDraft();
    $("omr-who").textContent = `${st.name} · ${st.grade}`;
    renderOmr();
    show("s-omr");
  });

  // 3. OMR
  function renderOmr() {
    $("omr").innerHTML = PARTS.map((p) => {
      let rows = "";
      for (let n = p.from; n <= p.to; n++) {
        rows += `<div class="orow" id="q${n}" data-n="${n}"><span class="no">${n}</span>${[1, 2, 3, 4, 5].map((v) => `<button type="button" data-v="${v}" aria-label="${n}번 ${v}번 답" aria-pressed="${st.answers[n - 1] === v}">${CIRCLED[v]}</button>`).join("")}</div>`;
      }
      return `<p class="part-h"><i style="background:${p.c}"></i>${p.name} (${p.from}~${p.to}번)</p><div class="omr">${rows}</div>`;
    }).join("");
    updateCount();
  }
  $("omr").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    const row = b.closest(".orow"), n = +row.dataset.n, v = +b.dataset.v;
    st.answers[n - 1] = st.answers[n - 1] === v ? 0 : v;
    row.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.v === st.answers[n - 1]));
    if (st.answers[n - 1]) row.classList.remove("miss");
    saveDraft(); updateCount();
  });
  function updateCount() {
    const done = st.answers.filter(Boolean).length;
    $("omr-count").textContent = $("omr-count2").textContent = `${done} / ${N}`;
    $("omr-bar").style.width = (done / N) * 100 + "%";
  }
  function goTo(n) {
    const row = $("q" + n);
    row.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  $("btn-submit").addEventListener("click", () => {
    const missing = st.answers.map((v, i) => (v ? 0 : i + 1)).filter(Boolean);
    document.querySelectorAll(".orow").forEach((r) => r.classList.toggle("miss", missing.includes(+r.dataset.n)));
    if (missing.length) {
      const body = modal(
        `아직 고르지 않은 문항이 ${missing.length}개 있어요`,
        `<p class="hint" style="margin-bottom:10px">번호를 누르면 그 문항으로 이동해요. 비워 둔 문항은 오답으로 채점돼요.</p><div class="chips">${missing.map((n) => `<button type="button" data-n="${n}">${n}번</button>`).join("")}</div>`,
        [{ text: "답 고르러 가기", onClick: () => goTo(missing[0]) }, { text: "비운 채 제출", cls: "ghost", onClick: confirmSubmit }]
      );
      body.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { $("modal").hidden = true; goTo(+b.dataset.n); }));
      return;
    }
    confirmSubmit();
  });

  function confirmSubmit() {
    modal("제출할까요?", `<p><b>${esc(st.name)}</b> (${esc(st.grade)}) 학생의 답안을 제출해요.<br>제출하면 이 코드로는 <b>다시 제출할 수 없어요.</b></p>`, [
      { text: "취소", cls: "ghost" },
      { text: "제출하고 결과 보기", cls: "gold", onClick: doSubmit },
    ]);
  }

  async function doSubmit() {
    show("s-loading");
    try {
      const data = await api("submit", { code: st.code, name: st.name, grade: st.grade, answers: st.answers });
      showReport(data.result, data.status === "used" ? data.message : "");
    } catch (err) {
      show("s-omr");
      modal("제출하지 못했어요", `<p>${esc(err.message)}</p><p class="hint">입력한 답은 그대로 남아 있어요.</p>`, [{ text: "확인" }]);
    }
  }

  // 링크에 ?code=1234 가 있으면 미리 채워 줘요
  const pre = new URLSearchParams(location.search).get("code");
  if (pre) codeInput.value = pre.replace(/\D/g, "").slice(0, 6);
  show("s-code");
})();
