/* 카카오 로그인 후 돌아오는 주소: 연결 정보를 서버 전용 문서(server/kakao)에 저장하고 앱으로 돌려보내요 */
import { checkState, kakaoConnect, googleToken, env } from '../lib/remind.mjs';
const page = (msg, ok) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body style="font-family:sans-serif;padding:28px;line-height:1.6;background:#fff8e7"><h2>${ok ? '✅ 카카오 연결 완료!' : '❌ 카카오 연결 실패'}</h2><p>${msg}</p>
<p><a href="/" style="display:inline-block;padding:12px 18px;background:#f5c142;border-radius:12px;color:#000;text-decoration:none;font-weight:700">앱으로 돌아가기</a></p></body>`,
  { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export default async req => {
  const u = new URL(req.url), code = u.searchParams.get('code'), st = u.searchParams.get('state'), err = u.searchParams.get('error');
  if (err) return page('카카오에서 취소됐어요: ' + esc(u.searchParams.get('error_description') || err) + '. 앱에서 다시 "카카오 연결하기"를 눌러 주세요.', false);
  if (!code || !checkState(st)) return page('연결 시간이 지났거나 잘못된 주소예요. 앱에서 다시 "카카오 연결하기"를 눌러 주세요.', false);
  try {
    await kakaoConnect(await googleToken(env('FIREBASE_SA_JSON')), code, u.origin);
    return page('이제 학생이 정한 시간에 쉐도잉을 시작하지 않으면 원장님 카톡 <b>나와의 채팅</b>으로 알림이 와요. 앱에서 <b>내 카톡으로 테스트</b>를 눌러 확인해 보세요.', true);
  } catch (e) { return page(esc(e.message), false); }
};
