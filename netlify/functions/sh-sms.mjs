/* 원장님 화면 버튼: 설정 확인(dry) · 테스트 문자(test) · 지금 보내기(run). 원장님 로그인 토큰이 있어야 해요. */
import { runOnce, verifyTeacher, missingEnv, sendSms, env } from '../lib/remind.mjs';
const J = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
export default async req => {
  if (req.method !== 'POST') return J({ error: 'POST only' }, 405);
  const tok = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!(await verifyTeacher(tok))) return J({ error: '원장님 계정으로 로그인해야 해요.' }, 401);
  const { mode } = await req.json().catch(() => ({}));
  try {
    if (mode === 'test') {
      const miss = missingEnv(); if (miss.length) return J({ missing: miss, error: 'Netlify 환경 변수가 없어요: ' + miss.join(', ') });
      const r = await sendSms([{ to: env('SOLAPI_FROM'), text: '[EJ영어] 쉐도잉 문자 알림 테스트예요. 이 문자가 오면 설정이 끝난 거예요!' }]);
      return J({ ok: r.ok === 1, missing: [] });
    }
    const r = await runOnce({ dry: mode !== 'run', base: new URL(req.url).origin });
    return J(r);
  } catch (e) { return J({ missing: missingEnv(), error: e.message }); }
};
