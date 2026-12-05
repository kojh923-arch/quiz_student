var LB={kor:'국어',mat:'수학',eng:'영어',sci:'탐구',sta:'체력',men:'마음',par:'부모',fri:'친구',str:'스트레스'};
var SUBJ=['kor','mat','eng','sci'];
var GR=['초3','초4','초5','초6','중1','중2','중3','고1','고2','고3'];
var SEA=['봄','여름','가을','겨울'];
var FINAL_T=38;
var SLICE_T=0;
var LVN=['초등','중등','고등'];
var PERLV=12;   // 시연판: 초3~초6(16계절)까지만 진행하고 '초등 졸업' 화면을 보여줘요. 0이면 고3까지
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function newState(){return {gr:0,lv:0,qn:0,evAt:{},g:'m',nm:'민준',dream:'hum',goal:1,yr:0,q:0,turn:0,s:{kor:10,mat:10,eng:10,sci:10,sta:15,men:50,par:40,fri:30,str:10},f:{},done:{},phase:'title',evt:null,res:null,resKind:'',qctx:null,quiz:null,qres:null,qseen:{},qTot:0,qOk:0,lastEv:-9,note:'',fin:null,endKey:null}}
function lvl(st){return st.lv||0}
function derive(st){var lv=st.lv,n=st.qn;st.yr=Math.min(9,lv===0?Math.min(3,Math.floor(n/3)):(lv===1?4+Math.min(2,Math.floor(n/4)):7+Math.min(2,Math.floor(n/4))));st.q=n%4}
function tOf(st){return st.yr*4+st.q}
function know(st){var s=st.s;return s.kor+s.mat+s.eng+s.sci}
function hasBatchim(n){var c=n.charCodeAt(n.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0}
function josa(n,j){var b=hasBatchim(n);return {'은':b?'은':'는','이':b?'이':'가','을':b?'을':'를','과':b?'과':'와','아':b?'아':'야','의':'의'}[j]||''}
function fmt(st,s){
return String(s).replace(/\{nm([은이을과아의])?\}/g,function(m,j){return st.nm+(j?josa(st.nm,j):'')}).replace(/\{dn\}/g,DREAM[st.dream].n).replace(/\{gn\}/g,GOALN[st.goal]).replace(/\{un\}/g,st.fin?uniName(st):'')}
function uniName(st){var f=st.fin;if(!f)return '';if(f.t>3)return '수도권 전문대 등에 합격';if(f.reason==='interview')return '교육대학 면접에는 아쉽게 닿지 못했지만 다른 계열의 '+TN[f.t]+'에 합격';return DREAM[st.dream].n+' '+TN[f.t]+'에 합격'}
function applyD(st,d){var ch=[];for(var k in d){var v=d[k],b=st.s[k],a=clamp(b+v,0,100);st.s[k]=a;var r=Math.round((a-b)*10)/10;if(r!==0)ch.push({k:k,v:r})}return ch}
function merge(ch){var m={},o=[];ch.forEach(function(c){if(!(c.k in m)){m[c.k]=0;o.push(c.k)}m[c.k]+=c.v});return o.map(function(k){return {k:k,v:Math.round(m[k]*10)/10}}).filter(function(c){return c.v!==0})}
function weakest(st){var b=SUBJ[0];SUBJ.forEach(function(k){if(st.s[k]<st.s[b]||(st.s[k]===st.s[b]&&Math.random()<0.5))b=k});return b}
function mkQ(st,lv,k){
var arr=(QBG[st.gr]&&QBG[st.gr][k])?QBG[st.gr][k]:QB[lv][k],key='g'+st.gr+k,seen=st.qseen[key]||(st.qseen[key]=[]),left=[],i;
for(i=0;i<arr.length;i++)if(seen.indexOf(i)<0)left.push(i);
if(!left.length){st.qseen[key]=seen=[];for(i=0;i<arr.length;i++)left.push(i)}
var ix=pick(left);seen.push(ix);var q=arr[ix],opts=q.slice(1).map(function(t,j){return {t:t,ok:j===0}});shuffle(opts);
var ans=0;opts.forEach(function(o,j){if(o.ok)ans=j});
return {k:k,q:q[0],opts:opts.map(function(o){return o.t}),ans:ans,ex:q.ex||''}}
function startQuiz(st){
var c=st.qctx,k=c.fin?c.ks[c.i]:(c.k==='any'?pick(SUBJ):(c.k==='weak'?weakest(st):c.k));
st.quiz=mkQ(st,c.fin?2:lvl(st),k);st.qres=null;st.phase='quiz'}
function answerQuiz(st,i){
var z=st.quiz,ok=i===z.ans,c=st.qctx;
st.qTot++;if(ok)st.qOk++;
if(!st.sub)st.sub={};var sb=st.sub[z.k]||(st.sub[z.k]=[0,0]);sb[1]++;if(ok)sb[0]++;
if(!ok){if(!st.wrong)st.wrong=[];st.wrong.push({k:z.k,q:z.q,corr:z.opts[z.ans],pick:z.opts[i],ex:z.ex})}
if(c.fin){if(ok)c.ok++}
else{var m=c.mult*(st.s.str>=80?0.5:(st.s.str>=60?0.85:1))*(st.s.par>=60?1.15:1),gain=Math.round((ok?5:1.5)*m*10)/10,d={};d[z.k]=gain;c.ch=c.ch.concat(applyD(st,d))}
st.qres={ok:ok,pick:i,corr:z.opts[z.ans]};st.phase='quizres'}
function lastQ(st){var c=st.qctx;return c&&c.i+1>=c.n}
function nextAfterQuiz(st){
var c=st.qctx;c.i++;
if(c.i<c.n){startQuiz(st);return}
if(c.fin){calcEnding(st);return}
if(st.resKind==='act'){advance(st);return}
st.res={title:c.title,r:c.r,ch:merge(c.ch)};nextAfterResult(st)}
function passive(st){
var s=st.s,d={},t=[];
if(s.fri<20){d.men=(d.men||0)-2;t.push('친구가 적어 마음이 허전해요')}
if(s.par<20){d.men=(d.men||0)-2;t.push('부모님과 서먹해 마음이 무거워요')}
if(s.str>=80){d.men=(d.men||0)-2;t.push('스트레스가 마음을 갉아먹고 있어요')}
if(s.sta<20){d.str=(d.str||0)+3;t.push('체력이 약해 쉽게 지쳐요')}
if(s.men>=70){d.str=(d.str||0)-3;t.push('단단한 마음이 스트레스를 덜어 줘요')}
if(st.did!=='play'){d.fri=(d.fri||0)-1}if(st.did!=='family'){d.par=(d.par||0)-0.7}
applyD(st,d);if(s.fri<30||s.par<30)t.push('관계는 돌보지 않으면 조금씩 멀어져요');st.note=t.join(' · ')}
function pickRand(st){
var pool=RAND.filter(function(e){return !st.done[e.id]&&(!e.lv||e.lv.indexOf(lvl(st))>=0)&&(!e.cond||e.cond(st.s))}),tot=0,i;
if(!pool.length)return null;
return pick(pool)}
var EVSEQ=[['e1','a1','a3','a4','a6','a8'],['e5','m1','e6','m2','m3','e7'],['e8','m4','e9','e10','m5','m6']];
function evById(id){for(var i=0;i<EVENTS.length;i++)if(EVENTS[i].id===id)return EVENTS[i];return null}
function withAlt(st,e){if(!e.alt)return e;for(var i=0;i<e.alt.length;i++)if(st.f[e.alt[i].f]){var o={};for(var k in e)o[k]=e[k];o.text=e.alt[i].text;return o}return e}
var LASTEV=['e4','e7','m6'];
function evLv(e){return e.yr<=3?0:(e.yr<=6?1:2)}
function buildSched(st,lv){
var pool=EVENTS.filter(function(e){return evLv(e)===lv&&e.id!==LASTEV[lv]}).sort(function(a,b){return a.yr*4+a.q-(b.yr*4+b.q)}),
pick3=shuffle(pool.slice()).slice(0,3).sort(function(a,b){return a.yr*4+a.q-(b.yr*4+b.q)}).map(function(e){return e.id}),
slots=[0,1,2,3,4],rpos=shuffle(slots.slice()).slice(0,2),out=[],si=0;
slots.forEach(function(p){out.push(rpos.indexOf(p)>=0?'R':pick3[si++])});
out.push(LASTEV[lv]);return out}
function nextEv(st){
if(!st.sched)st.sched=[];if(!st.sched[st.lv])st.sched[st.lv]=buildSched(st,st.lv);
var id=st.sched[st.lv][Math.max(0,Math.min(5,st.qn/2-1))],e;
if(id!=='R'){e=evById(id);if(e&&!st.done[e.id])return withAlt(st,e)}
e=pickRand(st);if(e)return e;
var q=st.sched[st.lv];for(var i=0;i<q.length;i++){e=evById(q[i]);if(e&&!st.done[e.id])return withAlt(st,e)}return null}
function begin(st){
st.evt=null;derive(st);
var key=st.lv*100+st.qn;
if(st.qn>0&&st.qn%2===0&&!st.evAt[key]){st.evAt[key]=1;var ev=nextEv(st);if(ev){st.phase='event';st.evt=ev;st.resKind='ev';return}}
if(st.qn>=PERLV){st.lv++;st.qn=0;derive(st);if(st.lv>=3){calcEnding(st);return}st.phase='lvup';st.resKind='';return}
st.phase='act';st.resKind=''}
function advance(st){st.res=null;st.qctx=null;st.quiz=null;st.qres=null;st.qn++;st.turn++;begin(st)}
function startGame(st,opt){var n=newState();for(var k in n)st[k]=n[k];st.g=opt.g;st.gr=opt.gr||0;st.nm=opt.nm||(opt.g==='f'?'서연':'민준');st.dream=opt.dream;st.goal=opt.goal;begin(st)}
var ACT={
kor:{name:'국어 공부',k:'kor',quiz:1,n:2,m:1,str:9,t:['책을 소리 내어 읽으며 문장을 곱씹었어요.','글쓰기 연습장을 한 장 채웠어요.']},
mat:{name:'수학 공부',k:'mat',quiz:1,n:2,m:1,str:9,t:['문제를 풀며 식을 차근차근 세웠어요.','틀린 문제를 다시 풀어 보았어요.']},
eng:{name:'영어 공부',k:'eng',quiz:1,n:2,m:1,str:9,t:['단어장을 넘기며 소리 내어 외웠어요.','영어 문장을 큰 소리로 읽어 보았어요.']},
sci:{name:'과학·사회 공부',k:'sci',quiz:1,n:2,m:1,str:9,t:['개념 정리 노트를 만들었어요.','연표와 지도를 눈에 담았어요.']},
tutor:{name:'학원 특강',k:'any',quiz:1,n:3,m:1.3,str:16,d:{par:2},t:['학원 강사님의 설명을 열심히 따라갔어요.','학원 자습실에서 문제를 풀었어요.']},
run:{name:'운동하기',d:{sta:6,men:2,str:-10},t:['운동장을 크게 몇 바퀴 달렸어요.','줄넘기와 스트레칭으로 땀을 흘렸어요.','가벼운 조깅으로 머리를 비웠어요.']},
play:{name:'친구와 놀기',d:{fri:6,men:4,str:-15},t:['친구와 분식점에서 수다를 떨었어요.','같이 보드게임을 하며 웃었어요.','운동장에서 신나게 뛰어놀았어요.']},
family:{name:'가족과 시간',d:{par:7,men:3,str:-10},t:['저녁에 온 가족이 둘러앉아 이야기를 나눴어요.','부모님과 산책을 다녀왔어요.','주말에 함께 요리를 해 먹었어요.']},
rest:{name:'푹 쉬기',d:{str:-30,men:4},t:['낮잠을 푹 자고 일어났어요.','좋아하는 음악을 들으며 쉬었어요.','아무것도 안 하고 뒹굴뒹굴했어요.']}
};
function doAct(st,key){
var a=ACT[key],b=null;st.did=key;
if(a.quiz){
var ch=[];
st.qctx={k:a.k,n:1,mult:1,ch:ch,title:a.name,r:pick(a.t),i:0};st.resKind='act';startQuiz(st);return}
var ch2=applyD(st,a.d);
st.res={title:a.name,r:pick(a.t),ch:merge(ch2),act:key};st.resKind='act';st.phase='result'}
function evChoices(st,ev){return ev.choices}
function markEv(st,ev){if(!ev.rep)st.done[ev.id]=1;st.lastEv=st.turn}
function choose(st,idx){
var ev=st.evt,c=ev.choices[idx];
if(ev.final){applyD(st,c.d);st.qctx={fin:1,ks:SUBJ,n:4,i:0,ok:0};startQuiz(st);return}
markEv(st,ev);
if(c.q){var ch=applyD(st,c.d);if(c.f)for(var k in c.f)st.f[k]=c.f[k];
st.qctx={k:c.q.k,n:c.q.n||2,mult:c.q.m||1,ch:ch,title:ev.title,r:c.r,i:0};st.resKind='ev';startQuiz(st);return}
var roll=null;if(c.roll){var p=rollP(st,c);roll={ok:Math.random()<p,p:p}}
var bad=roll&&!roll.ok,dd=bad?c.fd:c.d,r=bad?c.fr:c.r;
if(!bad&&c.f)for(var k2 in c.f)st.f[k2]=c.f[k2];
st.res={title:ev.title,r:r,ch:merge(applyD(st,dd)),roll:roll};st.resKind='ev';st.phase='result'}
function rollP(st,c){var b=st.evt&&st.f['mgs_'+st.evt.id]>0?st.f['mgs_'+st.evt.id]*0.05:0;return clamp(c.roll.base+st.s[c.roll.k]/150+b,0.15,0.95)}
function nextAfterResult(st){
var kind=st.resKind;st.res=null;st.qctx=null;st.quiz=null;st.qres=null;
if(kind==='ev'){st.evt=null;st.resKind='';begin(st);return}
advance(st)}
var CORE={hum:['kor','eng'],sci:['mat','sci'],edu:['kor','mat','eng','sci']};
var TH_D={hum:[90,80,65,50],sci:[90,80,65,50],edu:[54,46,38,30],art:[50,42,34,26]};
function coreScore(st){var s=st.s,c=CORE[st.dream],v=0;if(!c){return (s.kor+s.mat+s.eng+s.sci)/4*0.6+(s.sta+s.men)/2*0.4}c.forEach(function(k){v+=s[k]});return v/c.length}
function calcEnding(st){
var s=st.s,ok=st.qOk,acc=st.qTot?st.qOk/st.qTot:0,TT=TH_D[st.dream],final=coreScore(st),t=4;
var cond=(s.sta*0.3+s.men*0.4+(100-s.str)*0.15+s.par*0.075+s.fri*0.075)/100;
for(var i=3;i>=0;i--)if(final>=TT[i])t=i;
var adm=t<=st.goal,reason='';
if(st.dream==='edu'){var iv=(s.men+s.fri+s.par)/3;if(iv<40&&adm&&t<=3){adm=false;reason='interview'}}
st.fin={S:final,ok:ok,acc:acc,f:1,cond:cond,final:final,t:t,adm:adm,reason:reason,TT:TT};
var key,mn=Math.min(s.sta,s.men,s.par,s.fri);
if(s.str>=95)key='burnout';
else if(t>=4)key=st.g==='f'?'retake':'army';
else if(adm){if(s.par<25||s.fri<25)key='lonely';else if(mn>=50)key='perfect';else key='dream'}
else key='second';
st.endKey=key;st.phase='end'}
