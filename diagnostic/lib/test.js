// EJ English · 예비 중1 문법 진단 테스트 — 정답·영역·해설·채점 기준
// 이 파일은 서버(Cloudflare Functions)에서만 쓰여요. 브라우저로는 내려가지 않아요.

export const TEST_TITLE = "예비 중1 문법 진단 테스트";
export const POINTS = 4;

// 문항별: 정답, 영역, 주제, 형식, 해설(정답표 내용)
// 형식: all = 있는 대로 모두 고르기, count = 개수 세기, passage = 글 속 어법, single = 하나 고르기
export const ITEMS = [
  { n: 1, ans: 3, area: "A", topic: "동사 시제·부정문", fmt: "all", explain: "(A) like (C) were (E) go로 고쳐야 해요." },
  { n: 2, ans: 1, area: "A", topic: "시제", fmt: "single", explain: "Yesterday → met, played / Now → is reading" },
  { n: 3, ans: 2, area: "A", topic: "수 일치", fmt: "all", explain: "ⓑ names(복수) → are, ⓒ 주어 I → walk" },
  { n: 4, ans: 2, area: "A", topic: "명사·비교급 형태", fmt: "count", explain: "(B) children (D) heavier → 틀린 문장은 2개예요." },
  { n: 5, ans: 4, area: "A", topic: "비인칭 it", fmt: "all", explain: "시간·요일·거리는 비인칭 it이에요. (A)(C)는 '그것'이에요." },
  { n: 6, ans: 5, area: "A", topic: "의문문과 대답", fmt: "single", explain: "과거로 물었으니 I went to the library라고 답해야 해요." },
  { n: 7, ans: 4, area: "B", topic: "동사 + to부정사", fmt: "single", explain: "enjoy는 동명사만 목적어로 써요." },
  { n: 8, ans: 5, area: "B", topic: "동사 + 동명사", fmt: "single", explain: "want는 to부정사만 목적어로 써요." },
  { n: 9, ans: 4, area: "B", topic: "동사 + 목적어", fmt: "all", explain: "(A) hope to see (E) enjoys reading으로 고쳐야 해요." },
  { n: 10, ans: 2, area: "B", topic: "동사 + 목적어 (글)", fmt: "count", explain: "ⓒ decided to take ⓓ finished making → 틀린 것은 2개예요." },
  { n: 11, ans: 3, area: "C", topic: "to부정사 부사적 용법", fmt: "single", explain: "〈보기〉는 부사적 용법 '목적'이에요. ①② 목적어 ④ 보어 ⑤ 주어" },
  { n: 12, ans: 1, area: "C", topic: "to부정사 용법", fmt: "all", explain: "(A)(D)(F)가 목적이에요(문장 맨 앞 To get도 목적). (B) 목적어 (C) 보어 (E) 형용사적" },
  { n: 13, ans: 3, area: "D", topic: "동명사 vs 현재진행형", fmt: "single", explain: "③만 현재진행형이고, 나머지는 동명사예요." },
  { n: 14, ans: 5, area: "D", topic: "동명사 (글)", fmt: "passage", explain: "ⓐ good at playing ⓑ 동명사 주어 → makes ⓒ finished practicing ⓓ wants to join" },
  { n: 15, ans: 2, area: "E", topic: "because / because of", fmt: "single", explain: "명사구 앞에는 because of, 절(주어+동사) 앞에는 because예요." },
  { n: 16, ans: 4, area: "E", topic: "because / because of", fmt: "all", explain: "(A) because of her kind heart (C) because he didn't… / 소유격이 붙어 길어진 명사구도 because of예요." },
  { n: 17, ans: 5, area: "F", topic: "that의 쓰임", fmt: "single", explain: "⑤만 지시형용사 '저'이고, 나머지는 명사절 접속사예요." },
  { n: 18, ans: 1, area: "F", topic: "접속사 that", fmt: "all", explain: "〈보기〉는 목적어절 접속사(생략 가능)예요. (A)(C)(D)가 같아요. (B)(E) 지시대명사 (F) 지시형용사" },
  { n: 19, ans: 1, area: "F", topic: "because · when · if", fmt: "passage", explain: "이유 because / 때 When / 조건 If (조건절은 미래 일이라도 현재형)" },
  { n: 20, ans: 3, area: "G", topic: "종합 개수형", fmt: "count", explain: "(C)(D)(E)가 옳아요 → 3개. (A) playing (B) because (F) is" },
  { n: 21, ans: 3, area: "B", topic: "동사 + 목적어", fmt: "single", explain: "enjoy + 동명사, hope·decide + to부정사" },
  { n: 22, ans: 4, area: "C", topic: "to부정사 용법", fmt: "single", explain: "④만 부사적 용법(목적)이고, 나머지는 명사적 용법이에요." },
  { n: 23, ans: 2, area: "E", topic: "because of", fmt: "single", explain: "the heavy rain은 명사구라서 because of를 써요." },
  { n: 24, ans: 1, area: "F", topic: "접속사 that 배열", fmt: "single", explain: "I think that she is very kind. → 세 번째 단어는 that이에요." },
  { n: 25, ans: 5, area: "G", topic: "종합 글 속 어법", fmt: "all", explain: "ⓑ 동명사 주어 → is ⓒ finished learning ⓓ 절 앞 → because" },
];

export const PARTS = [
  { id: "A", name: "Part A · 초등 기초", from: 1, to: 6, color: "#2F6FE4", bg: "#E5EEFD",
    diag: "2문항 이상 틀리면 초등 기초에 구멍이 있습니다." },
  { id: "B", name: "Part B · 중1 핵심 문법", from: 7, to: 20, color: "#12A07A", bg: "#DDF4EC",
    diag: "Part A보다 크게 낮으면 중1 문법이 아직 준비되지 않았거나 중학교 시험 형식(모두 고르기·개수·글 속 어법)이 낯선 것입니다." },
  { id: "C", name: "Part C · 실전 종합", from: 21, to: 25, color: "#EE7B2C", bg: "#FDEBDD",
    diag: "여러 문법이 섞인 문항입니다. 여기서 틀리면 개념을 알아도 실전 적용이 약한 것입니다." },
];

export const AREAS = [
  { id: "A", name: "초등 기초", color: "#2F6FE4",
    rx: "문장의 뼈대(동사·시제·수 일치)부터 최우선 보완",
    good: "초등 문법(동사·시제·명사·대명사) 완벽",
    week: { t: "기초 문장", li: ["be동사·일반동사 시제와 수 일치", "복수형·비교급 형태 변화 정리"] } },
  { id: "B", name: "동사+목적어", color: "#12A07A",
    rx: "동사별 to부정사·동명사 짝 암기",
    good: "동사별 to부정사·동명사 목적어 구별 완벽",
    week: { t: "동사+목적어", li: ["want·hope·decide + to부정사", "enjoy·finish·give up + 동명사 짝 암기"] } },
  { id: "C", name: "to부정사 용법", color: "#EE7B2C",
    rx: "해석보다 to부정사 앞 단어와 위치로 판단하는 연습",
    good: "to부정사 명사적·형용사적·부사적 용법 구별 정확",
    week: { t: "to부정사", li: ["명사적·형용사적·부사적 용법 위치로 구별", "〈보기〉와 같은 용법 고르기 20문항"] } },
  { id: "D", name: "동명사", color: "#8A4FD8",
    rx: "동명사 주어 수 일치, 전치사 뒤 -ing 정리",
    good: "동명사 주어·전치사 뒤 -ing 정확",
    week: { t: "동명사", li: ["동명사 주어는 단수 취급 (is · makes)", "전치사 뒤 -ing, 현재진행형과 구별"] } },
  { id: "E", name: "because", fullName: "because / because of", color: "#E0533D",
    rx: "뒤에 동사가 있는지 확인하는 습관",
    good: "because / because of 구별 정확",
    week: { t: "because", li: ["because / because of 긴 명사구 훈련", "뒤에 동사가 있는지 먼저 찾기"] } },
  { id: "F", name: "접속사", color: "#2FB3A3",
    rx: "that의 쓰임 구별, when·if 의미 정리",
    good: "명사절 that, 부사절 when·if 정확히 구별",
    week: { t: "접속사", li: ["that 쓰임 구별 (접속사·지시대명사·지시형용사)", "when·if 부사절, 조건절은 현재형"] } },
  { id: "G", name: "종합", color: "#E9A825",
    rx: "문장마다 O/X 표시하는 꼼꼼함 훈련",
    good: "여러 문법이 섞인 종합 문항도 꼼꼼하게 해결",
    week: { t: "종합", li: ["여러 문법이 섞인 문장 O/X 판단", "글 속 어법 찾기 훈련"] } },
];

export const LEVELS = [
  { n: 4, name: "Excellent", min: 92, range: "92~100", verdict: "중1 문법까지 탄탄",
    guide: "중학교 첫 시험을 자신 있게 볼 수 있습니다. 중2 문법으로 앞서 나가도 좋습니다." },
  { n: 3, name: "Good", min: 72, range: "72~88", verdict: "기초 탄탄, 중1 문법 일부 보완",
    guide: "틀린 영역만 겨울방학에 정리하면 첫 중간고사가 편해집니다." },
  { n: 2, name: "Developing", min: 52, range: "52~68", verdict: "중1 문법 준비 필요",
    guide: "중학교 시험에 꼭 나오는 to부정사·동명사·접속사를 입학 전에 잡아야 합니다." },
  { n: 1, name: "Foundation", min: 0, range: "0~48", verdict: "초등 기초부터 다시",
    guide: "동사와 시제부터 차근차근 다시 잡는 것이 가장 빠릅니다." },
];

export const levelOf = (score) => LEVELS.find((l) => score >= l.min);

// answers: 길이 25 배열, 1~5 = 고른 번호, 0 = 비움
export function grade(answers) {
  const items = ITEMS.map((it, i) => {
    const chosen = answers[i] || 0;
    const ok = chosen === it.ans;
    const area = AREAS.find((a) => a.id === it.area);
    const base = { n: it.n, ok, area: it.area, fmt: it.fmt };
    if (ok) return base;
    return { ...base, chosen, answer: it.ans, topic: it.topic, explain: it.explain, rx: area.rx };
  });
  const total = items.filter((x) => x.ok).length * POINTS;
  const parts = PARTS.map((p) => {
    const its = items.filter((x) => x.n >= p.from && x.n <= p.to);
    const got = its.filter((x) => x.ok).length;
    return { id: p.id, name: p.name, color: p.color, bg: p.bg, diag: p.diag,
      got, max: its.length, score: got * POINTS, maxScore: its.length * POINTS };
  });
  const areas = AREAS.map((a) => {
    const its = items.filter((x) => x.area === a.id);
    const got = its.filter((x) => x.ok).length;
    return { ...a, got, max: its.length, pct: Math.round((got / its.length) * 100),
      nums: its.map((x) => x.n) };
  });
  return { total, level: levelOf(total), parts, areas, items };
}
