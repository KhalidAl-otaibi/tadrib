// المسار: الدرس، وبوَّابة الإتقان، والعلاج من الخريطة، وانتقاء الجلسة. بلا واجهة، ليُختبر وحده (اختبر_المسار.js).
// حالُ المهارة S.sk: lvl (0 لم تُتقن، 1 أُتقن أيسرُها، 2 أُتقنت)، run إصاباتٌ متتابعة، bad أخطاءٌ متتابعة،
//   box/due موعدُ المراجعة، les تحتاج درسًا، need يُبدأ بها، fail دروسٌ لم تتمّ، last آخرُ يوم
(function(R){
const DAY=86400000,IVL=[0,1,2,4,7,14],RUN=3,LESMAX=6;
R.MASAR=function(o){
  const {Q,ZF,KHA,EXTRA}=o,rnd=o.rnd||Math.random,today=o.today,S=o.S;
  const byId=Object.fromEntries(Q.map(q=>[q.id,q])),CORE=Q.filter(q=>!EXTRA.includes(q.مهارة)),SK=[...new Set(CORE.map(q=>q.مهارة))],QISM=Object.fromEntries(Q.map(q=>[q.مهارة,q.قسم]));
  const has2=s=>Q.some(q=>q.مهارة===s&&q.مستوى===2);
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const NODES=KHA.flatMap((k,i)=>k.عقد.map(n=>Object.assign({b:i},n))),NB=Object.fromEntries(NODES.map(n=>[n.b+n.id,n]));
  const blank=()=>({lvl:0,run:0,bad:0,box:0,due:0,les:0,need:0,fail:0,last:0});
  const sk=s=>S().sk[s]||(S().sk[s]=blank());
  const peek=s=>S().sk[s]||blank();
  const zbox=f=>(S().zad[f.id]||{box:0}).box;

  // ترقيةُ التقدُّم القديم: كان الحسابُ للسؤال وحده
  function migrate(){
    const st=S();if(st.sk)return false;st.sk={};
    for(const s of SK){let r=0,w=0,d=Infinity;for(const q of Q)if(q.مهارة===s){const c=st.cards[q.id];if(c){r+=c.right;w+=c.wrong;d=Math.min(d,c.due)}}
      if(!r&&!w)continue;const k=sk(s);
      if(r>=4&&r/(r+w)>=.8){k.lvl=1;k.box=1}else{k.run=w?0:Math.min(r,RUN-1);k.les=w?1:0}
      k.due=Math.min(d,today()+2*DAY)}
    return true}

  // انتقاءُ سؤال: ما لم يُرَ أوَّلًا، ثم المولَّد، ثم أقدمُ ما رُئي. used: ما مرَّ في هذه الجلسة
  function pick(s,lvl,used,near){
    const c=S().cards,all=Q.filter(q=>q.مهارة===s);let p=all.filter(q=>q.مستوى===lvl);if(!p.length)p=all;
    const fresh=p.filter(q=>q.gen||!used.has(q.id));if(fresh.length)p=fresh;else if(lvl<2)p=p.filter(q=>!near||q.id!==near.id||p.length===1);else{const x=all.filter(q=>q.gen||!used.has(q.id));if(x.length)p=x}
    const sc=q=>(near&&near.قطعة&&q.قطعة===near.قطعة?-4:0)+(near&&near.id===q.id?3:0)+(q.gen?(used.has(q.id)?1.5:.5):c[q.id]?2+(c[q.id].last||0)/1e14:0);
    return shuffle(p).sort((a,b)=>sc(a)-sc(b))[0]}
  const real=(q,used)=>{used.add(q.id);if(!q.gen)return q;let g,k;for(let i=0;i<9;i++){g=q.gen();k='='+(g.نص||'')+(g.رسمة||'')+(g.مقارنة||'')+g.خيارات[0];if(!used.has(k))break}used.add(k);return Object.assign({},q,g)};

  // تقديرُ المهارة. يعيد: 'easy' أُتقن الأيسر، 'full' أُتقنت، 'drop' رجعت، أو ''
  function grade(q,ok,{rushed,old}={}){
    const s=q.مهارة,t=today(),k=sk(s);k.last=t;
    if(!ok){k.run=0;k.bad++;k.box=Math.min(k.box,1);k.due=t+DAY;if(!k.lvl)k.les=1;
      if(k.bad>=2){k.need=1;if(k.lvl&&(q.مستوى<2||k.lvl===2)){k.lvl--;k.bad=0;if(!k.lvl)k.les=1;return'drop'}}return''}
    k.bad=0;if(rushed||old)return'';
    if(k.lvl===1&&q.مستوى<2&&has2(s))return'';          // بعد الأيسر لا يُحسب إلا الأصعب
    k.run++;k.need=0;
    if(k.lvl){if(k.due<=t){k.box=Math.min(k.box+1,IVL.length-1);k.due=t+IVL[k.box]*DAY}}
    if(k.lvl<2&&k.run>=RUN){k.lvl++;k.run=0;k.les=0;k.fail=0;if(k.lvl===1){k.box=1;k.due=t+DAY;return'easy'}return'full'}
    return''}

  // ما تقوم عليه المهارة أو السؤال في الخريطة، طبقةً بعد طبقة
  function nodesOf(q){const l=NODES.filter(n=>n.c.includes(q.id));return l.sort((a,b)=>a.c.length-b.c.length).slice(0,1)}
  function layers(q){let cur=nodesOf(q),seen=new Set(),out=[];while(cur.length){const nx=[];for(const n of cur)for(const p of n.p){const k=n.b+p;if(!seen.has(k)){seen.add(k);nx.push(NB[k])}}if(nx.length)out.push(nx);cur=nx}return out}
  const nodeSkills=n=>[...new Set(n.c.map(i=>byId[i].مهارة))];
  const facts=n=>ZF.filter(f=>n.zn.includes(f.n));
  function strength(n){ // 0 ضعيفة … 1 راسخة؛ null: لا مادَّة لها في التطبيق
    const z=facts(n);if(z.length)return z.filter(f=>zbox(f)>=2).length/z.length;
    if(n.c.length)return peek(nodeSkills(n)[0]).lvl?1:.3;return null}
  // العلاج: أقربُ أساسٍ ضعيفٍ تحت السؤال. فإن رسخ ما تحته أو لم يكن له أساسٌ في التطبيق فمثالٌ محلول
  function remedy(q,used){
    for(const L of layers(q)){const w=L.map(n=>({n,v:strength(n)})).filter(x=>x.v!==null&&x.v<.7).sort((a,b)=>a.v-b.v)[0];if(!w)continue;
      const z=facts(w.n);
      if(z.length){const l=shuffle(z).sort((a,b)=>zbox(a)-zbox(b)).slice(0,3);return{n:w.n,z:l}}
      const s=nodeSkills(w.n)[0],a=pick(s,1,used),r1=real(a,used);return{n:w.n,q:[r1,real(pick(s,1,used,a),used)]}}
    return{ex:real(pick(q.مهارة,1,used,q),used)}}
  const ready=s=>{const q=Q.find(q=>q.مهارة===s),l=layers(q).flat().map(strength).filter(v=>v!==null);return l.length?l.reduce((a,b)=>a+b,0)/l.length:.5};

  // الجلسة: مراجعةٌ ثم درسٌ ثم مراجعةٌ ثم درس. خطوةٌ {k:'rev'|'les'|'old', s, q}
  function plan(LEN){
    const t=today(),used=new Set(),c=S().cards;
    const cand=shuffle(SK.filter(s=>{const k=peek(s);return !k.lvl&&(k.les||!k.run)}))
      .map(s=>({s,v:(peek(s).need?3:0)+(peek(s).les?2:0)+ready(s)-(peek(s).fail?1:0)+(peek(s).fail&&peek(s).last===t?-9:0)})).filter(x=>x.v>-5).sort((a,b)=>b.v-a.v).map(x=>x.s);
    const les=[];for(const s of cand)if(les.length<2&&!les.some(x=>QISM[x]===QISM[s]))les.push(s);
    let room=LEN-les.length*RUN;
    const R0=SK.filter(s=>!les.includes(s)&&(peek(s).lvl||(peek(s).run&&!peek(s).les))),rk=s=>{const k=peek(s);return(k.need?-9:0)+(k.due<=t?-4:0)+(k.lvl?0:-2)+k.lvl*.5+(k.due-t)/DAY/20};
    const rs=shuffle(R0).sort((a,b)=>rk(a)-rk(b)),rev=[];
    const oldm=shuffle(CORE.filter(q=>!q.gen&&c[q.id]&&c[q.id].due<=t&&c[q.id].box===1&&c[q.id].wrong&&q.مستوى<=peek(q.مهارة).lvl+1&&!les.includes(q.مهارة))).slice(0,2);
    oldm.forEach(q=>{used.add(q.id);rev.push({k:'old',s:q.مهارة,q});room--});
    for(let turn=0;room>0&&rs.length&&turn<3;turn++)for(const s of rs){if(room<=0)break;const q=pick(s,peek(s).lvl?2:1,used);rev.push({k:'rev',s,q:real(q,used)});room--}
    for(const s of cand)if(room>=RUN&&!les.includes(s)){les.push(s);room-=RUN}      // أوَّلُ الأيَّام: لا مراجعةَ بعد، فدروسٌ أكثر
    const out=[],R1=shuffle(rev),per=Math.ceil(R1.length/(les.length+1))||0;
    les.forEach(s=>{out.push(...R1.splice(0,per));let a=null;for(let i=0;i<RUN;i++){const b=pick(s,1,used,a);out.push({k:'les',s,q:real(b,used),first:!i});a=b}});
    out.push(...R1);return{steps:out,used,les}}

  // التحدِّي الموقوت: ممَّا أُتقن وحده
  const quizSkills=()=>SK.filter(s=>peek(s).lvl>0);
  function quiz(n){const used=new Set(),l=shuffle(quizSkills()),out=[];for(let i=0;out.length<n&&i<n*2;i++){const s=l[i%l.length];out.push(real(pick(s,peek(s).lvl===2||i%2?2:1,used),used))}return out}

  // الزاد: نصفا مجموعتين متباعدتين في كلِّ مرَّة، لا مجموعةٌ كاملةٌ متشابهة. يُقدَّم ما طلبه العلاج ثم الأولويَّة، ويُترك ما فُتح في المرَّة السابقة إن وُجد غيره
  function zadNew(){
    // ما جهلته في «جولة المعلومات» يتقدَّم، وما عرفته كلَّه يتأخَّر
    const sb=g=>({0:0,2:2}[(S().sabr||{})[nm(g)]]??1),un=g=>ZF.filter(f=>f.g===g&&!S().zad[f.id]),nd=S().zneed||[],nm=g=>ZF.find(f=>f.g===g).n,last=[].concat(S().zlast??[]);
    const G=[...new Set(ZF.map(f=>f.g))].filter(g=>un(g).length).sort((a,b)=>(last.includes(a)?1:0)-(last.includes(b)?1:0)||(nd.includes(nm(b))?1:0)-(nd.includes(nm(a))?1:0)||sb(a)-sb(b)||a-b);
    const kin=g=>nm(g).split(' ')[0],g1=G[0],g2=G.find(g=>g!==g1&&kin(g)!==kin(g1)&&!/حيوان|أصوات/i.test(nm(g)+nm(g1)))??G[1],gs=[g1,g2].filter(g=>g!==undefined);
    return{gs,l:gs.flatMap(g=>{const all=ZF.filter(f=>f.g===g),r=un(g),half=r.filter(f=>all.indexOf(f)%2===0);return(half.length?half:r).slice(0,3)})}}   // ثلاثٌ من كلِّ مجموعة: تُعلَّم واحدةً واحدة

  // أسرعُ من أن يُقرأ السؤال
  const rushed=(q,ms)=>q.مهارة!=='جدول الضرب'&&ms<Math.min(6000,1800+70*String(q.نص||'').split(/\s+/).length);
  const state=s=>{const k=peek(s);return k.lvl===2?3:k.lvl===1?2:k.last||k.run||k.les?1:0};
  return{migrate,pick,real,grade,remedy,plan,quiz,quizSkills,zadNew,rushed,state,ready,peek,sk,layers,strength,nodesOf,nodeSkills,facts,NODES,NB,SK,QISM,RUN,LESMAX,DAY,IVL,shuffle}};
})(typeof window!=='undefined'?window:globalThis);
