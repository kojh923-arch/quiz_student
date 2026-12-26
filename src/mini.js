/* ===== 미니게임 모음 ===== */
var MGD={
run:{ico:'🏃',name:'달리기 계주',how:'8초 안에 [달려!] 버튼을 최대한 빨리 연타하세요. 하늘이보다 먼저 결승선에 닿으면 이겨요!',rw:{sta:[1,3,5],fri:[0,1,2]}},
spell:{ico:'✏️',name:'받아쓰기 대결',how:'맞춤법이 맞는 낱말을 빠르게 고르세요. 6문제, 한 문제당 5초!',rw:{kor:[1,3,5],fri:[0,1,2]}},
vocab:{ico:'🔤',name:'영어 단어 퀵',how:'영어 단어의 뜻을 빠르게 고르세요. 6문제, 한 문제당 5초!',rw:{eng:[1,3,5],men:[0,1,1]}},
calc:{ico:'🧮',name:'암산 스프린트',how:'식의 답을 빠르게 고르세요. 6문제, 한 문제당 6초!',rw:{mat:[1,3,5],men:[0,1,1]}},
cap:{ico:'🎓',name:'학사모 던지기',how:'움직이는 표시가 초록 칸에 올 때 [던져!]를 누르세요. 3번 던져요!',rw:{men:[1,3,4],par:[0,1,2]}},
star:{ico:'🌟',name:'별 모으기',how:'떨어지는 ⭐을 터치해 모으세요. ☁️ 구름은 건드리면 안 돼요! (12초)',rw:{men:[1,3,5],str:[0,-3,-6]}},
snack:{ico:'🍗',name:'간식 타임',how:'맛있는 간식을 터치하세요. 🌶️ 매운 건 피해요! (12초)',rw:{str:[-1,-4,-7],fri:[0,1,2],par:[0,1,1]}},
card:{ico:'🃏',name:'짝 맞추기 카드',how:'같은 그림 두 장을 찾아 모두 뒤집으세요. 적게 뒤집을수록 별이 많아요!',rw:{sci:[1,2,4],kor:[0,1,2],men:[0,1,1]}}};
var MGI={run:'flag',spell:'pencil',vocab:'book',calc:'calc',cap:'cap',star:'star',snack:'drum',card:'planet'};
var MG_MAP={e3:'run',r_sports:'run',a3:'spell',r_english:'vocab',a7:'calc',r_exam1:'calc',r_mock:'calc',e4:'cap',e9:'star',fin:'star',r_allnight:'star',r_snack:'snack',a4:'snack',r_cheer:'snack',r_read:'card',r_hobby:'card',e5:'card',r_trip:'card'};
var mgCur=null,mgTimers=[],mgRaf=0,mgDone=null;
function miniOf(ev){return ev&&MG_MAP[ev.id]||''}
function mgLog(id){return st.f['mgs_'+id]}
function mgClear(){mgTimers.forEach(function(t){clearTimeout(t);clearInterval(t)});mgTimers=[];if(mgRaf)cancelAnimationFrame(mgRaf);mgRaf=0}
function mgT(fn,ms){var t=setTimeout(fn,ms);mgTimers.push(t);return t}
function mgI(fn,ms){var t=setInterval(fn,ms);mgTimers.push(t);return t}
function mgStarsHtml(n){var s='';for(var i=0;i<3;i++)s+='<i class="'+(i<n?'on':'')+'">'+pxImg('star',44)+'</i>';return '<div class="mg-stars">'+s+'</div>'}
function panelMini(ev,k){
var g=MGD[k];
return '<p class="tag ev">미니게임 도전!</p><h2 class="mg-h2">'+pxImg(MGI[k],36)+' '+g.name+'</h2>'+paras(g.how)+'<p class="sub" style="font-size:13px">잘하면 능력치 보너스를 받아요. (건너뛰어도 괜찮아요)</p><div class="row"><button class="btn ghost" onclick="mgSkip()">건너뛰기</button><button class="btn main" onclick="mgPlay(\''+k+'\')">시작! ▶</button></div>'}
function mgSkip(){sfx('tap');if(st.evt)st.f['mgs_'+st.evt.id]=-1;render()}
function mgPlay(k){sfx('tap');mgCur={k:k,ev:st.evt?st.evt.id:'',brk:0};mgOpen(k)}
function mgOpen(k){
mgClear();
var o=document.getElementById('mg');if(o)o.remove();
o=document.createElement('div');o.id='mg';
o.innerHTML='<div class="mgw"><div class="mgh"><b>'+pxImg(MGI[k],30)+' '+MGD[k].name+'</b><span id="mgs"></span><button class="mgx" onclick="mgQuit()">✕</button></div><div id="mgb"></div></div>';
document.body.appendChild(o);
mgCount(function(){MGG[k](document.getElementById('mgb'))})}
function mgCount(go){
var b=document.getElementById('mgb'),n=3;
b.innerHTML='<div class="mg-cd">'+n+'</div><p class="mg-how">'+esc(MGD[mgCur.k].how)+'</p>';
mgI(function(){n--;var c=b.querySelector('.mg-cd');if(n<=0){mgClear();go();return}if(c)c.textContent=n;sfx('tap')},900)}
function mgQuit(){if(mgCur&&mgCur.done){mgEnd();return}mgClear();var o=document.getElementById('mg');if(o)o.remove();if(mgCur&&mgCur.ev&&st.evt)st.f['mgs_'+mgCur.ev]=-1;mgCur=null;render()}
function mgFinish(stars,msg){
mgClear();mgCur.done=1;mgCur.stars=stars;
var k=mgCur.k,rw=MGD[k].rw,d={},ch,b=document.getElementById('mgb');
if(stars>0)for(var key in rw)d[key]=rw[key][stars-1];else d={men:1}; /* rw = [별1, 별2, 별3] 보상 */
ch=merge(applyD(st,d));
if(mgCur.ev)st.f['mgs_'+mgCur.ev]=stars;
if(mgCur.brk)st.f[mgCur.brk]=1;
if(stars>=3)st.f.mgStar3=(st.f.mgStar3||0)+1;
sfx(stars>=2?'fan':(stars===1?'ok':'no'));
b.innerHTML='<div class="mg-res">'+mgStarsHtml(stars)+'<h3>'+['아쉬워요','좋아요!','멋져요!','완벽해요!'][stars]+'</h3><p>'+esc(msg||'')+'</p><div class="chips">'+chips(ch)+'</div><button class="btn main" onclick="mgEnd()">계속하기 ▶</button></div>'}
function mgEnd(){sfx('tap');mgClear();var o=document.getElementById('mg');if(o)o.remove();var pl=mgCur&&mgCur.place,fe=mgCur&&mgCur.fest,ss=mgCur&&mgCur.stars;mgCur=null;if(fe){festDone(fe,ss);return}if(pl)doAct(st,pl);render()}
function mgSc(t){var e=document.getElementById('mgs');if(e)e.textContent=t}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function mgShuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(0,i),t=a[i];a[i]=a[j];a[j]=t}return a}

/* 빠른 선택 엔진 (받아쓰기 · 영어 · 암산) */
function mgQuick(box,rounds,sec,th){
var i=0,ok=0,left=0,locked=false,rival=rnd(3,5);
function show(){
if(i>=rounds.length){var s=ok>=th[2]?3:(ok>=th[1]?2:(ok>=th[0]?1:0));mgFinish(s,rounds.length+'문제 중 '+ok+'개 정답'+(mgCur.k==='spell'?' (하늘이는 '+rival+'개)':''));return}
var r=rounds[i];locked=false;left=sec*10;
box.innerHTML='<div class="mg-q">'+(i+1)+' / '+rounds.length+'</div><div class="mg-qt">'+esc(r.q)+'</div><div class="mg-bar"><u id="mgbar"></u></div><div class="mg-opts">'+r.opts.map(function(o,j){return '<button class="btn" data-j="'+j+'">'+esc(o)+'</button>'}).join('')+'</div>';
mgSc('⭕ '+ok);
box.querySelectorAll('.mg-opts .btn').forEach(function(b){b.onclick=function(){if(locked)return;pick(+b.dataset.j,b)}});
}
function pick(j,b){locked=true;var good=j===rounds[i].ans;if(good){ok++;b.classList.add('ok');sfx('ok')}else{b.classList.add('no');sfx('no');var all=box.querySelectorAll('.mg-opts .btn');if(all[rounds[i].ans])all[rounds[i].ans].classList.add('ok')}mgSc('⭕ '+ok);mgT(function(){i++;show()},650)}
mgI(function(){if(locked)return;left--;var bar=document.getElementById('mgbar');if(bar)bar.style.width=(left/(sec*10)*100)+'%';if(left<=0){locked=true;sfx('no');var all=box.querySelectorAll('.mg-opts .btn');if(all[rounds[i].ans])all[rounds[i].ans].classList.add('ok');mgT(function(){i++;show()},650)}},100);
show()}
var SPELL=[['며칠','몇일'],['어이없다','어의없다'],['설거지','설겆이'],['금세','금새'],['돼서','되서'],['어떡해','어떻해'],['왠지','웬지'],['희한하다','희안하다'],['오랜만에','오랫만에'],['깨끗이','깨끗히']];
var VOC=[['apple','사과'],['library','도서관'],['brave','용감한'],['borrow','빌리다'],['weather','날씨'],['tomorrow','내일'],['beautiful','아름다운'],['dangerous','위험한'],['important','중요한'],['answer','대답'],['remember','기억하다'],['travel','여행하다']];
var MGG={
spell:function(box){
var rs=mgShuf(SPELL).slice(0,6).map(function(p){var o=mgShuf([p[0],p[1]]);return {q:'맞춤법이 맞는 것은?',opts:o,ans:o.indexOf(p[0])}});
mgQuick(box,rs,5,[2,4,6])},
vocab:function(box){
var rs=mgShuf(VOC).slice(0,6).map(function(p){var wr=mgShuf(VOC.filter(function(x){return x[1]!==p[1]})).slice(0,2).map(function(x){return x[1]}),o=mgShuf([p[1]].concat(wr));return {q:p[0],opts:o,ans:o.indexOf(p[1])}});
mgQuick(box,rs,5,[2,4,6])},
calc:function(box){
var rs=[],n;for(n=0;n<6;n++){var t=rnd(0,2),a,b,ans,q;
if(t===0){a=rnd(12,68);b=rnd(11,39);ans=a+b;q=a+' + '+b+' = ?'}else if(t===1){a=rnd(40,99);b=rnd(11,38);ans=a-b;q=a+' − '+b+' = ?'}else{a=rnd(3,9);b=rnd(3,12);ans=a*b;q=a+' × '+b+' = ?'}
var set={};set[ans]=1;while(Object.keys(set).length<3){var w=ans+rnd(-9,9);if(w>0&&w!==ans)set[w]=1}
var o=mgShuf(Object.keys(set).map(Number));rs.push({q:q,opts:o.map(String),ans:o.indexOf(ans)})}
mgQuick(box,rs,6,[2,4,6])},
run:function(box){
var taps=0,t=80,rv=0,rate=rnd(34,42)/80,goal=mgCur&&mgCur.fest?Math.round(48-st.s.sta*.1):46,me=st.g==='f'?'girl':'boy',ri=st.g==='f'?'boy':'girl',fr=0,HS=heroSpec(),SS=npcSpec('sky'),RU=function(s,f){return '<img class="px" alt="" src="'+person(s,'r',f).toDataURL()+'">'},UH=[1,3].map(function(f){return person(HS,'r',f).toDataURL()}),US=[1,3].map(function(f){return person(SS,'r',f).toDataURL()});
box.innerHTML='<div class="mg-track"><div class="lane"><span>'+pxImg('flag',30)+'</span><u id="mgp" class="runner">'+RU(HS,0)+'</u></div><div class="lane"><span>'+pxImg('flag',30)+'</span><u id="mgr" class="runner rv">'+RU(SS,0)+'</u></div></div><div class="mg-bar"><u id="mgbar" style="width:100%"></u></div><button class="btn main mg-big" id="mgtap">달려!</button>';
var btn=document.getElementById('mgtap');
btn.onpointerdown=function(e){e.preventDefault();taps++;sfx('up');upd()};
btn.onclick=function(e){e.preventDefault()};
function upd(){fr++;var p=Math.min(1,taps/goal),r=Math.min(1,rv/goal),a=document.querySelector('#mgp img'),b=document.querySelector('#mgr img');if(a)a.src=UH[taps%2];if(b)b.src=US[fr%2];document.getElementById('mgp').style.left=(p*84)+'%';document.getElementById('mgr').style.left=(r*84)+'%';mgSc(taps+'회')}
mgI(function(){t--;rv+=rate*(0.7+Math.random()*0.7);document.getElementById('mgbar').style.width=(t/80*100)+'%';upd();
if(t<=0||taps>=goal){var win=taps>=rv,s=taps>=goal*1.0?3:(taps>=goal*0.8?2:(taps>=goal*0.5?1:0));if(win&&s<2)s=2;mgFinish(s,(win?'하늘이를 앞질렀어요! ':'하늘이가 한 발 앞섰어요. ')+'연타 '+taps+'회')}},100)},
cap:function(box){
var n=0,sc=0,pos=0,dir=1,speed=0.9,capT;
box.innerHTML='<div class="mg-q" id="mgn"></div><div class="mg-cap"><div class="zone"></div><i id="mgm">'+pxImg('cap',40)+'</i></div><p class="mg-how" id="mgmsg">가운데 초록 칸에서 던져요!</p><button class="btn main mg-big" id="mgtap">던져!</button>';
var last=performance.now();
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;pos+=dir*speed*dt*(1+n*0.35);if(pos>=1){pos=1;dir=-1}if(pos<=0){pos=0;dir=1}document.getElementById('mgm').style.left=(pos*92)+'%';mgRaf=0}
document.getElementById('mgn').textContent='1 / 3';
capT=mgI(function(){loop(performance.now())},30);
document.getElementById('mgtap').onpointerdown=function(e){e.preventDefault();var d=Math.abs(pos-0.5),p=d<0.08?2:(d<0.2?1:0);sc+=p;n++;sfx(p?'ok':'no');document.getElementById('mgmsg').textContent=['아쉬워요… 빗나갔어요','좋아요! 높이 날았어요','완벽! 하늘 끝까지!'][p];mgSc('⭐ '+sc);
if(n>=3){clearInterval(capT);mgT(function(){mgFinish(sc>=5?3:(sc>=3?2:(sc>=1?1:0)),'세 번 던져 '+sc+'점')},700)}else document.getElementById('mgn').textContent=(n+1)+' / 3'}},
star:function(box){mgCatch(box,['star'],['cloud'],12,[5,9,13],'별')},
snack:function(box){mgCatch(box,['drum','rice','apple','cookie'],['chili'],12,[5,9,13],'간식')},
card:function(box){
var em=['plant','rainbow','flask','earth','planet','magnet'],cards=mgShuf(em.concat(em)),open=[],found=0,moves=0,lock=false,t=45;
box.innerHTML='<div class="mg-bar"><u id="mgbar" style="width:100%"></u></div><div class="mg-cards">'+cards.map(function(c,i){return '<button class="mgc" data-i="'+i+'"><b>?</b><span>'+pxImg(c,44)+'</span></button>'}).join('')+'</div>';
var els=box.querySelectorAll('.mgc');
els.forEach(function(el){el.onclick=function(){if(lock||el.classList.contains('up')||el.classList.contains('fd'))return;el.classList.add('up');sfx('tap');open.push(+el.dataset.i);
if(open.length===2){moves++;mgSc('뒤집기 '+moves);lock=true;var a=open[0],b=open[1];open=[];
if(cards[a]===cards[b]){found++;mgT(function(){els[a].classList.add('fd');els[b].classList.add('fd');sfx('ok');lock=false;if(found>=6){mgT(function(){mgFinish(moves<=10?3:(moves<=15?2:1),'뒤집기 '+moves+'번으로 모두 맞혔어요')},300)}},350)}
else mgT(function(){els[a].classList.remove('up');els[b].classList.remove('up');lock=false},700)}}});
mgI(function(){t-=0.1;var bar=document.getElementById('mgbar');if(bar)bar.style.width=Math.max(0,t/45*100)+'%';if(t<=0&&found<6){mgFinish(found>=3?1:0,'시간 안에 '+found+'쌍을 찾았어요')}},100)}};

/* 떨어지는 물건 터치 엔진 (별 · 간식) */
function mgCatch(box,good,bad,sec,th,noun){
var score=0,items=[],t=sec,last=performance.now(),acc=0,over=false;
box.innerHTML='<div class="mg-bar"><u id="mgbar" style="width:100%"></u></div><div class="mg-area" id="mga"></div>';
var area=document.getElementById('mga');
function spawn(){var isBad=Math.random()<0.25,e=isBad?bad[0]:good[rnd(0,good.length-1)],el=document.createElement('i');el.innerHTML=pxImg(e,46);el.className='mgi'+(isBad?' bd':'');var x=rnd(4,82);el.style.left=x+'%';el.style.top='-12%';area.appendChild(el);
var it={el:el,y:-12,v:rnd(32,52)/100,bad:isBad,dead:false};items.push(it);
el.onpointerdown=function(ev){ev.preventDefault();if(it.dead||over)return;it.dead=true;el.classList.add('pop');if(it.bad){score=Math.max(0,score-1);sfx('no')}else{score++;sfx('ok')}mgSc('+'+score);mgT(function(){el.remove()},250)}}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;if(over)return;t-=dt;acc+=dt;
if(acc>0.42){acc=0;spawn()}
items.forEach(function(it){if(it.dead)return;it.y+=it.v*dt*100*1.4;it.el.style.top=it.y+'%';if(it.y>104){it.dead=true;it.el.remove()}});
document.getElementById('mgbar').style.width=Math.max(0,t/sec*100)+'%';
if(t<=0){over=true;mgFinish(score>=th[2]?3:(score>=th[1]?2:(score>=th[0]?1:0)),noun+' '+score+'개를 모았어요');return}}
mgI(function(){loop(performance.now())},30)}

/* 스타일 */
(function(){
var css='#mg{position:fixed;inset:0;z-index:3000;background:rgba(60,40,90,.55);display:flex;align-items:center;justify-content:center;padding:14px;font-family:inherit}'+
'#mg .mgw{width:100%;max-width:460px;background:linear-gradient(180deg,#FFF6FB,#EAF6FF);border:4px solid #7B5E9C;border-radius:16px;box-shadow:0 8px 0 #7B5E9C,0 18px 40px rgba(0,0,0,.25);padding:12px 14px 16px;position:relative;touch-action:manipulation;user-select:none;-webkit-user-select:none}'+
'.mgh{display:flex;align-items:center;gap:10px;margin-bottom:8px}.mgh b{font-size:18px;color:#5C3E7E;flex:1}.mgh span{background:#FFE3EE;border-radius:12px;padding:2px 10px;color:#C2457A;font-weight:700;min-width:48px;text-align:center}'+
'.mgx{border:0;background:#fff;border:2px solid #7B5E9C;border-radius:50%;width:30px;height:30px;font-size:14px;cursor:pointer;color:#5C3E7E}'+
'#mgb{min-height:300px;display:flex;flex-direction:column;gap:10px;justify-content:center}'+
'.mg-cd{font-size:84px;text-align:center;color:#E5688F;font-weight:900;animation:mgpop .9s ease-out infinite}@keyframes mgpop{0%{transform:scale(1.5);opacity:0}30%{opacity:1}100%{transform:scale(.9)}}'+
'.mg-how{text-align:center;color:#6B5480;font-size:14px;line-height:1.5;margin:0;padding:0 6px}'+
'.mg-q{text-align:center;color:#9A7FB8;font-weight:700}.mg-qt{text-align:center;font-size:30px;font-weight:900;color:#4B3566;padding:14px 4px;background:#fff;border-radius:12px;border:3px dashed #D9C3EA}'+
'.mg-bar{height:10px;background:#EADCF4;border-radius:6px;overflow:hidden}.mg-bar u{display:block;height:100%;background:linear-gradient(90deg,#FF9EC0,#FFC76B);transition:width .1s linear}'+
'.mg-opts{display:grid;gap:8px}.mg-opts .btn{text-align:center;font-size:20px;padding:12px}.mg-opts .btn.ok{background:#D9F6E3;border-color:#3FAE76;box-shadow:0 4px 0 #3FAE76}.mg-opts .btn.no{background:#FFDDE0;border-color:#E5604D;box-shadow:0 4px 0 #E5604D}'+
'.mg-track{display:grid;gap:10px;margin:6px 0}.lane{position:relative;height:48px;background:repeating-linear-gradient(90deg,#FFE9D6 0 22px,#FFF3E6 22px 44px);border-radius:10px;border:2px solid #F0C9A6;overflow:hidden}.lane span{position:absolute;right:6px;top:10px;font-size:22px}.runner{position:absolute;left:0;top:6px;font-size:30px;font-style:normal;transition:left .1s linear}.runner.rv{filter:hue-rotate(160deg)}'+
'.mg-big{font-size:24px;padding:22px 12px;touch-action:manipulation}'+
'.mg-cap{position:relative;height:56px;background:#fff;border:3px solid #D9C3EA;border-radius:28px;margin:12px 0}.mg-cap .zone{position:absolute;left:42%;width:16%;top:0;bottom:0;background:rgba(111,214,152,.55);border-left:3px solid #3FAE76;border-right:3px solid #3FAE76}.mg-cap i{position:absolute;top:8px;font-style:normal;font-size:32px;left:0}'+
'.mg-area{position:relative;height:290px;background:linear-gradient(180deg,#FFF0F7,#E9F5FF);border:3px solid #D9C3EA;border-radius:12px;overflow:hidden;touch-action:manipulation}.mgi{position:absolute;font-style:normal;font-size:38px;cursor:pointer;line-height:1;padding:4px;transition:transform .2s,opacity .2s}.mgi.pop{transform:scale(1.8);opacity:0}'+
'.mg-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.mgc{aspect-ratio:1;border:3px solid #7B5E9C;border-radius:10px;background:#FFD9E8;font-size:30px;cursor:pointer;position:relative;padding:0;transition:transform .15s}.mgc span{display:none}.mgc.up{background:#fff}.mgc.up b{display:none}.mgc.up span{display:inline}.mgc.fd{background:#D9F6E3;border-color:#3FAE76;opacity:.85}.mgc b{color:#C2457A;font-size:26px}'+
'.mg-res{text-align:center;display:grid;gap:10px;padding:6px 0}.mg-res h3{margin:0;font-size:26px;color:#C2457A}.mg-res p{margin:0;color:#6B5480}'+
'.mg-stars{font-size:46px}.mg-stars i{font-style:normal;filter:grayscale(1) opacity(.3);display:inline-block}.mg-stars i.on{filter:none;animation:mgstar .5s ease-out}@keyframes mgstar{0%{transform:scale(0) rotate(-90deg)}70%{transform:scale(1.4) rotate(10deg)}100%{transform:scale(1)}}'+
'@media (prefers-reduced-motion:reduce){.mg-cd,.mg-stars i.on{animation:none}}';
css+='.px{image-rendering:pixelated;image-rendering:crisp-edges;image-rendering:pixelated;vertical-align:middle}.mg-h2{display:flex;align-items:center;gap:8px}'+
'#mg .mgw{border-radius:0;box-shadow:0 0 0 4px #7B5E9C,0 10px 0 4px #5C3E7E,0 24px 40px rgba(0,0,0,.3);border:4px solid #fff}'+
'#mg .btn{border-radius:0}#mg .mgx{border-radius:0}'+
'.mg-area,.mg-qt,.mg-cap,.lane,.mgc,.mg-bar,.mgh span{border-radius:0}'+
'.mg-area{background:repeating-conic-gradient(#FFF0F7 0 25%,#EAF4FF 0 50%) 0 0/32px 32px}'+
'.mg-stars i{display:inline-block}.mg-stars i.on{filter:none}.mg-stars i:not(.on){filter:grayscale(1) brightness(1.4) opacity(.35)}'+
'.mgc{background:repeating-conic-gradient(#FF9EC0 0 25%,#FFC4D8 0 50%) 0 0/12px 12px}.mgc.up{background:#fff}.mgc b{background:#fff;color:#C2457A;padding:0 8px;border:3px solid #7B5E9C}.mgc span{line-height:0}'+
'.lane{height:70px}.lane span{top:20px}.runner{display:flex;top:auto;bottom:2px}.runner.rv{filter:none}.runner img{width:37px;height:62px}.mg-cap i{display:flex;top:8px}.mgi{line-height:0}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s)})();
