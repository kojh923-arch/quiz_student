var IC={kor:'📖',mat:'➗',eng:'🔤',sci:'🔬',sta:'💪',men:'💗',par:'👪',fri:'🤝',str:'😵'};
var SIC=['🌸','☀️','🍂','❄️'],SMO=['3~5월','6~8월','9~11월','12~2월'];
var DD={hum:'국어·영어 점수가 열쇠예요',sci:'수학·탐구 점수가 열쇠예요',edu:'네 과목 고르게 + 면접(마음·관계)',art:'네 과목 + 체력·마음'};
var DI={hum:'📚',sci:'🧪',edu:'🍎',art:'🎨'};
var GD=['매우 어려움','어려움','도전할 만함'];
var ACI={kor:'📖',mat:'➗',eng:'🔤',sci:'🔬',tutor:'🏫',run:'🏃',play:'🎮',family:'🏠',rest:'😴'};
/* ---------- sound ---------- */
function beep(f,d,ty,dl,vol){
if(!sndOn)return;
try{
if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C()}
if(AC.state==='suspended')AC.resume();
var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(dl||0);
o.type=ty||'square';o.frequency.setValueAtTime(f,t);
g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.05,t+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+0.02)}catch(x){}}
function sfx(k){
if(k==='tap')beep(660,0.07);
else if(k==='ok'){beep(784,0.1);beep(988,0.1,'square',0.1);beep(1319,0.18,'square',0.2)}
else if(k==='no'){beep(311,0.16,'sawtooth');beep(233,0.26,'sawtooth',0.15)}
else if(k==='up')beep(880,0.08,'triangle');
else if(k==='fan'){[523,659,784,1047,784,1047,1319].forEach(function(f,i){beep(f,0.18,'triangle',i*0.13,0.06)})}
else if(k==='sad'){beep(392,0.3,'triangle');beep(330,0.3,'triangle',0.28);beep(262,0.5,'triangle',0.56)}}
function toggleSnd(){sndOn=!sndOn;try{localStorage.setItem('grow_snd',sndOn?'1':'0')}catch(x){}$('bSnd').textContent=sndOn?'🔊':'🔇';sfx('tap')}
/* ---------- save ---------- */
var SKEYS=['g','nm','dream','goal','yr','q','turn','s','f','done','qseen','qTot','qOk','lastEv','note','did',
'gr','lv','qn','evAt','sched','sub','wrong','phase','resKind','res','qctx','quiz','qres'];
function saveGame(){
try{
if(st.phase==='title')return;
if(st.phase==='end'||st.phase==='slice'){localStorage.removeItem('grow_save');return}
var o={};SKEYS.forEach(function(k){o[k]=st[k]});o.evtId=st.evt?st.evt.id:null;
localStorage.setItem('grow_save',JSON.stringify(o));
}catch(x){}}
function findEv(id){var a=EVENTS.concat(RAND,[FINAL,BURN]),i;for(i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function peekSave(){
try{
var o=JSON.parse(localStorage.getItem('grow_save')||'null');if(!o||!o.s)return null;
if(o.lv===undefined||o.qn===undefined){
var turn=clamp(Number(o.turn)||0,0,PERLV*3);
o.lv=Math.min(2,Math.floor((o.evtId?Math.max(0,turn-1):turn)/PERLV));
o.qn=turn-o.lv*PERLV;
}
return o;
}catch(x){return null}}
function loadSave(){
var o=peekSave();if(!o)return false;
var next=newState();
SKEYS.forEach(function(k){if(o[k]!==undefined)next[k]=o[k]});
var ev=o.evtId?findEv(o.evtId):null;
next.evt=ev?withAlt(next,ev):null;
if(ev&&next.qn)next.evAt[next.lv*100+next.qn]=1;
if(!o.phase){next.phase=ev?'event':'act';next.resKind=ev?'ev':''}
if(next.phase==='event'&&!ev){next.phase='act';next.resKind=''}
st=next;
return true}
/* ---------- helpers ---------- */
function pred(){
var s=st.s,D=DREAM[st.dream],S=0,k;for(k in D.w)S+=D.w[k]*s[k];
var cond=(s.sta*0.3+s.men*0.4+(100-s.str)*0.15+s.par*0.075+s.fri*0.075)/100;
return S*(0.78+0.32*cond)}
function strWord(v){return v>=80?'위험!':v>=60?'높음':v>=30?'보통':'여유'}
function effOf(){var s=st.s;return (s.str>=80?0.5:(s.str>=60?0.85:1))*(s.par>=60?1.15:1)}
function stat8(){
var keys=['kor','mat','eng','sci','sta','men','par','fri'];
return keys.map(function(k){var v=st.s[k],ch=prevS&&Math.round((v-prevS[k])*10)!==0;
return '<div class="sc'+(ch?' flash':'')+'"><div class="r1"><span aria-hidden="true">'+IC[k]+'</span><b style="color:'+STC[k]+'">'+Math.round(v)+'</b></div><div class="nm">'+LB[k]+'</div><i><u style="background:'+STC[k]+';width:'+v+'%"></u></i></div>'}).join('')}
function timeline(){
var h='',i,j,fin=st.phase==='end';
$('tl').style.gridTemplateColumns='repeat(3,1fr)';
for(i=0;i<3;i++){
var tl=st.phase!=='title',cur=tl&&!fin&&i===st.lv,dn=fin||(tl&&i<st.lv),n=cur?st.qn:(dn?PERLV:0);
h+='<div class="gy'+(cur?' cur':'')+(dn?' done':'')+'"><b>'+LVN[i]+'</b><i>';
for(j=0;j<PERLV;j++)h+='<u'+(j<n?' class="on"':'')+'></u>';
h+='</i></div>'}
return h}
function typeIn(){
clearInterval(twT);
var els=[].slice.call(document.querySelectorAll('#panel p.tw'));
if(!els.length)return;
els.forEach(function(e){e.setAttribute('data-f',e.textContent)});
if(still)return;
els.forEach(function(e){e.textContent=''});
var idx=0,pos=0;
twT=setInterval(function(){
if(idx>=els.length){clearInterval(twT);return}
var f=els[idx].getAttribute('data-f');pos+=2;
els[idx].textContent=f.slice(0,pos);
if(pos>=f.length){idx++;pos=0}},22)}
function skipType(){
clearInterval(twT);
[].forEach.call(document.querySelectorAll('#panel p.tw'),function(e){var f=e.getAttribute('data-f');if(f)e.textContent=f})}
function popups(){
var cur={},k,n=0;for(k in st.s)cur[k]=st.s[k];
if(prevS&&st.phase!=='title'){
var fr=document.querySelector('.frame');
for(k in cur){var df=Math.round((cur[k]-prevS[k])*10)/10;if(!df||n>=5)continue;
var bad=k==='str'?df>0:df<0,el=document.createElement('span');
el.className='pop '+(bad?'bad':'good');el.textContent=IC[k]+' '+LB[k]+' '+(df>0?'+':'')+df;
el.style.left=(6+n*18)+'%';el.style.animationDelay=(n*0.12)+'s';fr.appendChild(el);n++;
(function(e){setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e)},2000)})(el)}
if(n){var up=0,dn=0;for(k in cur){var d2=cur[k]-prevS[k];if(!d2)continue;if(k==='str'?d2<0:d2>0)up++;else dn++}sfx(up>=dn?'up':'no')}}
prevS=cur}
/* ---------- render ---------- */
function badgeText(){
var p=st.phase;
if(p==='title')return '새 이야기';
if(p==='act')return '무엇을 할까?';
if(p==='event')return st.evt.final?'수능 D-1':st.evt.title;
if(p==='quiz'||p==='quizres')return (st.qctx.fin?'수능':LB[st.quiz.k])+' 문제';
if(p==='result')return st.res.title;
if(p==='end')return endingOf(st.endKey).n;
if(p==='slice')return '초등학교 졸업';
return ''}
function render(){
var t=st.phase==='title',e=st.phase==='end'||st.phase==='slice';
$('statwin').style.display=t?'none':'';
$('tl').innerHTML=timeline();
$('dIcon').textContent=t?'🌱':(e?(st.phase==='slice'?'🎒':'🎓'):SIC[st.q]);
$('dGrade').textContent=t?'쑥쑥 성장':(e?'수능 이후':(st.phase==='lvup'?LVN[st.lv-1]+' 졸업':LVN[st.lv]));
$('dSeason').textContent=t?'대학 가는 길':(e?'결과 발표':(st.phase==='lvup'?'진급 완료':st.qn+' / 12 문제'));
$('badge').textContent=badgeText();
if(!t){
$('sg').innerHTML=stat8();
$('b-str').style.width=st.s.str+'%';$('b-str').style.background=st.s.str>=80?'#C0395E':(st.s.str>=60?'#E08A3C':'#BA7517');
$('strlv').textContent=strWord(st.s.str)+' '+Math.round(st.s.str);$('strlv').style.color=st.s.str>=80?'#C0395E':'inherit';
var pr=pred(),th=TH[st.goal];
$('b-pred').style.width=Math.min(100,pr)+'%';$('b-pred').style.background=pr>=th?'#2E8F5D':'#E0618F';
$('m-goal').style.left='calc('+th+'% - 1px)';
$('predv').textContent=Math.round(pr)+'/'+th;
$('predrow').style.display='none';$('predrow').title='현재 실력으로 수능을 보면 이 정도예요 (목표 '+th+'점). 수능 문제 보너스는 별도예요.'}
var ne=$('note'),ntext=(!edit&&st.phase==='act'&&st.note?'💭 '+st.note+'. ':'');
ne.style.display=ntext?'block':'none';ne.textContent=ntext;
var P=$('panel'),changed=lastPhase!==st.phase;
document.body.classList.toggle('st-on',t&&!edit);
tab='study';
if(edit)P.innerHTML=panelEdit();
else if(t){P.innerHTML='';var S=$('start'),keep=($('nmin')||{}).value;S.innerHTML=panelTitle();if(keep&&$('nmin'))$('nmin').value=keep}
else if(st.phase==='act')P.innerHTML=panelAct();
else if(st.phase==='event')P.innerHTML=panelEvent();
else if(st.phase==='quiz')P.innerHTML=panelQuiz();
else if(st.phase==='quizres')P.innerHTML=panelQuizRes();
else if(st.phase==='result')P.innerHTML=panelResult();
else if(st.phase==='end')P.innerHTML=panelEnd();
else if(st.phase==='lvup')P.innerHTML=panelLvup();
P.style.animation='none';void P.offsetWidth;P.style.animation='';
if(!t&&R)checkUnlocks();if(st.phase==='end'&&changed)endRewards(st.endKey);
popups();drawRoom();showToast();typeIn();
if(changed&&!t){
var rm=$('room');rm.classList.remove('bump');void rm.offsetWidth;rm.classList.add('bump');
if(st.phase==='quizres')sfx(st.qres.ok?'ok':'no');
else if(st.phase==='end')sfx(endingOf(st.endKey).ok?'fan':'sad');
else if(st.phase==='lvup')sfx('fan');
else if(st.phase==='result'&&st.res.roll)sfx(st.res.roll.ok?'ok':'no');
try{var fr=document.querySelector('.frame'),y=fr.offsetTop+fr.offsetHeight*0.62;if(window.scrollY<y-4||st.phase==='end'||st.phase==='quiz'||st.phase==='event')window.scrollTo({top:y,behavior:still?'auto':'smooth'})}catch(x){}}
lastPhase=st.phase;saveGame()}
/* ---------- panels ---------- */
function panelTitle(){
var D=Object.keys(DREAM).map(function(k){return '<button class="btn ac'+(sel.dream===k?' sel':'')+'" onclick="setD(\''+k+'\')">'+artImg('dream/'+k,'illustrated-icon')+'<b>'+DREAM[k].n+'</b><small>'+DD[k]+'</small></button>'}).join('');
var G=GOALN.map(function(n,i){return '<button class="btn'+(sel.goal===i?' sel':'')+'" onclick="setGoal('+i+')"><b style="font-family:var(--f-d);font-weight:400">'+n+'</b><br><small style="color:var(--mute)">'+GD[i]+'</small></button>'}).join('');
var sv=peekSave(),cont='';
if(sv)cont='<button class="btn main resume" onclick="continueGame()">▶ 이어하기 · '+esc(sv.nm)+' ('+LVN[Math.min(sv.lv||0,2)]+' '+(sv.qn||0)+'/12)</button>';
return '<div class="st-hero">'+(ART.cover?artImg('cover','st-cover'):'')+'<div class="st-ttl"><small>초3 ~ 고3, 36문제로 만드는 성장 이야기</small><h1>쑥쑥 성장 스토리</h1><b>대학 가는 길</b></div></div><div class="st-body"><p class="sub" style="text-align:center">학년을 고르면 초등·중등·고등을 지나며 그 학년 문제만 12개씩, 총 36문제를 풀어 대학에 가요.</p>'+cont+
'<p class="grp">① 주인공</p><div class="row2"><button class="btn choice-portrait'+(sel.g==='m'?' sel':'')+'" onclick="setG(\'m\')">'+artImg('student/m0')+'남자 아이</button><button class="btn choice-portrait'+(sel.g==='f'?' sel':'')+'" onclick="setG(\'f\')">'+artImg('student/f0')+'여자 아이</button></div>'+
'<p class="grp">② 학년 (끝까지 이 학년 문제가 나와요)</p><div class="row">'+[0,1,2,3].map(function(i){return '<button class="btn'+(sel.gr===i?' sel':'')+'" style="text-align:center" onclick="setGr('+i+')">'+GR[i]+'</button>'}).join('')+'</div>'+
'<p class="grp">③ 이름</p><input class="in" id="nmin" maxlength="4" placeholder="이름을 입력하세요" autocomplete="off"><p class="st-warn" id="nmwarn"></p>'+
'<p class="grp">④ 희망 계열</p><div class="acts">'+D+'</div>'+
'<p class="grp">⑤ 목표 대학 수준</p><div class="row3">'+G+'</div>'+
'<button class="btn main" onclick="startNew()">✨ 시작하기</button><div class="row"><button class="btn ghost" onclick="openHelp()">게임 방법</button><button class="btn ghost" onclick="openCodex(true)">엔딩 도감</button></div></div>'}
function actBtn(k,sub,o){
o=o||{};
return '<button class="btn ac'+(o.wide?' wide':'')+(o.warn?' warn':'')+'" onclick="act(\''+k+'\')">'+(o.rec?'<span class="rec">추천</span>':'')+(ART['subject/'+k]?artImg('subject/'+k,'illustrated-icon'):'<span class="ic">'+ACI[k]+'</span>')+'<span class="tx"><b>'+ACT[k].name+'</b><small>'+sub+'</small></span></button>'}
function panelAct(){
var w=weakest(st),dots='',i;
for(i=0;i<PERLV;i++)dots+='<u'+(i<st.qn?' class="on"':'')+'></u>';
var h='<p class="tag" style="background:var(--rose)">'+['🎒 초등','📓 중등','🎓 고등'][st.lv]+' · '+(st.qn+1)+' / '+PERLV+'번째 문제</p><div class="dots" style="margin:6px 0 8px">'+dots+'</div><p>어느 영역 문제에 도전할까요? <small style="color:var(--mute)">('+GR[st.gr]+' 문제)</small></p>';
h+='<div class="acts">'+['kor','mat','eng','sci'].map(function(k){return actBtn(k,'1문제',{rec:k===w})}).join('')+'</div>';
h+='<p class="sub" style="font-size:13px">맞히면 쑥쑥 오르고, 틀려도 조금은 올라요. 이야기 속 선택은 엔딩을 바꿔요.</p>';
h+=mgBreakBtn();
return h}
function panelLvup(){
var acc=st.qTot?Math.round(st.qOk/st.qTot*100):0,L=LVN[st.lv-1],N=LVN[st.lv],own=Object.keys(R.own).filter(function(i){return CI[i]}).length;
var h='<p class="tag ev">🎊 '+L+' 졸업</p><h2 class="big">'+esc(st.nm)+'의 '+L+' 시절이 끝났어요</h2>'+paras('{nm은} '+L+'학교에서 열두 문제를 풀고 한 뼘 더 자랐어요. 이제 '+N+'학교에 들어가요!');
h+='<div class="score"><span>📝 푼 문제 <b>'+st.qTot+'개</b> · 정답률 <b>'+acc+'%</b></span><span>🏠 모은 가구 <b>'+own+'/'+CAT.length+'</b></span></div>';
h+='<div class="row"><button class="btn" style="text-align:center" onclick="toggleEdit()">🏠 방 꾸미기</button><button class="btn main" onclick="goLv()">'+N+'학교 시작 ▶</button></div>';
return h}
function goLv(){sfx('tap');begin(st);render()}
function setGr(i){sel.gr=i;sfx('tap');var v=($('nmin')||{}).value;render();if(v)$('nmin').value=v}
function panelEvent(){
var ev=st.evt,mgk=miniOf(ev);
if(mgk&&mgLog(ev.id)===undefined)return panelMini(ev,mgk);
var tag=ev.final?'🌙 수능 전날':(ev.rand?'⚡ 돌발 이벤트':'🎬 이벤트')+' · '+LVN[st.lv]+' '+st.qn+'/12';
var h='<p class="tag ev">'+tag+'</p><h2>'+esc(ev.title)+'</h2>'+paras(ev.text)+(mgk&&mgLog(ev.id)>0?'<p class="sub" style="font-size:13px">🎮 '+MGD[mgk].name+' '+'⭐'.repeat(mgLog(ev.id))+' — 도전 성공 확률 보너스!</p>':'')+'<div class="choices">';
ev.choices.forEach(function(c,i){
var sub='';if(c.roll)sub='<small class="odds">🎲 도전 · 성공 확률 약 '+Math.round(rollP(st,c)*100)+'%</small>';
else if(c.q)sub='<small class="odds">📝 보너스 문제 '+(c.q.n||2)+'개</small>';
h+='<button class="btn choice" onclick="pickChoice('+i+')"><span class="n">'+(i+1)+'</span><span>'+esc(fmt(st,c.t))+sub+'</span></button>'});
return h+'</div>'}
function panelQuiz(){
var z=st.quiz,c=st.qctx,i,dots='';
for(i=0;i<c.n;i++)dots+='<u'+(i<=c.i?' class="on"':'')+'></u>';
var lab=c.fin?'수능 문제':LB[z.k];
var h='<div class="qh"><p class="tag illustrated-tag" style="background:'+(STC[z.k]||'#4A2F45')+'">'+artImg('subject/'+z.k)+lab+' · '+GR[st.gr]+' 문제</p><div class="dots" aria-label="문제 '+(c.i+1)+'/'+c.n+'">'+dots+'</div></div><h2 class="q" style="border-left:6px solid '+(STC[z.k]||'#4A2F45')+'">'+esc(z.q)+'</h2><div class="choices">';
z.opts.forEach(function(o,i){h+='<button class="btn choice" onclick="pickQuiz('+i+')"><span class="n">'+(i+1)+'</span><span>'+esc(o)+'</span></button>'});
return h+'</div>'}
function panelQuizRes(){
var r=st.qres,z=st.quiz,c=st.qctx,last=lastQ(st),i,dots='';
for(i=0;i<c.n;i++)dots+='<u'+(i<=c.i?' class="on"':'')+'></u>';
var h='<div class="qh"><p class="'+(r.ok?'tag okc':'tag ev')+'">'+(r.ok?'⭕ 정답!':'❌ 아쉬워요')+'</p><div class="dots">'+dots+'</div></div>';
h+='<h2 class="q">'+esc(z.q)+'</h2><div class="choices">';
z.opts.forEach(function(o,i){var cl=i===z.ans?' ok':(i===r.pick?' no':'');h+='<div class="btn choice opt'+cl+'" style="cursor:default"><span class="n">'+(i+1)+'</span><span>'+esc(o)+'</span></div>'});
h+='</div>';
if(!r.ok)h+='<p class="sub">정답은 “'+esc(r.corr)+'”예요.</p>';
if(z.ex)h+='<div class="msg" style="background:#FFF9E3;border-color:#F2D77A;color:#6B5420">💡 '+esc(z.ex)+'</div>';
if(!c.fin){var gl=merge(c.ch);if(last&&c.r)h+=paras(c.r);h+='<div class="chips">'+chips(gl)+'</div>'}
h+='<button class="btn main" onclick="afterQuiz()">'+(last?(c.fin?'수능 결과 보기 ▶':'다음 계절로 ▶'):'다음 문제 ▶')+'</button>';
return h}
function panelResult(){
var r=st.res,illustration=ART['act/'+r.act]?artImg('act/'+r.act,'result-art'):'',h=illustration+'<p class="tag ev">'+esc(r.title)+'</p>'+(r.roll?'<p class="'+(r.roll.ok?'tag okc':'tag ev')+'">'+(r.roll.ok?'🎉 성공!':'😢 아쉽게 실패')+'</p>':'')+paras(r.r)+'<div class="chips">'+chips(r.ch)+'</div>';
return h+'<button class="btn main" onclick="goNext()">'+(st.resKind==='ev'?'계속하기 ▶':'다음 계절로 ▶')+'</button>'}
function panelSlice(){
var s=st.s,b0={kor:10,mat:10,eng:10,sci:10,sta:15,men:50,par:40,fri:30},best=null,k,h;
['kor','mat','eng','sci','sta','men','par','fri'].forEach(function(x){var d=s[x]-b0[x];if(!best||d>best.d)best={k:x,d:d}});
var acc=st.qTot?Math.round(st.qOk/st.qTot*100):0,own=Object.keys(R.own).filter(function(i){return CI[i]}).length;
var tips=[];
if(s.par<30||s.fri<30)tips.push('친구·부모님과의 시간이 조금 모자랐어요.');
if(s.str>=60)tips.push('스트레스가 높은 채로 졸업했어요. 쉬는 법도 실력이에요.');
if(!tips.length)tips.push('공부·몸·마음·관계가 고르게 자랐어요. 중학교에서도 이 균형이 큰 힘이 될 거예요.');
h='<p class="tag ev">🎒 시연판 완료</p><h2 class="big">'+esc(st.nm)+'의 초등학교 4년</h2>'+paras('초등학교 3학년부터 6학년까지, {nm은} 문제를 풀며 지식을 쌓고 친구·가족과 웃고 울며 한 뼘 더 자랐어요.');
h+='<div class="score"><span>🌟 가장 많이 자란 능력: <b>'+IC[best.k]+' '+LB[best.k]+' +'+Math.round(best.d)+'</b></span><span>📝 푼 문제 <b>'+st.qTot+'개</b> · 정답률 <b>'+acc+'%</b></span><span>🏠 모은 가구 <b>'+own+'/'+CAT.length+'</b></span></div>';
h+='<div class="msg">'+tips.map(esc).join(' ')+'</div>';
h+='<div class="msg" style="background:#EEF4FF;border-color:#9AD0F5;color:#2F4A6B">📣 다음 이야기: <b>중학교 편</b> — 사춘기, 첫 시험, 동아리와 진로 고민이 기다리고 있어요. (준비 중)</div>';
h+='<div class="row"><button class="btn" style="text-align:center" onclick="toggleEdit()">🏠 방 꾸미기</button><button class="btn main" onclick="startOver()">다시 하기</button></div>';
return h}
function panelEnd(){
var e=endingOf(st.endKey),f=st.fin,D=DREAM[st.dream],h='<p class="tag ev">🎓 엔딩 '+(ENDINGS.indexOf(e)+1)+' / '+ENDINGS.length+'</p><h2 class="big">'+esc(e.n)+'</h2>';
e.p.forEach(function(x){h+=paras(x)});
var ep=[];EPI.forEach(function(x){var k=x[0],on=k.indexOf('club')===0?('club'+st.f.club)===k:st.f[k];if(on&&ep.length<4)ep.push(x[1])});
if(ep.length)h+='<div class="epi">'+ep.map(function(x){return '<span>'+esc(fmt(st,x))+'</span>'}).join('')+'</div>';
var TT=f.TT||TH_D[st.dream],fin=f.final,mx=TT[0]+10,me=Math.max(0,Math.min(100,fin/mx*100)),gl=TT[st.goal]/mx*100,cs=CORE[st.dream],cn=cs?cs.map(function(k){return LB[k]}).join('·')+' 평균':'네 영역 60% + 체력·마음 40%';
h+='<div class="score"><span>목표: <b>'+D.n+' '+GOALN[st.goal]+'</b> ('+cn+' <b>'+TT[st.goal]+'점</b> 이상)</span>'+
'<div class="ruler"><s style="left:'+gl+'%"></s><span class="me" style="left:'+me+'%">🎓</span>'+
['지역','중상위','상위','최상위'].map(function(n,i){var j=3-i;return '<em style="left:'+(TT[j]/mx*100)+'%'+(i%2?';top:15px':'')+'">'+n+'</em>'}).join('')+'</div>'+
'<span>'+cn+' <b>'+fin.toFixed(1)+'점</b> · '+(f.t<=3?TN[f.t]+' 수준':'대학 합격선에 닿지 못했어요')+'</span>'+
'<span>푼 문제 <b>'+st.qTot+'개</b> · 정답 <b>'+f.ok+'개</b> (정답률 <b>'+Math.round(f.acc*100)+'%</b>)</span></div>';
h+='<div class="msg">'+(cs?'내 계열에서 중요한 영역의 점수가 대학을 정해요. 고른 영역을 꾸준히 맞힐수록 높아져요.':'균형 있게 키울수록 유리해요.')+(f.reason==='interview'?'<br>교육대학은 면접이 있어요. 마음과 관계가 점수만큼 중요해요.':'')+'</div>';
var sb=st.sub||{},rows=SUBJ.filter(function(k){return sb[k]&&sb[k][1]}).map(function(k){var p=Math.round(sb[k][0]/sb[k][1]*100);return '<span>'+IC[k]+' '+LB[k]+' <b>'+sb[k][0]+'/'+sb[k][1]+'</b> ('+p+'%)</span>'}).join('');
if(rows)h+='<div class="score"><span style="font-weight:700">영역별 정답률</span>'+rows+'</div>';
var wr=st.wrong||[];
if(wr.length){h+='<h3 style="margin:12px 0 6px;font-size:16px">📝 틀린 문제 복습 ('+wr.length+'개)</h3>';wr.forEach(function(w){h+='<div class="msg" style="text-align:left;line-height:1.5"><b>'+IC[w.k]+' '+esc(w.q)+'</b><br>내 답: '+esc(w.pick)+' → <b style="color:#1D9E75">정답: '+esc(w.corr)+'</b>'+(w.ex?'<br><small>💡 '+esc(w.ex)+'</small>':'')+'</div>'})}
else h+='<div class="msg">🎉 한 문제도 틀리지 않았어요! 완벽해요.</div>';
saveEnding(st.endKey);
h+='<div class="row"><button class="btn main" onclick="startOver()">다시 하기</button><button class="btn" style="text-align:center" onclick="openCodex(true)">엔딩 도감</button></div>';
return h}
function getCodex(){try{return JSON.parse(localStorage.getItem('grow_endings')||'[]')}catch(x){return []}}
function saveEnding(k){try{var a=getCodex();if(a.indexOf(k)<0){a.push(k);localStorage.setItem('grow_endings',JSON.stringify(a))}}catch(x){}}
/* ---------- modal ---------- */
var modalOpener=null;
function showModal(h){
var modal=$('modal');
if(!modal.classList.contains('on'))modalOpener=document.activeElement;
$('mbody').innerHTML=h;
modal.classList.add('on');
document.querySelector('.wrap').inert=true;
$('start').inert=true;
$('mbody').scrollTop=0;
modal.querySelector('button')?.focus({preventScroll:true});
}
function closeModal(){
var modal=$('modal');
if(!modal.classList.contains('on'))return;
modal.classList.remove('on');codexOpen=false;
document.querySelector('.wrap').inert=false;
$('start').inert=false;
if(modalOpener&&modalOpener.isConnected)modalOpener.focus();
modalOpener=null;
}
function openCodex(v){
if(!v){closeModal();return}
codexOpen=true;var got=getCodex(),n=got.filter(function(k){return ENDINGS.some(function(e){return e.k===k})}).length;
showModal('<h2 id="modal-title" style="font-family:var(--f-d);font-weight:400;margin:0 0 8px">📖 엔딩 도감 ('+n+'/'+ENDINGS.length+')</h2><ul class="codex">'+ENDINGS.map(function(e){var g=got.indexOf(e.k)>=0;return '<li class="'+(g?'got':'')+'">'+(g?artImg('ending/'+e.k,'codex-thumb'):'')+'<b>'+(g?esc(e.n):'? ? ?')+'</b><span>'+(g?esc(fmt({nm:'주인공',dream:'hum',goal:1,fin:null},e.p[0]).slice(0,40))+'…':'아직 만나지 못한 엔딩')+'</span></li>'}).join('')+'</ul><button class="btn" style="text-align:center" onclick="closeModal()">닫기</button>')}
function openHelp(){
showModal('<h2 id="modal-title" style="font-family:var(--f-d);font-weight:400;margin:0 0 4px">❓ 게임 방법</h2><ul>'+
'<li>처음에 고른 <b>학년 문제만</b> 초등·중등·고등 내내 나와요.</li>'+
'<li>초등·중등·고등에서 <b>12문제씩</b>, 총 36문제를 풀면 엔딩이 나와요. 풀 때마다 국어·수학·영어·탐구 중 영역을 골라요.</li>'+
'<li>맞히면 영역이 5점, 틀려도 1.5점 올라요. 내 계열의 핵심 영역 점수가 높을수록 좋은 대학에 가요.</li>'+
'<li>정답률이 너무 낮으면 남자는 군대, 여자는 재수 엔딩이 기다려요.</li>'+
'<li>🎬 2문제마다 <b>이벤트</b>가 일어나요. 하늘이·선생님·가족과의 선택이 이후 이야기와 엔딩을 바꿔요.</li>'+
'<li>🎓 마지막 수능은 <b>지식 + 체력 + 마음 + 관계</b>가 모두 받쳐 줘야 목표 점수에 닿아요. 화면의 예상 점수 막대로 확인해요.</li>'+
'<li>엔딩은 10가지예요. 도감을 채워 보세요.</li></ul><button class="btn main" onclick="closeModal()">알겠어요</button>')}
/* ---------- handlers ---------- */
function setG(g){sel.g=g;sfx('tap');var v=($('nmin')||{}).value;render();if(v)$('nmin').value=v}
function setD(d){sel.dream=d;sfx('tap');var v=($('nmin')||{}).value;render();if(v)$('nmin').value=v}
function setGoal(i){sel.goal=i;sfx('tap');var v=($('nmin')||{}).value;render();if(v)$('nmin').value=v}
function setTab(t){tab=t;sfx('tap');render()}
function startNew(){var el=$('nmin'),nm=el?el.value.trim():'';if(el&&!nm){sfx('no');var w=$('nmwarn');if(w)w.textContent='이름을 입력해 주세요!';el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');el.focus();return}sfx('tap');startGame(st,{g:sel.g,gr:sel.gr,nm:nm,dream:sel.dream,goal:sel.goal});prevS=null;lastPhase='title';freshRoom();render()}
function continueGame(){if(!loadSave())return;sfx('tap');prevS=null;lastPhase='title';render()}
function startOver(){sfx('tap');st=newState();prevS=null;lastPhase='end';render();try{window.scrollTo({top:0,behavior:'smooth'})}catch(x){}}
function act(k){sfx('tap');doAct(st,k);render()}
function pickQuiz(i){sfx('tap');answerQuiz(st,i);render()}
function afterQuiz(){sfx('tap');nextAfterQuiz(st);render()}
function pickChoice(i){sfx('tap');choose(st,i);render()}
function goNext(){sfx('tap');nextAfterResult(st);render()}
window.addEventListener('keydown',function(e){
if($('modal').classList.contains('on')){
if(e.key==='Escape')closeModal();
if(e.key==='Tab'){e.preventDefault();$('modal').querySelector('button').focus()}
return;
}
if(e.key==='Escape'){if(edit)toggleEdit();return}
var tg=e.target&&e.target.tagName;
if(tg==='INPUT'){if(e.key==='Enter'&&st.phase==='title')startNew();return}
if(edit)return;
if(/^[1-9]$/.test(e.key)){var b=document.querySelectorAll('#panel .choices .btn.choice');var el=b[+e.key-1];if(el&&el.tagName==='BUTTON'){el.click()}return}
if(e.key==='Enter'||e.key===' '){var m=document.querySelector('#panel .btn.main');if(m&&tg!=='BUTTON'){e.preventDefault();m.click()}}});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#panel')&&!e.target.closest('button')&&!e.target.closest('input'))skipType()});
window.addEventListener('DOMContentLoaded',function(){
roomInit();
try{sndOn=localStorage.getItem('grow_snd')!=='0'}catch(x){}
$('bSnd').textContent=sndOn?'🔊':'🔇';
try{still=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(x){}
render()});
