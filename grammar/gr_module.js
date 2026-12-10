/* ---------- ✏️ 문법 (워크시트 → 자동 채점 · 난이도 자동 조절 · 결과 저장) ---------- */
/*GR-DATA*//*GR-DATA-END*/
const GR_LV=['','기본','중간','심화'],GR_N=10,GR_AGAIN=3;
const grOn=(s,pid)=>hasFolder(s,'g_'+pid);
const grParts=s=>s?GRP.filter(p=>s.id==='__T'||grOn(s,p.id)):[];
function grLes(id){for(const p of GRP)for(const l of p.lessons)if(l.id===id)return{p,l};return null}
function grQ(id){for(const p of GRP)for(const l of p.lessons){const q=l.qs.find(x=>x.id===id);if(q)return{p,l,q}}return null}
function GR(s,k){if(!s.gr||typeof s.gr!=='object')s.gr={};if(!s.gr[k])s.gr[k]={};const g=s.gr[k];if(!Array.isArray(g.h))g.h=[];['w','c','x','wa'].forEach(f=>{if(!g[f]||typeof g[f]!=='object')g[f]={}});if(!g.lv)g.lv=1;return g}
function grMe(){return S.user.role==='teacher'?TSB:stu(S.user.id)}
function grWrongIds(s,l){const g=GR(s,l.id);return l.qs.filter(q=>g.x[q.id]).map(q=>q.id)}
function grSolved(s,l){const g=GR(s,l.id);return l.qs.filter(q=>g.c[q.id]&&!g.x[q.id]).length}
function grNorm(x){
  let t=String(x||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”]/g,'"');
  t=t.replace(/\bcan't\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not')
   .replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will')
   .replace(/\b(i|you|he|she|we|they)'d\b/g,'$1 would').replace(/\b(it|he|she|that|what|there|who|here)'s\b/g,'$1 is').replace(/\bcan not\b/g,'cannot');
  return t.replace(/→|->|=>|⇒/g,' ').replace(/[^a-z0-9'\s가-힣]/g,' ').replace(/\s+/g,' ').trim();
}
function grCheck(q,a){
  if(q.t==='ch')return a===q.a[0];
  if(q.t==='mc'){const A=(Array.isArray(a)?a:[a]).slice().sort(),B=q.a.slice().sort();return A.length===B.length&&A.every((x,i)=>x===B[i])}
  if(q.t==='tx')return q.a.some(x=>grNorm(x)===grNorm(a));
  if(q.t==='fx'){const n=grNorm(a);return q.full.concat(q.r).some(x=>grNorm(x)===n)||q.r.some(r=>grNorm(q.w+' '+r)===n)}
  if(q.t==='mx'){const ns=(a||[]).map(grNorm),used=new Set();return q.a.every(alts=>{const i=ns.findIndex((n,k)=>!used.has(k)&&alts.some(x=>grNorm(x)===n));if(i<0)return false;used.add(i);return true})}
  return false;
}
const CIRC='①②③④⑤⑥⑦';
function grAnsText(q){
  if(q.t==='ch')return q.o[q.a[0]];
  if(q.t==='mc')return q.a.map(i=>CIRC[i]+' '+q.o[i]).join('  /  ');
  if(q.t==='fx')return q.full[0]+'   ('+q.w+' → '+q.r[0]+')';
  if(q.t==='tx')return q.a[0];
  if(q.t==='mx')return q.a.map(x=>x[0]).join(',  ');
  return '';
}
function grFmt(t){return esc(t).replace(/\[\[(.+?)\]\]/g,'<u>$1</u>').replace(/_{3,}/g,'<span class="blank"></span>')}
function grStem(q){
  const L=q.q.split(' // ');
  const pre=q.t==='fx'?'<div class="meta">틀린 곳을 찾아 고치세요. 고친 문장 전체를 써도 되고, 고친 부분만 써도 돼요.</div>':q.t==='ch'&&!/\/\//.test(q.q)?'<div class="meta">알맞은 것을 고르세요.</div>':q.t==='mc'&&q.a.length>1?'<div class="meta">정답이 여러 개예요. 모두 고른 뒤 확인을 누르세요.</div>':'';
  return pre+L.map((x,i)=>'<div'+(i&&q.t!=='tx'?' class="gq2"':'')+'>'+grFmt(x)+'</div>').join('');
}
/* 세션 */
function grPool(mode,key){
  const s=grMe(),out=[];
  const keep=(q,g)=>mode==='wrong'||mode==='wrongp'?!!g.x[q.id]:mode==='pr'?!!q.p:mode==='all'||mode==='mixall'?true:!q.p;
  if(mode==='lv'||mode==='wrong'||mode==='pr'||mode==='all'){const r=grLes(key);if(!r)return out;const g=GR(s,r.l.id);r.l.qs.forEach(q=>{if(keep(q,g))out.push({q,lid:r.l.id})});if(!out.length&&mode==='lv')return grPool('all',key);return out}
  const p=GRP.find(x=>x.id===key);if(!p)return out;
  p.lessons.forEach(l=>{const g=GR(s,l.id);l.qs.forEach(q=>{if(keep(q,g))out.push({q,lid:l.id})})});
  return out;
}
function grStart(mode,key,only){
  const s=grMe();let pool=grPool(only?(grLes(key)?'all':'mixall'):mode,key);if(only)pool=pool.filter(c=>only.indexOf(c.q.id)>=0);if(!pool.length)return;
  const r=grLes(key),p=r?r.p:GRP.find(x=>x.id===key);
  const lv=mode==='lv'||mode==='pr'?GR(s,key).lv:mode==='mix'?2:1;
  const title=r?r.l.no+'. '+r.l.title+(mode==='wrong'?' · 틀린 문제':mode==='pr'?' · 프린트 문제':''):p.title+(mode==='mix'?' · 섞어서 복습':' · 틀린 문제');
  S.gs={mode,key,title,lv,lv0:lv,streak:0,pool,used:[],again:[],re:0,i:0,tot:Math.min(GR_N,pool.length),score:0,n:0,cur:null,res:null,sel:[],val:[],msg:'',wrong:[],saved:false};
  grNext();
}
function grNext(){
  const g=S.gs,s=grMe();g.res=null;g.sel=[];g.val=[];g.msg2='';
  const due=g.again.findIndex(a=>a.at<=g.n);
  if(due>=0){g.cur=g.again.splice(due,1)[0].c;g.cur.re=true;return}
  if(g.n>=g.tot){if(g.again.length){g.cur=g.again.shift().c;g.cur.re=true;return}g.cur=null;return}
  let pool=g.pool.filter(c=>g.used.indexOf(c.q.id)<0);
  if(!pool.length){g.cur=null;return}
  if(!/wrong/.test(g.mode)){const d=c=>Math.abs(c.q.lv-g.lv)*10+(c.q.lv>g.lv?1:0),b=Math.min.apply(null,pool.map(d));pool=pool.filter(c=>d(c)===b)}
  const pri=c=>{const x=GR(s,c.lid);return x.x[c.q.id]?0:x.c[c.q.id]?2:1},bp=Math.min.apply(null,pool.map(pri));pool=pool.filter(c=>pri(c)===bp);
  g.cur=Object.assign({},pool[Math.floor(Math.random()*pool.length)]);g.used.push(g.cur.q.id);
}
function grAnswer(a){
  const g=S.gs;if(!g||!g.cur||g.res)return;
  const s=grMe(),q=g.cur.q,x=GR(s,g.cur.lid),ok=grCheck(q,a);
  g.res={ok,a};if(!g.cur.re)g.n++;
  if(ok){g.score++;x.c[q.id]=(x.c[q.id]||0)+1;delete x.x[q.id];g.streak++;
    if(!/wrong/.test(g.mode)&&g.streak>=2&&g.lv<3&&!g.cur.re){g.lv++;g.streak=0;g.msg='⬆ 잘했어요! 한 단계 어려운 문제로 올라가요 ('+GR_LV[g.lv]+')'}else g.msg='';sfx('ok')}
  else{x.w[q.id]=(x.w[q.id]||0)+1;x.x[q.id]=1;
    if(q.t==='tx'||q.t==='fx'||q.t==='mx')x.wa[q.id]=String(Array.isArray(a)?a.join(' / '):a).slice(0,160);
    g.wrong.push(q.id);g.streak=0;
    if(!/wrong/.test(g.mode)&&g.lv>1&&!g.cur.re){g.lv--;g.msg='⬇ 괜찮아요! 조금 쉬운 문제로 한 번 더 다져요 ('+GR_LV[g.lv]+')'}else g.msg='';
    if(!g.cur.re&&g.re<GR_AGAIN){g.re++;g.again.push({c:{q,lid:g.cur.lid},at:g.n+2});g.msg2='🔁 이 문제는 조금 뒤에 한 번 더 나와요.'}
    sfx('bad')}
  if(g.mode==='lv')x.lv=g.lv;
  save();
}
function grFinish(){
  const g=S.gs,s=grMe();if(!g||g.saved)return;g.saved=true;
  const k=grLes(g.key)?g.key:g.key+'_'+g.mode,x=GR(s,k);
  const total=g.n+g.re;x.h.push({d:today(),s:g.score,t:total,lv:g.lv,m:g.mode});if(x.h.length>30)x.h=x.h.slice(-30);
  save();if(total&&g.score===total)celebrate('Perfect!','문법 문제를 전부 맞혔어요');
}
/* 화면: 학생 */
function grView(){
  const T=S.user.role==='teacher';
  if(!GRP.some(p=>(p.div||'mid')===S.div))return soonCard('✏️ '+DIVN[S.div]+' Grammar','');
  if(T&&(S.gt||'res')!=='try')return grTeacher();
  const s=grMe();if(!s)return '';
  if(S.gs)return (T?grTTabs():'')+grQuizView(s);
  if(S.gl)return (T?grTTabs():'')+grLessonView(s);
  const ps=grParts(s).filter(p=>(p.div||'mid')===S.div);
  if(!ps.length)return '<div class="card" style="cursor:default;min-height:0"><div class="big">🔒 열린 문법 과정이 없어요</div><div class="hint">선생님께 문의해 주세요.</div></div>';
  return (T?grTTabs()+'<p class="fb ok">학생 화면 미리보기예요. 여기서 푼 결과는 저장되지 않아요.</p>':'')+ps.map(p=>{
    const xs=p.lessons.reduce((a,l)=>a+grWrongIds(s,l).length,0);
    return '<h2>✏️ '+esc(p.title)+'</h2><p class="meta">'+esc(p.sub)+' · 개념을 읽고 문제를 풀어요. 잘 맞히면 어려운 문제, 틀리면 쉬운 문제가 나와요.</p>'
     +'<div class="acts"><button class="btn main" data-act="grmix" data-v="'+p.id+'">🔁 전체 섞어서 복습 (10문제)</button>'+(xs?'<button class="btn" data-act="grwrongp" data-v="'+p.id+'">❌ 틀린 문제만 다시 ('+xs+')</button>':'')+'</div>'
     +'<div class="units">'+p.lessons.map(l=>{
       const x=GR(s,l.id),N=l.qs.length,ok=grSolved(s,l),wn=grWrongIds(s,l).length,last=x.h[x.h.length-1],pct=N?Math.round(ok/N*100):0;
       return '<button class="unit" data-act="grles" data-v="'+l.id+'"><div class="row"><b>'+l.no+'. '+esc(l.title)+'</b>'+(N?'<span class="pill '+(pct>=100?'p-ok':x.h.length?'p-lr':'p-no')+'">'+(x.h.length?'레벨 '+GR_LV[x.lv]:'시작 전')+'</span>':'<span class="pill p-lr">'+(l.photo?'📷 정리 노트':'개념')+'</span>')+'</div>'
        +'<div class="meta">'+(l.tags.length?l.tags.join('·')+' 빈출 · ':'')+(N?'문제 '+N+'개':'개념 정리')+'</div>'
        +(N?'<div class="bar"><i style="width:'+pct+'%"></i></div><div class="meta">맞힌 문제 '+ok+'/'+N+(wn?' · 다시 볼 문제 '+wn+'개':'')+(last?' · 최근 '+last.s+'/'+last.t+' ('+md(last.d)+')':'')+'</div>':'')+'</button>'}).join('')+'</div>';
  }).join('');
}
function grBlanks(c){const out=[];(c||[]).forEach(ln=>{(ln.match(/\{\{(.+?)\}\}/g)||[]).forEach(x=>out.push(x.slice(2,-2).split('|')))});return out}
const grBN=x=>grNorm(x).replace(/\s/g,'');
function grConHtml(c,pq){
  const out=[];let tb=null,k=0;const P=S.gpq;
  const esc0=esc,esc1=t=>esc0(t).replace(/\{\{(.+?)\}\}/g,(x,a)=>{const alts=a.split('|'),i=k++;
    if(!pq)return '<b class="gkw">'+alts[0]+'</b>';
    const r=P&&P.res?P.res[i]:null,v=P&&P.val[i]!=null?P.val[i]:'',w=Math.max(3,Array.from(alts[0]).reduce((n,ch)=>n+(/[가-힣]/.test(ch)?2:1),0)+1);
    return '<input id="gbl'+i+'" class="gbl'+(r===true?' ok':r===false?' bad':'')+'" style="width:calc('+w+'ch + 14px)" value="'+esc0(v)+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="빈칸 '+(i+1)+'"'+(P&&P.res?' disabled':'')+'>'+(r===false?'<span class="gblans">'+alts[0]+'</span>':'')});
  const flush=()=>{if(tb){out.push('<div class="gtbl"><table>'+tb.map((r,i)=>'<tr>'+r.map(x=>i===0?'<th>'+esc1(x)+'</th>':'<td>'+esc1(x)+'</td>').join('')+'</tr>').join('')+'</table></div>');tb=null}};
  c.forEach(ln=>{
    if(ln.startsWith('T:')){(tb=tb||[]).push(ln.slice(2).split(' | '));return}
    flush();
    if(ln==='EJ 설명')out.push('<div class="gej">💡 EJ 설명</div>');
    else if(ln==='시험은 이렇게 나온다')out.push('<div class="gej">📝 시험은 이렇게 나온다</div>');
    else if(ln.startsWith('▶')){const t=ln.slice(1).split('\t');out.push('<p class="gtip"><b>'+esc1(t[0].trim())+'</b> '+esc1(t.slice(1).join(' ').trim())+'</p>')}
    else if(ln.startsWith('ex)'))out.push('<p class="gex">'+esc1(ln.slice(3).trim())+'</p>');
    else if(ln.startsWith('•'))out.push('<p class="gli">• '+esc1(ln.slice(1).trim())+'</p>');
    else if(ln.startsWith('='))out.push('<p class="gli geq">= '+esc1(ln.slice(1).trim())+'</p>');
    else if(/빈출\s*$/.test(ln)||/^\[추가\]|^잠깐!/.test(ln)){const b=(/중등 빈출/.test(ln)?'<span class="gtag">중등 빈출</span>':'')+(/고등 빈출/.test(ln)?'<span class="gtag hi">고등 빈출</span>':'');out.push('<h3 class="gh">'+esc1(ln.replace(/\s+(중등 빈출|고등 빈출)/g,'').trim())+' '+b+'</h3>')}
    else out.push('<p>'+esc1(ln)+'</p>');
  });flush();return out.join('');
}
function grLessonView(s){
  const r=grLes(S.gl);if(!r){S.gl=null;return grView()}
  const l=r.l,x=GR(s,l.id),wn=grWrongIds(s,l).length,N=l.qs.filter(q=>!q.p).length||l.qs.length,NP=l.qs.filter(q=>q.p).length,T=S.user.role==='teacher';
  const nb=grBlanks(l.c).length,cm=nb?(S.gcm||'pq'):'read';
  if(!S.gpq||S.gpq.lid!==l.id)S.gpq={lid:l.id,val:{},res:null};
  const P=S.gpq,ok=P.res?P.res.filter(Boolean).length:0;
  const btns='<div class="acts">'+(l.qs.length?'<button class="btn main" data-act="grgo" data-v="lv">✏️ 문제 풀기 ('+Math.min(GR_N,N)+'문제 · 지금 레벨 '+GR_LV[x.lv]+')</button>':'')+(wn?'<button class="btn" data-act="grgo" data-v="wrong">❌ 틀린 문제만 ('+wn+')</button>':'')+(NP&&N!==l.qs.length?'<button class="btn" data-act="grgo" data-v="pr">📄 프린트 문제 다시 풀기 ('+NP+')</button>':'')+(l.photo?'<button class="btn main" data-act="grprint" data-v="'+r.p.id+'|0">🖨 암기 노트 (첫 글자 힌트) 인쇄</button>'+(T?'<button class="btn" data-act="grprint" data-v="'+r.p.id+'|1">🖨 예시 답안 인쇄 (원장용)</button>':'')+'<button class="btn main" data-act="grphoto">📷 암기 노트 사진 올리기</button>':'')+'</div>';
  const pqTop=nb?'<div class="tabs" role="tablist">'+[['pq','📝 빈칸 퀴즈 ('+nb+'개)'],['read','📖 빈칸 없이 읽기']].map(t=>'<button role="tab" data-act="grcm" data-v="'+t[0]+'" aria-selected="'+(cm===t[0])+'">'+t[1]+'</button>').join('')+'</div>'
   +(cm==='pq'?'<p class="meta">중요한 부분이 빈칸으로 뚫려 있어요. 알맞은 말을 쓰고 <b>채점하기</b>를 누르세요. 모르겠으면 「빈칸 없이 읽기」를 먼저 봐도 돼요.'+(x.pq?' · 최고 기록 '+x.pq.b+'/'+x.pq.t:'')+'</p>':''):'';
  const pqBot=cm==='pq'?(P.res?'<p class="fb '+(ok===nb?'ok':'bad')+'" role="status">빈칸 '+ok+' / '+nb+' 정답!'+(ok===nb?' 완벽해요 🎉':' 빨간 칸 옆에 정답이 있어요. 다시 해 볼까요?')+'</p><div class="acts"><button class="btn" data-act="grpqre">다시 하기</button>'+(l.qs.length?'<button class="btn main" data-act="grgo" data-v="lv">✏️ 이제 문제 풀기</button>':'')+'</div>':'<div class="acts"><button class="btn main" data-act="grpqok">채점하기</button></div>'):'';
  return '<button class="btn link" data-act="grback" style="align-self:flex-start">← 문법 목록</button><h2>'+l.no+'. '+esc(l.full)+'</h2>'
   +'<p class="meta">'+esc(r.p.title)+(l.tags.length?' · '+l.tags.join('·')+' 빈출':'')+'</p>'+btns
   +(l.photo?'<p class="meta">🖨 암기 노트를 인쇄해서, 첫 글자 힌트를 보고 빈칸을 채워 보세요. 다 쓰면 📷 사진을 찍어 올려 주세요. 선생님이 확인해 줘요.</p>':'')
   +pqTop+(l.c.length?'<div class="gcon">'+grConHtml(l.c,cm==='pq')+'</div>'+pqBot+(cm==='pq'?'':btns):'');
}
function grQuizView(s){
  const g=S.gs;
  const head='<div class="row"><button class="btn link" data-act="grquit">← 그만하기</button><span class="meta">'+esc(g.title)+'</span></div>';
  if(!g.cur){
    grFinish();
    const total=g.n+g.re,ws=Array.from(new Set(g.wrong)).map(grQ).filter(Boolean);
    const lvTxt=g.mode==='lv'?(g.lv>g.lv0?'⬆ 레벨이 올라갔어요: '+GR_LV[g.lv0]+' → '+GR_LV[g.lv]:g.lv<g.lv0?'레벨 '+GR_LV[g.lv0]+' → '+GR_LV[g.lv]+' (다음에 다시 올라가요!)':'지금 레벨: '+GR_LV[g.lv]):'';
    return head+'<div class="card" style="cursor:default;min-height:0;gap:8px"><div class="big">'+(g.score===total?'Perfect! 🎉':g.score>=Math.ceil(total*.7)?'Good job! 👍':'Nice try! 💪')+'</div><div class="hint">'+g.score+' / '+total+' 정답'+(lvTxt?' · '+lvTxt:'')+'</div></div>'
     +(ws.length?'<h3>다시 볼 문제</h3><div class="log">'+ws.map(r=>'<div style="display:block"><div>'+grStem(r.q)+'</div><div class="gans">정답: <b>'+esc(grAnsText(r.q))+'</b></div><div class="meta">'+esc(r.q.e)+'</div></div>').join('')+'</div>':'')
     +'<div class="acts"><button class="btn main" data-act="grgo" data-v="again">다시 풀기</button>'+(ws.length?'<button class="btn" data-act="grgo" data-v="redo">❌ 틀린 문제 다시</button>':'')+'<button class="btn" data-act="grquit">'+(grLes(g.key)?'개념 다시 보기':'문법 목록')+'</button></div>';
  }
  const q=g.cur.q,done=!!g.res,multi=q.t==='mc'&&q.a.length>1;
  let body='';
  if(q.t==='ch'||q.t==='mc'){
    const lab=q.t==='mc'?(i=>CIRC[i]):(i=>'abcde'[i]+'.');
    const picked=done?(Array.isArray(g.res.a)?g.res.a:[g.res.a]):[];
    body='<div class="vq-opts">'+q.o.map((o,k)=>{const good=done&&q.a.indexOf(k)>=0,bad=done&&!good&&picked.indexOf(k)>=0;
      return '<button class="vq-o'+(good?' good':bad?' bad':'')+(!done&&g.sel.indexOf(k)>=0?' sel':'')+'" data-act="grpick" data-v="'+k+'"'+(done?' disabled':'')+'><b>'+lab(k)+'</b> '+grFmt(o)+'</button>'}).join('')+'</div>'
     +(multi&&!done?'<div class="acts"><button class="btn main" data-act="grok"'+(g.sel.length?'':' disabled')+'>확인</button></div>':'');
  }else{
    const n=q.t==='mx'?q.a.length:1;
    body='<div class="gin">'+Array.from({length:n},(_,i)=>'<input type="text" id="grin'+i+'" class="grin'+(done?(g.res.ok?' ok':' bad'):'')+'" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+(n>1?(i+1)+'번째 고친 말':'여기에 영어로 쓰세요')+'" value="'+esc(done?(Array.isArray(g.res.a)?g.res.a[i]||'':g.res.a):g.val[i]||'')+'"'+(done?' disabled':'')+'>').join('')+'</div>'
     +(done?'':'<div class="acts"><button class="btn main" data-act="grok">확인</button></div><p class="meta">대소문자·마침표는 틀려도 괜찮아요.</p>');
  }
  const fb=done?'<p class="fb '+(g.res.ok?'ok':'bad')+'" role="status">'+(g.res.ok?'⭕ 정답이에요!':'❌ 정답: <b>'+esc(grAnsText(q))+'</b>')+'<br><span class="gexp">💡 '+esc(q.e)+'</span></p>'+(g.msg?'<p class="gmsg">'+esc(g.msg)+'</p>':'')+(g.msg2?'<p class="meta">'+esc(g.msg2)+'</p>':'')+'<div class="acts"><button class="btn main" data-act="grnext">다음 →</button></div>':'';
  const prog=Math.min(g.tot,g.n+(done||g.cur.re?0:1));
  return head+'<div class="meta">'+prog+' / '+g.tot+' &nbsp;<span class="gtag">'+GR_LV[q.lv]+'</span>'+(g.mode==='lv'?' &nbsp;지금 레벨: <b>'+GR_LV[g.lv]+'</b>':'')+(g.cur.re?' &nbsp;🔁 다시 나온 문제':'')+'</div>'
   +'<div class="bar"><i style="width:'+Math.round(prog/g.tot*100)+'%"></i></div>'
   +'<div class="vq-q gq">'+grStem(q)+'</div>'+body+fb;
}
/* 화면: 원장 */
function grTTabs(){const t=S.gt||'res';return '<div class="tabs" role="tablist">'+[['res','📊 학생 결과'],['try','👀 미리 풀어 보기'],['key','🔑 정답표']].map(x=>'<button role="tab" data-act="grt" data-v="'+x[0]+'" aria-selected="'+(t===x[0])+'">'+x[1]+'</button>').join('')+'</div>'}
function grTeacher(){
  const t=S.gt||'res';
  if(t==='key')return grTTabs()+grKeyView();
  const L=DB.students.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'ko'));
  if(S.gstu){const s=L.find(x=>x.uid===S.gstu);if(s)return grTTabs()+grStuView(s);S.gstu=null}
  return grTTabs()+'<h2>문법 학생 결과</h2><p class="meta">학생이 문제를 풀 때마다 자동으로 저장돼요. 이름을 누르면 틀린 문제와 학생이 쓴 답을 볼 수 있어요. 과정 열기/닫기는 오른쪽 버튼으로 해요.</p>'
   +(L.length?GRP.map(p=>'<h3>✏️ '+esc(p.title)+'</h3><div class="log">'+L.map(s=>{
      const on=grOn(s,p.id),done=p.lessons.filter(l=>s.gr&&s.gr[l.id]&&(s.gr[l.id].h||[]).length);
      const chips=done.map(l=>{const x=s.gr[l.id],last=x.h[x.h.length-1];return '<span class="pill p-lr">'+l.no+'. '+GR_LV[x.lv||1]+' '+last.s+'/'+last.t+'</span>'}).join(' ');
      return '<div style="flex-wrap:wrap"><button class="btn link" data-act="grstu" data-v="'+s.uid+'"><b>'+esc(s.name)+'</b></button><span class="wrongw">'+(chips||'<span class="meta">'+(on?'아직 안 풀었어요':'닫힘')+'</span>')+'</span><button class="btn'+(on?' main':'')+'" data-act="foldtog" data-v="'+s.uid+'|g_'+p.id+'">'+(on?'열림 ✓':'닫힘 (누르면 열기)')+'</button></div>'}).join('')+'</div>').join(''):'<p class="meta">등록된 학생이 없어요.</p>')
   +(S.fmsg?'<p class="fb '+(/못/.test(S.fmsg)?'bad':'ok')+'" role="status">'+esc(S.fmsg)+'</p>':'');
}
function grStuView(s){
  return '<button class="btn link" data-act="grstu" data-v="" style="align-self:flex-start">← 전체 학생</button><h2>'+esc(s.name)+' · 문법</h2>'
   +GRP.map(p=>'<h3>✏️ '+esc(p.title)+'</h3>'+p.lessons.filter(l=>l.qs.length).map(l=>{
     const x=(s.gr||{})[l.id];if(!x||(!(x.h||[]).length&&!x.pq))return '<p class="meta">'+l.no+'. '+esc(l.title)+' — 아직 안 풀었어요</p>';
     const wr=l.qs.filter(q=>x.x&&x.x[q.id]);
     return '<div class="card" style="cursor:default;min-height:0;align-items:stretch;gap:6px"><div class="row"><b>'+l.no+'. '+esc(l.title)+'</b><span class="pill p-lr">레벨 '+GR_LV[x.lv||1]+'</span></div>'
      +(x.pq?'<div class="meta">📝 개념 빈칸 퀴즈 최고 '+x.pq.b+'/'+x.pq.t+' ('+md(x.pq.d)+')</div>':'')+'<div class="meta">푼 횟수 '+x.h.length+'회'+(x.h.length?' · 최근: ':'')+x.h.slice(-5).reverse().map(h=>md(h.d)+' '+h.s+'/'+h.t).join(', ')+'</div>'
      +(wr.length?'<details><summary>다시 볼 문제 '+wr.length+'개</summary>'+wr.map(q=>'<div class="gkey"><div>'+grStem(q)+'</div>'+(x.wa&&x.wa[q.id]?'<div class="gwa">학생 답: '+esc(x.wa[q.id])+'</div>':'')+'<div class="gans">정답: <b>'+esc(grAnsText(q))+'</b> · 틀린 횟수 '+((x.w||{})[q.id]||1)+'</div></div>').join('')+'</details>':'<div class="meta">다시 볼 문제 없음 👍</div>')+'</div>'}).join('')).join('');
}
function grKeyView(){
  if(S.gk){const r=grLes(S.gk);if(r){const l=r.l;return '<button class="btn link" data-act="grkey" data-v="" style="align-self:flex-start">← 단원 목록</button><h2>🔑 '+l.no+'. '+esc(l.full)+'</h2><p class="meta">제가 만든 정답·해설이에요. 고칠 곳이 있으면 알려 주세요.</p>'
    +l.qs.map((q,i)=>'<div class="gkey"><div class="meta">'+(i+1)+'번 · '+(q.p?'📄 프린트 문제':'🆕 새 문제')+' · '+GR_LV[q.lv]+' · '+({ch:'고르기',mc:'객관식',fx:'틀린 곳 고치기',tx:'쓰기',mx:'여러 곳 고치기'})[q.t]+'</div>'+grStem(q)+(q.o?'<ol class="gol">'+q.o.map((o,k)=>'<li'+(q.a.indexOf(k)>=0?' class="ok"':'')+'>'+grFmt(o)+'</li>').join('')+'</ol>':'')+'<div class="gans">정답: <b>'+esc(grAnsText(q))+'</b>'+(q.t==='tx'&&q.a.length>1?'<br><span class="meta">이렇게 써도 정답: '+esc(q.a.slice(1).join(' / '))+'</span>':'')+'</div><div class="meta">해설: '+esc(q.e)+'</div></div>').join('');}S.gk=null}
  return '<h2>🔑 정답표</h2><p class="meta">단원을 누르면 문제·정답·해설을 볼 수 있어요. 학생은 「문제 풀기」에서 🆕 새 문제를, 「프린트 문제 다시 풀기」에서 📄 프린트 문제를 풀어요.</p>'+GRP.map(p=>'<h3>✏️ '+esc(p.title)+'</h3>'+(p.note&&p.note.length?'<div class="acts"><button class="btn" data-act="grprint" data-v="'+p.id+'|0">🖨 암기 노트 (힌트) 인쇄</button><button class="btn" data-act="grprint" data-v="'+p.id+'|1">🖨 예시 답안 인쇄</button></div>':'')+'<div class="units">'+p.lessons.filter(l=>l.qs.length).map(l=>'<button class="unit" data-act="grkey" data-v="'+l.id+'"><div class="row"><b>'+l.no+'. '+esc(l.title)+'</b></div><div class="meta">문제 '+l.qs.length+'개 (기본 '+l.qs.filter(q=>q.lv===1).length+' · 중간 '+l.qs.filter(q=>q.lv===2).length+' · 심화 '+l.qs.filter(q=>q.lv===3).length+')</div></button>').join('')+'</div>').join('');
}
function grAct(a,v){
  if(a==='grles'){S.gl=v;S.gs=null;S.gcm=null}
  else if(a==='grback'){S.gl=null}
  else if(a==='grgo'){const g=S.gs;
    if(v==='again'&&g)grStart(g.mode,g.key);
    else if(v==='redo'&&g)grStart(grLes(g.key)?'wrong':'wrongp',g.key,Array.from(new Set(g.wrong)));
    else grStart(v,S.gl)}
  else if(a==='grmix'){grStart('mix',v)}
  else if(a==='grwrongp'){grStart('wrongp',v)}
  else if(a==='grquit'){if(S.gs&&S.gs.n)grFinish();const k=S.gs&&S.gs.key;S.gs=null;if(k&&grLes(k))S.gl=k}
  else if(a==='grpick'){const g=S.gs;if(!g||!g.cur||g.res)return true;const q=g.cur.q,k=+v;if(q.t==='mc'&&q.a.length>1){const i=g.sel.indexOf(k);i>=0?g.sel.splice(i,1):g.sel.push(k)}else grAnswer(k)}
  else if(a==='grok'){const g=S.gs;if(!g||!g.cur||g.res)return true;const q=g.cur.q;
    if(q.t==='mc'){if(g.sel.length)grAnswer(g.sel.slice())}
    else{const vals=Array.from(document.querySelectorAll('.grin')).map(e=>e.value);vals.forEach((x,i)=>g.val[i]=x);if(!vals.some(x=>x.trim()))return true;grAnswer(q.t==='mx'?vals:vals[0])}}
  else if(a==='grnext'){grNext()}
  else if(a==='grcm'){S.gcm=v}
  else if(a==='grpqre'){if(S.gpq){S.gpq.val={};S.gpq.res=null}}
  else if(a==='grpqok'){const r=grLes(S.gl),P=S.gpq;if(!r||!P)return true;const B=grBlanks(r.l.c);Array.from(document.querySelectorAll('.gbl')).forEach(e=>{P.val[+e.id.slice(3)]=e.value});
    P.res=B.map((alts,i)=>alts.some(x=>grBN(x)===grBN(P.val[i]||'')));const ok=P.res.filter(Boolean).length,s=grMe(),x=GR(s,r.l.id);
    if(!x.pq||ok>=x.pq.b)x.pq={b:ok,t:B.length,d:today()};save();sfx(ok===B.length?'ok':'bad');if(ok===B.length)celebrate('Perfect!','빈칸을 모두 맞혔어요')}
  else if(a==='grprint'){const pr=String(v).split('|');grPrint(pr[0],pr[1]==='1');return false}
  else if(a==='grt'){S.gt=v;S.gs=null;S.gl=null;S.gk=null;S.gstu=null}
  else if(a==='grkey'){S.gk=v||null}
  else if(a==='grstu'){S.gstu=v||null}
  else if(a==='grphoto'){const r=grLes(S.gl);S.sec='hw';act('hwopen',{v:'__own'});if(S.draft&&r)S.draft.note='[문법 정리 노트] '+r.p.title+' · '+r.l.title}
  else return false;
  return true;
}
document.addEventListener('input',e=>{const id=e.target.id||'';if(id.indexOf('grin')===0&&S.gs)S.gs.val[+id.slice(4)]=e.target.value;if(id.indexOf('gbl')===0&&S.gpq){S.gpq.val[+id.slice(3)]=e.target.value}});
document.addEventListener('keydown',e=>{const id=(e.target&&e.target.id)||'';if(id.indexOf('gbl')===0&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();const ins=Array.from(document.querySelectorAll('.gbl')),i=ins.indexOf(e.target);if(i>=0&&i<ins.length-1)ins[i+1].focus();else act('grpqok',{});return}if(id.indexOf('grin')===0&&e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();const ins=Array.from(document.querySelectorAll('.grin')),i=ins.indexOf(e.target);if(i>=0&&i<ins.length-1)ins[i+1].focus();else act('grok',{})}});
function grReport(s,month){
  const hs=[];GRP.forEach(p=>{p.lessons.forEach(l=>{const x=(s.gr||{})[l.id];(x&&x.h||[]).forEach(h=>{if(String(h.d).slice(0,7)===month)hs.push(Object.assign({l},h))})});['mix','wrongp'].forEach(m=>{const x=(s.gr||{})[p.id+'_'+m];(x&&x.h||[]).forEach(h=>{if(String(h.d).slice(0,7)===month)hs.push(h)})})});
  const les=[];GRP.forEach(p=>p.lessons.forEach(l=>{if(hs.some(h=>h.l===l)){const x=s.gr[l.id];les.push(l.no+'. '+l.title+'('+GR_LV[x.lv||1]+')')}}));
  const tt=hs.reduce((a,h)=>a+h.t,0),sc=hs.reduce((a,h)=>a+h.s,0);
  let wn=0;GRP.forEach(p=>p.lessons.forEach(l=>{const x=(s.gr||{})[l.id];if(x&&x.x)wn+=Object.keys(x.x).length}));
  return{n:hs.length,q:tt,avg:tt?Math.round(sc/tt*100):null,les,wn};
}

function grHint(a){let shown=false;return Array.from(a).map(ch=>{if(/[A-Za-z가-힣]/.test(ch)){if(!shown){shown=true;return ch}return /[가-힣]/.test(ch)?'○':'_'}if(ch===' '){shown=false;return ' '}return ch}).join('')}
function grPrint(pid,ans){
  const p=GRP.find(x=>x.id===pid);if(!p)return;
  const E=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const item=t=>E(t).replace(/\{\{(.+?)\}\}/g,(x,a)=>ans?'<span class="ab">'+a+'</span>':'<span class="hb">'+grHint(a)+'</span>');
  let html='',open=false;
  p.note.forEach(ln=>{if(ln.startsWith('#')){if(open)html+='</div>';html+='<div class="sec"><h2>'+E(ln.slice(1).trim())+'</h2>';open=true}else html+='<p>'+item(ln.replace(/^-\s*/,'• '))+'</p>'});
  if(open)html+='</div>';
  const lines=n=>'<div class="lines">'+'<div></div>'.repeat(n)+'</div>';
  const doc='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>스스로 암기 노트 · '+E(p.title)+'</title><style>'
   +'@page{size:A4;margin:13mm}*{box-sizing:border-box}body{font-family:"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#222;font-size:12.5px;line-height:2;margin:0 auto;max-width:190mm;padding:8px}'
   +'.top{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #222;padding-bottom:4px}h1{font-size:20px;margin:0;line-height:1.3}.brand{font-size:11px;color:#9A6A00;letter-spacing:.08em}'
   +'.who{display:flex;gap:28px;margin:6px 0 4px}.who span{display:inline-block;min-width:90px;border-bottom:1px solid #444}.tip{font-size:11.5px;color:#555;background:#FFF8E6;border:1px solid #EBDDB8;border-radius:8px;padding:4px 10px;line-height:1.6;margin:6px 0}'
   +'h2{font-size:13.5px;margin:10px 0 0;padding:1px 8px;background:#FCE8A4;border-radius:6px;line-height:1.8}p{margin:0 0 0 6px}.sec{break-inside:avoid}'
   +'.hb{display:inline-block;min-width:5.5em;border-bottom:1px solid #333;color:#8a8a8a;font-family:ui-monospace,Menlo,monospace;letter-spacing:2px;padding:0 6px 0 2px;line-height:1.5}.ab{color:#B4452C;font-weight:700;border-bottom:1px solid #B4452C;padding:0 3px}'
   +'.lines div{border-bottom:1px solid #bbb;height:30px}.last{break-inside:avoid}.ans{color:#B4452C;font-weight:700}.pbtn{position:fixed;right:12px;top:12px;font-size:15px;padding:8px 14px}@media print{.pbtn{display:none}}'
   +'</style></head><body><button class="pbtn" onclick="window.print()">🖨 인쇄</button><div class="top"><div><div class="brand">EJ ENGLISH · 스스로 암기 노트'+(ans?' · <span class="ans">예시 답안</span>':'')+'</div><h1>'+E(p.title)+'</h1></div><div style="font-size:11px;color:#777">'+E(p.sub)+'</div></div>'
   +'<div class="who">이름 <span></span> 학년 <span></span> 날짜 <span></span></div>'
   +'<div class="tip">'+(ans?'빨간 글씨가 예시 답안이에요.':'밑줄의 <b>첫 글자</b>가 힌트예요. ( _ = 영어 한 글자, ○ = 한글 한 글자 ) 앱의 개념 정리를 보지 않고 먼저 써 본 뒤, 모르는 것만 확인해서 채워요.')+'</div>'
   +html
   +'<div class="last"><h2>✍️ 오늘 가장 헷갈렸던 점 한 가지</h2>'+lines(2)+'<h2>✍️ 내가 만든 예문 2개 (to부정사 1개, 동명사 1개)</h2>'+lines(2)+'</div>'
   +'<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body></html>';
  const w=window.open('','_blank');
  if(!w){S.cmsg='팝업이 막혀서 인쇄 창을 열지 못했어요. 브라우저에서 팝업을 허용해 주세요.';render();return}
  w.document.open();w.document.write(doc);w.document.close();
}
