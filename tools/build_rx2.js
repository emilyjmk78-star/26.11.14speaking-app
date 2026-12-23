/* tools/rx2_data.js 의 단어를 index.html 의 EXTRA 에 넣어요. 다시 실행하면 기존 rx2 단원을 새 내용으로 바꿔요.
   사용: node tools/build_rx2.js */
const fs=require('fs'),path=require('path'),F=path.join(__dirname,'..','index.html');
const DATA=require('./rx2_data.js'),EN={'명':'n.','동':'v.','형':'adj.','부':'adv.','숙':'phr.'};
const src=fs.readFileSync(F,'utf8'),lines=src.split('\n'),li=lines.findIndex(l=>l.startsWith('const EXTRA=['));
let line=lines[li];
const cut=line.indexOf(', {"id": "rx2_');                       /* rx2 단원은 항상 맨 끝에 있어야 함 */
if(cut>=0){const rest=JSON.parse('['+line.slice(cut+2).replace(/;\s*$/,''));if(rest.some(u=>u.course!=='rx2'))throw Error('rx2 뒤에 다른 단원이 있어요')
  line=line.slice(0,cut)+'];'}
line=line.replace(/, \{"id": "rx1_7b".*$/,'];');              /* 예전에 1권에 있던 7B 제거 (맨 끝 단원) */
const OLD=JSON.parse(line.slice(12).replace(/;\s*$/,''));
const list=s=>s?s.split(', '):[],die=m=>{throw Error(m)};
const q2=(s,id)=>{const [t,w]=s.split('|'),p=t.split('*');
  if(p.length===5)return[p[0],p[1]+p[2]+p[3],p[4],w,'base'];                 /* change ~ into another language 처럼 떨어진 표현 */
  if(p.length!==3)die(id+' q2 '+s);return[p[0],p[1],p[2],w,'base']};
const q3=s=>{const [title,t]=s.split('|'),w=[],part=[];t.split(/\{([^}]+)\}/).forEach((x,i)=>{if(i%2){w.push(x);part.push(w.length)}else part.push(x)});return{title,parts:[part],ans:w.map(x=>[x]),w}};
const out=DATA.map(d=>{
  let words,vw;
  if(d.from){
    const o=JSON.parse(fs.readFileSync(path.join(__dirname,'..','data',d.from),'utf8'));
    words=o.words.map((x,i)=>{const w=x.w,p=x.senses[0].p;return{n:d.n+i,w,say:w,senses:[{p,k:d.ko[w]}],rel:[],ph:[],ex:x.ex,def:['('+EN[p]+') '+d.def[w]],syn:list(d.syn[w]),ant:list(d.ant[w]),hl:[w].concat(d.hl[w]?d.hl[w].split(' '):[])}});
    vw=Object.assign({},o.vw,{k:d.id});
  }else{
    words=d.w.map((x,i)=>{const [w,p,k,def,syn,ant,hl,...ex]=x;
      const senses=[{p,k}];if(w==='bite')senses.push({p:'명',k:'물기'});
      return{n:d.n+i,w,say:w,senses,rel:[],ph:[],ex:ex.map(e=>({en:e[0],ko:e[1]})),def:['('+(w==='bite'?'v./n.':EN[p])+') '+def],syn:list(syn),ant:list(ant),hl:(w.includes(' ')?[]:[w]).concat(hl?hl.split(' '):[])}});
    vw={k:d.id,story:{title:d.story[0],sub:d.story[1],s:d.story[2]},q1:d.q1.map(s=>s.split('|')),q2:d.q2.map(s=>q2(s,d.id)),q3:d.q3.map(q3),q4:d.q4.map(s=>{const a=s.split('|');return[a[0],a[1],a.slice(2)]})};
  }
  /* 검사: 단어마다 문제가 하나씩 있는지 */
  const W=words.map(x=>x.w).sort().join();
  [['q1',vw.q1.map(x=>x[0])],['q2',vw.q2.map(x=>x[3])],['q3',vw.q3.flatMap(x=>x.w)],['q4',vw.q4.map(x=>x[0])]].forEach(([k,a])=>{if(a.slice().sort().join()!==W)die(d.id+' '+k+' 단어 불일치')});
  vw.q1.concat(vw.q4).forEach(x=>{if(x[1].split('____').length!==2)die(d.id+' 빈칸 '+x[1])});
  vw.q4.forEach(x=>{if(new Set(x[2]).size!==4)die(d.id+' 보기 '+x[0])});
  const st=vw.story.s.join(' ').toLowerCase().match(/[a-z]+/g);
  words.forEach(x=>{if(!x.hl.some(h=>st.includes(h)))die(d.id+' 이야기에 없음 '+x.w);x.ex.forEach(e=>{if(!x.hl.some(h=>e.en.toLowerCase().match(/[a-z]+/g).includes(h)))die(d.id+' 예문 '+x.w+': '+e.en)})});
  return{id:d.id,title:d.title,sub:d.sub,course:'rx2',words,vw};
});
const ns=new Set(OLD.flatMap(u=>u.words.map(w=>w.n)));out.forEach(u=>u.words.forEach(w=>{if(ns.has(w.n))die('번호 겹침 '+w.n);ns.add(w.n)}));
lines[li]=line.replace(/\];\s*$/,'')+', '+out.map(u=>JSON.stringify(u).replace(/^\{"id":/,'{"id": ')).join(', ')+'];';
fs.writeFileSync(F,lines.join('\n'));
console.log(out.map(u=>u.title+' '+u.words.length+'개').join(', '));
