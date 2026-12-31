/* 원장님 화면 버튼: 설정 확인(check) · 카카오 연결(kakaoUrl) · 테스트 카톡(test) · 지금 보내기(run).
   원장님 로그인 토큰이 있어야 해요. */
import { runOnce, verifyTeacher, missingEnv, env, googleToken, kakaoAccess, kakaoMemo, kakaoAuthUrl, ntfyTopic, ntfySend } from '../lib/remind.mjs';
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
export default async req => {
  if (req.method !== 'POST') return J({ error: 'POST only' }, 405);
  const tok = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!(await verifyTeacher(tok))) return J({ error: '원장님 계정으로 로그인해야 해요.' }, 401);
  const { mode } = await req.json().catch(() => ({}));
  const origin = new URL(req.url).origin, miss = missingEnv();
  try {
    if (mode === 'kakaoUrl') {
      if (miss.length) return J({ missing: miss, error: 'Netlify 환경 변수가 없어요: ' + miss.join(', ') });
      return J({ url: kakaoAuthUrl(origin) });
    }
    if (mode === 'test') {
      if (miss.length) return J({ missing: miss, error: 'Netlify 환경 변수가 없어요: ' + miss.join(', ') });
      const k = await kakaoAccess(await googleToken(env('FIREBASE_SA_JSON')));
      await kakaoMemo(k.access, '[EJ영어] 쉐도잉 알림 테스트예요. 이 카톡이 오면 설정이 끝난 거예요! 🎉', origin + '/');
      return J({ ok: true, missing: [] });
    }
    if (mode === 'ntfyTest') {
      const topic = await ntfyTopic(await googleToken(env('FIREBASE_SA_JSON')));
      await ntfySend(topic, '⏰ EJ 쉐도잉 알림 테스트', '소리가 났다면 설정 끝! 학생이 정한 시간에 시작하지 않으면 이렇게 알려 드려요.', origin + '/');
      return J({ ok: true, ntfy: topic, missing: [] });
    }
    if (mode === 'simulate') return J(await runOnce({ dry: false, base: origin, simulate: true }));
    return J(await runOnce({ dry: mode !== 'run', base: origin }));
  } catch (e) { return J({ missing: miss, error: e.message }); }
};
