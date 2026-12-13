// EJ English 진단 테스트 API (Cloudflare Pages Functions + D1)
//
// 학부모용
//   POST /api/start   { code }                          → 코드 확인 (ready | used + 결과)
//   POST /api/submit  { code, name, grade, answers[25] } → 채점·저장 후 결과
// 관리자용 (헤더 X-Admin-Password)
//   GET    /api/admin/codes             → 코드 목록
//   POST   /api/admin/codes { count, memo } → 코드 여러 개 만들기
//   DELETE /api/admin/codes/EJ-1234     → 코드 삭제
//   GET    /api/admin/result/EJ-1234    → 학생 리포트 데이터

import { grade, ITEMS } from "../../lib/test.js";

const CODE_PREFIX = "EJ-";
const CODE_DIGITS = 4; // EJ-4827. 더 안전하게 하려면 5로 바꾸세요.
const GRADES = ["초등 4학년", "초등 5학년", "초등 6학년", "중학교 1학년", "기타"];
const FAIL_LIMIT = 10; // 15분 안에 틀린 코드를 10번 넣으면 잠시 막아요
const FAIL_WINDOW_MS = 15 * 60 * 1000;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
const err = (status, message) => json({ error: message }, status);

function normalizeCode(raw) {
  const s = String(raw || "").toUpperCase().replace(/\s+/g, "");
  const digits = s.startsWith(CODE_PREFIX) ? s.slice(CODE_PREFIX.length) : s.replace(/^EJ/, "");
  return /^[0-9]{4,6}$/.test(digits) ? CODE_PREFIX + digits : null;
}

const ip = (req) => req.headers.get("CF-Connecting-IP") || "local";

async function tooManyFails(db, key) {
  const since = Date.now() - FAIL_WINDOW_MS;
  const row = await db.prepare("SELECT COUNT(*) AS n FROM attempts WHERE key = ? AND ts > ?").bind(key, since).first();
  return (row?.n || 0) >= FAIL_LIMIT;
}
async function recordFail(db, key) {
  await db.batch([
    db.prepare("INSERT INTO attempts (key, ts) VALUES (?, ?)").bind(key, Date.now()),
    db.prepare("DELETE FROM attempts WHERE ts < ?").bind(Date.now() - 24 * 3600 * 1000),
  ]);
}

function resultOf(row) {
  const answers = JSON.parse(row.answers || "[]");
  return {
    code: row.code,
    name: row.student_name,
    grade: row.student_grade,
    submittedAt: row.used_at,
    answers,
    ...grade(answers),
  };
}

async function readJson(request) {
  try { return await request.json(); } catch { return {}; }
}

// ---------- 학부모용 ----------
async function start(db, request) {
  const body = await readJson(request);
  const key = "code:" + ip(request);
  if (await tooManyFails(db, key)) return err(429, "코드를 여러 번 잘못 입력했어요. 15분 뒤에 다시 시도해 주세요.");
  const code = normalizeCode(body.code);
  const row = code && (await db.prepare("SELECT * FROM codes WHERE code = ?").bind(code).first());
  if (!row) {
    await recordFail(db, key);
    return err(404, "등록되지 않은 코드예요. DM으로 받은 코드를 다시 확인해 주세요.");
  }
  if (row.used_at) return json({ status: "used", code, result: resultOf(row) });
  return json({ status: "ready", code });
}

async function submit(db, request) {
  const body = await readJson(request);
  const key = "code:" + ip(request);
  if (await tooManyFails(db, key)) return err(429, "코드를 여러 번 잘못 입력했어요. 15분 뒤에 다시 시도해 주세요.");
  const code = normalizeCode(body.code);
  const name = String(body.name || "").trim().slice(0, 20);
  const gr = String(body.grade || "");
  const answers = Array.isArray(body.answers) ? body.answers.map((v) => Number(v) || 0) : [];
  if (!code) return err(400, "코드가 올바르지 않아요.");
  if (!name) return err(400, "학생 이름을 입력해 주세요.");
  if (!GRADES.includes(gr)) return err(400, "학년을 골라 주세요.");
  if (answers.length !== ITEMS.length || answers.some((v) => !Number.isInteger(v) || v < 0 || v > 5))
    return err(400, "답안 형식이 올바르지 않아요.");

  const g = grade(answers);
  const now = new Date().toISOString();
  // used_at IS NULL 조건으로 '처음 한 번'만 저장돼요. 동시에 두 번 눌러도 한 번만 성공해요.
  const r = await db
    .prepare(`UPDATE codes SET used_at = ?, student_name = ?, student_grade = ?, answers = ?, score = ?, level = ?
              WHERE code = ? AND used_at IS NULL`)
    .bind(now, name, gr, JSON.stringify(answers), g.total, g.level.n, code)
    .run();

  const row = await db.prepare("SELECT * FROM codes WHERE code = ?").bind(code).first();
  if (!row) {
    await recordFail(db, key);
    return err(404, "등록되지 않은 코드예요.");
  }
  if (!r.meta || r.meta.changes !== 1)
    return json({ status: "used", code, result: resultOf(row), message: "이미 제출된 코드예요. 처음 제출한 결과를 보여 드릴게요." });
  return json({ status: "done", code, result: resultOf(row) });
}

// ---------- 관리자용 ----------
function safeEqual(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

function randomCode() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  const max = 10 ** CODE_DIGITS;
  return CODE_PREFIX + String(buf[0] % max).padStart(CODE_DIGITS, "0");
}

async function admin(db, env, request, path) {
  const key = "admin:" + ip(request);
  if (!env.ADMIN_PASSWORD) return err(500, "관리자 비밀번호(ADMIN_PASSWORD)가 아직 설정되지 않았어요. 배포 안내 7단계를 확인해 주세요.");
  if (await tooManyFails(db, key)) return err(429, "비밀번호를 여러 번 틀렸어요. 15분 뒤에 다시 시도해 주세요.");
  if (!safeEqual(request.headers.get("X-Admin-Password") || "", env.ADMIN_PASSWORD)) {
    await recordFail(db, key);
    return err(401, "관리자 비밀번호가 맞지 않아요.");
  }

  const m = request.method;
  if (path === "admin/codes" && m === "GET") {
    const { results } = await db
      .prepare("SELECT code, memo, created_at, used_at, student_name, student_grade, score, level FROM codes ORDER BY created_at DESC, code")
      .all();
    return json({ codes: results });
  }

  if (path === "admin/codes" && m === "POST") {
    const body = await readJson(request);
    const count = Math.min(100, Math.max(1, parseInt(body.count, 10) || 1));
    const memo = String(body.memo || "").trim().slice(0, 50) || null;
    const total = await db.prepare("SELECT COUNT(*) AS n FROM codes").first();
    if ((total?.n || 0) + count > 10 ** CODE_DIGITS * 0.5)
      return err(400, `코드가 너무 많아요. functions/api/[[route]].js의 CODE_DIGITS를 5로 늘려 주세요.`);
    const now = new Date().toISOString();
    const made = [];
    for (let tries = 0; made.length < count && tries < count * 20; tries++) {
      const c = randomCode();
      if (made.includes(c)) continue;
      const r = await db.prepare("INSERT OR IGNORE INTO codes (code, memo, created_at) VALUES (?, ?, ?)").bind(c, memo, now).run();
      if (r.meta && r.meta.changes === 1) made.push(c);
    }
    return json({ created: made });
  }

  const del = path.match(/^admin\/codes\/(.+)$/);
  if (del && m === "DELETE") {
    const code = normalizeCode(decodeURIComponent(del[1]));
    if (!code) return err(400, "코드가 올바르지 않아요.");
    await db.prepare("DELETE FROM codes WHERE code = ?").bind(code).run();
    return json({ deleted: code });
  }

  const res = path.match(/^admin\/result\/(.+)$/);
  if (res && m === "GET") {
    const code = normalizeCode(decodeURIComponent(res[1]));
    const row = code && (await db.prepare("SELECT * FROM codes WHERE code = ?").bind(code).first());
    if (!row || !row.used_at) return err(404, "아직 제출되지 않은 코드예요.");
    return json({ result: resultOf(row) });
  }

  return err(404, "없는 주소예요.");
}

export async function onRequest({ request, env }) {
  const db = env.DB;
  if (!db) return err(500, "데이터베이스(D1)가 연결되지 않았어요. 배포 안내 6단계(바인딩 이름 DB)를 확인해 주세요.");
  const path = new URL(request.url).pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  try {
    if (path === "start" && request.method === "POST") return await start(db, request);
    if (path === "submit" && request.method === "POST") return await submit(db, request);
    if (path.startsWith("admin/")) return await admin(db, env, request, path);
    return err(404, "없는 주소예요.");
  } catch (e) {
    const msg = String(e && e.message || e);
    if (/no such table/i.test(msg)) return err(500, "데이터베이스 표가 아직 없어요. 배포 안내 4단계(schema.sql 실행)를 확인해 주세요.");
    return err(500, "서버 오류: " + msg);
  }
}
