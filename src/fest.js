/* ===== 계절 행사 · 깜짝 사건 · 추억 앨범 ===== */
var FEST=[
{k:'treasure',n:['봄 소풍 보물찾기','벚꽃 체험학습','우정 봄 소풍'],s:'마을에 숨은 보물 상자 8개를 찾아요. 가까워지면 "뜨거워요!"가 떠요.',go:'보물 찾으러 가기'},
{k:'water',n:['물총 축제','여름 물놀이 축제','여름밤 물총 대전'],s:'도망가는 친구와 풍선을 물총으로 맞혀요. 가까이 가서 쏘면 저절로 겨눠요.',go:'물총 들고 출발'},
{k:'sports',n:['가을 운동회','가을 체육대회','마지막 체육대회'],s:'나갈 종목을 하나 골라요. 잘 키운 능력이 힘이 돼요!',go:''},
{k:'snow',n:['눈싸움 대회','겨울 눈꽃 축제','마지막 눈싸움'],s:'친구들에게 눈을 던져요. 빨간 동그라미가 보이면 얼른 피해요!',go:'눈 뭉치러 가기'}];
var SPORT=[['run','달리기','sta','체력이 높으면 유리해요'],['quizk','퀴즈왕','kor','공부한 만큼 자신 있게!'],['stage','장기자랑','men','마음 60이면 한 번 틀려도 괜찮아요'],['tug','줄다리기','fri','친구가 많으면 힘이 세져요']];
MGD.treasure={name:'보물찾기',how:'',rw:{men:[1,2,4],str:[-1,-2,-3]}};
MGD.water={name:'물총 축제',how:'',rw:{fri:[1,2,3],str:[-1,-2,-4]}};
MGD.snow={name:'눈싸움',how:'',rw:{fri:[1,2,3],sta:[1,2,3],str:[-1,-2,-3]}};
MGD.tug={name:'줄다리기',how:'초록 칸에 올 때 [영차!]를 눌러 줄을 당겨요. 리본을 우리 쪽으로 데려오면 이겨요!',rw:{fri:[1,2,3],sta:[1,1,2]}};
MGD.stage={name:'장기자랑 댄스',how:'친구가 추는 춤을 잘 보고, 같은 순서로 화살표를 눌러요. 3판까지 있어요!',rw:{men:[2,4,6],fri:[0,1,2]}};
MGD.quizk={name:'퀴즈왕',how:'우리 학년 문제 6개를 빠르게 맞혀요. 한 문제당 12초!',rw:{men:[1,3,5],par:[1,2,3]}};
MGI.treasure='star';MGI.water='heart';MGI.snow='cloud';MGI.tug='flag';MGI.stage='heart';MGI.quizk='book';
MGG.quizk=function(box){
var g=st.gr,rs=[],all=[];['kor','eng','sci'].forEach(function(k){QBG[g][k].forEach(function(q){if(q[0].length<30&&q.slice(1,5).every(function(o){return String(o).length<14}))all.push(q)})});
all=mgShuf(all).slice(0,4);all.push(MGEN[g][rnd(0,7)](),MGEN[g][rnd(0,7)]());
mgShuf(all).forEach(function(q){var o=mgShuf(q.slice(1,5).map(String));rs.push({q:q[0],opts:o,ans:o.indexOf(String(q[1]))})});
box.classList.add('longq');mgQuick(box,rs,12,[2,4,5])};
MGG.stage=function(box){
var D=[['l','◀'],['u','▲'],['d','▼'],['r','▶']],seq=[],lv=0,at=0,inp=false,spare=st.s.men>=60?1:0,H=heroSpec(),F=npcSpec('sky'),url=function(s,d,f){return person(s,d,f||0).toDataURL()};
box.innerHTML='<div class="mg-q" id="dq"></div><div class="dance"><img class="px" id="df" alt=""><img class="px" id="dh" alt=""></div><p class="mg-how" id="dm"></p><div class="dpad">'+D.map(function(d,i){return '<button data-i="'+i+'" class="d'+i+'">'+d[1]+'</button>'}).join('')+'</div>';
var f=document.getElementById('df'),h=document.getElementById('dh'),m=document.getElementById('dm'),B=box.querySelectorAll('.dpad button');f.src=url(F,'d');h.src=url(H,'d');
function pose(el,s,i){el.src=url(s,D[i][0],1);el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')}
function round(){at=0;inp=false;if(!seq.length||seq.length!==lv+3){seq=[];while(seq.length<lv+3){var n=rnd(0,3);if(seq.length>1&&seq[seq.length-1]===n&&seq[seq.length-2]===n)continue;seq.push(n)}}
document.getElementById('dq').textContent=(lv+1)+' / 3 판';m.textContent='하늘이의 춤을 잘 보세요!';
seq.forEach(function(n,i){mgT(function(){pose(f,F,n);B[n].classList.add('lit');sfx('up');mgT(function(){B[n].classList.remove('lit')},340)},700+i*560)});
mgT(function(){inp=true;f.src=url(F,'d');m.textContent='이제 따라 해요!'},900+seq.length*560)}
B.forEach(function(b){b.onpointerdown=function(e){e.preventDefault();if(!inp)return;var i=+b.dataset.i;pose(h,H,i);b.classList.add('lit');mgT(function(){b.classList.remove('lit')},200);
if(i===seq[at]){at++;sfx('tap');if(at>=seq.length){inp=false;lv++;sfx('ok');m.textContent='완벽해요!';mgSc('⭐ '+lv);if(lv>=3)mgT(function(){mgFinish(3,'세 판 모두 따라 췄어요!')},700);else mgT(round,900)}}
else{inp=false;sfx('no');if(spare){spare=0;m.textContent='괜찮아, 한 번 더!';mgT(round,900)}else{m.textContent='앗, 순서가 달랐어요';mgT(function(){mgFinish(lv,lv+'판을 따라 췄어요')},800)}}}});
round()};
MGG.tug=function(box){
var pos=0,dir=1,off=0,t=160,pw=1+st.s.fri/160,T=npcSpec('fb'),U=npcSpec('sky'),V=npcSpec('fa'),im=function(s,d){return '<img class="px" alt="" src="'+person(s,d,1).toDataURL()+'">'};
box.innerHTML='<div class="mg-bar"><u id="mgbar" style="width:100%"></u></div><div class="tug"><div id="rope"><span>'+im(T,'r')+im(heroSpec(),'r')+'</span><i></i><span>'+im(U,'l')+im(V,'l')+'</span></div><b></b></div><div class="mg-cap"><div class="zone"></div><i id="mgm">'+pxImg('heart',36)+'</i></div><button class="btn main mg-big" id="mgtap">영차!</button>';
var sp=1.05+st.lv*.12,cool=0;
mgI(function(){t--;pos+=dir*sp*.05;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}if(cool>0)cool--;off+=.42+st.lv*.05;var m=document.getElementById('mgm');if(!m)return;m.style.left=pos*90+'%';document.getElementById('mgbar').style.width=t/160*100+'%';document.getElementById('rope').style.transform='translateX('+clamp(off,-60,60)*.75+'px)';
if(off<=-60)mgFinish(3,'우리 팀이 확 끌어당겼어요!');else if(off>=60||t<=0)mgFinish(off<=-8?2:off<25?1:0,off<=-8?'우리 팀이 이겼어요!':'아깝게 끌려갔어요')},50);
document.getElementById('mgtap').onpointerdown=function(e){e.preventDefault();if(cool>0)return;cool=5;var d=Math.abs(pos-.46),k=d<.09?13:d<.2?6:-3;off-=k*(k>0?pw:1);sfx(k>6?'ok':k>0?'tap':'no');mgSc(k>6?'최고!':k>0?'좋아!':'앗')}};
/* ---------- 행사 열기 ---------- */
function festName(q,l){return FEST[q].n[l]}
function festSheet(){
var F=FEST[st.q],h='<div class="shh"><b>'+festName(st.q,st.lv)+'</b><button class="shx" onclick="closeSheet()" aria-label="닫기">✕</button></div>';
if(st.fs!==null&&st.fs!==undefined)return h+'<p class="full">이번 학기 행사는 끝났어요. 앨범에서 사진을 볼 수 있어요!</p>';
h+='<p>'+F.s+'</p>';
if(F.k==='sports')h+='<div class="shg">'+SPORT.map(function(s){return '<button class="btn sp4" onclick="goFest(\''+s[0]+'\')">'+ico(s[2],34)+'<span><b>'+s[1]+'</b><small>'+s[3]+'</small></span></button>'}).join('')+'</div>';
else h+='<button class="btn main" onclick="goFest(\''+F.k+'\')">'+F.go+'</button>';
return h+'<p class="note">행사는 자유 시간을 쓰지 않아요.</p>'}
function goFest(k){
closeSheet(1);sfx('tap');
if(MGG[k]){mgCur={k:k,ev:'',brk:0,fest:k};mgOpen(k);return}
startFest(k)}
var FR=[118,226,382,366]; /* 물총·눈싸움이 벌어지는 구역 */
function freeSpot(x0,y0,x1,y1){for(var i=0;i<200;i++){var x=x0+Math.random()*(x1-x0),y=y0+Math.random()*(y1-y0);if(!blocked(x,y)&&!blocked(x,y-5))return [x,y]}return [250,300]}
function startFest(k){
var F={k:k,t:k==='treasure'?52-st.lv*4:36,cd:3.2,sc:0,cool:0,pr:[],fx:[],sv:{npc:W.npc,cd:W.cd,x:W.x,y:W.y},stun:0},i,p;
F.T=F.t;W.path=null;W.goal=null;W.near=null;W.nk='';W.fly=[];W.x=250;W.y=300;W.d='d';W.snap=1;W.cd=[];W.npc=[];
if(k==='treasure'){F.box=[];for(i=0;i<400&&F.box.length<8;i++){p=freeSpot(20,170,TW-20,TH_-30);if(F.box.some(function(b){return Math.hypot(b.x-p[0],b.y-p[1])<85})||Math.hypot(p[0]-250,p[1]-300)<60)continue;W.x=250;W.y=300;var q=findPath(p[0],p[1]),e=q[q.length-1];if(e&&Math.hypot(e[0]-p[0],e[1]-p[1])<10)F.box.push({x:p[0],y:p[1]})}}
else{(k==='water'?['sky','fa','fb','teacher']:['sky','fa','fb']).forEach(function(w,j){p=freeSpot(FR[0],FR[1],FR[2],FR[3]);W.npc.push({w:w,x:p[0],y:p[1],d:'d',f:0,run:1,wt:0,cool:1.5+j*.7})});
if(k==='water'){F.bal=[];for(i=0;i<4;i++)F.bal.push(newBal())}}
W.fest=F;document.body.classList.add('festing');festHud();actBtn2()}
function newBal(){var p=freeSpot(FR[0],FR[1],FR[2],FR[3]);return {x:p[0],y:p[1],c:Math.floor(Math.random()*4),p:Math.random()*6}}
function goBooth(){if(W.sheet||W.fest)return;sfx('tap');var p=PLACES.filter(function(p){return p.k==='fest'})[0];if(Math.hypot(p.x-W.x,p.y-W.y)<16){openPlace('fest');return}W.goal={p:p};W.path=findPath(p.x,p.y);if(!W.path.length)W.path=null}
function festHud(){var F=W.fest,e=$('fhud');if(!e||!F)return;
var heat='';if(F.k==='treasure'){var d=1e9;F.box.forEach(function(b){if(!b.got)d=Math.min(d,Math.hypot(b.x-W.x,b.y-W.y))});heat=d<48?['h3','뜨거워요!']:d<95?['h2','따뜻해요']:d<150?['h1','미지근해요']:['h0','차가워요']}
var s='<span class="ft"><i><u style="width:'+Math.max(0,F.t/F.T*100)+'%"></u></i></span><b>'+(F.k==='treasure'?'보물 '+F.sc+'/8':'점수 '+F.sc)+'</b>'+(heat?'<em class="'+heat[0]+'">'+heat[1]+'</em>':'');if(e.dataset.s!==s){e.dataset.s=s;e.innerHTML=s}}
function festPop(x,y,s){W.fly=W.fly||[];W.fly.push({x:x,y:y,t:.5,s:s})}
function stepFest(dt){
var F=W.fest;if(F.cd>0){F.cd-=dt;W.x=250;W.y=300;return}
F.t-=dt;F.cool-=dt;F.stun-=dt;F.hud=(F.hud||0)-dt;if(F.hud<0){F.hud=.12;festHud()}
if(F.t<=0||(F.k==='treasure'&&F.sc>=8)){endFest();return}
if(F.k==='treasure'){F.box.forEach(function(b){if(!b.got&&Math.hypot(b.x-W.x,b.y-W.y)<15){b.got=1;F.sc++;sfx('ok');festPop(b.x,b.y-22,['예쁜 구슬!','간식 쿠폰!','반짝 스티커!','행운의 편지!'][F.sc%4]);for(var i=0;i<10;i++)F.fx.push({x:b.x,y:b.y-8,vx:(Math.random()-.5)*70,vy:-40-Math.random()*50,t:.8,c:['#FFD84A','#FF8FB3','#9BE0B0'][i%3]})}})}
else W.npc.forEach(function(n){
if(n.hit>0){n.hit-=dt;return}
var dx=n.x-W.x,dy=n.y-W.y,L=Math.hypot(dx,dy)||1,sp=F.k==='water'?(L<62?50+st.lv*5:26):32+st.lv*4;
n.wt-=dt;if(n.wt<=0||!n.v){var a=Math.random()*6.28;if(F.k==='water'&&L<62)a=Math.atan2(dy,dx)+(Math.random()-.5)*1.4;n.v=[Math.cos(a),Math.sin(a)];n.wt=.5+Math.random()*.9}
var nx=n.x+n.v[0]*sp*dt,ny=n.y+n.v[1]*sp*dt;if(nx>FR[0]&&nx<FR[2]&&ny>FR[1]&&ny<FR[3]&&!blocked(nx,ny)){n.x=nx;n.y=ny}else n.v=null;
if(n.v){n.d=Math.abs(n.v[0])>Math.abs(n.v[1])?(n.v[0]<0?'l':'r'):(n.v[1]<0?'u':'d');n.ft=(n.ft||0)+dt*7;n.f=Math.floor(n.ft)%4}
if(F.k==='snow'){n.cool-=dt;if(n.cool<=0&&L<150){n.cool=2.5-st.lv*.25+Math.random()*1.2;F.pr.push({x:n.x,y:n.y-24,sx:n.x,sy:n.y-24,tx:W.x,ty:W.y,t:0,T:Math.max(.75,L/110),me:0})}}});
if(F.bal)F.bal.forEach(function(b,i){if(b.pop>0){b.pop-=dt;if(b.pop<=0)F.bal[i]=newBal()}});
F.pr=F.pr.filter(function(p){p.t+=dt;var k=Math.min(1,p.t/p.T),tx=p.g?p.g.x:p.tx,ty=p.g?p.g.y:p.ty;p.x=p.sx+(tx-p.sx)*k;p.y=p.sy+(ty-(p.me?20:8)-p.sy)*k-Math.sin(k*3.14)*(F.k==='snow'?22:8);
if(k<1)return true;for(var i=0;i<9;i++)F.fx.push({x:p.x,y:p.y,vx:(Math.random()-.5)*80,vy:-20-Math.random()*50,t:.5,c:F.k==='snow'?'#FFFFFF':['#8FD6F5','#FFFFFF'][i%2]});
if(p.me){var g=p.g;if(g.w){if(!(g.hit>0)){g.hit=F.k==='water'?1.6:1.8;g.wt=0;F.sc++;sfx('ok');festPop(g.x,g.y-54,F.k==='water'?['앗 차가워!','으악!','시원해!'][F.sc%3]:['앗!','졌다~','으아!'][F.sc%3])}}else if(!(g.pop>0)){g.pop=1.4;F.sc++;sfx('up')}}
else if(Math.hypot(W.x-p.tx,W.y-p.ty)<13&&F.stun<=0){F.stun=1;F.sc=Math.max(0,F.sc-1);sfx('no');festPop(W.x,W.y-54,'맞았다!')}
return false});
F.fx=F.fx.filter(function(p){p.t-=dt;p.vy+=170*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;return p.t>0})}
function festAct(){
var F=W.fest;if(!F||F.cd>0||F.k==='treasure'||F.cool>0||F.stun>0)return;
var R=F.k==='water'?92:125,best=null,bd=R;W.npc.concat(F.bal||[]).forEach(function(n){if(n.hit>0||n.pop>0||F.pr.some(function(p){return p.g===n}))return;var d=Math.hypot(n.x-W.x,n.y-W.y);if(d<bd){bd=d;best=n}});
F.cool=F.k==='water'?.48:.6;if(!best){F.cool=.2;festPop(W.x,W.y-54,'더 가까이!');return}
W.d=Math.abs(best.x-W.x)>Math.abs(best.y-W.y)?(best.x<W.x?'l':'r'):(best.y<W.y?'u':'d');sfx('tap');
F.pr.push({x:W.x,y:W.y-20,sx:W.x,sy:W.y-22,tx:best.x,ty:best.y,g:best,t:0,T:Math.max(.16,bd/(F.k==='water'?260:210)),me:1})}
function festTap(x,y){var F=W.fest;if(!F||F.cd>0)return;
if(F.k!=='treasure'&&W.npc.concat(F.bal||[]).some(function(n){return Math.abs(n.x-x)<20&&y<n.y+10&&y>n.y-60&&Math.hypot(n.x-W.x,n.y-W.y)<(F.k==='water'?92:125)})){festAct();return}
W.path=findPath(x,y);if(!W.path.length)W.path=null}
function endFest(){
var F=W.fest,th={treasure:[3,5,7],water:[10+st.lv*2,20+st.lv*2,30+st.lv*3],snow:[5+st.lv,11+st.lv,17+st.lv*2]}[F.k],s=F.sc>=th[2]?3:F.sc>=th[1]?2:F.sc>=th[0]?1:0;
leaveFest();mgCur={k:F.k,ev:'',brk:0,fest:F.k};
var o=document.createElement('div');o.id='mg';o.innerHTML='<div class="mgw"><div class="mgh"><b>'+festName(st.q,st.lv)+'</b></div><div id="mgb"></div></div>';document.body.appendChild(o);
mgFinish(s,F.k==='treasure'?'보물 '+F.sc+'개를 찾았어요':F.k==='water'?F.sc+'번 시원하게 맞혔어요':'눈싸움 점수 '+F.sc+'점!')}
function leaveFest(){var F=W.fest;if(!F)return;W.npc=F.sv.npc;W.cd=F.sv.cd;W.fest=null;W.x=184;W.y=282;W.snap=1;W.jx=W.jy=0;W.fly=[];document.body.classList.remove('festing');W.nk='x';actBtn2()}
function festDone(k,s){st.fs=s;var d=snapPhoto('f'+st.lv+st.q,festName(st.q,st.lv),k);d.stars=s;d.c={treasure:'보물을 찾아 온 마을을 뛰어다녔어요.',water:'온몸이 젖도록 신나게 놀았어요.',snow:'손이 꽁꽁 얼어도 웃음이 멈추지 않았어요.',run:'바람을 가르며 힘껏 달렸어요.',quizk:'손을 번쩍 들고 정답을 외쳤어요.',stage:'떨렸지만 무대를 즐겼어요.',tug:'다 함께 영차! 줄을 당겼어요.'}[k];
var nw=addPhoto(d);saveGame();showPhoto(d,nw,null,render)}
/* ---------- 행사 그리기 ---------- */
function festObjs(L,sh,x){
var F=W.fest;if(!F)return;
if(F.k==='treasure')F.box.forEach(function(b){var d=Math.hypot(b.x-W.x,b.y-W.y);if(b.got)return;L.push({b:b.y,fn:function(){if(d<30){sh(b.x,b.y,9);x.drawImage(chestA(),b.x-11,b.y-18)}else if(d<100){var t=(W.t*2+b.x)%1.4;if(t<.7){x.fillStyle='#FFFBE0';var r=t<.35?1:2;x.fillRect(b.x-r*2,b.y-8,r*4+1,1);x.fillRect(b.x,b.y-8-r*2,1,r*4+1)}}}})});
if(F.bal)F.bal.forEach(function(b){if(b.pop>0)return;L.push({b:b.y,fn:function(){var y=Math.round(b.y-30+Math.sin(W.t*2+b.p)*3);sh(b.x,b.y,5);x.fillStyle='#8C7BA8';x.fillRect(Math.round(b.x),y+8,1,b.y-y-10);x.drawImage(ballA(b.c),Math.round(b.x)-8,y-9)}})})}
function ballA(c){return art('ball'+c,function(){var p=PC(17,20),C=['#FF8FB3','#FFD84A','#8FD0F5','#9BE0B0'][c];p.e(8,8,6,7,C).e(6,6,2,2,mix(C,'#FFFFFF',.6)).r(7,16,3,2,C);p.line();return p.c})}
function festOver(x){
var F=W.fest;if(!F)return;
if(F.k==='snow')F.pr.forEach(function(p){if(!p.me){x.strokeStyle='rgba(240,70,100,'+(.35+.4*Math.min(1,p.t/p.T))+')';x.lineWidth=2;x.beginPath();x.ellipse(p.tx,p.ty,12,6,0,0,7);x.stroke()}});
F.pr.forEach(function(p){var a=Math.round(p.x),b=Math.round(p.y);if(F.k==='snow'){x.fillStyle='#8C98B8';x.fillRect(a-3,b-2,7,5);x.fillRect(a-2,b-3,5,7);x.fillStyle='#FFFFFF';x.fillRect(a-2,b-2,5,5)}else{for(var i=0;i<5;i++){var k=Math.max(0,p.t/p.T-i*.09),X=p.sx+(p.g.x-p.sx)*k,Y=p.sy+(p.g.y-20-p.sy)*k-Math.sin(k*3.14)*8;x.fillStyle=i%2?'#FFFFFF':'#5FB6E8';x.fillRect(Math.round(X)-1,Math.round(Y)-1,3-Math.floor(i/3),3-Math.floor(i/3))}}});
F.fx.forEach(function(p){x.fillStyle=p.c;x.fillRect(Math.round(p.x),Math.round(p.y),2,2)})}
/* ---------- 깜짝 사건 ---------- */
var SNACK=[['솜사탕 아저씨','구름처럼 폭신한 솜사탕이에요!','솜사탕'],['아이스크림 트럭','딸랑딸랑! 시원한 아이스크림이 왔어요.','아이스크림'],['군고구마 트럭','달콤한 군고구마 냄새가 솔솔 나요.','군고구마'],['붕어빵 트럭','갓 구운 붕어빵에서 김이 모락모락 나요.','붕어빵']];
var SPX={
puppy:{n:'길 잃은 강아지',a:'어디선가 "멍멍!" 소리가 들려요',b:'강아지에게 다가가기',h:'누군가 콩이를 찾고 있어요'},
wallet:{n:'주인 잃은 지갑',a:'길에 뭔가 떨어져 있어요',b:'지갑 줍기',h:'길에 떨어진 갈색 물건'},
hat:{n:'날아간 모자',a:'도윤이의 모자가 바람에 날아가요!',b:'',h:'바람 부는 날의 술래잡기'},
kitty:{n:'아기 고양이 세 마리',a:'엄마 고양이가 야옹야옹 울어요',b:'',h:'엄마가 아기들을 찾아요'},
rain:{n:'소나기와 무지개',a:'갑자기 소나기가 쏟아져요! 물웅덩이로 첨벙!',b:'',q:[0,1,2],h:'우산이 없어도 즐거운 날'},
bubble:{n:'비눗방울 아저씨',a:'광장에 비눗방울이 떠다녀요',b:'',q:[0,1],h:'둥둥 떠다니는 동그라미'},
meteor:{n:'별똥별 밤',a:'하늘에서 별똥별이 떨어져요!',b:'소원 빌기',night:1,h:'소원을 비는 밤'},
music:{n:'거리의 음악가',a:'어디선가 기타 소리가 들려요',b:'노래 듣기',h:'길에서 들리는 노래'}};
SNACK.forEach(function(s,i){SPX['snack'+i]={n:s[0],a:s[1],b:'구경하기',q:[i],h:SEA[i]+'에만 오는 간식 트럭'}});
function rollSp(){ /* 학기에 한 번 이하, 아직 못 본 사건이 먼저 */
if(st.lv===0&&st.sm===0?false:Math.random()>.68)return null;
var seen=st.spS||(st.spS=[]),A=typeof localStorage==='undefined'?{}:getAlbum(),L=Object.keys(SPX).filter(function(k){return seen.indexOf(k)<0&&(!SPX[k].q||SPX[k].q.indexOf(st.sm)>=0)});if(!L.length)return null;
var f=L.filter(function(k){return !A['s_'+k]}),k=pick(f.length&&Math.random()<.75?f:L);seen.push(k);return {id:k,at:SPX[k].night?3:1+Math.floor(Math.random()*3),s:0}}
function spFar(){var b=null,bd=-1;NSPOT.forEach(function(p){if(blocked(p[0],p[1]))return;var d=Math.hypot(p[0]-W.x,p[1]-W.y),m=1e9;W.npc.forEach(function(n){if(!n.gone)m=Math.min(m,Math.hypot(n.x-p[0],n.y-p[1]))});if(m<34||d<60)return;var v=-Math.abs(d-150)+Math.random()*60+500;if(v>bd){bd=v;b=p}});return b||NSPOT[4]}
function spNpc(w){var n=W.npc.filter(function(n){return n.w===w&&!n.gone})[0];if(!n){var p=spFar();n={w:w,x:p[0],y:p[1]+4,hx:p[0],hy:p[1]+4,d:'d',amb:1,wt:2,f:0};W.npc.push(n)}return n}
function initSp(){
var s=st.sp,id=s.id,p=spFar(),R={id:id,x:p[0],y:p[1],n:0,tr:[]},i;
if(id==='puppy'&&s.s===1)R.to=spNpc('fa');
if(id==='wallet'&&s.s===1)R.to=spNpc('teacher');
if(id==='kitty'){R.x=250;R.y=318;R.ks=[];for(i=0;i<300&&R.ks.length<3;i++){var q=freeSpot(24,180,TW-24,TH_-40);if(Math.hypot(q[0]-250,q[1]-318)<90||R.ks.some(function(k){return Math.hypot(k.x-q[0],k.y-q[1])<100}))continue;var sx=W.x,sy=W.y;W.x=250;W.y=318;var pa=findPath(q[0],q[1]),e=pa[pa.length-1];W.x=sx;W.y=sy;if(e&&Math.hypot(e[0]-q[0],e[1]-q[1])<9)R.ks.push({x:q[0],y:q[1],c:R.ks.length})}}
if(id==='rain'){R.pd=[];[[60,290],[190,284],[250,236],[250,350],[330,296],[420,290],[250,440],[134,230]].forEach(function(q){R.pd.push({x:q[0],y:q[1]})})}
if(id==='bubble'){R.x=286;R.y=300;R.bs=[];for(i=0;i<8;i++)R.bs.push({x:190+Math.random()*130,y:250+Math.random()*80,p:Math.random()*6})}
if(id==='hat'){R.i=0;R.wt=1.2}
if(id==='meteor'){R.x=250;R.y=332}
if(id==='music'){R.x=316;R.y=296}
if(id.indexOf('snack')===0){R.x=84;R.y=284}
W.spx=R;W.msg={t:0,s:SPX[id].n+'!',h:SPX[id].a};sfx('fan')}
function spActive(){return st.sp&&!st.sp.dn&&(st.slS+st.slF)>=st.sp.at}
function stepSp(dt){
if(!spActive()){W.spx=null;return}
if(!W.spx||W.spx.id!==st.sp.id)initSp();
var R=W.spx,s=st.sp,id=R.id,D=function(a){return Math.hypot(a.x-W.x,a.y-W.y)};
R.tr.push([W.x,W.y,W.d]);if(R.tr.length>70)R.tr.shift();
if(id==='puppy'&&s.s===1){var q=R.tr[Math.max(0,R.tr.length-16)];R.mv=Math.hypot(q[0]-R.x,q[1]-R.y)>.4;if(R.mv)R.l=q[0]<R.x;R.x=q[0];R.y=q[1];if(D(R.to)<26)spDone('"콩이야! 찾아 줘서 정말 고마워!" 지우가 콩이를 꼭 안았어요.',{fri:2,men:4,str:-2})}
else if(id==='wallet'&&s.s===1){if(D(R.to)<26)spDone('선생님이 주인을 찾아 주셨어요. "정직한 마음이 참 멋지구나!"',{men:4,par:2,str:-1})}
else if(id==='hat'){R.wt-=dt;if(R.wt<=0){var t=NSPOT[R.i%NSPOT.length],dx=t[0]-R.x,dy=t[1]-R.y,L=Math.hypot(dx,dy);if(L<4){R.i=Math.floor(Math.random()*NSPOT.length);R.wt=1.1}else{R.x+=dx/L*52*dt;R.y+=dy/L*52*dt}}if(D(R)<14)spDone('잡았다! 도윤이가 모자를 쓰고 "너 진짜 빠르다!" 하며 엄지를 들었어요.',{sta:3,fri:2,str:-2})}
else if(id==='kitty'){R.ks.forEach(function(k){if(!k.got&&D(k)<15){k.got=++R.n;sfx('up');festPop(k.x,k.y-14,R.n<3?'야옹! '+R.n+'/3':'모두 찾았다! 엄마에게 가요')}if(k.got){var q=R.tr[Math.max(0,R.tr.length-14*k.got)];k.x=q[0];k.y=q[1]}});if(R.n>=3&&Math.hypot(W.x-R.x,W.y-R.y)<24)spDone('엄마 고양이가 아기들을 핥아 주고는 고맙다는 듯 "야옹" 했어요.',{men:4,str:-3})}
else if(id==='rain'){R.pd.forEach(function(k){if(!k.got&&D(k)<14){k.got=1;R.n++;sfx('up');festPop(k.x,k.y-16,'첨벙! '+R.n+'/5')}});if(R.n>=5)spDone('비가 그치고 하늘에 커다란 무지개가 떴어요!',{men:5,str:-4})}
else if(id==='bubble'){R.bs.forEach(function(k){k.p+=dt;if(!k.got&&Math.hypot(k.x+Math.sin(k.p)*6-W.x,k.y-W.y+4)<14){k.got=1;R.n++;sfx('up')}});if(R.n>=8)spDone('비눗방울을 전부 터뜨렸어요! 아저씨가 껄껄 웃으며 손뼉을 쳤어요.',{men:4,sta:2,str:-3})}}
function spNear(){ /* 버튼으로 말을 거는 사건 */
var R=W.spx;if(!R||!SPX[R.id].b||st.sp.s)return null;return Math.hypot(R.x-W.x,R.y-W.y)<26?R:null}
function doSp(){
var id=W.spx.id;sfx('tap');
if(id==='puppy'){st.sp.s=1;W.spx.to=spNpc('fa');W.msg={t:0,s:'지우네 콩이래요!',h:'콩이와 함께 지우를 찾아가요'};W.nk='x';saveGame();return}
var C=id==='wallet'?['지갑 안에 도서관 카드와 용돈이 들어 있어요. 어떻게 할까요?',[['선생님께 갖다 드린다'],['그 자리에서 주인을 기다린다','한참 뒤 할머니가 오셨어요. "아이고, 고마워라!" 사탕을 한 줌 쥐여 주셨어요.',{men:5,str:-2}]]]:
id==='meteor'?['반짝! 긴 꼬리를 그리며 별똥별이 떨어져요. 어떤 소원을 빌까요?',[['친구들과 오래오래 함께하기','별이 대답하듯 한 번 더 반짝였어요.',{fri:2,men:3,str:-3}],['우리 가족이 건강하기','마음이 따뜻해져서 집으로 뛰어갔어요.',{par:4,men:3,str:-3}],['꿈을 꼭 이루기','주먹을 꼭 쥐었어요. 할 수 있을 것 같아요!',{men:5,str:-3}]]]:
id==='music'?['기타를 든 누나가 부드러운 노래를 불러요.',[['큰 소리로 박수를 친다','사람들이 모두 함께 손뼉을 쳤어요.',{men:5,str:-4}],['옆에서 같이 노래한다','떨렸지만 목소리가 잘 어울렸어요!',{men:4,fri:2,str:-3}],['엄마에게 전화로 들려준다','"우리 {cd} 덕분에 엄마도 힘이 나네!"',{par:4,str:-3}]]]:
[SNACK[st.sm][1]+' 어떻게 먹을까요?',[['친구와 나눠 먹는다',SNACK[st.sm][2]+josa(SNACK[st.sm][2],'을')+' 반으로 나눴더니 두 배로 맛있었어요.',{fri:2,str:-3}],['가족 것도 사 간다','식기 전에 달려가 온 가족이 함께 먹었어요.',{par:4,str:-2}],['혼자 천천히 즐긴다','한 입 먹을 때마다 피로가 사르르 녹았어요.',{str:-8}]]];
W.sheet='sp';W.spc=C[1];$('sheet').innerHTML='<div class="shh"><b>'+SPX[id].n+'</b><button class="shx" onclick="closeSheet()" aria-label="닫기">✕</button></div><p>'+C[0]+'</p>'+C[1].map(function(c,i){return '<button class="btn sp" onclick="spPick('+i+')"><b>'+c[0]+'</b>'+(c[2]?'<span>'+fx(c[2])+'</span>':'<span>선생님은 마을 어딘가에 계세요</span>')+'</button>'}).join('');$('sheet').className='sheet on'}
function spPick(i){var c=W.spc[i];closeSheet(1);sfx('tap');if(!c[1]){st.sp.s=1;W.spx.to=spNpc('teacher');W.msg={t:0,s:'지갑을 챙겼어요',h:'선생님을 찾아가요'};W.nk='x';saveGame();return}spDone(fmt(st,c[1]),c[2])}
function spDone(r,d){
var id=st.sp.id;st.sp.dn=1;W.spx=null;W.nk='x';W.path=null;W.jx=W.jy=0;W.keys={};
var ch=merge(applyD(st,d)),p=snapPhoto('s_'+id,SPX[id].n,id);p.c=r;var nw=addPhoto(p);prevS=null;statRefresh();saveGame();sfx('fan');showPhoto(p,nw,ch,function(){render()})}
function spObjs(L,sh,x){
var R=W.spx;if(!R||W.fest)return;var id=R.id,f=Math.floor(W.t*5)%2,flip=function(c,a,b,l){if(l){x.save();x.translate(Math.round(a),0);x.scale(-1,1);x.drawImage(c,-Math.round(c.width/2),Math.round(b)-c.height);x.restore()}else x.drawImage(c,Math.round(a-c.width/2),Math.round(b)-c.height)};
var add=function(b,fn){L.push({b:b,fn:fn})};
if(id==='puppy')add(R.y+(st.sp.s?-1:0),function(){sh(R.x,R.y,8);flip(puppyA(st.sp.s?(R.mv?f:0):f),R.x,R.y,R.l)});
else if(id==='wallet'&&!st.sp.s)add(R.y,function(){flip(walletA(),R.x,R.y)});
else if(id==='hat')add(R.y+4,function(){sh(R.x,R.y,7);flip(hatA(),R.x,R.y-6-Math.abs(Math.sin(W.t*5))*(R.wt>0?2:9),Math.sin(W.t*3)>0)});
else if(id==='kitty'){add(R.y,function(){sh(R.x,R.y,9);flip(catA(3,f),R.x,R.y)});R.ks.forEach(function(k){add(k.y-1,function(){sh(k.x,k.y,6);flip(catA(k.c,f),k.x,k.y,k.got&&W.d==='r')})})}
else if(id==='rain')R.pd.forEach(function(k){if(!k.got)add(k.y-14,function(){flip(puddleA(),k.x,k.y+6)})});
else if(id==='bubble')add(R.y,function(){sh(R.x,R.y,8);x.drawImage(person(npcSpec('dad'),'l',f?1:0),R.x-16,R.y-52)});
else if(id==='music')add(R.y,function(){sh(R.x,R.y,8);x.drawImage(person(npcSpec('mus'),'d',0),R.x-16,R.y-52-f);x.drawImage(guitarA(),R.x-12,R.y-24-f)});
else if(id.indexOf('snack')===0)add(272,function(){sh(84,272,30);x.drawImage(truckA(+id.slice(5)),49,220-(f&&!still?0:1))})}
function spOver(x,vw,vh,c){
var R=W.spx;if(!R||W.fest)return;var i;
if(R.id==='bubble')R.bs.forEach(function(k){if(k.got)return;var a=k.x+Math.sin(k.p)*6,b=k.y-22+Math.sin(k.p*1.7)*5;x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(a,b,6,0,7);x.fill();x.strokeStyle='#FFFFFF';x.lineWidth=1;x.stroke();x.fillStyle='#FFB7D3';x.fillRect(a+1,b+2,2,1);x.fillStyle='#FFFFFF';x.fillRect(a-3,b-3,2,2)});
if(R.id==='music')for(i=0;i<3;i++){var t=(W.t*.5+i/3)%1;x.globalAlpha=1-t;x.fillStyle=['#FF7AA2','#7B6BD0','#2FB5AA'][i];var a=Math.round(R.x+10+i*7+Math.sin(t*6)*3),b=Math.round(R.y-40-t*28);x.fillRect(a,b,3,2);x.fillRect(a+2,b-6,1,7);x.fillRect(a+2,b-6,3,1);x.globalAlpha=1}}
function weather(x,id,cw,ch,t,S){ /* 비와 별똥별: 화면 전체 */
var i,a,b;if(id==='rain'){x.fillStyle='rgba(70,90,140,.24)';x.fillRect(0,0,cw,ch);x.fillStyle='rgba(215,235,255,.8)';for(i=0;i<46;i++){a=(i*71+t*60)%cw;b=(i*137+t*520*(1+i%3*.12))%ch;x.fillRect(a,b,Math.max(1,S*.5),S*5)}}
if(id==='meteor'){x.fillStyle='rgba(30,28,110,.66)';x.fillRect(0,0,cw,ch);for(i=0;i<34;i++){a=(i*97+31)%cw;b=(i*53+17)%(ch*.62);x.fillStyle=(Math.floor(t*2+i)%3)?'#FFFFFF':'#FFE9A0';x.fillRect(a,b,S,S)}for(i=0;i<3;i++){var k=((t*.55+i*.37)%1);if(k<.6){var X=cw*(.95-i*.22)-k*cw*.7,Y=ch*(.02+i*.05)+k*ch*.45;for(var j=0;j<14;j++){x.fillStyle='rgba(255,244,190,'+(1-j/14)*(1-k/.6)+')';x.fillRect(X+j*S*2.4,Y-j*S*1.5,S*(j<3?2:1.4),S*(j<3?2:1.4))}}}}}
function spGoal(){var R=W.spx;if(!R)return null;var s=st.sp.s;if(s&&R.to)return [R.to.x,R.to.y-60];if(R.id==='kitty'){if(R.n>=3)return [R.x,R.y-26];var b=null,d=1e9;R.ks.forEach(function(k){if(k.got)return;var e=Math.hypot(k.x-W.x,k.y-W.y);if(e<d){d=e;b=k}});return b?[b.x,b.y-20]:null}
if(R.id==='rain'){b=null;d=1e9;R.pd.forEach(function(k){if(k.got)return;var e=Math.hypot(k.x-W.x,k.y-W.y);if(e<d){d=e;b=k}});return b?[b.x,b.y-14]:null}
if(R.id.indexOf('snack')===0)return [84,216];if(R.id==='bubble')return [250,250];return [R.x,R.y-(R.id==='music'?58:R.id==='meteor'?20:26)]}
/* ---------- 사진 ---------- */
var ALB=null;
function getAlbum(){if(ALB)return ALB;try{ALB=JSON.parse(localStorage.getItem('grow_album')||'{}')||{}}catch(x){ALB={}}return ALB}
function addPhoto(d){
var A=getAlbum(),o=A[d.id],nw=!o;if(!o||(d.stars||0)>=(o.stars||0)){A[d.id]=d;try{localStorage.setItem('grow_album',JSON.stringify(A))}catch(x){}}
if(!st.ph)st.ph=[];st.ph=st.ph.filter(function(p){return p.id!==d.id}).concat(d);return nw}
function snapPhoto(id,t,k){return {id:id,t:t,k:k,lv:st.lv,q:st.q,g:st.g,nm:st.nm,look:Object.assign({},R.look),w:LVN[st.lv]+' '+SEA[st.q]}}
function storyPhoto(ev,c){var d=snapPhoto('e_'+ev.id,ev.title,'story');d.m=motifOf(ev);d.c=c;delete d.look;return addPhoto(d)}
var PHC={};
/* 사진은 저장한 정보로 그때 그 모습을 다시 그려요 */
function drawPhoto(d){
var key=JSON.stringify([d.k,d.lv,d.q,d.g,d.look,d.stars]);if(PHC[key])return PHC[key];
var keep=[st.g,st.lv,st.phase,R.look,st.q],w=184,h=132,C={treasure:[180,256],water:[186,258],snow:[182,256],run:[360,250],quizk:[250,212],stage:[186,300],tug:[360,250],puppy:[250,300],wallet:[250,196],hat:[150,296],kitty:[250,330],rain:[250,300],bubble:[250,300],meteor:[318,430],music:[316,296]}[d.k]||[96,280],p=PC(w,h),x=p.x;
st.g=d.g;st.lv=d.lv;st.phase='act';R.look=d.look||R.look;
try{
var H=heroSpec(),q=d.q,cx=clamp(C[0]-w/2,0,TW-w),cy=clamp(C[1]-h*.68,0,TH_-h),A=[],n=function(k){return npcSpec(k)},P=function(s,dx,dy,dir,f,pr){A.push({b:C[1]+dy,s:s,x:C[0]+dx,y:C[1]+dy,d:dir||'d',f:f||0,pr:pr})},S=function(c,dx,dy,b){A.push({c:c,x:C[0]+dx,y:C[1]+dy,b:C[1]+dy+(b||0)})};
if(d.k==='treasure'){P(H,-8,30);P(n('fa'),-42,26,'r');P(n('fb'),30,26,'l');S(chestA(),-8,44);S(chestA(),22,40)}
else if(d.k==='water'){P(H,-20,28,'r',1,gunA());P(n('sky'),34,30,'l',1);P(n('fa'),62,18,'l',3);S(ballA(0),-50,30);S(ballA(2),4,14)}
else if(d.k==='snow'){P(H,-22,30,'r',1);P(n('sky'),32,30,'l',1);P(n('fa'),58,20,'l');P(n('fb'),-54,22,'r')}
else if(d.k==='run'){P(H,10,4,'r',1);P(n('sky'),-24,-2,'r',3);P(n('fb'),-54,6,'r',1)}
else if(d.k==='quizk'){P(H,0,10);P(n('teacher'),-40,4,'r');P(n('fa'),36,8,'l')}
else if(d.k==='stage'){P(H,0,2,'d',1);P(n('fa'),-34,-4,'d',3);P(n('sky'),34,-4,'d',1)}
else if(d.k==='tug'){P(n('fb'),-62,6,'r',1);P(H,-34,8,'r',1);P(n('sky'),34,8,'l',1);P(n('fa'),62,6,'l',1);A.push({b:C[1]+20,fn:function(){x.fillStyle='#C98A52';x.fillRect(C[0]-70,C[1]-13,140,2);x.fillStyle='#E8505B';x.fillRect(C[0]-8,C[1]-14,4,10)}})}
else if(d.k==='puppy'){P(H,-24,8);P(n('fa'),16,8);S(puppyA(0),-3,16)}
else if(d.k==='wallet'){P(H,-14,14,'r');P(n('teacher'),18,14,'l');S(walletA(),2,20)}
else if(d.k==='hat'){P(H,-16,8,'r');P(n('fb'),18,8,'l');S(hatA(),18,-34,60)}
else if(d.k==='kitty'){P(H,0,6);S(catA(3,0),-30,14);S(catA(0,0),24,14);S(catA(1,1),40,10);S(catA(2,0),12,20)}
else if(d.k==='rain'){P(H,0,10,'d',1);S(puddleA(),0,16,-20);S(puddleA(),-46,8,-20);S(puddleA(),44,14,-20)}
else if(d.k==='bubble'){P(H,-20,10,'r');P(n('dad'),24,8,'l')}
else if(d.k==='meteor'){P(H,-16,20,'u');P(n('fa'),16,20,'u')}
else if(d.k==='music'){P(n('mus'),6,-6);S(guitarA(),6,-14,20);P(H,-32,2,'r');P(n('fb'),42,2,'l')}
else{P(H,-6,14);P(n('fa'),24,12);A.push({b:272,c:truckA(+d.k.slice(5)||0),x:C[0]-14,y:272})}
x.translate(-Math.round(cx),-Math.round(cy));x.drawImage(groundA(q),0,0);
buildObjs(q,d.lv).map(function(o){return {b:o.b,o:o}}).concat(A).sort(function(a,b){return a.b-b.b}).forEach(function(e){
if(e.o)x.drawImage(e.o.c,e.o.x,e.o.y);else if(e.fn)e.fn();else if(e.c)x.drawImage(e.c,Math.round(e.x-e.c.width/2),e.y-e.c.height);
else{x.fillStyle='rgba(80,50,90,.2)';x.fillRect(e.x-8,e.y-3,16,4);x.drawImage(person(e.s,e.d,e.f),e.x-16,e.y-52);if(e.pr)x.drawImage(e.pr,e.x+(e.d==='l'?-20:4),e.y-22)}});
x.setTransform(1,0,0,1,0,0);var r=rng(9+d.q*7+d.lv),i;
if(d.k==='rain'){x.lineWidth=3;['#FF8F9E','#FFC27A','#FFE88A','#A5E3B0','#9CCBF5','#C9B4F0'].forEach(function(c,j){x.strokeStyle=c;x.globalAlpha=.8;x.beginPath();x.arc(w/2,h*.72,86-j*3,3.3,6.12);x.stroke()});x.globalAlpha=1}
if(d.k==='meteor')weather(x,'meteor',w,h,.62,1.6);
if(d.k==='bubble')for(i=0;i<9;i++){var a=20+r()*145,b=14+r()*70;x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(a,b,4+r()*4,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=1;x.stroke()}
if(d.k==='water')for(i=0;i<34;i++){x.fillStyle=i%2?'#5FB6E8':'#FFFFFF';x.fillRect(88+r()*44,62+r()*26,2,2)}
if(d.k==='snow')for(i=0;i<5;i++){x.fillStyle='#8C98B8';a=60+r()*70;b=36+r()*30;x.fillRect(a-1,b-1,7,7);x.fillStyle='#FFFFFF';x.fillRect(a,b,5,5)}
if((d.stars||0)>=2||d.k==='stage')for(i=0;i<40;i++){x.fillStyle=['#FF8FB3','#FFD84A','#8FD0F5','#9BE0B0','#FFFFFF'][i%5];x.fillRect(r()*w,r()*h*.62,2,3)}
if(q===3&&d.k!=='meteor')for(i=0;i<34;i++){x.fillStyle='#FFFFFF';x.fillRect(r()*w,r()*h,2,2)}
}finally{st.g=keep[0];st.lv=keep[1];st.phase=keep[2];R.look=keep[3];st.q=keep[4]}
return PHC[key]=p.c.toDataURL()}
function photoPic(d){return d.k==='story'?'<span class="ph-i st">'+artImg('event/'+d.m)+'<span>'+artImg('student/'+d.g+Math.min(2,d.lv))+'</span></span>':'<span class="ph-i"><img class="px" alt="" src="'+drawPhoto(d)+'"></span>'}
function starRow(n,s){var h='';for(var i=0;i<3;i++)h+=pxImg('star',s||20,i<n?'':'off');return '<span class="stars">'+h+'</span>'}
function showPhoto(d,nw,ch,after){
var o=$('photo');if(o)o.remove();o=document.createElement('div');o.id='photo';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
o.innerHTML='<div class="phfl"></div><div class="pbox"><div class="pola">'+photoPic(d)+'<b>'+esc(d.t)+'</b><small>'+esc(d.nm)+' · '+d.w+'</small>'+(d.stars!==undefined?starRow(d.stars,24):'')+(nw?'<em class="nw">NEW</em>':'')+'</div><p>'+esc(d.c||'')+'</p>'+(ch&&ch.length?'<div class="chips inl2">'+chips(ch)+'</div>':'')+'<button class="btn main">앨범에 넣기</button></div>';
document.body.appendChild(o);W.path=null;W.jx=W.jy=0;W.keys={};var b=o.querySelector('button');b.onclick=function(){sfx('tap');o.remove();if(after)after()};try{b.focus({preventScroll:true})}catch(x){}}
/* ---------- 앨범 ---------- */
var albT=0;
function albSecs(){
var A=getAlbum(),F=[],l,q;for(l=0;l<3;l++)for(q=0;q<4;q++)F.push({id:'f'+l+q,h:LVN[l]+' '+SEA[q]+' 행사'});
var got=getCodex();
return [['계절 행사',F],['깜짝 사건',Object.keys(SPX).map(function(k){return {id:'s_'+k,h:SPX[k].h}})],['우리 이야기',EVENTS.concat(RAND).map(function(e){return {id:'e_'+e.id,h:e.rand?'우연히 생긴 일':LVN[e.yr<4?0:e.yr<7?1:2]+' 이야기'}})],['엔딩',ENDINGS.map(function(e){return {end:e,g:got.indexOf(e.k)>=0,h:'아직 보지 못한 결말'}})]].map(function(s){s[2]=s[1].filter(function(p){return p.end?p.g:A[p.id]}).length;return s})}
function openAlbum(t){
if(t!==undefined&&t!==true)albT=t;var S=albSecs(),A=getAlbum(),n=0,m=0;S.forEach(function(s){n+=s[2];m+=s[1].length});
var o=$('alb');if(!o){o=document.createElement('div');o.id='alb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','추억 앨범');document.body.appendChild(o)}
o.innerHTML='<div class="albw"><div class="eh"><button class="bk" onclick="closeAlbum()" aria-label="닫기">✕</button><div class="col"><span><b>추억 앨범</b> '+n+' / '+m+'장</span><i><u style="width:'+n/m*100+'%"></u></i></div></div><div class="albt">'+S.map(function(s,i){return '<button class="'+(i===albT?'on':'')+'" aria-pressed="'+(i===albT)+'" onclick="sfx(\'tap\');openAlbum('+i+')"><b>'+s[0]+'</b><small>'+s[2]+'/'+s[1].length+'</small></button>'}).join('')+'</div><div class="albg">'+
S[albT][1].slice().sort(function(a,b){if(albT!==2)return 0;return (A[b.id]?1:0)-(A[a.id]?1:0)}).map(function(p){
if(p.end)return p.g?'<button class="pola cel" onclick="albEnd(\''+p.end.k+'\')"><span class="ph-i st">'+artImg('ending/'+p.end.k)+'</span><b>'+esc(p.end.n)+'</b></button>':'<div class="pola cel emp"><span class="ph-i">?</span><b>'+p.h+'</b></div>';
var d=A[p.id];return d?'<button class="pola cel" onclick="albView(\''+p.id+'\')">'+photoPic(d)+'<b>'+esc(d.t)+'</b>'+(d.stars!==undefined?starRow(d.stars,18):'<small>'+esc(d.nm)+' · '+d.w+'</small>')+'</button>':'<div class="pola cel emp"><span class="ph-i">?</span><b>'+p.h+'</b></div>'}).join('')+'</div></div>'}
function closeAlbum(){var o=$('alb');if(o)o.remove();sfx('tap')}
function albView(id){var d=getAlbum()[id];sfx('tap');showPhoto(d,0);$('photo').classList.add('view');$('photo').querySelector('button').textContent='닫기'}
function albEnd(k){var e=endingOf(k);sfx('tap');showModal('<h2 id="modal-title">'+esc(e.n)+'</h2>'+artImg('ending/'+k,'codex-thumb')+'<p>'+esc(fmt({nm:'주인공',dream:'hum',goal:1,fin:null},e.p[0]))+'</p><button class="btn main" onclick="closeModal()">닫기</button>')}
/* ---------- 엔딩 상영회 ---------- */
function reelPick(){var P=(st.ph||[]).slice(),A=P.filter(function(p){return p.k!=='story'}),B=P.filter(function(p){return p.k==='story'&&/^e_[eam]\d/.test(p.id)}),n=Math.max(0,16-A.length);B=B.filter(function(p,i){return i%Math.max(1,Math.ceil(B.length/Math.max(1,n)))===0});var K=A.concat(B);return P.filter(function(p){return K.indexOf(p)>=0})}
function openReel(after){
var P=reelPick(),i=-1,tm;if(!P.length){if(after)after();return}
var o=document.createElement('div');o.id='reel';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');document.body.appendChild(o);
var end=function(){clearTimeout(tm);o.remove();if(after)after()};
var next=function(){clearTimeout(tm);i++;if(i>=P.length){end();return}var d=P[i];
o.innerHTML='<div class="rh"><b>'+esc(st.nm)+'의 추억</b><button onclick="void 0" class="rs">건너뛰기</button></div><div class="rb"><div class="pola xl tl'+(i%4)+'">'+photoPic(d)+'<b>'+esc(d.t)+'</b><small>'+d.w+'</small>'+(d.stars!==undefined?starRow(d.stars,24):'')+'</div><p>'+esc(d.c||'')+'</p></div><div class="rf"><span class="rd">'+P.map(function(x,j){return '<u class="'+(j<=i?'on':'')+'"></u>'}).join('')+'</span><button class="btn main rn2">'+(i===P.length-1?'결과 보러 가기':'다음')+'</button></div>';
o.querySelector('.rs').onclick=function(){sfx('tap');end()};o.querySelector('.rn2').onclick=function(){sfx('tap');next()};if(!still&&i<P.length-1)tm=setTimeout(next,4200);sfx('up')};
next()}
