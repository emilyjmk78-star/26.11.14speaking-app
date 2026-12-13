// EJ English 진단 리포트 그리기 (학부모 화면·관리자 화면이 함께 써요)
(function () {
  const LOGO = '<svg viewBox="0 0 400 400" aria-hidden="true"><defs><clipPath id="lc"><circle cx="200" cy="210" r="140"/></clipPath></defs><polygon points="246,160 276,160 300,66 274,58" fill="#E3A33C"/><line x1="277" y1="44" x2="272" y2="20" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/><line x1="293" y1="42" x2="296" y2="18" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/><circle cx="272" cy="19" r="6.5" fill="#6B4423"/><circle cx="296" cy="17" r="6.5" fill="#6B4423"/><ellipse cx="300" cy="58" rx="34" ry="19" fill="#E3A33C" transform="rotate(18 300 58)"/><ellipse cx="326" cy="70" rx="12" ry="11" fill="#F0C27A"/><circle cx="296" cy="52" r="4.5" fill="#1B3A6B"/><circle cx="200" cy="210" r="140" fill="#1B3A6B"/><g clip-path="url(#lc)"><rect x="40" y="282" width="320" height="90" fill="#E3A33C"/><path d="M70,296 l30,-6 l14,20 l-10,22 l-32,2 l-10,-18z M190,300 l30,-8 l20,18 l-8,26 l-34,0 l-12,-18z M312,300 l28,6 l2,24 l-28,8 l-10,-20z" fill="#B87A35"/></g><text x="200" y="250" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="128" fill="#fff">EJ</text></svg>';
  const BRAND = `<div class="brand">${LOGO}<div><b>E<small>mily</small> J<small>ung</small></b><span>PREMIER PRIVATE ENGLISH</span></div></div>`;
  const STRIPE = '<div class="stripe" aria-hidden="true">' + ["A", "B", "C", "D", "E", "F", "G"].map((k) => `<i style="background:var(--${k})"></i>`).join("") + "</div>";
  const CIRCLED = ["", "①", "②", "③", "④", "⑤"];
  const LEVEL_COLOR = { 1: ["#9AA3BC", "#fff"], 2: ["var(--G)", "#3a2a00"], 3: ["var(--B)", "#fff"], 4: ["var(--A)", "#fff"] };
  const TRAP = { all: "'있는 대로 모두 고르기'", count: "'개수 세기'", passage: "'글 속 어법'" };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const kstDate = (iso) => new Date(iso).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" });

  // ---- 결과로 문장 만들기 ----
  function narrative(r) {
    const [A, B, C] = r.parts;
    const pct = (p) => (p.got / p.max) * 100;
    const wrong = r.items.filter((x) => !x.ok);
    const weak = r.areas.filter((a) => a.pct < 80).sort((a, b) => a.pct - b.pct);
    const trapWrong = wrong.filter((x) => TRAP[x.fmt]);

    // 한 줄 요약
    let lead;
    if (!wrong.length) lead = "<b>25문항 모두 정답</b>이에요! 초등 기초부터 중학교 1학년 핵심 문법, 중학교 시험 형식까지 모두 준비되어 있어요.";
    else {
      const a = A.got === A.max ? "<b>초등 기초 문법은 완벽</b>하고" : A.got >= A.max - 1 ? "<b>초등 기초 문법은 탄탄</b>하고" : "<b>초등 기초 문법(동사·시제·수 일치)</b>부터 다시 점검이 필요하고";
      const bp = pct(B);
      const b = bp >= 90 ? "중학교 1학년 핵심 문법도 거의 완벽해요." : bp >= 70 ? "중학교 1학년 핵심 문법도 대부분 잡혀 있어요." : bp >= 50 ? "중학교 1학년 핵심 문법은 절반 정도 준비되어 있어요." : "중학교 1학년 핵심 문법은 입학 전에 새로 잡아야 해요.";
      const c = weak.length
        ? ` 다만 ${weak.slice(0, 3).map((w) => `<b>${esc(w.fullName || w.name)}</b>`).join("·")} 영역에서 점수를 잃었어요.`
        : ` 다만 ${wrong.length}문항에서 아쉽게 점수를 놓쳤어요.`;
      lead = a + ", " + b + c;
    }

    // 핵심 진단
    let head, body;
    if (!wrong.length) {
      head = "중학교 첫 시험을 자신 있게 볼 수 있어요.";
      body = r.level.guide;
    } else if (A.max - A.got >= 2) {
      head = "초등 기초에 구멍이 있어요. 문장의 뼈대부터 잡아야 해요.";
      body = `Part A(초등 기초)에서 ${A.max - A.got}문항을 틀렸어요. ${A.name.replace("Part A · ", "")} 문법은 중학교 문법 전체의 바탕이라, 동사·시제·수 일치부터 차근차근 다시 잡는 것이 가장 빨라요.`;
    } else if (r.level.n >= 3 && trapWrong.length >= 2 && trapWrong.length / wrong.length >= 0.6) {
      const kinds = [...new Set(trapWrong.map((x) => TRAP[x.fmt]))].join("나 ");
      head = "문법은 알고 있지만, 시험 함정에서 점수가 새고 있어요.";
      body = `틀린 ${wrong.length}문항 중 ${trapWrong.length === wrong.length ? "모두" : trapWrong.length + "문항이"} ${kinds}처럼 하나만 놓쳐도 틀리는 중학교 시험 형식이었어요. 개념보다 꼼꼼하게 확인하는 습관을 잡으면 점수가 바로 올라갈 수 있는 학생이에요.`;
    } else if (pct(A) - pct(B) >= 25) {
      head = "중학교 1학년 문법이 아직 준비되지 않았어요.";
      body = `Part A는 ${Math.round(pct(A))}%인데 Part B는 ${Math.round(pct(B))}%예요. ${B.diag}`;
    } else if (C.max - C.got >= 2 && pct(B) >= 70) {
      head = "개념은 알지만 실전 적용이 약해요.";
      body = `Part B는 잘 풀었는데 여러 문법이 섞인 Part C에서 ${C.max - C.got}문항을 틀렸어요. 문장마다 어떤 문법이 쓰였는지 표시하며 푸는 연습이 필요해요.`;
    } else {
      head = `${r.level.verdict}.`;
      body = r.level.guide;
    }

    // 잘한 점 · 보완할 점
    let good = r.areas.filter((a) => a.pct === 100).map((a) => a.good);
    if (!good.length) good = r.areas.filter((a) => a.pct >= 80).map((a) => a.good.replace(/ 완벽$/, " 대부분 정확"));
    if (!good.length) {
      const best = [...r.areas].sort((a, b) => b.pct - a.pct)[0];
      good = [`가장 강한 영역: ${best.fullName || best.name} (${best.pct}%)`, "40분 동안 25문항을 끝까지 풀어 냈어요"];
    }
    let fix = weak.map((a) => `${a.fullName || a.name}: ${a.rx}`);
    if (trapWrong.length >= 2) fix.push("'모두 고르기'·'개수' 형식에서 끝까지 확인하기");
    const fixTitle = fix.length ? "이것부터 채워 주세요" : "다음 단계로 추천해요";
    if (!fix.length) fix = wrong.length ? ["틀린 문항의 해설을 한 번 더 읽고 같은 유형 다시 풀기", "중2 문법 선행 (현재완료·수동태)"] : ["중2 문법 선행 (현재완료·수동태·관계대명사)", "서술형·영작 조건 맞춰 쓰기"];

    // 4주 로드맵
    const weeks = weak.filter((a) => a.id !== "G").slice(0, 2).map((a) => ({ c: a.color, t: a.week.t, li: a.week.li }));
    const extra = r.level.n >= 4
      ? [{ c: "var(--B)", t: "중1 심화", li: ["서술형 문장 쓰기", "영작 조건 맞추기 훈련"] }, { c: "var(--D)", t: "중2 선행", li: ["현재완료·수동태 맛보기", "관계대명사 who·which"] }]
      : [{ c: "var(--B)", t: "중1 총정리", li: ["to부정사·동명사·접속사 핵심 정리", "틀린 문항 같은 유형 다시 풀기"] }, { c: "var(--D)", t: "서술형 대비", li: ["문법 조건에 맞게 문장 쓰기", "배열·영작 문항 훈련"] }];
    while (weeks.length < 2) weeks.push(extra[weeks.length]);
    weeks.push({ c: "var(--G)", t: "시험 형식", li: ["모두 고르기·개수·글 속 어법 집중", "O/X 표시 습관 만들기"] });
    weeks.push({ c: "var(--A)", t: "실전", li: ["학교별 기출 형식 모의고사 2회", "오답 영역 최종 점검"] });
    const goal = r.level.n >= 3 ? "중1 첫 중간고사 문법 만점." : "중학교 입학 전 중1 핵심 문법 완성.";
    const goalSub = r.level.n >= 3 ? "아는 문법을 시험 형식에서도 놓치지 않게 만들어요." : "중학교 시험에 꼭 나오는 문법을 입학 전에 먼저 잡아요.";

    return { lead, head, body, good, fix, fixTitle, weeks, goal, goalSub };
  }

  function render(el, r, opt = {}) {
    const kakaoUrl = (window.EJ_CONFIG && window.EJ_CONFIG.kakaoUrl) || "";
    const n = narrative(r);
    const lv = r.level, [lbg, lfg] = LEVEL_COLOR[lv.n];
    const wrong = r.items.filter((x) => !x.ok);
    const marker = Math.min(96, Math.max(4, r.total));

    el.innerHTML = `
<header class="hero"><div class="wrap">
  <div class="top">${BRAND}<div class="tag">Pre-Middle School Grammar Diagnostic Report</div></div>
  <h1>예비 중1 문법 진단 결과 리포트</h1>
  <p class="sub">초등 기초 문법 + 중학교 1학년 핵심 문법 · 중학교 내신 시험 형식 25문항</p>
  ${STRIPE}
  <div class="info">
    <div><span>학생</span><b>${esc(r.name)}</b></div>
    <div><span>학년</span><b>${esc(r.grade)}</b></div>
    <div><span>검사일</span><b>${kstDate(r.submittedAt)}</b></div>
    <div><span>검사 구성</span><b>객관식 25문항 · 40분</b></div>
  </div>
</div></header>
<main class="wrap">
${opt.toolbar ? `<div class="toolbar noprint">${opt.toolbar}</div>` : ""}
<section>
  <div class="sh"><span class="sn">01</span><h2>종합 결과</h2></div>
  <div class="sum">
    <div class="donut" role="img" aria-label="총점 ${r.total}점 / 100점">
      <svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="15.9" fill="none" stroke="var(--line)" stroke-width="4.2"/><circle class="ring" cx="21" cy="21" r="15.9" fill="none" stroke="url(#gr)" stroke-width="4.2" stroke-linecap="round" stroke-dasharray="0 100" style="transition:stroke-dasharray 1s"/><defs><linearGradient id="gr"><stop offset="0" stop-color="#2F6FE4"/><stop offset="1" stop-color="#12A07A"/></linearGradient></defs></svg>
      <div class="c"><b>${r.total}</b><span>/ 100점</span></div>
    </div>
    <div class="lvl">
      <span class="badge" style="background:${lbg};color:${lfg}">Level ${lv.n} · ${lv.name}</span>
      <p class="lead">${n.lead}</p>
      <div class="gpos"><i style="left:${marker}%">▼ ${r.total}</i></div>
      <div class="gauge"><span style="background:#9AA3BC">Level 1 · 0~48</span><span style="background:var(--G);color:#3a2a00">Level 2 · 52~68</span><span style="background:var(--B)">Level 3 · 72~88</span><span style="background:var(--A)">L4 · 92+</span></div>
    </div>
  </div>
  <div class="parts">
    ${r.parts.map((p) => `<div class="pt" style="background:${p.bg}"><span class="n">${esc(p.name)}</span><span class="v" style="color:${p.color}">${p.score} <small style="font-size:14px">/ ${p.maxScore}</small></span><div class="bar"><i style="width:${Math.round((p.got / p.max) * 100)}%;background:${p.color}"></i></div><span class="small muted">${p.got === p.max ? `${p.max}문항 모두 정답` : `${p.max}문항 중 ${p.got}문항 정답`}</span></div>`).join("")}
  </div>
  <div class="note"><span class="ic">!</span><p><b>핵심 진단: ${n.head}</b> ${n.body}</p></div>
</section>

<section>
  <div class="sh"><span class="sn">02</span><h2>영역별 성취도</h2></div>
  <div class="two">
    <svg class="radar" id="radar" viewBox="0 0 360 340" role="img" aria-label="7개 영역 성취도 레이더 차트">${radar(r.areas)}</svg>
    <div class="rows">${r.areas.map((a) => `<div class="rw"><b style="color:${a.color}">${esc(a.fullName || a.name)}</b><div class="tr"><i data-w="${a.pct}" style="width:0;background:${a.color}"></i></div><em>${a.pct}%</em></div>`).join("")}</div>
  </div>
  <p class="small muted">영역별 성취도 = 그 영역에서 맞힌 문항 수 ÷ 그 영역 문항 수. 80% 미만인 영역은 보완이 필요한 영역이에요.</p>
</section>

<section>
  <div class="sh"><span class="sn">03</span><h2>문항별 정오표</h2></div>
  <div class="grid">${r.items.map((x) => `<div class="q ${x.ok ? "o" : "x"}">${x.n}<small>${x.ok ? "○" : "✕"}</small></div>`).join("")}</div>
  <div class="lg"><span><i style="background:var(--good)"></i>정답</span><span><i style="background:var(--warn)"></i>오답</span></div>
</section>

<section>
  <div class="sh"><span class="sn">04</span><h2>오답 분석</h2></div>
  ${wrong.length ? `<div class="wrong">${wrong.map((x) => {
      const a = r.areas.find((y) => y.id === x.area);
      const dark = a.id === "G";
      return `<div class="wc"><div class="h" style="background:${a.color}${dark ? ";color:#3a2a00" : ""}"><span>${x.n}번 · ${esc(x.topic)}</span><span>-4</span></div><div class="b">
      <p class="meta">고른 답 <b>${x.chosen ? CIRCLED[x.chosen] : "비움"}</b> · 정답 <b>${CIRCLED[x.answer]}</b></p>
      <p><span class="pill pw">놓친 부분</span>${esc(x.explain)}</p>
      <p><span class="pill pg">처방</span>${esc(x.rx)}</p></div></div>`;
    }).join("")}</div>` : `<p class="good-all">틀린 문항이 없어요. 25문항 모두 정답이에요!</p>`}
  <div class="sw">
    <div class="g"><h3>이렇게 잘하고 있어요</h3><ul>${n.good.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
    <div class="w"><h3>${n.fixTitle}</h3><ul>${n.fix.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
  </div>
</section>

<section>
  <div class="sh"><span class="sn">05</span><h2>겨울방학 4주 학습 로드맵</h2></div>
  <p class="lead">목표: <b>${n.goal}</b> ${n.goalSub}</p>
  <div class="road">${n.weeks.map((w, i) => `<div class="st"><div class="d" style="background:${w.c}">${i + 1}</div><div class="ln"></div><h3>${i + 1}주 · ${esc(w.t)}</h3><ul>${w.li.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div>
</section>

<section class="cta">
  <div class="sh"><span class="sn">06</span><h2>결과 상담 안내</h2></div>
  <p><b>${esc(r.name)}</b> 학생의 결과를 바탕으로 겨울방학 학습 계획을 1:1로 상담해 드려요. 카카오톡 채널 <b>EJ English</b>로 "진단 결과 상담"이라고 메시지를 보내 주세요.</p>
  ${kakaoUrl ? `<a class="kakao noprint" href="${esc(kakaoUrl)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#3A1D1D" d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-1 3.6c-.1.3.3.6.6.4l4.3-2.9c.5.1.9.1 1.4.1 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg>카카오톡 채널 EJ English 상담하기</a>` : `<p class="howto">카카오톡 › 친구 검색에서 <b>EJ English</b> 채널을 찾아 주세요.</p>`}
  <p class="howto">이 화면은 같은 코드로 다시 들어오면 언제든 다시 볼 수 있어요.</p>
</section>

<section class="small muted">
  <div class="sh"><span class="sn">07</span><h2 style="color:var(--ink)">검사 안내</h2></div>
  <p>이 테스트는 초등 기초 문법(Part A)과 중학교 1학년 교과서에 공통으로 나오는 핵심 문법(Part B)을 분당 지역 중학교 내신 시험 형식으로 출제했어요. 25문항 모두 객관식이며 문항당 4점, 100점 만점이에요. Part A는 1~6번, Part B는 7~20번, Part C는 21~25번이에요.</p>
  <p>EJ English · PREMIER PRIVATE English Class</p>
</section>
</main>`;

    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.querySelectorAll(".ring").forEach((c) => c.setAttribute("stroke-dasharray", `${r.total} 100`));
      el.querySelectorAll(".tr i").forEach((e) => (e.style.width = e.dataset.w + "%"));
    }));
  }

  function radar(areas) {
    const cx = 180, cy = 170, R = 106, n = areas.length;
    const pt = (i, r) => { const t = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; };
    let s = "";
    [0.25, 0.5, 0.75, 1].forEach((f) => { s += `<polygon points="${areas.map((_, i) => pt(i, R * f).join(",")).join(" ")}" fill="none" stroke="var(--line)"/>`; });
    areas.forEach((a, i) => {
      const [x, y] = pt(i, R);
      s += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/>`;
      const [lx, ly] = pt(i, R + 26);
      s += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="12" font-weight="700" fill="${a.color}">${esc(a.name)}</text>`;
    });
    const v = (a) => R * Math.max(a.pct, 4) / 100;
    s += `<polygon points="${areas.map((a, i) => pt(i, v(a)).join(",")).join(" ")}" fill="rgba(47,111,228,.2)" stroke="#2F6FE4" stroke-width="2.5"/>`;
    areas.forEach((a, i) => { const [x, y] = pt(i, v(a)); s += `<circle cx="${x}" cy="${y}" r="5" fill="${a.color}" stroke="#fff" stroke-width="2"/>`; });
    return s;
  }

  window.EJReport = { render, esc, BRAND, STRIPE };
})();
