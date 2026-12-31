/* 쉐도잉 알림 — 학생마다 정한 시간(shTime) + 여유 시간이 지나도 그날 쉐도잉을 시작하지 않았으면
   원장님 카카오톡 '나와의 채팅'으로 알림을 한 번 보냅니다 (학부모님께 보낼 문장 포함).
   (솔라피 문자는 2026-11부터 고정 IP 가 필요해서 Netlify 에서는 쓸 수 없어요. sendSms 는 나중을 위해 남겨 둬요.)
   필요한 Netlify 환경 변수:
   FIREBASE_SA_JSON     Firebase 서비스 계정 키(JSON 전체)
   KAKAO_REST_KEY       카카오 디벨로퍼스 앱의 REST API 키
   KAKAO_CLIENT_SECRET  (선택) 카카오 앱에서 Client Secret 을 켰다면 그 값
   SH_GRACE_MIN         (선택) 정한 시간에서 몇 분 지나면 보낼지. 기본 60 */
import crypto from 'node:crypto';

export const SH_START = '2027-01-04';
export const PROJECT = 'ej-english-76dc7';
export const TEACHER_EMAIL = 'teacher@ej-english.app';

export const env = k => (process.env[k] || '').trim();
export function missingEnv() {
  return ['FIREBASE_SA_JSON', 'KAKAO_REST_KEY'].filter(k => !env(k));
}

/* ---- 서울 시간 ---- */
export function seoulNow(ms = Date.now()) {
  const d = new Date(ms + 9 * 3600e3);
  return { date: d.toISOString().slice(0, 10), min: d.getUTCHours() * 60 + d.getUTCMinutes(), dow: d.getUTCDay() };
}
const seoulDateOf = iso => seoulNow(Date.parse(iso)).date;
const dayNum = d => Math.round(Date.parse(d + 'T00:00:00Z') / 864e5);
export const hm = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); return m ? +m[1] * 60 + +m[2] : null; };
export const koTime = t => { const m = hm(t); if (m == null) return t; const h = Math.floor(m / 60), mm = m % 60; return (h < 12 ? '오전 ' : '오후 ') + ((h % 12) || 12) + '시' + (mm ? ' ' + mm + '분' : ''); };

/* 오늘이 쉐도잉 날이면 { week, day } (월=1 … 금=5), 아니면 null */
export function lessonDay(date) {
  const diff = dayNum(date) - dayNum(SH_START);
  if (diff < 0) return null;
  const week = Math.floor(diff / 7) + 1, day = diff % 7 + 1;
  return day <= 5 ? { week, day } : null;
}

/* ---- Google 인증 (서비스 계정) ---- */
const b64u = b => Buffer.from(b).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
export async function googleToken(saJson, fetchFn = fetch) {
  const sa = typeof saJson === 'string' ? JSON.parse(saJson) : saJson, now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/datastore', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const sig = b64u(crypto.createSign('RSA-SHA256').update(head + '.' + body).sign(sa.private_key));
  const r = await fetchFn('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + head + '.' + body + '.' + sig });
  const j = await r.json(); if (!j.access_token) throw new Error('Google 인증 실패: ' + (j.error_description || j.error || r.status));
  return j.access_token;
}

/* ---- Firestore REST ---- */
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
export function fromFs(v) {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return +v.integerValue;
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromFs);
  if ('mapValue' in v) { const o = {}; for (const [k, x] of Object.entries(v.mapValue.fields || {})) o[k] = fromFs(x); return o; }
  return null;
}
const toFs = o => ({ mapValue: { fields: Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'boolean' ? { booleanValue: v } : { stringValue: String(v) }])) } });
export async function listUsers(token, fetchFn = fetch) {
  const out = []; let page = '';
  do {
    const r = await fetchFn(FS + '/users?pageSize=300' + (page ? '&pageToken=' + encodeURIComponent(page) : ''), { headers: { authorization: 'Bearer ' + token } });
    const j = await r.json(); if (!r.ok) throw new Error('학생 목록을 읽지 못했어요: ' + (j.error?.message || r.status));
    for (const d of j.documents || []) out.push({ uid: d.name.split('/').pop(), ...fromFs({ mapValue: { fields: d.fields || {} } }) });
    page = j.nextPageToken || '';
  } while (page);
  return out;
}
export async function markSent(token, uid, rec, fetchFn = fetch) {
  const r = await fetchFn(FS + '/users/' + encodeURIComponent(uid) + '?updateMask.fieldPaths=shSmsLast', { method: 'PATCH', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ fields: { shSmsLast: toFs(rec) } }) });
  if (!r.ok) throw new Error('보낸 기록 저장 실패: ' + r.status);
}

export async function getDoc(token, path, fetchFn = fetch) {
  const r = await fetchFn(FS + '/' + path, { headers: { authorization: 'Bearer ' + token } });
  if (r.status === 404) return null; const j = await r.json(); if (!r.ok) throw new Error('읽기 실패: ' + (j.error?.message || r.status));
  return fromFs({ mapValue: { fields: j.fields || {} } });
}
export async function setDoc(token, path, obj, fetchFn = fetch) {
  const r = await fetchFn(FS + '/' + path, { method: 'PATCH', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ fields: toFs(obj).mapValue.fields }) });
  if (!r.ok) throw new Error('저장 실패: ' + r.status);
}

/* ---- 카카오톡 나에게 보내기 ---- */
const KAKAO_DOC = 'server/kakao';
const form = o => Object.entries(o).filter(([, v]) => v != null && v !== '').map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
const stateKey = () => crypto.createHash('sha256').update('ej-kakao-state:' + env('FIREBASE_SA_JSON')).digest();
export function makeState(ms = Date.now()) { const t = String(ms), n = crypto.randomBytes(8).toString('hex'), sig = crypto.createHmac('sha256', stateKey()).update(t + '.' + n).digest('hex'); return t + '.' + n + '.' + sig; }
export function checkState(st, ms = Date.now()) {
  const [t, n, sig] = String(st || '').split('.'); if (!sig) return false;
  const want = crypto.createHmac('sha256', stateKey()).update(t + '.' + n).digest('hex');
  return want.length === sig.length && crypto.timingSafeEqual(Buffer.from(want), Buffer.from(sig)) && ms - +t < 15 * 60e3 && ms >= +t;
}
export const kakaoRedirect = origin => origin + '/.netlify/functions/kakao-auth';
export const kakaoAuthUrl = origin => 'https://kauth.kakao.com/oauth/authorize?' + form({ client_id: env('KAKAO_REST_KEY'), redirect_uri: kakaoRedirect(origin), response_type: 'code', scope: 'talk_message', state: makeState() });
async function kakaoToken(params, fetchFn) {
  const r = await fetchFn('https://kauth.kakao.com/oauth/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded;charset=utf-8' },
    body: form({ client_id: env('KAKAO_REST_KEY'), client_secret: env('KAKAO_CLIENT_SECRET'), ...params }) });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.access_token) throw new Error('카카오 인증 실패: ' + (j.error_description || j.error || r.status));
  return j;
}
export async function kakaoConnect(token, code, origin, fetchFn = fetch) {
  const j = await kakaoToken({ grant_type: 'authorization_code', redirect_uri: kakaoRedirect(origin), code }, fetchFn);
  if (!j.refresh_token) throw new Error('카카오에서 연결 정보를 받지 못했어요.');
  await setDoc(token, KAKAO_DOC, { refresh: j.refresh_token, at: new Date().toISOString(), origin }, fetchFn);
  return j.access_token;
}
export async function kakaoAccess(token, fetchFn = fetch) {
  const d = await getDoc(token, KAKAO_DOC, fetchFn); if (!d?.refresh) throw new Error('카카오 연결이 아직 안 됐어요. 앱에서 "카카오 연결하기"를 눌러 주세요.');
  const j = await kakaoToken({ grant_type: 'refresh_token', refresh_token: d.refresh }, fetchFn);
  if (j.refresh_token && j.refresh_token !== d.refresh) await setDoc(token, KAKAO_DOC, { ...d, refresh: j.refresh_token, at: new Date().toISOString() }, fetchFn);   // 카카오가 새 연결 정보를 주면 바꿔 저장 (2달마다 자동 연장)
  return { access: j.access_token, origin: d.origin || env('URL') };
}
export async function kakaoMemo(access, text, link, fetchFn = fetch) {
  const tpl = { object_type: 'text', text: text.slice(0, 200), link: { web_url: link, mobile_web_url: link }, button_title: '앱 열기' };
  const r = await fetchFn('https://kapi.kakao.com/v2/api/talk/memo/default/send', { method: 'POST', headers: { authorization: 'Bearer ' + access, 'content-type': 'application/x-www-form-urlencoded;charset=utf-8' }, body: form({ template_object: JSON.stringify(tpl) }) });
  const j = await r.json().catch(() => ({})); if (!r.ok || j.result_code !== 0) throw new Error('카톡 보내기 실패: ' + (j.msg || r.status));
}
export const kakaoText = r => `⏰ ${r.name} 학생이 ${koTime(r.time)} 쉐도잉을 아직 시작 안 했어요.\n\n👇 학부모님께 보낼 문장 (길게 눌러 복사)\n${r.text}`;

/* ---- ntfy: 원장님 아이폰에 소리·진동 알림 (나와의 채팅은 알림이 울리지 않아서) ----
   알림 이름(topic)은 서버가 한 번 만들어 server/ntfy 에 저장해요. 아무도 짐작 못 하는 긴 글자예요. */
const NTFY_DOC = 'server/ntfy';
export async function ntfyTopic(token, fetchFn = fetch, create = true) {
  const d = await getDoc(token, NTFY_DOC, fetchFn); if (d?.topic) return d.topic;
  if (!create) return null;
  const topic = 'ej-shadow-' + crypto.randomBytes(12).toString('hex');
  await setDoc(token, NTFY_DOC, { topic, at: new Date().toISOString() }, fetchFn); return topic;
}
export async function ntfySend(topic, title, message, click, fetchFn = fetch) {
  const r = await fetchFn('https://ntfy.sh/', { method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ topic, title, message, priority: 4, tags: ['alarm_clock'], click }) });
  if (!r.ok) throw new Error('ntfy 보내기 실패: ' + r.status);
}

/* ---- 누구에게 보낼지 ---- */
export const phoneOk = p => /^01[016789]\d{7,8}$/.test(String(p || '').replace(/\D/g, ''));
export function started(p, date) {
  if (!p) return false;
  return !!(p.done || p.listens > 0 || p.step > 1 || (p.started && seoulDateOf(p.started) === date));
}
export function msgText(s, date) {
  // 짧은 문자(90바이트, 18원) 안에 들어가게: 이름이 3글자, 시간이 '오후 10시 30분'이어도 85바이트
  return `[EJ영어] ${s.name} 학생, 오늘 ${koTime(s.shTime)} 쉐도잉 아직 시작 전이에요. 확인 부탁드려요!`;
}
/* hasWeek(n): 그 주 글이 사이트에 올라가 있는지 */
export async function decide(users, now, hasWeek, graceMin = 60, forceL = null) {
  const L = forceL || lessonDay(now.date), rows = [];
  for (const s of users) {
    if (!s.shLv || !s.name) continue;
    const row = { uid: s.uid, name: s.name, time: s.shTime || '', phone: s.parentPhone ? String(s.parentPhone).replace(/\D/g, '') : '' };
    const why = r => rows.push({ ...row, send: false, why: r });
    if (!L) { why('오늘은 쉐도잉 날이 아니에요'); continue; }
    if (!(await hasWeek(L.week))) { why(`${L.week}주차 글이 아직 없어요`); continue; }
    if (s.smsOff) { why('문자 끔'); continue; }
    if (hm(s.shTime) == null) { why('시간 안 정함'); continue; }
    const aid = `w${L.week}-${s.shLv}-${L.day}`, p = s.shadow?.progress?.[aid];
    if (started(p, now.date)) { why(p?.done ? '오늘 끝냄 ✓' : '오늘 시작함 ✓'); continue; }
    if (s.shSmsLast?.date === now.date) { why('오늘 이미 알림 보냄'); continue; }
    const due = hm(s.shTime) + graceMin;
    if (now.min < due) { why(`${Math.floor(due / 60)}:${String(due % 60).padStart(2, '0')} 이후에 확인해요`); continue; }
    rows.push({ ...row, send: true, why: '아직 시작 안 함 → 알림 보냄', text: msgText(s, now.date) });
  }
  return rows;
}

/* ---- 솔라피 ---- */
export function solapiAuth(key, secret, date = new Date().toISOString(), salt = crypto.randomBytes(16).toString('hex')) {
  const sig = crypto.createHmac('sha256', secret).update(date + salt).digest('hex');
  return `HMAC-SHA256 apiKey=${key}, date=${date}, salt=${salt}, signature=${sig}`;
}
export async function sendSms(list, fetchFn = fetch) {
  const from = env('SOLAPI_FROM').replace(/\D/g, '');
  const r = await fetchFn('https://api.solapi.com/messages/v4/send-many/detail', { method: 'POST',
    headers: { authorization: solapiAuth(env('SOLAPI_API_KEY'), env('SOLAPI_API_SECRET')), 'content-type': 'application/json' },
    body: JSON.stringify({ messages: list.map(m => ({ to: m.to.replace(/\D/g, ''), from, text: m.text })) }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('솔라피 발송 실패: ' + (j.errorMessage || j.message || r.status));
  const failed = (j.failedMessageList || []).map(f => f.to);
  return { ok: list.filter(m => !failed.includes(m.to.replace(/\D/g, ''))).length, failed, raw: j.groupInfo?.count };
}

/* ---- 한 번 돌리기 (예약 실행 + 원장님 "지금 확인") ---- */
// simulate: 원장님 시험용 — 오늘을 1주차 월요일로 치고 진짜 흐름대로 확인·발송해요. 알림 앞에 [시험]을 붙이고, 기록(마지막 알림)은 남기지 않아요.
export async function runOnce({ dry = false, base = env('URL'), fetchFn = fetch, ms = Date.now(), simulate = false } = {}) {
  const miss = missingEnv(); if (miss.length && !dry) throw new Error('Netlify 환경 변수가 없어요: ' + miss.join(', '));
  if (!env('FIREBASE_SA_JSON')) throw new Error('Netlify 환경 변수가 없어요: FIREBASE_SA_JSON');
  const token = await googleToken(env('FIREBASE_SA_JSON'), fetchFn), users = await listUsers(token, fetchFn), now = seoulNow(ms);
  const weeks = {}, hasWeek = async n => (weeks[n] ??= base ? (await fetchFn(`${base}/shadowing/week${n}.js`, { method: 'HEAD' })).ok : n === 1);
  const rows = await decide(simulate ? users.map(u => u.shSmsLast?.date === now.date ? { ...u, shSmsLast: null } : u) : users, now, hasWeek, +env('SH_GRACE_MIN') || 60, simulate ? { week: 1, day: 1 } : null), todo = rows.filter(r => r.send);
  const T = simulate ? '[시험] ' : '';
  let kakao = null;
  try { kakao = !!(await getDoc(token, KAKAO_DOC, fetchFn))?.refresh; } catch { kakao = false; }
  let topic = null; try { topic = await ntfyTopic(token, fetchFn, true); } catch (e) { console.error('ntfy topic', e.message); }
  // 보낼 게 없는 날에도 하루 한 번(오전 9시대) 카카오 연결을 새로 고쳐 둬요 — 알림이 오래 없어도 2달 뒤에 연결이 끊기지 않게
  if (!dry && kakao && !todo.length && now.min >= 540 && now.min < 570) { try { await kakaoAccess(token, fetchFn); } catch (e) { console.error('kakao keepalive', e.message); } }
  if (!dry && todo.length) {
    let k = null, kErr = ''; try { k = await kakaoAccess(token, fetchFn); } catch (e) { kErr = e.message; }
    for (const r of todo) {
      const done = [];
      if (k) { try { await kakaoMemo(k.access, T + kakaoText(r), (k.origin || base) + '/', fetchFn); done.push('카톡'); } catch (e) { kErr = e.message; } }
      if (topic) { try { await ntfySend(topic, `${T}⏰ ${r.name} 쉐도잉 미시작`, `${r.name} 학생이 ${koTime(r.time)} 쉐도잉을 아직 시작 안 했어요. 카톡 나와의 채팅에서 학부모님께 보낼 문장을 복사하세요.`, (k?.origin || base) + '/', fetchFn); done.push('소리 알림'); } catch (e) { console.error(e.message); } }
      r.why = done.length ? done.join('·') + ' 보냄 ✓' : '알림 실패 ✗ ' + kErr;
      if (done.length && !simulate) await markSent(token, r.uid, { date: now.date, at: new Date(ms).toISOString(), via: done.join('+') }, fetchFn);
    }
  }
  return { now, missing: miss, kakao, ntfy: topic, rows };
}

/* 원장님 로그인 확인: Firebase ID 토큰의 서명을 구글 공개 인증서로 직접 확인해요 (API 키 필요 없음) */
let CERTS = null, CERTS_AT = 0;
export async function verifyTeacher(idToken, fetchFn = fetch, nowSec = Math.floor(Date.now() / 1000)) {
  try {
    const [h, b, sg] = String(idToken || '').split('.'); if (!sg) return false;
    const head = JSON.parse(Buffer.from(h, 'base64url')), body = JSON.parse(Buffer.from(b, 'base64url'));
    if (head.alg !== 'RS256') return false;
    if (body.aud !== PROJECT || body.iss !== 'https://securetoken.google.com/' + PROJECT) return false;
    if (!(body.exp > nowSec) || !(body.iat <= nowSec + 300)) return false;
    if (body.email !== TEACHER_EMAIL) return false;
    if (!CERTS || Date.now() - CERTS_AT > 3600e3) {
      const r = await fetchFn('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com');
      CERTS = await r.json(); CERTS_AT = Date.now();
    }
    const pem = CERTS[head.kid]; if (!pem) return false;
    return crypto.createVerify('RSA-SHA256').update(h + '.' + b).verify(pem, Buffer.from(sg, 'base64url'));
  } catch { return false; }
}
