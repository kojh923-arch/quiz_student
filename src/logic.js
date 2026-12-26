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
function newState(){return {gr:0,lv:0,qn:0,sm:0,slS:0,slF:0,npcs:[],cd:[],talk:{},help:{},sem:{ok:0,tot:0,s0:null},evAt:{},g:'m',nm:'민준',dream:'hum',goal:1,yr:0,q:0,turn:0,s:{kor:10,mat:10,eng:10,sci:10,sta:15,men:50,par:40,fri:30,str:10},f:{},done:{},phase:'title',evt:null,res:null,resKind:'',qctx:null,quiz:null,qres:null,qseen:{},qTot:0,qOk:0,lastEv:-9,note:'',fin:null,endKey:null}}
function lvl(st){return st.lv||0}
function derive(st){st.sm=clamp(st.sm||0,0,3);st.yr=st.lv===0?st.sm:(st.lv===1?4+Math.min(2,st.sm):7+Math.min(2,st.sm));st.q=st.sm}
function tOf(st){return st.yr*4+st.q}
function know(st){var s=st.s;return s.kor+s.mat+s.eng+s.sci}
function hasBatchim(n){var c=n.charCodeAt(n.length-1)-0xAC00;return c>=0&&c<11172&&c%28!==0}
function josa(n,j){var b=hasBatchim(n);return {'은':b?'은':'는','이':b?'이':'가','을':b?'을':'를','과':b?'과':'와','아':b?'아':'야','의':'의'}[j]||''}
function fmt(st,s){
return String(s).replace(/\{nm([은이을과아의])?\}/g,function(m,j){return st.nm+(j?josa(st.nm,j):'')}).replace(/\{dn\}/g,DREAM[st.dream].n).replace(/\{cd\}/g,st.g==='f'?'딸':'아들').replace(/\{gn\}/g,GOALN[st.goal]).replace(/\{un\}/g,st.fin?uniName(st):'')}
function uniName(st){var f=st.fin;if(!f)return '';if(f.t>3)return '수도권 전문대 등에 합격';if(f.reason==='interview')return '교육대학 면접에는 아쉽게 닿지 못했지만 다른 계열의 '+TN[f.t]+'에 합격';return DREAM[st.dream].n+' '+TN[f.t]+'에 합격'}
function applyD(st,d){var ch=[];for(var k in d){var v=Number(d[k])||0,b=isFinite(st.s[k])&&st.s[k]!==null?st.s[k]:30,a=clamp(b+v,0,100);st.s[k]=a;var r=Math.round((a-b)*10)/10;if(r!==0)ch.push({k:k,v:r})}return ch}
function merge(ch){var m={},o=[];ch.forEach(function(c){if(!(c.k in m)){m[c.k]=0;o.push(c.k)}m[c.k]+=c.v});return o.map(function(k){return {k:k,v:Math.round(m[k]*10)/10}}).filter(function(c){return c.v!==0})}
function weakest(st){var b=SUBJ[0];SUBJ.forEach(function(k){if(st.s[k]<st.s[b]||(st.s[k]===st.s[b]&&Math.random()<0.5))b=k});return b}
function startQuiz(st){
var c=st.qctx,k=c.k==='any'?pick(SUBJ):(c.k==='weak'?weakest(st):c.k);
st.quiz=mkQ(st,lvl(st),k);st.qres=null;st.phase='quiz'}
/* 스트레스·관계가 점수에 주는 영향 (밸런스는 여기서 바꿔요) */
function effMult(st){var s=st.s;return (s.str>=80?0.5:s.str>=60?0.75:s.str>=40?0.92:1.05)*(s.par>=60?1.12:1)*((st.strk||0)>=3?1.15:1)}
function answerQuiz(st,i){
var z=st.quiz,ok=i===z.ans,c=st.qctx;
if(!ok&&st.s.men>=60&&!st.help.retry&&!z.out){st.help.retry=1;z.out=[i];z.again=1;return}
var m=c.mult*effMult(st);
st.qTot++;if(ok)st.qOk++;
if(!st.sub)st.sub={};var sb=st.sub[z.k]||(st.sub[z.k]=[0,0]);sb[1]++;if(ok)sb[0]++;
st.sem.tot++;if(ok)st.sem.ok++;
st.strk=ok?(st.strk||0)+1:0;st.best=Math.max(st.best||0,st.strk);
if(!ok){if(!st.wrong)st.wrong=[];st.wrong.push({k:z.k,q:z.q,corr:z.opts[z.ans],pick:z.opts[i],ex:z.ex})}
var cur=st.s[z.k],hi=cur>=80?0.45:cur>=60?0.7:1; /* 높은 점수일수록 천천히 올라요 */
var gain=Math.round((ok?5:1.5)*m*hi*10)/10,d={};d[z.k]=gain;
if(c.sv)d.str=Math.round((c.sv+(ok?0:2))*(st.s.sta>=40?0.75:1)*10)/10;
c.ch=c.ch.concat(applyD(st,d));
st.qres={ok:ok,pick:i,corr:z.opts[z.ans],m:m};st.phase='quizres'}
function useHint(st){var z=st.quiz;if(!z||st.s.fri<45||st.help.hint)return false;var w=[];z.opts.forEach(function(o,i){if(i!==z.ans&&(!z.out||z.out.indexOf(i)<0))w.push(i)});st.help.hint=1;z.out=(z.out||[]).concat(pick(w));return true}
function lastQ(st){var c=st.qctx;return c&&c.i+1>=c.n}
function nextAfterQuiz(st){
var c=st.qctx;c.i++;
if(c.i<c.n){startQuiz(st);return}
if(st.resKind==='act'){useSlot(st,c.free);return}
st.res={title:c.title,r:c.r,ch:merge(c.ch)};nextAfterResult(st)}
/* ---- 학기: 공부 3번 + 자유 2번 ---- */
var STUDY_N=3,FREE_N=2;
function newSem(){return {ok:0,tot:0,s0:null}}
function startSem(st){
derive(st);st.slS=0;st.slF=0;st.help={};st.cd=[];st.talk={};st.sem=newSem();st.sem.s0=Object.assign({},st.s);
st.fs=null;st.sp=typeof rollSp==='function'?rollSp():null;st.npcs=semEvents(st);st.tx=null;st.phase='act';st.resKind='';st.evt=null}
function semEvents(st){
if(!st.sched)st.sched=[];if(!st.sched[st.lv])st.sched[st.lv]=buildSched(st,st.lv);
var from=[0,1,3,4][st.sm],n=[1,2,1,2][st.sm],out=[],used={};
for(var i=from;i<from+n;i++){var id=st.sched[st.lv][i],e=null;
if(id!=='R')e=evById(id);
if(!e||st.done[e.id]||used[e.id]){for(var t=0;t<12;t++){e=pickRand(st);if(!e||!used[e.id])break}}
if(e&&!used[e.id]){used[e.id]=1;out.push({id:e.id,last:id===LASTEV[st.lv]?1:0})}}
return out}
function useSlot(st,free){
if(free)st.slF++;else{st.slS++;st.qn++}
st.turn++;st.res=null;st.qctx=null;st.quiz=null;st.qres=null;st.resKind='';town(st)}
function semOver(st){return st.slS>=STUDY_N&&st.slF>=FREE_N}
function town(st){
st.evt=null;st.resKind='';
if(st.s.str>=90){st.burns=(st.burns||0)+1;st.evt=BURN;st.resKind='ev';st.phase='event';return}
st.phase='act'}
function endSem(st){
var last=(st.npcs||[]).filter(function(n){return n.last&&!n.dn})[0];
if(last){last.dn=1;openEv(st,last.id);return}
report(st)}
function openEv(st,id){var e=evAny(id);st.evt=withAlt(st,e);st.resKind='ev';st.phase='event'}
function evAny(id){var a=EVENTS.concat(RAND,[BURN]);for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function report(st){
var s=st.s,b=st.sem,cond=((100-s.str)*0.5+s.men*0.3+s.sta*0.2),acc=b.tot?b.ok/b.tot:0;
var me=Math.round(acc*72+cond*0.28),rv=clamp(60+st.lv*4+Math.floor(Math.random()*19)+((st.rw||0)>=3?3:0),50,95);if(rv===me)rv--;var win=me>rv;
var d={fri:-5,par:-5,sta:-2,str:-4,men:-4},t=[];
if(win){d.men+=4;st.rw=(st.rw||0)+1}else d.men-=1;
if(s.fri<25){d.men-=2;t.push('친구가 적어 마음이 허전해요')}
if(s.par<25){d.men-=2;t.push('부모님과 서먹해 마음이 무거워요')}
st.rep={me:me,rv:rv,win:win,ok:b.ok,tot:b.tot,s0:b.s0,cond:Math.round(cond),tip:t,lv:st.lv,sm:st.sm};
st.rep.ch=merge(applyD(st,d));st.phase='report'}
function nextSem(st){
st.rep=null;
if(st.sm>=3){st.lv++;st.sm=0;st.qn=0;if(st.lv>=3){st.lv=2;st.sm=3;st.qn=PERLV;calcEnding(st);return}derive(st);st.phase='lvup';return}
st.sm++;startSem(st)}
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
function begin(st){startSem(st)}
function startGame(st,opt){var n=newState();for(var k in n)st[k]=n[k];['sub','wrong','sched','rw','strk','best','burns','mgl','rep','ph','spS'].forEach(function(k){delete st[k]});st.g=opt.g;st.gr=opt.gr||0;st.nm=opt.nm||'주인공';st.dream=opt.dream;st.goal=opt.goal;startSem(st)}
var ACT={
kor:{name:'국어 공부',k:'kor',quiz:1,t:['책을 소리 내어 읽으며 문장을 곱씹었어요.','글쓰기 연습장을 한 장 채웠어요.']},
mat:{name:'수학 공부',k:'mat',quiz:1,t:['문제를 풀며 식을 차근차근 세웠어요.','틀린 문제를 다시 풀어 보았어요.']},
eng:{name:'영어 공부',k:'eng',quiz:1,t:['단어장을 넘기며 소리 내어 외웠어요.','영어 문장을 큰 소리로 읽어 보았어요.']},
sci:{name:'과학·사회 공부',k:'sci',quiz:1,t:['개념 정리 노트를 만들었어요.','연표와 지도를 눈에 담았어요.']},
run:{name:'운동하기',d:{sta:8,men:3,str:-12},t:['운동장을 크게 몇 바퀴 달렸어요.','줄넘기와 스트레칭으로 땀을 흘렸어요.','가벼운 조깅으로 머리를 비웠어요.']},
play:{name:'친구와 분식집',d:{fri:9,men:3,str:-13},t:['떡볶이를 나눠 먹으며 수다를 떨었어요.','어묵 국물을 호호 불며 웃음이 끊이지 않았어요.']},
park:{name:'놀이터에서 놀기',d:{men:7,fri:3,str:-14},t:['그네를 타고 하늘까지 닿을 듯 올라갔어요.','미끄럼틀을 타며 신나게 웃었어요.']},
family:{name:'가족과 시간',d:{par:10,men:3,str:-12},t:['저녁에 온 가족이 둘러앉아 이야기를 나눴어요.','부모님과 산책을 다녀왔어요.','주말에 함께 요리를 해 먹었어요.']},
rest:{name:'푹 쉬기',d:{str:-32,men:2,sta:1},t:['낮잠을 푹 자고 일어났어요.','좋아하는 음악을 들으며 쉬었어요.','아무것도 안 하고 뒹굴뒹굴했어요.']}
};
/* 공부 장소: m=점수 배율, s=스트레스, free=자유 시간을 쓰는지 */
var STUDY={school:{n:'학교',m:1,s:12},lib:{n:'도서관',m:0.88,s:7},acad:{n:'학원',m:1.4,s:20,free:1}};
function doAct(st,key,place){
var a=ACT[key];st.did=key;
if(a.quiz){var p=STUDY[place||'school'];
st.qctx={k:a.k,n:1,mult:p.m,sv:p.s,free:p.free||0,pl:place||'school',ch:[],title:p.n+' · '+a.name,r:pick(a.t),i:0};st.resKind='act';startQuiz(st);return}
st.res={title:a.name,r:pick(a.t),ch:merge(applyD(st,a.d)),act:key};st.resKind='act';st.phase='result'}
function evChoices(st,ev){return ev.choices}
function markEv(st,ev){if(!ev.rep)st.done[ev.id]=1;st.lastEv=st.turn}
function choose(st,idx){
var ev=st.evt,c=ev.choices[idx];
markEv(st,ev);
if(c.q){var ch=applyD(st,c.d);if(typeof storyPhoto==='function')storyPhoto(ev,fmt(st,c.r));if(c.f)for(var k in c.f)st.f[k]=c.f[k];
st.qctx={k:c.q.k,n:c.q.n||2,mult:c.q.m||1,ch:ch,title:ev.title,r:c.r,i:0};st.resKind='ev';startQuiz(st);return}
var roll=null;if(c.roll){var p=rollP(st,c);roll={ok:Math.random()<p,p:p}}
var bad=roll&&!roll.ok,dd=bad?c.fd:c.d,r=bad?c.fr:c.r;
if(!bad&&c.f)for(var k2 in c.f)st.f[k2]=c.f[k2];
if(typeof storyPhoto==='function'&&ev.id!=='burn')storyPhoto(ev,fmt(st,r));
st.res={title:ev.title,r:r,ch:merge(applyD(st,dd)),roll:roll};st.resKind='ev';st.phase='result'}
function rollP(st,c){var b=st.evt&&st.f['mgs_'+st.evt.id]>0?st.f['mgs_'+st.evt.id]*0.05:0;return clamp(c.roll.base+st.s[c.roll.k]/150+b,0.15,0.95)}
function nextAfterResult(st){
var kind=st.resKind;st.res=null;st.qctx=null;st.quiz=null;st.qres=null;
if(kind==='act'){useSlot(st,1);return}
if(st.evt&&(st.evt.id===LASTEV[st.lv])){st.evt=null;report(st);return}
town(st)}
var CORE={hum:['kor','eng'],sci:['mat','sci'],edu:['kor','mat','eng','sci']};
var TH_D={hum:[90,80,65,50],sci:[90,80,65,50],edu:[74,63,53,42],art:[72,63,54,44]};
function coreScore(st){var s=st.s,c=CORE[st.dream],v=0;if(!c){return (s.kor+s.mat+s.eng+s.sci)/4*0.6+(s.sta+s.men)/2*0.4}c.forEach(function(k){v+=s[k]});return v/c.length}
function calcEnding(st){
var s=st.s,ok=st.qOk,acc=st.qTot?st.qOk/st.qTot:0,TT=TH_D[st.dream],final=coreScore(st),t=4;
var cond=(s.sta*0.3+s.men*0.4+(100-s.str)*0.15+s.par*0.075+s.fri*0.075)/100;
for(var i=3;i>=0;i--)if(final>=TT[i])t=i;
var adm=t<=st.goal,reason='';
if(st.dream==='edu'){var iv=(s.men+s.fri+s.par)/3;if(iv<40&&adm&&t<=3){adm=false;reason='interview'}}
st.fin={S:final,ok:ok,acc:acc,f:1,cond:cond,final:final,t:t,adm:adm,reason:reason,TT:TT};
var key,mn=Math.min(s.sta,s.men,s.par,s.fri);
if((st.burns||0)>=3||s.str>=85)key='burnout';
else if(t>=4)key=st.g==='f'?'retake':'army';
else if(adm){if(s.par<25||s.fri<25)key='lonely';else if(mn>=52)key='perfect';else key='dream'}
else key='second';
st.endKey=key;st.phase='end'}
