/* 30분마다 자동 실행: 정한 시간에 쉐도잉을 시작하지 않은 학생의 학부모님께 문자 */
import { runOnce } from '../lib/remind.mjs';
export default async () => {
  try { const r = await runOnce(); console.log(JSON.stringify(r.rows.filter(x => x.send))); }
  catch (e) { console.error('sh-remind', e.message); }
  return new Response('ok');
};
export const config = { schedule: '*/30 * * * *' };
