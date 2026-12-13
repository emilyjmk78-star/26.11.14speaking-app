// EJ English 진단 테스트 — 관리자 화면
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = window.EJReport.esc;
  const PW_KEY = "ejdiag:admin";
  const TPL_KEY = "ejdiag:dmtpl";
  const DEFAULT_TPL =
    "안녕하세요, EJ English입니다 😊\n예비 중1 문법 진단 테스트 결과 입력 링크와 코드를 보내 드려요.\n\n🔗 {링크}\n🔑 코드: {코드}\n\n시험지를 40분 동안 풀고, 링크에 들어가 코드를 입력한 뒤 답을 고르면 바로 결과 리포트가 나와요. 코드는 한 번만 제출할 수 있어요.";
  let codes = [], filter = "all";

  $("brand").innerHTML = window.EJReport.BRAND;
  $("dm-tpl").value = localStorage.getItem(TPL_KEY) || DEFAULT_TPL;
  $("dm-tpl").addEventListener("input", () => localStorage.setItem(TPL_KEY, $("dm-tpl").value));

  const pw = () => sessionStorage.getItem(PW_KEY) || "";
  const show = (id) => { document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id)); window.scrollTo(0, 0); };
  const kst = (iso) => iso ? new Date(iso).toLocaleString("ko-KR", { timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
  const levelName = { 1: "L1", 2: "L2", 3: "L3", 4: "L4" };

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 1800);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg || "복사했어요"); }
    catch { window.prompt("아래 내용을 길게 눌러 복사하세요", text); }
  }

  async function api(method, path, body) {
    const res = await fetch("/api/admin/" + path, {
      method,
      headers: { "content-type": "application/json", "X-Admin-Password": pw() },
      body: body ? JSON.stringify(body) : undefined,
    });
    let data = {};
    try { data = await res.json(); } catch {}
    if (res.status === 401) { sessionStorage.removeItem(PW_KEY); show("v-login"); }
    if (!res.ok) throw new Error(data.error || "서버에 연결하지 못했어요.");
    return data;
  }

  function modal(title, html, buttons) {
    $("m-title").textContent = title; $("m-body").innerHTML = html; $("m-btns").innerHTML = "";
    buttons.forEach((b) => {
      const el = document.createElement("button");
      el.className = "btn " + (b.cls || ""); el.textContent = b.text;
      el.onclick = () => { $("modal").hidden = true; b.onClick && b.onClick(); };
      $("m-btns").appendChild(el);
    });
    $("modal").hidden = false;
  }

  // 로그인
  $("f-login").addEventListener("submit", async (e) => {
    e.preventDefault();
    sessionStorage.setItem(PW_KEY, $("pw").value);
    $("login-err").textContent = "";
    try { await load(); show("v-list"); }
    catch (err) { $("login-err").textContent = err.message; }
  });
  $("logout").onclick = () => { sessionStorage.removeItem(PW_KEY); $("pw").value = ""; show("v-login"); };

  // 목록
  async function load() {
    const data = await api("GET", "codes");
    codes = data.codes || [];
    renderList();
  }
  function renderList() {
    const used = codes.filter((c) => c.used_at);
    const avg = used.length ? Math.round(used.reduce((s, c) => s + (c.score || 0), 0) / used.length) : 0;
    $("stats").innerHTML =
      `<div><span>전체 코드</span><b>${codes.length}</b></div><div><span>사용됨</span><b>${used.length}</b></div>` +
      `<div><span>미사용</span><b>${codes.length - used.length}</b></div><div><span>평균 점수</span><b>${used.length ? avg : "–"}</b></div>`;
    const q = $("search").value.trim().toLowerCase();
    const rows = codes.filter((c) =>
      (filter === "all" || (filter === "used") === !!c.used_at) &&
      (!q || [c.code, c.student_name, c.memo].some((v) => String(v || "").toLowerCase().includes(q))));
    $("tbody").innerHTML = rows.length ? rows.map((c) => `<tr>
      <td class="code">${esc(c.code)}</td>
      <td>${c.used_at ? '<span class="pill2 p-used">사용됨</span>' : '<span class="pill2 p-new">미사용</span>'}</td>
      <td data-k="메모">${esc(c.memo || "")}</td>
      <td data-k="만든 날">${kst(c.created_at)}</td>
      <td data-k="사용">${kst(c.used_at)}</td>
      <td data-k="학생">${c.used_at ? `<b>${esc(c.student_name)}</b> <span class="hint">${esc(c.student_grade)}</span>` : ""}</td>
      <td data-k="점수">${c.used_at ? `<b>${c.score}</b>점 <span class="hint">${levelName[c.level] || ""}</span>` : ""}</td>
      <td class="actions"><div class="act">
        ${c.used_at ? `<button type="button" data-act="report" data-code="${esc(c.code)}">리포트</button>` : `<button type="button" data-act="dm" data-code="${esc(c.code)}">DM 문구 복사</button>`}
        <button type="button" class="del" data-act="del" data-code="${esc(c.code)}">삭제</button>
      </div></td></tr>`).join("") : `<tr><td colspan="8" class="hint">해당하는 코드가 없어요.</td></tr>`;
  }
  $("search").addEventListener("input", renderList);
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filter = b.dataset.f;
    $("filters").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderList();
  });
  $("reload").onclick = () => load().then(() => toast("새로고침했어요")).catch((e) => toast(e.message));

  const link = () => location.origin + "/";
  const dmText = (code) => $("dm-tpl").value.replaceAll("{링크}", link()).replaceAll("{코드}", code);

  $("tbody").addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-act]"); if (!b) return;
    const code = b.dataset.code;
    if (b.dataset.act === "dm") return copy(dmText(code), "DM 문구를 복사했어요");
    if (b.dataset.act === "report") return openReport(code);
    if (b.dataset.act === "del") {
      const c = codes.find((x) => x.code === code);
      modal("코드를 삭제할까요?", `<p><b>${esc(code)}</b>${c && c.used_at ? ` (${esc(c.student_name)} 학생 결과 포함)` : ""}를 지워요. 되돌릴 수 없어요.</p>`, [
        { text: "취소", cls: "ghost" },
        { text: "삭제", onClick: async () => { try { await api("DELETE", "codes/" + encodeURIComponent(code)); await load(); toast("삭제했어요"); } catch (err) { toast(err.message); } } },
      ]);
    }
  });

  // 코드 만들기
  let lastNew = [];
  $("f-gen").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = e.submitter; if (btn) btn.disabled = true;
    try {
      const data = await api("POST", "codes", { count: +$("g-count").value, memo: $("g-memo").value });
      lastNew = data.created || [];
      $("newlist").textContent = lastNew.join("  ");
      $("newcodes").hidden = !lastNew.length;
      await load();
      toast(`${lastNew.length}개 만들었어요`);
    } catch (err) { toast(err.message); }
    finally { if (btn) btn.disabled = false; }
  });
  $("copy-new").onclick = () => copy(lastNew.join("\n"));

  // CSV
  $("csv").onclick = () => {
    const head = ["코드", "상태", "메모", "만든 시각", "사용 시각", "학생 이름", "학년", "점수", "레벨"];
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [head.join(",")].concat(codes.map((c) => [c.code, c.used_at ? "사용됨" : "미사용", c.memo, kst(c.created_at), kst(c.used_at), c.student_name, c.student_grade, c.score, c.level ? "Level " + c.level : ""].map(q).join(",")));
    const blob = new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "EJ_진단테스트_코드목록.csv"; a.click();
  };

  // 리포트
  async function openReport(code) {
    try {
      const { result } = await api("GET", "result/" + encodeURIComponent(code));
      show("v-report");
      window.EJReport.render($("v-report"), result, {
        toolbar: `<button type="button" id="back">← 목록으로</button><button type="button" onclick="window.print()">인쇄 · PDF 저장</button>`,
      });
      $("back").onclick = () => show("v-list");
    } catch (err) { toast(err.message); }
  }

  if (pw()) load().then(() => show("v-list")).catch(() => show("v-login"));
})();
