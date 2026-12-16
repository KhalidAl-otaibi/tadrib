// مولِّد الأسئلة: لكلِّ فكرةٍ صيغٌ لا تنتهي. الخيار الأوَّل هو الصحيح دائمًا. كلُّ مولِّدٍ يُعيد معه «برهان» يفحصه اختبر_المولِّد.js بحسابٍ مستقلّ.
(function(root){
"use strict";
let rnd=Math.random;
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1)), pick=a=>a[R(0,a.length-1)];
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
// العدد والمعدود: s مفرد، d مثنَّى، p جمعٌ مجرور، a مفردٌ منصوب، g مفردٌ مجرور
const W={riyal:{s:'ريالٌ واحد',d:'ريالان',dg:'ريالين',p:'ريالات',a:'ريالًا',g:'ريال'},daftar:{dg:'دفترين',p:'دفاتر',a:'دفترًا',g:'دفتر'},
 safha:{dg:'صفحتين',p:'صفحات',a:'صفحةً',g:'صفحة'},talib:{dg:'طالبتين',p:'طالبات',a:'طالبةً',g:'طالبة'},tamra:{dg:'تمرتين',p:'تمرات',a:'تمرةً',g:'تمرة'},bint:{dg:'بنتين',p:'بنات',a:'بنتًا',g:'بنت'},yawm:{dg:'يومين',p:'أيَّام',a:'يومًا',g:'يوم'},kura:{dg:'كرتين',p:'كرات',a:'كرةً',g:'كرة'},daq:{dg:'دقيقتين',p:'دقائق',a:'دقيقةً',g:'دقيقة'},muth:{dg:'مثلَّثين',p:'مثلَّثات',a:'مثلَّثًا',g:'مثلَّث'},murab:{dg:'مربَّعين',p:'مربَّعات',a:'مربَّعًا',g:'مربَّع'},bayt:{dg:'بيتين',p:'بيوت',a:'بيتًا',g:'بيت'},kharaza:{dg:'خرزتين',p:'خرزات',a:'خرزةً',g:'خرزة'},litr:{dg:'لترين',p:'لترات',a:'لترًا',g:'لتر'},sm:{dg:'سنتيمترين',p:'سنتيمترات',a:'سنتيمترًا',g:'سنتيمتر'},sunduq:{dg:'صندوقين',p:'صناديق',a:'صندوقًا',g:'صندوق'}};
const ad=(n,w)=>{w=W[w];const m=n%100;return n===2?w.dg:m>=3&&m<=10?n+' '+w.p:m>=11?n+' '+w.a:n+' '+w.g};
// أربعة أعدادٍ متمايزة موجبة أوَّلها الصحيح
function nums(v,c){const o=[v];for(const x of mix(c))if(o.length<4&&x>0&&Number.isInteger(x)&&!o.includes(x))o.push(x);let k=1;while(o.length<4){for(const x of[v+k,v-k])if(o.length<4&&x>0&&!o.includes(x))o.push(x);k++}return o.map(String)}

/* ───── رسم ───── */
const svg=(w,h,b,c='')=>`<svg class="fig ${c}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${b}</svg>`;
const INK='#14284b',BLUE='#1f6fb3',PALE='#dcebf7',GOLD='#e9a23b';
const norm=c=>{const x=Math.min(...c.map(p=>p[0])),y=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-x,p[1]-y]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const rot=c=>norm(c.map(([x,y])=>[-y,x])), mir=c=>norm(c.map(([x,y])=>[-x,y])), rotn=(c,n)=>{c=norm(c);while(n--)c=rot(c);return c}, key=c=>JSON.stringify(norm(c));
const poly=c=>{c=norm(c);const s=22,w=Math.max(...c.map(p=>p[0]))+1,h=Math.max(...c.map(p=>p[1]))+1,ox=(100-w*s)/2,oy=(100-h*s)/2;return svg(100,100,c.map(([x,y])=>`<rect x="${ox+x*s}" y="${oy+y*s}" width="${s}" height="${s}" fill="${BLUE}" stroke="#fff" stroke-width="1.6"/>`).join(''))};
// أشكالٌ لا تماثل فيها: لا تنطبق على مرآتها ولا على نفسها بدورانٍ ناقص
const SH=[[[0,0],[0,1],[0,2],[1,2]],[[0,0],[0,1],[0,2],[0,3],[1,3]],[[0,0],[1,0],[0,1],[1,1],[0,2]],[[1,0],[2,0],[0,1],[1,1],[1,2]],[[0,0],[0,1],[0,2],[0,3],[1,1]],[[0,0],[0,1],[1,1],[1,2],[1,3]],[[0,0],[1,0],[0,1],[0,2],[1,2],[0,3]],[[0,0],[0,1],[0,2],[1,2],[2,2],[2,1],[0,3]]];

function dawaran(hard){return()=>{const i=R(0,SH.length-1),b=rotn(SH[i],R(0,3)),t=R(1,3),ok=rotn(b,t),m=mir(b);
  let bad;if(hard)bad=mix([0,1,2,3]).slice(0,3).map(n=>rotn(m,n));
  else{const others=mix(SH.filter((_,j)=>j!==i)).slice(0,2).map(s=>rotn(s,R(0,3)));bad=[rotn(m,R(0,3)),...others]}
  return{طلب:'أيُّ الأشكال هو هذا الشكلُ نفسُه بعد تدويره، من غير أن يُقلَب؟',رسمة:poly(b),خيارات:[ok,...bad].map(poly),
   شرح:`أديري الشكل ${t===2?'نصفَ دورة':'ربعَ دورة'} في ذهنك فيصير هو الجواب. ${hard?'وسائرُ الأشكال صورتُه في المرآة، فلا تنطبق عليه مهما أُديرت.':'وفي الخيارات صورتُه في المرآة، وهي لا تنطبق عليه مهما أُديرت.'}`,برهان:{n:'rot',b,o:[ok,...bad]}}}}
function mirat(){const b=rotn(pick(SH),R(0,3)),m=mir(b),o=[m,b,rotn(b,2),rotn(m,2)];
  return{طلب:'وُضعت مرآةٌ قائمةٌ إلى جانب الشكل. كيف يظهر فيها؟',رسمة:svg(150,100,poly(b).replace(/^<svg[^>]*>|<\/svg>$/g,'')+`<line x1="118" x2="118" y1="4" y2="96" stroke="${GOLD}" stroke-width="5"/><g stroke="${GOLD}" stroke-width="2">${[10,28,46,64,82].map(y=>`<line x1="121" x2="132" y1="${y+8}" y2="${y}"/>`).join('')}</g>`),خيارات:o.map(poly),
   شرح:'المرآةُ القائمة تبدِّل اليمينَ واليسار، ولا تبدِّل الأعلى والأسفل. فما كان أقربَ إلى المرآة بقي أقربَ إليها.',برهان:{n:'mir',b,o}}}
function shadh(){const b=rotn(pick(SH),R(0,3)),t=mix([0,1,2,3]).slice(0,3),o=[rotn(mir(b),R(0,3)),...t.map(n=>rotn(b,n))];
  return{طلب:'ثلاثةٌ منها شكلٌ واحدٌ أُدير، وواحدٌ لا ينطبق عليها مهما أُدير. أيُّها المختلف؟',خيارات:o.map(poly),شرح:'اختاري شكلًا وأديريه في ذهنك على البقيَّة. المختلفُ صورةٌ في المرآة، فلا ينطبق إلا إذا قُلِب.',برهان:{n:'odd',o}}}

// مصفوفات: الخليَّة {sh,fl,ct}
const SHP=['circle','square','tri','star'],NM={circle:'الدائرة',square:'المربَّع',tri:'المثلَّث',star:'النجمة'};
function glyph(sh,x,y,r,fl){const f=fl===0?'#fff':fl===1?PALE:BLUE,a=`fill="${f}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
  if(sh==='circle')return`<circle cx="${x}" cy="${y}" r="${r}" ${a}/>`;
  if(sh==='square')return`<rect x="${x-r*.9}" y="${y-r*.9}" width="${r*1.8}" height="${r*1.8}" ${a}/>`;
  if(sh==='tri')return`<path d="M${x} ${y-r}L${x+r} ${y+r*.8}L${x-r} ${y+r*.8}Z" ${a}/>`;
  let d='';for(let i=0;i<10;i++){const q=-Math.PI/2+i*Math.PI/5,k=i%2?r*.45:r*1.08;d+=(i?'L':'M')+(x+k*Math.cos(q)).toFixed(1)+' '+(y+k*Math.sin(q)).toFixed(1)}return`<path d="${d}Z" ${a}/>`}
const cellG=(c,ox,oy,s)=>{const P={1:[[.5,.5]],2:[[.29,.5],[.71,.5]],3:[[.5,.28],[.28,.71],[.72,.71]]}[c.ct],r=c.ct===1?s*.28:s*.17;return P.map(p=>glyph(c.sh,ox+p[0]*s,oy+p[1]*s,r,c.fl)).join('')};
const cellSvg=c=>svg(100,100,cellG(c,0,0,100)), ck=c=>c.sh+c.fl+c.ct;
function masfufa(n){return()=>{const s=n===2?90:76,sh=mix(SHP).slice(0,n),fl=n===2?mix([0,1,2]).slice(0,2).sort():[0,1,2],g=[];let why;
  const rule=n===2?R(0,1):R(0,2), k=R(1,2);
  for(let r=0;r<n;r++)for(let c=0;c<n;c++){
    if(n===2)g.push(rule?{sh:sh[r],fl:fl[c]===0?0:2,ct:c+1}:{sh:sh[r],fl:c?2:0,ct:k});
    else if(rule===0)g.push({sh:sh[r],fl:2,ct:c+1});
    else if(rule===1)g.push({sh:sh[r],fl:fl[c],ct:k});
    else g.push({sh:sh[(r+c)%3],fl:fl[r],ct:c+1})}
  if(n===2&&rule)for(const c of g)c.fl=2;
  why=n===2?(rule?'في كلِّ صفٍّ يبقى الشكلُ ويزيد عددُه من واحدٍ إلى اثنين.':'في كلِّ صفٍّ يبقى الشكلُ وعددُه، ويصير الفارغُ ملوَّنًا.')
   :rule===0?'في كلِّ صفٍّ شكلٌ واحد، ويزيد العددُ: واحد، ثم اثنان، ثم ثلاثة.':rule===1?'في كلِّ صفٍّ شكلٌ واحد، ويشتدُّ اللون: فارغ، ثم فاتح، ثم غامق.':'في كلِّ صفٍّ الأشكالُ الثلاثةُ كلُّها بلونٍ واحد، ويزيد العددُ من عمودٍ إلى عمود.';
  // الصفُّ يُقرأ من اليمين، فالعمود الأوَّل في الذهن هو الأيمن في الرسم
  const L=n*s,body=g.map((c,i)=>{const r=Math.floor(i/n),x=(n-1-i%n)*s,y=r*s;return`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="#b9c4d6" stroke-width="1.5"/>`+(i===n*n-1?`<text x="${x+s/2}" y="${y+s*.68}" font-size="${s*.5}" text-anchor="middle" fill="#b3621f" font-weight="700">؟</text>`:cellG(c,x,y,s))}).join('');
  const a=g[n*n-1],o=[a],seen=new Set([ck(a)]),cand=mix([...sh.filter(x=>x!==a.sh).map(x=>({...a,sh:x})),...[0,2].filter(x=>x!==a.fl).map(x=>({...a,fl:x})),...[1,2,3].filter(x=>x!==a.ct).map(x=>({...a,ct:x}))]);
  for(const c of cand)if(o.length<4&&!seen.has(ck(c))){o.push(c);seen.add(ck(c))}
  return{طلب:'اقرئي كلَّ صفٍّ من اليمين. ما الذي يحلُّ محلَّ علامة الاستفهام؟',رسمة:svg(L,L,body,'wide'),خيارات:o.map(cellSvg),شرح:why+` فالناقص: الشكلُ ${NM[a.sh]}، والعددُ ${a.ct}، واللونُ ${['فارغ','فاتح','غامق'][a.fl]}.`,برهان:{n:'mat',g,size:n,o}}}}

// طيُّ الورق: شبكة ٤×٤، الثقوب [صفّ،عمود]
const sheet=(h,o={})=>{const s=22,x0=6,y0=6,c0=o.c0||0,c1=o.c1||4,r0=o.r0||0,r1=o.r1||4;let b='';if(c0||c1<4||r0||r1<4)b+=`<rect x="${x0}" y="${y0}" width="88" height="88" fill="none" stroke="#b9c4d6" stroke-dasharray="4 4"/>`;
  b+=`<rect x="${x0+c0*s}" y="${y0+r0*s}" width="${(c1-c0)*s}" height="${(r1-r0)*s}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  if(o.v)b+=`<line x1="50" x2="50" y1="6" y2="94" stroke="#b3621f" stroke-width="2" stroke-dasharray="5 4"/><path d="M74 44Q50 22 28 42M28 42l2-10M28 42l10-2" fill="none" stroke="#b3621f" stroke-width="2.5"/>`;
  if(o.h)b+=`<line y1="50" y2="50" x1="${x0+c0*s}" x2="${x0+c1*s}" stroke="#b3621f" stroke-width="2" stroke-dasharray="5 4"/><path d="M${o.hx||50} 76Q${(o.hx||50)+22} 50 ${(o.hx||50)+2} 28M${(o.hx||50)+2} 28l10 2M${(o.hx||50)+2} 28l-1 10" fill="none" stroke="#b3621f" stroke-width="2.5"/>`;
  return b+h.map(([r,c])=>`<circle cx="${x0+c*s+s/2}" cy="${y0+r*s+s/2}" r="6.5" fill="${INK}"/>`).join('')};
const hk=h=>JSON.stringify([...new Set(h.map(String))].sort());
function tayy(two){return()=>{const steps=[],V=h=>h.flatMap(([r,c])=>[[r,c],[r,3-c]]),H=h=>h.flatMap(([r,c])=>[[r,c],[3-r,c]]);let h,ok,bad,why,dir=0;
  if(two){h=[[R(0,1),R(0,1)]];const[r,c]=h[0];if(R(0,2))h.push(R(0,1)?[1-r,c]:R(0,1)?[r,1-c]:[1-r,1-c]);ok=H(V(h));bad=[V(h),H(h),h.flatMap(([r,c])=>[[r,c],[r,c+2],[r+2,c],[r+2,c+2]])];steps.push(sheet([],{v:1}),sheet([],{c1:2,h:1,hx:22}),sheet(h,{c1:2,r1:2}));why='طُويت الورقةُ مرَّتين فصارت أربعَ طبقات، فكلُّ ثقبٍ يصير أربعة. افتحيها طيَّةً طيَّة: كلُّ فتحةٍ تنسخ الثقوبَ كما في المرآة.'}
  else if(R(0,1)){const c=R(0,1),r=R(0,3);h=[[r,c]];if(R(0,1))h.push([(r+R(1,3))%4,R(0,1)]);ok=V(h);dir=1;bad=[h,h.flatMap(([r,c])=>[[r,c],[r,c+2]]),H(h)];steps.push(sheet([],{v:1}),sheet(h,{c1:2}));why='افتحي الورقة: كلُّ ثقبٍ يظهر مثلُه في النصف الآخر كما في المرآة، على البعد نفسِه من خطِّ الطيّ.'}
  else{const r=R(0,1),c=R(0,3);h=[[r,c]];if(R(0,1))h.push([R(0,1),(c+R(1,3))%4]);ok=H(h);bad=[h,h.flatMap(([r,c])=>[[r,c],[r+2,c]]),V(h)];steps.push(sheet([],{h:1}),sheet(h,{r1:2}));why='افتحي الورقة: كلُّ ثقبٍ يظهر مثلُه في النصف الآخر كما في المرآة، على البعد نفسِه من خطِّ الطيّ.'}
  const o=[ok],seen=new Set([hk(ok)]);for(const b of[...bad,V(H(h.slice(0,1))),h.slice(0,1),[[0,0],[3,3]],[[1,1],[2,2]]])if(o.length<4&&!seen.has(hk(b))){o.push(b);seen.add(hk(b))}
  // الخطوات من اليمين إلى اليسار
  const n=steps.length,w=n*118;return{طلب:'طُويت الورقةُ كما ترين من اليمين، ثم ثُقبت. كيف تبدو إذا فُتحت؟',رسمة:svg(w,100,steps.map((b,i)=>`<g transform="translate(${(n-1-i)*118} 0)">${b}</g>`).join(''),'wide'),خيارات:o.map(x=>svg(100,100,sheet(x))),شرح:why,برهان:{n:'fold',h,two,dir,o}}}}

// مكعَّباتٌ مرصوصة: الارتفاعات لا تزيد كلَّما اقتربت من الناظر، فيُرى رأسُ كلِّ عمود
function mukaab(n){return()=>{let H;do{H=[];for(let r=0;r<n;r++){H.push([]);for(let c=0;c<n;c++)H[r].push(Math.min(r?H[r-1][c]:3,c?H[r][c-1]:3,R(n===2?1:0,3)))}}while(H.flat().reduce((a,b)=>a+b)<(n===2?5:8)||H.flat().reduce((a,b)=>a+b)>(n===2?11:17));
  const s=24,dx=s*.87,dy=s*.5,ox=n*dx+6,top=H[0][0]*s+8,P=(r,c,z)=>[ox+(c-r)*dx,top+(c+r)*dy-z*s],pg=(a,f)=>`<path d="M${a.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>`;let b='',vis=0;
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)for(let z=0;z<H[r][c];z++){b+=pg([P(r+1,c,z),P(r+1,c+1,z),P(r+1,c+1,z+1),P(r+1,c,z+1)],'#8fbde2')+pg([P(r,c+1,z),P(r+1,c+1,z),P(r+1,c+1,z+1),P(r,c+1,z+1)],'#4f8fc4')+pg([P(r,c,z+1),P(r,c+1,z+1),P(r+1,c+1,z+1),P(r+1,c,z+1)],PALE);
   const hid=(r+1<n&&H[r+1][c]>z)&&(c+1<n&&H[r][c+1]>z)&&z+1<H[r][c];if(!hid)vis++}
  const v=H.flat().reduce((a,b)=>a+b),w=2*ox,h=top+2*n*dy+6,lay=[1,2,3].map(z=>H.flat().filter(x=>x>=z).length).filter(x=>x);
  return{طلب:'كم مكعَّبًا في هذا البناء؟ لا فراغَ تحت أيِّ مكعَّب.',رسمة:svg(+w.toFixed(0),+h.toFixed(0),b,'wide'),خيارات:nums(v,[vis,v+1,v-1,v+2,v-2]),شرح:`عُدِّي طبقةً طبقةً من الأسفل: ${lay.join(' + ')}${lay.length>1?' = '+v:''}. ولا تنسَي المكعَّباتِ المختبئةَ التي تحمل ما فوقها.`,برهان:{n:'cube',H,v}}}}
function shabaka(){const L=mix(['أ','ب','ج','د','هـ','و']),i=R(0,3),j=R(0,3),s=34,F=L.slice(0,4).map((l,c)=>[c,1,l]).concat([[i,0,L[4]],[j,2,L[5]]]);
  const opp={};[[0,2],[1,3],[4,5]].forEach(([a,b])=>{opp[L[a]]=L[b];opp[L[b]]=L[a]});const x=pick(L),y=opp[x],k=L.indexOf(x);
  return{طلب:`إذا طُوي هذا الشكلُ فصار مكعَّبًا، فأيُّ وجهٍ يقابل الوجهَ «${x}»؟`,رسمة:svg(4*s+4,3*s+4,F.map(([c,r,l])=>`<rect x="${c*s+2}" y="${r*s+2}" width="${s}" height="${s}" fill="${l===x?'#ffe3a3':'#fff'}" stroke="${INK}" stroke-width="2"/><text x="${c*s+2+s/2}" y="${r*s+s*.68}" font-size="18" text-anchor="middle" fill="${INK}" font-weight="700">${l}</text>`).join(''),'wide'),خيارات:[y,...mix(L.filter(l=>l!==x&&l!==y)).slice(0,3)],شرح:k<4?'في الصفِّ الأوسط أربعةُ أوجهٍ تلتفُّ حول المكعَّب، فيقابل كلُّ وجهٍ الوجهَ الذي بينهما وجهٌ واحد.':'الأربعةُ التي في الوسط تلتفُّ حول المكعَّب، ويبقى الذي فوقها غطاءً والذي تحتها قاعدة، فهما متقابلان.',برهان:{n:'net',F,x,o:y}}}

/* ───── ميكانيكا ───── */
function gear(x,y,r,n,col){let d='';const t=n*2;for(let i=0;i<t;i++){const a=i*2*Math.PI/t,b=(i+1)*2*Math.PI/t,k=i%2?r*.84:r*1.1;d+=`${i?'L':'M'}${(x+k*Math.cos(a)).toFixed(1)} ${(y+k*Math.sin(a)).toFixed(1)}L${(x+k*Math.cos(b)).toFixed(1)} ${(y+k*Math.sin(b)).toFixed(1)}`}return`<path d="${d}Z" fill="${col}" stroke="${INK}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`}
const arrow=(x,y,r,cw)=>{const s=cw?1:-1,a=-Math.PI*.5-s*1.1,b=-Math.PI*.5+s*1.1,p=t=>[x+r*Math.cos(t),y+r*Math.sin(t)],A=p(a),B=p(b),q=b+s*Math.PI/2,h=z=>[B[0]-9*Math.cos(q+z),B[1]-9*Math.sin(q+z)],f=v=>v.map(n=>n.toFixed(1)).join(' ');return`<path d="M${f(A)}A${r} ${r} 0 0 ${cw?1:0} ${f(B)}M${f(h(.5))}L${f(B)}L${f(h(-.5))}" fill="none" stroke="#b3621f" stroke-width="3.2" stroke-linecap="round"/>`};
const CW='مع عقارب الساعة',CC='عكسَ عقارب الساعة',ST='لا يدور',AL='مرَّةً هكذا ومرَّةً هكذا';
function turus(ring){return()=>{const cw=!!R(0,1);let b='',n,res,why;
  if(ring&&R(0,1)){n=3;const r=30,d=58,h=d*.866,pt=[[70+d/2,42+h],[70-d/2,42+h],[70,42]];pt.forEach((p,i)=>b+=gear(p[0],p[1],r,12,i===0?'#ffe3a3':i===2?'#cfe8d4':PALE)+(i===0?arrow(p[0],p[1],17,cw):''));b+=`<text x="${pt[2][0]}" y="${pt[2][1]-8}" font-size="18" text-anchor="middle" font-weight="700" fill="${INK}">؟</text>`;res=ST;
   why='كلُّ ترسين متلامسين يدوران في اتِّجاهين متعاكسين. وهنا ثلاثةٌ كلٌّ منها يمسُّ الآخرَين، فلا يمكن أن يعاكس كلٌّ منها صاحبَيه، فتتعطَّل كلُّها.';
   return{طلب:'ثلاثةُ تروسٍ يمسُّ بعضُها بعضًا. نحاول أن نُدير الأصفرَ كما يدلُّ السهم، فما حالُ الترس الأخضر؟',رسمة:svg(140,134,b,'wide'),خيارات:[ST,CW,CC,AL],شرح:why,برهان:{n:'ring'}}}
  n=ring?R(5,7):R(2,4);const r=n>4?20:27,step=r*1.94;for(let i=0;i<n;i++){const x=(n-1-i)*step+r*1.15+2;b+=gear(x,r*1.2+2,r,10,i===0?'#ffe3a3':i===n-1?'#cfe8d4':PALE)+(i===0?arrow(x,r*1.2+2,r*.6,cw):i===n-1?`<text x="${x}" y="${r*1.2-3}" font-size="16" text-anchor="middle" font-weight="700" fill="${INK}">؟</text>`:'')}
  const same=n%2===1;res=same===cw?CW:CC;
  return{طلب:'يدور الترسُ الأصفرُ كما يدلُّ السهم. فكيف يدور الترسُ الأخضر؟',رسمة:svg(Math.round((n-1)*step+r*2.3+4),Math.round(r*2.4+4),b,'wide'),خيارات:[res,res===CW?CC:CW,ST,AL],شرح:`كلُّ ترسين متلامسين يتعاكسان: الأوَّلُ ${cw?CW:CC}، والثاني ${cw?CC:CW}، وهكذا. ${same?'وعددُ التروس فرديّ، فالأخيرُ كالأوَّل.':'وعددُ التروس زوجيّ، فالأخيرُ يعاكس الأوَّل.'}`,برهان:{n:'gear',k:n,cw,res}}}}
const G1={tri:['مثلَّثًا','مثلَّثات'],circle:['كرةً','كرات'],square:['مكعَّبًا','مكعَّبات']};
function scale(l,r,y=0){const row=(a,cx)=>{const n=a[1],w=Math.min(22,86/n);return Array.from({length:n},(_,i)=>glyph(a[0],cx+(i-(n-1)/2)*w,y+40,Math.min(10,w*.45),a[0]==='circle'?1:2)).join('')};
  return`<line x1="30" x2="210" y1="${y+54}" y2="${y+54}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M120 ${y+54}l-14 22h28Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/>`+row(l,72)+row(r,167)}
function mizan(two){return()=>{if(!two){const k=R(2,4),n=R(2,5);return{طلب:`الكفَّتان متعادلتان. كم كرةً تعادل ${n===2?'مثلَّثين':n+' مثلَّثات'}؟`,رسمة:svg(240,84,scale(['tri',1],['circle',k]),'wide'),خيارات:nums(n*k,[n+k,n*k+k,n*k-k,n*k+1,n]),شرح:`المثلَّثُ الواحدُ يعادل ${ad(k,'kura')}. إذن ${k} × ${n} = ${k*n}.`,برهان:{n:'num',e:`${n}*${k}`}}}
  const k=R(2,4),m=R(2,3);return{طلب:'الميزانان متعادلان. كم كرةً تعادل المربَّعَ الواحد؟',رسمة:svg(240,172,scale(['tri',1],['circle',k])+scale(['square',1],['tri',m],88),'wide'),خيارات:nums(m*k,[m+k,m*k+m,m*k+1,m*k-1,k]),شرح:`المربَّعُ يعادل ${m===2?'مثلَّثين':m+' مثلَّثات'}، وكلُّ مثلَّثٍ يعادل ${ad(k,'kura')}. إذن ${m} × ${k} = ${m*k}.`,برهان:{n:'num',e:`${m}*${k}`}}}}
function atala(){let w,a,b;do{w=R(2,12);a=R(1,4);b=R(1,4)}while(a===b||w*a%b);const v=w*a/b,X=d=>130+d*27;
  const bx=(x,t,f)=>`<rect x="${x-15}" y="22" width="30" height="30" rx="4" fill="${f}" stroke="${INK}" stroke-width="2"/><text x="${x}" y="43" font-size="17" text-anchor="middle" font-weight="700" fill="${INK}">${t}</text>`;
  return{طلب:'على الأرجوحة ثقلان، وهي متوازنة. ما الثقلُ المجهول؟ الأرقامُ التي تحت اللوح تبيِّن البعدَ عن الوسط.',رسمة:svg(260,100,`<line x1="12" x2="248" y1="54" y2="54" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M130 56l-13 26h26Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/>`+[1,2,3,4].flatMap(d=>[d,-d]).map(d=>`<line x1="${X(d)}" x2="${X(d)}" y1="52" y2="60" stroke="${INK}" stroke-width="2"/><text x="${X(d)}" y="76" font-size="13" text-anchor="middle" fill="#5b6884">${Math.abs(d)}</text>`).join('')+bx(X(a),w,PALE)+bx(X(-b),'؟','#ffe3a3'),'wide'),خيارات:nums(v,[w,w+a-b,w*a,w+b-a,v+1,v+2]),شرح:`تتوازن الأرجوحةُ إذا تساوى في الجانبين: الثقلُ × بعدُه عن الوسط. ${w} × ${a} = ${w*a}، و${v} × ${b} = ${w*a}. فالأبعدُ عن الوسط يكفيه ثقلٌ أقلّ.`,برهان:{n:'num',e:`${w}*${a}/${b}`}}}

/* ───── أعداد ───── */
const seq=a=>a.join(' ، ')+' ، ؟', T='ما العددُ الذي يأتي مكان علامة الاستفهام؟';
function anmat1(){const d=R(2,9),up=R(0,2),s=up?R(1,20):d*5+R(1,20),a=Array.from({length:5},(_,i)=>s+(up?1:-1)*i*d),v=a[4];return{طلب:T,نص:seq(a.slice(0,4)),خيارات:nums(v,[v+1,v-1,v+d,v-d]),شرح:`في كلِّ خطوةٍ ${up?'نزيد':'ننقص'} ${d}. إذن ${a[3]} ${up?'+':'−'} ${d} = ${v}.`,برهان:{n:'seq',a}}}
function anmat2(){const s=R(1,9),d=R(1,4),k=R(1,3),a=[s];for(let i=0;i<5;i++)a.push(a[i]+d+i*k);const v=a[5],l=d+4*k;return{طلب:T,نص:seq(a.slice(0,5)),خيارات:nums(v,[v-k,v+k,v+1,v-1,a[4]+d]),شرح:`انظري إلى الفروق: ${[0,1,2,3].map(i=>d+i*k).join(' ، ')}. كلُّ فرقٍ يزيد على الذي قبله ${k}، فالفرقُ التالي ${l}. إذن ${a[4]} + ${l} = ${v}.`,برهان:{n:'seq2',a}}}
function anmat3(){if(R(0,1)){const m=R(2,3),s=R(1,m===2?7:4),a=[0,1,2,3,4].map(i=>s*m**i),v=a[4];return{طلب:T,نص:seq(a.slice(0,4)),خيارات:nums(v,[a[3]+a[2],v+m,v-m,a[3]+(a[3]-a[2])]),شرح:`كلُّ عددٍ ${m===2?'ضعفُ':'ثلاثةُ أمثالِ'} الذي قبله. إذن ${a[3]} × ${m} = ${v}.`,برهان:{n:'geo',a}}}
  const p=R(1,9),d=R(1,5),q=R(10,20),e=R(1,5),a=[p,q,p+d,q+e,p+2*d,q+2*e,p+3*d],v=a[6];return{طلب:T,نص:seq(a.slice(0,6)),خيارات:nums(v,[q+3*e,v+1,v-1,a[5]+d]),شرح:`هما نمطان متداخلان: ${p} ، ${p+d} ، ${p+2*d} يزيد ${d}، و${q} ، ${q+e} ، ${q+2*e} يزيد ${e}. والدورُ للأوَّل: ${p+2*d} + ${d} = ${v}.`,برهان:{n:'two',a}}}
function zarb(){const a=R(3,9),b=R(4,9),v=a*b;return R(0,3)?{نص:`${a} × ${b} = ؟`,طلب:'أجيبي بأسرعِ ما تستطيعين:',خيارات:nums(v,[a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,v+1,v-1]),شرح:`${a} × ${b} = ${v}. وإن نسيتِ: ${a} × ${b-1} = ${v-a}، ثم زيدي ${a}.`,برهان:{n:'num',e:`${a}*${b}`}}:{نص:`${v} ÷ ${a} = ؟`,طلب:'أجيبي بأسرعِ ما تستطيعين:',خيارات:nums(b,[b+1,b-1,b+2,a]),شرح:`القسمةُ عكسُ الضرب: ${a} × ${b} = ${v}، إذن ${v} ÷ ${a} = ${b}.`,برهان:{n:'num',e:`${v}/${a}`}}}
const N=['هند','دعد','ليلى','سلمى'],NT={'هند':'هندٌ','دعد':'دعدٌ','ليلى':'ليلى','سلمى':'سلمى'};
function masail1(){const k=R(0,2);
  if(k===0){const n=R(3,6),p=R(3,9),x=R(2,15),m=n*p+x;return{نص:`مع ${pick(N)} ${ad(m,'riyal')}. اشترت ${ad(n,'daftar')}، ثمنُ الدفتر الواحد ${ad(p,'riyal')}. كم ريالًا بقي معها؟`,خيارات:nums(x,[m-p,n*p,x+p,x+1,m-n]),شرح:`ثمنُ الدفاتر ${n} × ${p} = ${n*p}. والباقي ${m} − ${n*p} = ${x}.`,برهان:{n:'num',e:`${m}-${n}*${p}`}}}
  if(k===1){const d=R(4,9),e=R(6,15),t=d*e;return{نص:`كتابٌ فيه ${ad(t,'safha')}، تقرأ منه ${pick(N)} ${ad(e,'safha')} كلَّ يوم. في كم يومٍ تُتمُّه؟`,خيارات:nums(d,[d+1,d-1,d+2,t-e]),شرح:`نقسم الصفحات على ما تقرؤه في اليوم: ${t} ÷ ${e} = ${d}.`,برهان:{n:'num',e:`${t}/${e}`}}}
  const a=R(3,8),b=R(4,9),r=R(1,a-1),t=a*b+r;return{نص:`وُزِّعت ${ad(t,'tamra')} على ${ad(a,'bint')} بالتساوي، لكلِّ بنتٍ أكبرُ عددٍ ممكنٍ من التمر الصحيح. كم تمرةً بقيت؟`,خيارات:nums(r,[b,r+1,a,r+2]),شرح:`أقربُ عددٍ يُقسم على ${a} هو ${a} × ${b} = ${a*b}. والباقي ${t} − ${a*b} = ${r}.`,برهان:{n:'num',e:`${t}%${a}`}}}
function masail2(){const k=R(0,3);
  if(k===0){const m=R(2,9),x=R(3,12),c=R(1,15),v=m*x+c;return{نص:`عددٌ ضُرب في ${m} ثم أُضيف إلى الناتج ${c} فصار ${v}. ما العدد؟`,خيارات:nums(x,[x+1,x-1,v-c,x+c]),شرح:`نرجع إلى الوراء: ${v} − ${c} = ${m*x}، ثم ${m*x} ÷ ${m} = ${x}.`,برهان:{n:'num',e:`(${v}-${c})/${m}`}}}
  if(k===1){const[d,n,nm]=pick([[2,1,'نصفُ'],[3,1,'ثلثُ'],[3,2,'ثلثا'],[4,1,'ربعُ'],[4,3,'ثلاثةُ أرباعِ'],[5,2,'خُمسا'],[5,3,'ثلاثةُ أخماسِ']]),u=R(3,12),t=d*u;return{نص:`كم يساوي ${nm} ${t}؟`,خيارات:nums(n*u,[u,(d-n)*u,t-d,n*u+d,n*u+1]),شرح:`نقسم على ${d}: ${t} ÷ ${d} = ${u}.${n>1?` ثم نضرب في ${n}: ${u} × ${n} = ${n*u}.`:''}`,برهان:{n:'num',e:`${t}*${n}/${d}`}}}
  if(k===2){const w=R(3,9),l=w+R(1,6),per=R(0,1);return{نص:`مستطيلٌ طولُه ${l} وعرضُه ${w} بالسنتيمتر. ${per?'كم سنتيمترًا محيطُه؟':'كم سنتيمترًا مربَّعًا مساحتُه؟'}`,خيارات:nums(per?2*(l+w):l*w,[l+w,per?l*w:2*(l+w),2*l+w,l*w+w]),شرح:per?`المحيطُ مجموعُ الأضلاع الأربعة: ${l} + ${w} + ${l} + ${w} = ${2*(l+w)}.`:`المساحةُ الطولُ × العرض: ${l} × ${w} = ${l*w}.`,برهان:{n:'num',e:per?`2*(${l}+${w})`:`${l}*${w}`}}}
  const a=R(3,9),d=R(2,10),t=2*a+d,[x,y]=mix(N);return{نص:`مع ${x} و${y} ${ad(t,'riyal')}، ومع ${x} أكثرُ ممَّا مع ${y} بـ${d===2?'ريالين':ad(d,'riyal')}. كم ريالًا مع ${y}؟`,خيارات:nums(a,[a+d,t/2===Math.floor(t/2)?t/2:a+2,t-d,a+1]),شرح:`نُخرج الزيادةَ أوَّلًا: ${t} − ${d} = ${2*a}. ثم نقسم الباقي بينهما: ${2*a} ÷ 2 = ${a}.`,برهان:{n:'num',e:`(${t}-${d})/2`}}}
const F4=['القيمةُ الأولى أكبر من الثانية','القيمةُ الثانية أكبر من الأولى','القيمتان متساويتان','المعطياتُ غير كافية'];
function muqarana(){const k=R(0,4);let a,b,x,y,why;
  if(k===0){const n=R(6,20),m=n+R(-3,3);return{طلب:'قارني بين القيمتين:',مقارنة:[`عددٌ أكبرُ من ${n}`,`عددٌ أكبرُ من ${m}`],خيارات:[F4[3],F4[0],F4[1],F4[2]],شرح:`لا نعرف العددين. قد يكون الأوَّلُ ${n+1} والثاني ${m+20}، وقد يكون الأوَّلُ ${n+20} والثاني ${m+1}. فلا نستطيع الحكم.`,برهان:{n:'cmp0',a:n,b:m}}}
  if(k===1){const p=R(3,9),q=R(3,9),r=R(3,9),s=R(0,2)?R(3,9):0;if(s){a=`${p} × ${q}`;b=`${r} × ${s}`;x=p*q;y=r*s}else{a=`${p} × ${q}`;b=`${q} × ${p}`;x=y=p*q}why=`${a} = ${x}، و${b} = ${y}.`}
  else if(k===2){const u=R(3,9),v=u+R(-2,2);a=`نصفُ ${2*u}`;b=`ثلثُ ${3*v}`;x=u;y=v;why=`${a} هو ${x}، و${b} هو ${y}.`}
  else if(k===3){const w=R(2,6);x=7*w;y=x+R(-3,3);a=`عددُ الأيَّام في ${w===2?'أسبوعين':w+' أسابيع'}`;b=String(y);why=`في الأسبوع 7 أيَّام، و7 × ${w} = ${x}.`}
  else{const p=R(11,60),q=R(11,30),r=R(11,60);a=`${p} + ${q}`;x=p+q;y=Math.max(12,x+R(-2,2));b=`${y+r} − ${r}`;why=`${a} = ${x}، و${b} = ${y}.`}
  const i=x>y?0:y>x?1:2;return{طلب:'قارني بين القيمتين:',مقارنة:[a,b],خيارات:[F4[i],...F4.filter((_,j)=>j!==i)],شرح:why+(i===2?' فهما سواء.':''),برهان:{n:'cmp',x,y,i}}}

/* ───── استدلال ───── */
function tartib(){const o=mix(N),[cmp,hi,lo]=pick([['أطولُ','أطولُ','أقصرُ'],['أسرعُ','أسرعُ','أبطأُ'],['أكبرُ سنًّا','أكبرُ','أصغرُ']]);const cl=mix([0,1,2].map(i=>{const[a,b]=[o[i],o[i+1]];return cmp==='أكبرُ سنًّا'?`${NT[a]} أكبرُ سنًّا من ${b}`:`${NT[a]} ${cmp} من ${b}`}));const q=R(0,2),v=[o[0],o[3],o[1]][q];
  return{نص:`${cl.join('، و')}. ${q===0?`مَن ${hi} الأربع؟`:q===1?`مَن ${lo} الأربع؟`:`إذا رُتِّبنَ من ال${hi.replace('ُ','')} إلى ال${lo.replace('ُ','')}، فمَن الثانية؟`}`,خيارات:[v,...mix(o.filter(x=>x!==v))],شرح:`رتِّبيهنَّ من كلِّ جملة: ${o.join('، ثم ')}.`,برهان:{n:'ord',cl,q,v}}}
const DY=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function ayyam(){const d=R(0,6),n=R(8,20),v=(d+n)%7;return{نص:`اليومُ ${DY[d]}. أيُّ يومٍ يكون بعد ${ad(n,'yawm')}؟`,خيارات:[DY[v],...mix([1,6,2,5].map(k=>DY[(v+k)%7])).slice(0,3)],شرح:`كلَّ 7 أيَّامٍ يعود اليومُ نفسُه. ${n>=14?`بعد 14 يومًا يكون ${DY[d]}${n>14?`، ويبقى ${n-14}`:''}`:`بعد 7 أيَّامٍ يكون ${DY[d]}، ويبقى ${n-7}`}. فهو ${DY[v]}.`,برهان:{n:'day',d,k:n,v}}}
function rumuz(){const a=R(2,9),b=R(2,9),c=R(0,1);return{نص:`▲ + ▲ = ${2*a}\n▲ + ● = ${a+b}\n${c?'● + ● = ؟':'● = ؟'}`,طلب:'كلُّ رمزٍ يخبِّئ عددًا. جِدي المطلوب:',خيارات:nums(c?2*b:b,[a,a+b,2*a,b+1,b-1,b]),شرح:`▲ نصفُ ${2*a}، أي ${a}. إذن ● = ${a+b} − ${a} = ${b}.${c?` و${b} + ${b} = ${2*b}.`:''}`,برهان:{n:'num',e:c?`2*(${a+b}-${2*a}/2)`:`${a+b}-${2*a}/2`}}}

/* ───── ما كشفت عنه نماذج المستوى الأوَّل ───── */
const PT=(n,i,cx=50,cy=50,r=40)=>{const a=-Math.PI/2+(n%2?0:Math.PI/n)+i*2*Math.PI/n;return[cx+r*Math.cos(a),cy+r*Math.sin(a)]};
const f1=x=>+x.toFixed(1), pgon=(n,cx,cy,r)=>`<path d="${Array.from({length:n},(_,i)=>(i?'L':'M')+PT(n,i,cx,cy,r).map(f1).join(' ')).join('')}Z" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
const SID={3:'المثلَّث',4:'المربَّع',5:'المخمَّس',6:'المسدَّس',7:'المسبَّع',8:'المثمَّن'};
// عددٌ في مضلَّع: القاعدة مربَّعُ الأضلاع أو ضربُها أو الزيادةُ عليها
function adlaa(){const ns=mix([3,4,5,6,7,8]).slice(0,4),t=R(0,2),k=t===1?R(2,6):R(4,12),f=n=>t===0?n*n:t===1?n*k:n+k,v=ns.map(f),L=ns[3];
  return{طلب:'ما العددُ الذي يأتي مكان علامة الاستفهام؟',رسمة:svg(440,110,ns.map((n,i)=>{const cx=385-i*110;return pgon(n,cx,55,46)+`<text x="${cx}" y="63" font-size="24" font-weight="700" text-anchor="middle" fill="${INK}">${i<3?v[i]:'؟'}</text>`}).join(''),'wide'),خيارات:nums(v[3],[L,L*L,v[3]+L,v[3]-1,v[3]+1,L*10]),
   شرح:`عُدِّي أضلاعَ كلِّ شكل. ${t===0?'العددُ هو عددُ الأضلاع مضروبًا في نفسه':t===1?`العددُ هو عددُ الأضلاع × ${k}`:`العددُ هو عددُ الأضلاع + ${k}`}. و${SID[L]} أضلاعُه ${L}، فالجواب ${t===0?`${L} × ${L}`:t===1?`${L} × ${k}`:`${L} + ${k}`} = ${v[3]}.`,برهان:{n:'poly',ns,v,a:v[3]}}}
function aawad(){const tri=R(0,1),n=R(6,15),v=tri?2*n+1:3*n+1,ln=(a,b)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${GOLD}" stroke-width="4.5" stroke-linecap="round"/>`;
  const s=34,h=tri?s*.87:s;let b='',x=380;for(let m=1;m<=3;m++){const w=tri?s*(m+1)/2:s*m;x-=w;const P=(i,top)=>tri?[x+i*s/2,top?20:20+h]:[x+i*s,top?20:20+h];
    if(tri){for(let i=0;i<=m;i++)b+=i<m+1&&i+1<=m+1?ln(P(i,i%2),P(i+1,(i+1)%2)):'';for(let i=0;i+2<=m+1;i++)b+=ln(P(i,i%2),P(i+2,i%2))}
    else{for(let i=0;i<=m;i++)b+=ln(P(i,1),P(i,0));for(let i=0;i<m;i++)b+=ln(P(i,1),P(i+1,1))+ln(P(i,0),P(i+1,0))}
    b+=`<text x="${f1(x+w/2)}" y="${f1(20+h+27)}" font-size="19" text-anchor="middle" fill="${INK}">${tri?2*m+1:3*m+1}</text>`;x-=46}
  return{طلب:`أشكالٌ من أعواد، وتحت كلِّ شكلٍ عددُ أعواده. كم عودًا نحتاج لنصنع ${ad(n,tri?'muth':'murab')} في صفٍّ واحد؟`,رسمة:svg(390,84,b,'wide'),خيارات:nums(v,[tri?3*n:4*n,v+1,v-1,v+(tri?2:3)]),
   شرح:`الأوَّلُ يحتاج إلى ${tri?3:4} أعواد، وكلُّ واحدٍ بعده يزيد ${tri?'عودين':'3 أعواد'} لأنَّه يشترك مع جاره في عود. إذن ${tri?3:4} + ${n-1} × ${tri?2:3} = ${v}.`,برهان:{n:'num',e:tri?`3+2*(${n}-1)`:`4+3*(${n}-1)`}}}
const petal=(p,cx=50,cy=50)=>Array.from({length:8},(_,i)=>{const a=-Math.PI/2+i*Math.PI/4;return`<ellipse cx="${f1(cx+31*Math.cos(a))}" cy="${f1(cy+31*Math.sin(a))}" rx="13" ry="7.5" transform="rotate(${i*45-90} ${f1(cx+31*Math.cos(a))} ${f1(cy+31*Math.sin(a))})" fill="${i===p?BLUE:'#fff'}" stroke="${INK}" stroke-width="2"/>`}).join('')+`<circle cx="${cx}" cy="${cy}" r="9" fill="${GOLD}"/>`;
const ARW=x=>`<path d="M${x+9} 50h-18m7-6l-7 6 7 6" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
function warda(){const d=pick([1,2,3,-1,-2,-3]),s=R(0,7),m=x=>((x%8)+8)%8,a=[0,1,2,3,4].map(i=>m(s+i*d)),o=[a[4],...mix([1,-1,2,3,4,-2].map(k=>m(a[4]+k)).filter((x,i,A)=>A.indexOf(x)===i&&x!==a[4])).slice(0,3)];
  return{طلب:'في كلِّ خطوةٍ تنتقل الورقةُ الزرقاء. أين تكون في الخطوة التالية؟ (ابدئي من اليمين)',رسمة:svg(500,100,a.slice(0,4).map((p,i)=>petal(p,445-i*125)+(i<3?ARW(445-i*125-62):'')).join(''),'wide'),خيارات:o.map(p=>svg(100,100,petal(p))),
   شرح:`تنتقل ${d>0?'مع عقارب الساعة':'عكسَ عقارب الساعة'} ${Math.abs(d)===1?'ورقةً واحدة':Math.abs(d)===2?'ورقتين':'3 ورقات'} في كلِّ خطوة.`,برهان:{n:'petal',a,o}}}
// مسدَّسٌ تسقط أضلاعُه واحدًا بعد واحدٍ في اتِّجاهٍ ثابت
const hexS=(S,cx=50)=>S.map(i=>{const a=PT(6,i,cx),b=PT(6,(i+1)%6,cx);return`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>`}).join('');
function saqit(){const s=R(0,5),d=pick([1,-1]),m=x=>((x%6)+6)%6,fr=t=>[0,1,2,3,4,5].filter(i=>!Array.from({length:t},(_,j)=>m(s+j*d)).includes(i)),n=R(3,4),F=Array.from({length:n},(_,t)=>fr(t)),ok=fr(n),sh=k=>ok.map(i=>m(i+k)).sort((a,b)=>a-b);
  const o=[ok,sh(2),sh(-2),fr(n+1),sh(3)].filter((x,i,A)=>A.findIndex(y=>y.join()===x.join())===i).slice(0,4);
  return{طلب:'في كلِّ خطوةٍ يسقط ضلع. ما الشكلُ التالي؟ (ابدئي من اليمين)',رسمة:svg(n*125,100,F.map((S,i)=>hexS(S,(n-1-i)*125+65)+(i<n-1?ARW((n-1-i)*125):'')).join(''),'wide'),خيارات:o.map(S=>svg(100,100,`<circle cx="50" cy="50" r="46" fill="none" stroke="#dfe5ef"/>`+hexS(S))),
   شرح:'تسقط الأضلاعُ بالترتيب، كلٌّ منها بجانب الذي سقط قبله. فاحذفي الضلعَ المجاورَ لآخر ضلعٍ سقط، ولا تغيِّري ما بقي.',برهان:{n:'drop',F,o}}}
// فئات الأشكال: أين تقع النقاط؟
const KND=['v','m','c','e'],KNM={v:'على كلِّ رأسٍ من رؤوسه نقطة',m:'في منتصف كلِّ ضلعٍ من أضلاعه نقطة',c:'في وسطه نقطةٌ واحدة',e:'على رأسٍ واحدٍ من رؤوسه نقطة'};
const dots=(n,k,j=0)=>({n,v:k==='v'?Array.from({length:n},(_,i)=>i):k==='e'?[j]:[],m:k==='m'?Array.from({length:n},(_,i)=>i):[],c:k==='c'?1:0});
const dsvg=(g,cx)=>{const D=(x,y)=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="${INK}"/>`;return pgon(g.n,cx,50,38)+g.v.map(i=>D(...PT(g.n,i,cx,50,38))).join('')+g.m.map(i=>{const a=PT(g.n,i,cx,50,38),b=PT(g.n,i+1,cx,50,38);return D((a[0]+b[0])/2,(a[1]+b[1])/2)}).join('')+(g.c?D(cx,50):'')};
function fiat(){const [x,y,z]=mix(KND),ns=mix([3,4,5,6]),G=(k,i)=>dots(ns[i],k,R(0,ns[i]-1)),s=G(x,0),pr=[[x,x],mix([x,y]),mix([x,z]),[y,y]].map(([a,b],i)=>{const[p,q]=mix([1,2,3]);return[G(a,p),G(b,q)]});
  return{طلب:'أيُّ زوجٍ شكلاه من فئة هذا الشكل؟ انظري أين تقع النقاط.',رسمة:svg(100,100,dsvg(s,50)),خيارات:pr.map(p=>svg(200,100,dsvg(p[0],150)+dsvg(p[1],50))),شرح:`الشكلُ الذي في السؤال ${KNM[x]}. والزوجُ الصحيح شكلاه كذلك، وإن اختلف عددُ الأضلاع.`,برهان:{n:'cat',s,o:pr}}}
function mayil(){const a=[R(2,9),R(2,9),R(2,9)],L=a[0]+a[1]+a[2],hv=R(0,1),x=hv?Math.floor((L-1)/3):Math.floor(L/3)+1;if(x<2||(!hv&&x<5))return mayil();const o=hv?[x,x+1,x+2,x+3]:[x,x-1,x-2,x-3];
  const B=(cx,cy,t,f)=>`<circle cx="${cx}" cy="${cy}" r="15" fill="${f}" stroke="${INK}" stroke-width="2"/><text x="${cx}" y="${cy+6}" font-size="17" font-weight="700" text-anchor="middle" fill="${INK}">${t}</text>`,g=hv?-9:9;
  return{طلب:'الميزانُ مائل. وفي الكفَّة الأخرى ثلاثُ كراتٍ عليها عددٌ واحدٌ مكرَّر. أيُّ عددٍ يُبقي الميزانَ مائلًا كما في الرسم؟',رسمة:svg(260,130,`<path d="M130 78l-18 40h36Z" fill="${GOLD}" stroke="${INK}" stroke-width="2"/><g transform="rotate(${g} 130 76)"><line x1="14" x2="246" y1="76" y2="76" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${[0,1,2].map(i=>B(30+i*32,58,a[i],PALE)+B(166+i*32,58,'؟','#ffe3a3')).join('')}</g>`,'wide'),خيارات:o.map(String),
   شرح:`في الكفَّة المعلومة ${a.join(' + ')} = ${L}. وهي ${hv?'الأثقل، فمجموعُ الكرات الثلاث أقلُّ':'الأخفّ، فمجموعُ الكرات الثلاث أكثرُ'} من ${L}. و3 × ${x} = ${3*x} ${hv?'أقلّ':'أكثر'}، أمَّا 3 × ${o[1]} = ${3*o[1]} فلا.`,برهان:{n:'tilt',L,hv}}}
function khalaya(){const s=pick([1,1,2,3]),n=R(3,s===1?6:4),v=s*2**n,st=[s];for(let i=0;i<n;i++)st.push(st[i]*2);
  return{نص:`في طبقٍ ${s===1?'خليَّةٌ واحدة':s===2?'خليَّتان':'3 خلايا'}، وكلُّ خليَّةٍ تنقسم إلى خليَّتين كلَّ ساعة. كم خليَّةً في الطبق بعد ${n} ساعات؟`,خيارات:nums(v,[v/2,s*2*n,v*2,s+2*n,v-s]),شرح:`يتضاعف العددُ كلَّ ساعة: ${st.join(' ، ')}.`,برهان:{n:'num',e:`${s}*2**${n}`}}}
// عجلةٌ محورُها ثابت، وقوَّتان متساويتان: [موضعُ التأثير، الاتِّجاه]
function ajala(){const q=R(0,3),c=pick([1,-1]),rt=([x,y])=>{for(let i=0;i<q;i++)[x,y]=[-y,x];return[x,y]},o=[[[[0,-1],[c,0]],[[0,1],[-c,0]]],[[[0,-1],[c,0]],[[0,1],[c,0]]],[[[1,0],[1,0]],[[-1,0],[-1,0]]],[[[1,0],[-1,0]],[[-1,0],[1,0]]]].map(f=>f.map(u=>u.map(rt)));
  const A=([p,d])=>{const inw=p[0]===-d[0]&&p[1]===-d[1],x=65+p[0]*30,y=65+p[1]*30,a=inw?[x-d[0]*30,y-d[1]*30]:[x,y],b=inw?[x,y]:[x+d[0]*32,y+d[1]*32],h=[-d[1],d[0]];return`<path d="M${a}L${b}M${b[0]-d[0]*9+h[0]*6} ${b[1]-d[1]*9+h[1]*6}L${b}L${b[0]-d[0]*9-h[0]*6} ${b[1]-d[1]*9-h[1]*6}" fill="none" stroke="#b93a32" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`};
  return{طلب:'عجلةٌ محورُها ثابتٌ في وسطها، تؤثِّر فيها قوَّتان متساويتان في الاتِّجاه الذي تدلُّ عليه السهام. في أيِّ شكلٍ تدور؟',خيارات:o.map(f=>svg(130,130,`<circle cx="65" cy="65" r="30" fill="${PALE}" stroke="${INK}" stroke-width="2.6"/><circle cx="65" cy="65" r="3.5" fill="${INK}"/>`+f.map(A).join(''))),
   شرح:'تدور إذا تعاونت القوَّتان على الدوران: واحدةٌ على طرفٍ إلى جهة، والأخرى على الطرف المقابل إلى الجهة المعاكسة. أمَّا إن تعاكستا في التدوير، أو كانتا على خطٍّ يمرُّ بالمركز، فلا تدور.',برهان:{n:'torque',o}}}
const hm=t=>{t=((t%720)+720)%720;const h=Math.floor(t/60)||12;return h+':'+String(t%60).padStart(2,'0')};
function waqt(){const t=R(13,23)*30+R(0,5)*5,d=R(4,17)*5,e=R(2,6)*5,k=R(0,1),y=k?t-d-e:t+d,pool=[y+10,y-10,y+60,y-60,k?t-d:y+5,k?t+d+e:y-5,y+20].map(hm);const v=hm(y),w=mix(pool.filter((x,i)=>x!==v&&pool.indexOf(x)===i)).slice(0,3);
  return{نص:k?`تريد ${pick(N)} أن تصل الساعةَ ${hm(t)}. والطريقُ ${ad(d,'daq')}، وتحتاج قبله إلى ${ad(e,'daq')} لتستعدّ. متى تبدأ الاستعدادَ على الأكثر؟`:`بدأ الدرسُ الساعةَ ${hm(t)}، ومدَّتُه ${ad(d,'daq')}. متى ينتهي؟`,خيارات:[v,...w],شرح:k?`نجمع ما تحتاج إليه: ${d} + ${e} = ${d+e} دقيقة. ثم نرجع من ${hm(t)} إلى الوراء فنبلغ ${v}.`.replace(/(\d+) دقيقة/,(m,x)=>ad(+x,'daq')):`نمضي من ${hm(t)} إلى الأمام ${ad(d,'daq')}، وفي الساعة 60 دقيقة، فنبلغ ${v}.`,برهان:{n:'time',t,d,e,k}}}
function qaida(){const m=R(2,4),c=R(-3,6),xs=mix([2,3,4,5,6,7,8,9,10]).slice(0,4).sort((a,b)=>a-b),f=x=>m*x+c;if(f(xs[0])<1||c===0)return qaida();const v=f(xs[3]);
  return{طلب:'آلةٌ تدخلها الأعدادُ فتخرج متغيِّرةً بقاعدةٍ واحدة:',نص:`${xs.slice(0,3).map(x=>`${x} يصير ${f(x)}`).join('، و')}.\nفماذا يصير ${xs[3]}؟`,خيارات:nums(v,[v+m,v-m,m*xs[3],v+1,f(xs[2])+1]),شرح:`القاعدة: اضربي في ${m} ثم ${c>0?'زيدي':'انقصي'} ${Math.abs(c)}. إذن ${xs[3]} × ${m} = ${m*xs[3]}، ثم يصير ${v}.`,برهان:{n:'rule',xs,f:xs.slice(0,3).map(f)}}}

/* ───── صيغٌ من تجميعات 2024–2026 ───── */
const TH=['','الأوَّل','الثاني','الثالث','الرابع','الخامس','السادس','السابع'];
function buyut(){const a=R(2,6),b=R(2,6),n=R(3,9),v=a+n+b,[x,y]=mix(N);return{نص:`بيتُ ${x} هو ${TH[a]} من أوَّل الشارع، وبيتُ ${y} هو ${TH[b]} من آخره. وبين البيتين ${ad(n,'bayt')}. كم بيتًا في الشارع؟`,خيارات:nums(v,[v-1,v-2,v+1,v+2,a+b+n-3]),شرح:`ارسمي خطًّا. قبل بيت ${x}: ${a-1}، ثم بيتُها 1، ثم بين البيتين ${n}، ثم بيتُ ${y} 1، وبعده ${b-1}. المجموع: ${a-1} + 1 + ${n} + 1 + ${b-1} = ${v}.`,برهان:{n:'street',a,b,k:n}}}
function musafaha(){const n=R(4,7),v=n*(n-1)/2,l=Array.from({length:n-1},(_,i)=>n-1-i);return{نص:`التقت ${n} صديقات، فصافحت كلُّ واحدةٍ الأخرياتِ مرَّةً واحدة. كم مصافحةً كانت؟`,خيارات:nums(v,[n*(n-1),n,n*n,v+1,v-1,v+2]),شرح:`الأولى تصافح ${n-1}، والثانيةُ بقي لها ${n-2}، وهكذا: ${l.join(' + ')} = ${v}. ولا تعُدِّي المصافحةَ الواحدةَ مرَّتين.`,برهان:{n:'shake',k:n}}}
function nisfthulth(){const[d,nm]=pick([[2,'نصفُ'],[3,'ثلثُ'],[4,'ربعُ'],[5,'خُمسُ']]),[e,mm]=pick([[2,'نصفُه'],[3,'ثلثُه'],[4,'ربعُه'],[6,'سُدسُه']].filter(x=>x[0]!==d)),u=R(1,4),t=d*e*u,g=t/d,v=t/e;return{نص:`إذا كان ${nm} عددٍ ${g}، فكم ${mm}؟`,خيارات:nums(v,[g*e,t,g,v+1,v+2,v-1]),شرح:`نعرف العددَ أوَّلًا: ${g} × ${d} = ${t}. ثم نقسم: ${t} ÷ ${e} = ${v}.`,برهان:{n:'num',e:`${g}*${d}/${e}`}}}
function fibo(){const a=[R(1,4),R(1,6)];for(let i=0;i<5;i++)a.push(a[i]+a[i+1]);const v=a[6];return{طلب:T,نص:seq(a.slice(0,6)),خيارات:nums(v,[a[5]+a[5]-a[4],a[5]*2,v+1,v-1,a[5]+a[3]]),شرح:`كلُّ عددٍ مجموعُ العددين اللذين قبله. إذن ${a[4]} + ${a[5]} = ${v}.`,برهان:{n:'fib',a}}}
const LN=['حمراء','زرقاء','بيضاء','خضراء','صفراء','سوداء'];
function dawr(){const c=mix(LN),k=R(4,5),P=Array.from({length:k},(_,i)=>c[i]);if(R(0,1))P.splice(R(0,k-1),0,'');for(let i=0;i<P.length;i++)if(!P[i])P[i]=P[(i+1)%P.length];const m=P.length,n=R(2*m+1,4*m),q=(n-1)%m,v=P[q],t=Math.floor((n-1)/m)*m;
  return{نص:`خرزاتٌ في عِقدٍ على هذا الترتيب، ثم يعود من أوَّله:\n${P.join(' ، ')} ، ...\nما لونُ الخرزة رقم ${n}؟`,خيارات:[v,...mix(c.filter(x=>x!==v&&P.includes(x))).concat(mix(c.filter(x=>!P.includes(x)))).slice(0,3)],شرح:`يعود الترتيبُ كلَّ ${ad(m,'kharaza')}. فبعد ${ad(t,'kharaza')} نبدأ من جديد، والخرزةُ رقم ${n} هي رقم ${n-t} في الترتيب: ${v}.`,برهان:{n:'cyc',P,k:n}}}
function rumuz3(){const a=R(2,9),b=R(2,9),c=R(2,9);if(new Set([a,b,c]).size<3)return rumuz3();const v=a+b+c;return{نص:`▲ + ▲ + ▲ = ${3*a}\n▲ + ● + ● = ${a+2*b}\n● + ■ + ■ = ${b+2*c}\n▲ + ● + ■ = ؟`,طلب:'كلُّ رمزٍ يخبِّئ عددًا. جِدي المطلوب:',خيارات:nums(v,[v+1,v-1,v+a,a+b,v+2,v-2]),شرح:`ابدئي بالسطر الذي فيه رمزٌ واحدٌ مكرَّر: ▲ = ${3*a} ÷ 3 = ${a}. ثم ● = (${a+2*b} − ${a}) ÷ 2 = ${b}. ثم ■ = (${b+2*c} − ${b}) ÷ 2 = ${c}. والمجموع ${a} + ${b} + ${c} = ${v}.`,برهان:{n:'sym',e:[3*a,a+2*b,b+2*c]}}}
// صفُّ الواقفات: الثالثةُ تُعرف يقينًا، والأولى لا تُعرف فلا نسأل عنها
function tabur(){const o=mix(N),[a,b,c,d]=o,last=R(0,1),nt=x=>NT[x];return{نص:`في الصفِّ أربعُ بنات. وقفت ${nt(a)} قبل ${c}، و${nt(c)} وقفت بعد ${b} وقبل ${d}. مَن ${last?'الأخيرة':'الثالثة'}؟`,خيارات:last?[d,...mix([a,b,c])]:[c,...mix([a,b,d])],شرح:`قبل ${c} بنتان: ${a} و${b}، وبعدها ${d}. فهي الثالثة، و${d} الأخيرة. ولا يضرُّنا أنَّا لا نعرف أيُّ الأوليين أسبق.`,برهان:{n:'queue',r:[[a,c],[b,c],[c,d]],q:last?3:2}}}
function mizan3(){const a=R(2,3),b=R(2,4),n=R(2,3);if(a===b)return mizan3();return{طلب:`الميزانان متعادلان. كم مربَّعًا تعادل ${n===2?'الكرتان':'الكراتُ الثلاث'}؟`,رسمة:svg(240,172,scale(['circle',1],['tri',a])+scale(['tri',a],['square',b],88),'wide'),خيارات:nums(n*b,[b,n*a,n+b,n*b+1,n*b-1,n*a*b]),شرح:`الكرةُ تعادل ${a===2?'مثلَّثين':a+' مثلَّثات'}، وهذه نفسُها تعادل ${ad(b,'murab')}. فالكرةُ تعادل ${ad(b,'murab')}، و${n} × ${b} = ${n*b}.`,برهان:{n:'num',e:`${n}*${b}`}}}
// عجلاتٌ بسيور: المستقيمُ يحفظ الاتِّجاه، والمتقاطعُ والتماسُّ يعكسانه
function suyur(){const n=R(3,4),L=Array.from({length:n-1},()=>R(0,2));if(!L.some(x=>x<2))return suyur();const cw=!!R(0,1),r=24;let x=0;const X=[0];L.forEach(t=>{x+=t===2?r*2:r*3.5;X.push(x)});const W=x+2*r+12,px=i=>W-r-6-X[i],y=r+8;let b='',f=0;
  L.forEach((t,i)=>{const p=px(i),q=px(i+1);if(t===0)b+=`<path d="M${p} ${y-r}H${q}M${p} ${y+r}H${q}" stroke="#44526f" stroke-width="3.4"/>`;if(t===1)b+=`<path d="M${p-8} ${y-r+2}L${q+8} ${y+r-2}M${p-8} ${y+r-2}L${q+8} ${y-r+2}" stroke="#44526f" stroke-width="3.4"/>`;if(t)f++});
  for(let i=0;i<n;i++)b+=`<circle cx="${px(i)}" cy="${y}" r="${r-1.5}" fill="${i===0?'#ffe3a3':i===n-1?'#cfe8d4':PALE}" stroke="${INK}" stroke-width="2.2"/><circle cx="${px(i)}" cy="${y}" r="3" fill="${INK}"/>`+(i===0?arrow(px(0),y,14,cw):i===n-1?`<text x="${px(i)}" y="${y-5}" font-size="15" text-anchor="middle" font-weight="700" fill="${INK}">؟</text>`:'');
  const res=(f%2===0)===cw?CW:CC;return{طلب:'بعضُ العجلات بينها سَير، وبعضُها متلامس. تدور الصفراءُ كما يدلُّ السهم. فكيف تدور الخضراء؟',رسمة:svg(Math.round(W),2*y,b,'wide'),خيارات:[res,res===CW?CC:CW,ST,AL],شرح:`السَّيرُ المستقيمُ يحفظ الاتِّجاه، والسَّيرُ المتقاطعُ يعكسه، والتلامسُ يعكسه. وهنا ${f===0?'لا شيءَ يعكسه':f===1?'انعكاسٌ واحد':f===2?'انعكاسان':'3 انعكاسات'}، فالخضراء ${f%2?'تعاكس':'توافق'} الصفراء.`,برهان:{n:'belt',L,cw,res}}}
// جدارٌ من مكعَّبات: ما صُبغ منه 3 أوجه
function jidar(){const r=R(2,5),c=R(4,8),v=(c-2)+2*(r-1),s=24,e=9,w=c*s+e+6,h=r*s+e+6;let b='';for(let i=0;i<r;i++)for(let j=0;j<c;j++)b+=`<rect x="${3+j*s}" y="${3+e+i*s}" width="${s}" height="${s}" fill="#8fbde2" stroke="${INK}" stroke-width="1.3"/>`;for(let j=0;j<c;j++)b+=`<path d="M${3+j*s} ${3+e}l${e} ${-e}h${s}l${-e} ${e}Z" fill="${PALE}" stroke="${INK}" stroke-width="1.3"/>`;for(let i=0;i<r;i++)b+=`<path d="M${3+c*s} ${3+e+i*s}l${e} ${-e}v${s}l${-e} ${e}Z" fill="#4f8fc4" stroke="${INK}" stroke-width="1.3"/>`;
  return{طلب:'جدارٌ سُمكُه مكعَّبٌ واحد. صُبغ من كلِّ جهةٍ إلا القاعدةَ التي يقف عليها. كم مكعَّبًا صُبغ منه 3 أوجه؟',رسمة:svg(w,h,b,'wide'),خيارات:nums(v,[v+2,v-2,2*(r+c),c*r-v,v+1,c+2*r]),شرح:`كلُّ مكعَّبٍ يُصبغ وجهُه الأماميُّ والخلفيّ. فيصير له 3 إذا كان في الأعلى أو على الجانب، لا في الركن العلويّ (له 4). في الأعلى ${c-2}، وعلى الجانبين ${r-1} + ${r-1}. المجموع ${v}.`,برهان:{n:'wall',r,c}}}
// مكعَّبٌ واحدٌ يُرى مرَّتين: الوجهُ المقابل هو الذي لم يجاور الوجهَ المسؤولَ عنه
function muqabil(){const L=mix(['أ','ب','ج','د','هـ','و']),F={U:L[0],D:L[1],N:L[2],S:L[3],E:L[4],W:L[5]},Y=f=>({U:f.U,D:f.D,S:f.E,E:f.N,N:f.W,W:f.S}),X=f=>({E:f.E,W:f.W,U:f.S,S:f.D,D:f.N,N:f.U}),all=[],sn=new Set();(function go(f){const k=Object.values({a:f.U,b:f.S,c:f.E}).join();if(sn.has(k))return;sn.add(k);all.push(f);go(Y(f));go(X(f))})(F);
  const x=L[0],has=f=>[f.U,f.S,f.E].includes(x),V1=pick(all.filter(has)),s1=[V1.U,V1.S,V1.E],V2=pick(all.filter(f=>has(f)&&[f.U,f.S,f.E].filter(l=>s1.includes(l)).length===1)),s2=[V2.U,V2.S,V2.E];
  const cube=([u,l,r],o)=>{const t=(x,y,c)=>`<text x="${x}" y="${y}" font-size="21" font-weight="700" text-anchor="middle" fill="${INK}">${c}</text>`,g=a=>`<path d="M${a}Z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;return`<g transform="translate(${o} 0)">`+g('55 6L100 28L55 50L10 28')+g('10 28L55 50V102L10 78')+g('100 28L55 50V102L100 78')+t(55,36,u)+t(32,73,l)+t(78,73,r)+'</g>'};
  return{طلب:`هذا مكعَّبٌ واحد، رأيناه مرَّتين بعد أن قُلِب. أيُّ وجهٍ يقابل الوجهَ «${x}»؟`,رسمة:svg(240,108,cube(s1,125)+cube(s2,5),'wide'),خيارات:[L[1],...mix(L.slice(2)).slice(0,3)],شرح:`الوجهُ الذي يجاور «${x}» لا يقابله. وقد جاوره في الصورتين: ${s1.concat(s2).filter(l=>l!==x).join('، ')}. فلم يبقَ إلا «${L[1]}».`,برهان:{n:'views',s1,s2,x,o:L[1]}}}
// التماثل: كلُّ شكلٍ نقاطٌ، والبرهانُ يطويه على كلِّ محورٍ ممكن
const reg=(n,r=40)=>Array.from({length:n},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return[r*Math.cos(a),r*Math.sin(a)]});
const SYM=[['المربَّع',4,[[-34,-34],[34,-34],[34,34],[-34,34]]],['المستطيل',2,[[-42,-24],[42,-24],[42,24],[-42,24]]],['المعيَّن',2,[[0,-42],[27,0],[0,42],[-27,0]]],['المثلَّث المتطابق الأضلاع',3,reg(3,42)],['المثلَّث المتطابق الضلعين',1,[[0,-42],[24,34],[-24,34]]],['المخمَّس المنتظم',5,reg(5)],['المسدَّس المنتظم',6,reg(6)],['شبه المنحرف المتطابق الساقين',1,[[-22,-24],[22,-24],[42,24],[-42,24]]],['متوازي الأضلاع',0,[[-20,-24],[44,-24],[20,24],[-44,24]]],['السهم',1,[[0,-42],[30,-8],[12,-8],[12,40],[-12,40],[-12,-8],[-30,-8]]],['المثلَّث المختلف الأضلاع',0,[[-38,30],[42,30],[-14,-32]]],['إشارة الجمع',4,[[-12,-40],[12,-40],[12,-12],[40,-12],[40,12],[12,12],[12,40],[-12,40],[-12,12],[-40,12],[-40,-12],[-12,-12]]]];
const syS=q=>svg(100,100,`<path d="M${q[2].map(p=>f1(p[0]+50)+' '+f1(p[1]+50)).join('L')}Z" fill="${PALE}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`);
const MH=['صفر','1','2','3','4','5','6'],mhw=k=>k===0?'ليس له محورُ تماثل':k===1?'له محورُ تماثلٍ واحد':k===2?'له محورا تماثل':`له ${k} محاور تماثل`;
function tamathul(h){return()=>{if(!h){const q=pick(SYM.filter(x=>x[1]));return{طلب:'كم خطًّا يمكن أن نطويَ عليه هذا الشكلَ فينطبق نصفاه تمامًا؟',رسمة:syS(q),خيارات:nums(q[1],[1,2,3,4,5,6]),شرح:`${q[0]} ${mhw(q[1])}. ومحورُ التماثل خطٌّ إذا طُوي الشكلُ عليه انطبق نصفاه.`,برهان:{n:'axes',p:q[2]}}}
  const cnt=k=>SYM.filter(x=>x[1]===k),k=pick([1,2,4,0]),[a,b]=mix(cnt(k)),w=mix(SYM.filter(x=>x[1]!==k)).slice(0,3);return{طلب:'أيُّ الأشكال له من محاور التماثل مثلُ ما لهذا الشكل؟',رسمة:syS(a),خيارات:[b,...w].map(syS),شرح:`الشكلُ الذي في السؤال ${mhw(k)}، وكذلك ${b[0]}. أمَّا ${w[0][0]} ف${mhw(w[0][1])}.`,برهان:{n:'axeq',q:a[2],o:[b,...w].map(x=>x[2])}}}}

// ثلاثةُ أشياءَ وُزنت أزواجًا: مجموعُ الأزواج ضعفُ المجموع
function azwaj(){const a=R(2,12),b=R(2,12),c=R(2,12);if(new Set([a,b,c]).size<3)return azwaj();const v=a+b+c,X=[['circle',PALE],['square','#cfe8d4'],['tri','#ffe3a3']],rows=[[0,1,a+b],[1,2,b+c],[0,2,a+c]];
  const g=(i,x,y)=>glyph(X[i][0],x,y,12,i===1?2:1),pan=(is,t,ox,oy)=>is.map((i,k)=>g(i,ox+48+(k-(is.length-1)/2)*28,oy+16)).join('')+`<rect x="${ox+6}" y="${oy+31}" width="84" height="26" rx="5" fill="#fff" stroke="${INK}" stroke-width="2"/><text x="${ox+48}" y="${oy+50}" font-size="17" font-weight="700" text-anchor="middle" fill="${INK}">${t}</text>`;
  return{طلب:'وزنَّا الأشياءَ اثنين اثنين. فكم تَزِن الثلاثةُ معًا؟',رسمة:svg(200,134,pan([0,1],a+b,102,2)+pan([1,2],b+c,4,2)+pan([0,2],a+c,102,70)+pan([0,1,2],'؟',4,70),'wide'),خيارات:nums(v,[2*v,v+1,v-1,v+2,a+b+2*c]),شرح:`إذا جمعنا الموازينَ الثلاثةَ دخل كلُّ شيءٍ مرَّتين: ${a+b} + ${b+c} + ${a+c} = ${2*v}. فالثلاثةُ معًا نصفُ ذلك: ${v}.`,برهان:{n:'pairs',e:[a+b,b+c,a+c]}}}
function tanaqus(){const d=R(2,9),n=R(3,9),g=R(2,9)*5,t=g+d*n,up=R(0,1);return{نص:up?`طولُ نبتةٍ ${g} سنتيمترًا، ويزيد كلَّ أسبوعٍ ${ad(d,'sm')}. بعد كم أسبوعٍ يبلغ ${t}؟`.replace(/(\d+) سنتيمترًا،/,(m,x)=>ad(+x,'sm')+'،'):`في خزَّانٍ ${ad(t,'litr')}، وينقص كلَّ يومٍ ${ad(d,'litr')}. بعد كم يومٍ يبقى فيه ${ad(g,'litr')}؟`,خيارات:nums(n,[n+1,n-1,n+2,d,n-2]),شرح:`الفرقُ بين العددين ${t} − ${g} = ${t-g}. وفي كلِّ ${up?'أسبوعٍ':'يومٍ'} ${d}، إذن ${t-g} ÷ ${d} = ${n}.`,برهان:{n:'num',e:`(${t}-${g})/${d}`}}}

// مثلَّثاتٌ في أركانها أعداد، وفي الوسط ناتجُ قاعدةٍ واحدة
const RL=[[(a,b,c)=>a+b+c,'الوسطُ مجموعُ الأركان الثلاثة',(a,b,c)=>`${a} + ${b} + ${c}`],[(a,b,c)=>b*c+a,'نضرب العددين السفليَّين ثم نزيد العلويّ',(a,b,c)=>`${b} × ${c} + ${a}`],[(a,b,c)=>b*c-a,'نضرب العددين السفليَّين ثم نُنقص العلويّ',(a,b,c)=>`${b} × ${c} − ${a}`],[(a,b,c)=>b+c-a,'نجمع العددين السفليَّين ثم نُنقص العلويّ',(a,b,c)=>`${b} + ${c} − ${a}`],[(a,b,c)=>a*(b+c),'نجمع العددين السفليَّين ثم نضرب في العلويّ',(a,b,c)=>`(${b} + ${c}) × ${a}`]];
const WD=[(a,b,c)=>a*b+c,(a,b,c)=>a*c+b,(a,b)=>a*b,(a,b,c)=>a*c,(a,b,c)=>b*c,(a,b,c)=>a*b*c,(a,b,c)=>a*b-c,(a,b,c)=>a*c-b,(a,b,c)=>a+b-c,(a,b,c)=>a+c-b,(a,b,c)=>c*(a+b),(a,b,c)=>b*(a+c),(a,b)=>a+b,(a,b,c)=>a+c,(a,b,c)=>b+c];
function arkan(){const r=pick(RL),T3=[0,1,2].map(()=>[R(2,6),R(2,7),R(2,7)]),v=T3.map(t=>r[0](...t));if(v.some(x=>x<1)||T3.some(t=>new Set(t).size<3)||RL.map(q=>q[0]).concat(WD).some(q=>q(...T3[0])===v[0]&&q(...T3[1])===v[1]&&q(...T3[2])!==v[2]))return arkan();   // لا قاعدةَ أخرى توافق المثالين
  const tx=(x,y,t,c,z=17)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="700" text-anchor="middle" fill="${c}">${t}</text>`,one=(t,m,ox)=>`<path d="M${ox+50} 4L${ox+98} 92H${ox+2}Z" fill="${PALE}" stroke="${INK}" stroke-width="2"/><path d="M${ox+26} 48H${ox+74}L${ox+50} 92Z" fill="#fff" stroke="${INK}" stroke-width="2"/>`+tx(ox+50,38,t[0],INK)+tx(ox+26,84,t[1],INK)+tx(ox+74,84,t[2],INK)+tx(ox+50,67,m,m==='؟'?'#b3621f':INK);
  return{طلب:'في المثلَّثات قاعدةٌ واحدةٌ تصنع العددَ الذي في الوسط. ما العددُ الناقص؟',رسمة:svg(320,98,one(T3[0],v[0],220)+one(T3[1],v[1],110)+one(T3[2],'؟',0),'wide'),خيارات:nums(v[2],[...RL.map(q=>q[0](...T3[2])),v[2]+1,v[2]-1]),شرح:`${r[1]}. في الأوَّل ${r[2](...T3[0])} = ${v[0]}، وفي الثاني ${r[2](...T3[1])} = ${v[1]}. إذن ${r[2](...T3[2])} = ${v[2]}.`,برهان:{n:'tri3',T3,v}}}
// نقطةٌ تمشي على أركان مضلَّع، وخطوتُها ثابتةٌ أو تزيد واحدًا
function nuqta(){const n=R(5,8),g=R(0,1),d=pick([1,-1]),s=R(0,n-1),a=[s];for(let i=0;i<4;i++)a.push((((a[i]+d*(g?i+1:2))%n)+n)%n);const F=(i,cx)=>{const q=PT(n,i,cx,50,38);return pgon(n,cx,50,38)+`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="7.5" fill="#b93a32" stroke="#fff" stroke-width="1.5"/>`},v=a[4],o=[v,...mix([...Array(n).keys()].filter(i=>i!==v)).slice(0,3)];
  return{طلب:'تمشي النقطةُ على الأركان بنظام. الأشكالُ تُقرأ من اليمين. أين تكون في الشكل التالي؟',رسمة:svg(500,100,a.slice(0,4).map((i,k)=>F(i,450-k*100)).join('')+`<text x="50" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#b3621f">؟</text>`,'wide'),خيارات:o.map(i=>svg(100,100,F(i,50))),شرح:`تمشي النقطةُ ${d>0?'مع عقارب الساعة':'عكسَ عقارب الساعة'}، ${g?'وتزيد خطوتُها كلَّ مرَّة: ركنًا، ثم ركنين، ثم 3 أركان. فالخطوةُ التاليةُ 4 أركان.':'وتقطع ركنين في كلِّ مرَّة.'}`,برهان:{n:'dot',k:n,a,o}}}

const D=(id,qism,mahara,lvl,gen)=>({id,قسم:qism,مهارة:mahara,مستوى:lvl,gen});
root.MOLED={ALL:[
 D('g_nm1','كمي','الأنماط العدديَّة',1,anmat1),D('g_nm2','كمي','الأنماط العدديَّة',2,anmat2),D('g_nm3','كمي','الأنماط العدديَّة',2,anmat3),
 D('g_zarb','كمي','جدول الضرب',1,zarb),D('g_ms1','كمي','المسائل الحسابيَّة',1,masail1),D('g_ms2','كمي','المسائل الحسابيَّة',2,masail2),D('g_qr','كمي','المقارنة',1,muqarana),
 D('g_rot1','مكاني','تدوير الأشكال',1,dawaran(false)),D('g_rot2','مكاني','تدوير الأشكال',2,dawaran(true)),D('g_odd','مكاني','تدوير الأشكال',2,shadh),D('g_mir','مكاني','المرآة',1,mirat),
 D('g_mat1','مكاني','إكمال الأشكال',1,masfufa(2)),D('g_mat2','مكاني','إكمال الأشكال',2,masfufa(3)),
 D('g_fold1','مكاني','طيُّ الورق',1,tayy(false)),D('g_fold2','مكاني','طيُّ الورق',2,tayy(true)),
 D('g_cube1','مكاني','المكعَّبات',1,mukaab(2)),D('g_cube2','مكاني','المكعَّبات',2,mukaab(3)),D('g_net','مكاني','المكعَّبات',2,shabaka),
 D('g_ord','مرونة','الاستدلال والتصنيف',1,tartib),D('g_day','مرونة','الاستدلال والتصنيف',1,ayyam),D('g_rmz','مرونة','الاستدلال والتصنيف',2,rumuz),
 D('g_gear1','علمي','التروس والموازين',1,turus(false)),D('g_gear2','علمي','التروس والموازين',2,turus(true)),D('g_scl1','علمي','التروس والموازين',1,mizan(false)),D('g_scl2','علمي','التروس والموازين',2,mizan(true)),D('g_lev','علمي','التروس والموازين',2,atala),D('g_mayl','علمي','التروس والموازين',1,mayil),D('g_ajl','علمي','التروس والموازين',1,ajala),D('g_khl','علمي','التفكير العلمي',1,khalaya),
 D('g_adl','مكاني','أنماط الأشكال',1,adlaa),D('g_awd','مكاني','أنماط الأشكال',2,aawad),D('g_wrd','مكاني','أنماط الأشكال',1,warda),D('g_sqt','مكاني','أنماط الأشكال',2,saqit),
 D('g_fiat','مرونة','فئات الأشكال',1,fiat),D('g_waqt','كمي','الوقت',1,waqt),D('g_qaid','كمي','الأنماط العدديَّة',2,qaida),
 D('g_byt','كمي','المسائل الحسابيَّة',2,buyut),D('g_msf','كمي','المسائل الحسابيَّة',2,musafaha),D('g_nth','كمي','المسائل الحسابيَّة',1,nisfthulth),D('g_fib','كمي','الأنماط العدديَّة',2,fibo),D('g_dwr','كمي','الأنماط العدديَّة',1,dawr),
 D('g_rm3','مرونة','الاستدلال والتصنيف',2,rumuz3),D('g_tbr','مرونة','الاستدلال والتصنيف',1,tabur),D('g_scl3','علمي','التروس والموازين',2,mizan3),D('g_syr','علمي','التروس والموازين',2,suyur),
 D('g_zwj','كمي','المسائل الحسابيَّة',2,azwaj),D('g_nqs','كمي','المسائل الحسابيَّة',1,tanaqus),D('g_srb','كمي','الأنماط العدديَّة',2,arkan),D('g_nqt','مكاني','أنماط الأشكال',2,nuqta),D('g_jdr','مكاني','المكعَّبات',2,jidar),D('g_mqb','مكاني','المكعَّبات',1,muqabil),D('g_tm1','مكاني','التماثل',1,tamathul(false)),D('g_tm2','مكاني','التماثل',2,tamathul(true))
],seed(f){rnd=f||Math.random},_:{rotn,mir,key,hk}};
})(typeof window!=='undefined'?window:globalThis);
