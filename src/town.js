/* ===== 마을: 걷기 · 만나기 · 들어가기 ===== */
var PLACES=[
{k:'school',n:'학교',x:250,y:160,tx:250,ty:8,t:'s'},
{k:'lib',n:'도서관',x:426,y:141,tx:426,ty:34,t:'s'},
{k:'field',n:'운동장',x:370,y:266,tx:370,ty:178,t:'f'},
{k:'snack',n:'분식집',x:133,y:180,tx:111,ty:84,t:'f'},
{k:'park',n:'놀이터',x:204,y:419,tx:172,ty:350,t:'f'},
{k:'fest',n:'행사장',x:184,y:280,tx:184,ty:208,t:'e'},
{k:'home',n:'우리 집',x:68,y:499,tx:68,ty:396,t:'f'},
{k:'acad',n:'학원',x:422,y:474,tx:422,ty:350,t:'f'}];
var NSPOT=[[152,296],[318,296],[92,294],[440,290],[250,232],[250,356],[250,424],[136,236],[180,500],[330,474],[250,530],[240,330]];
var EWHO={a1:'sky',a3:'sky',a6:'sky',m1:'sky',m4:'sky',e3:'sky',a7:'teacher',a2:'teacher',a5:'teacher',a8:'teacher',m2:'teacher',m5:'teacher',e4:'teacher',e5:'teacher',e7:'teacher',e8:'teacher',e1:'fa',e10:'fb',e9:'fa',e2:'mom',e6:'mom',m3:'mom',e11:'dad',a4:'dad',
r_teacher:'teacher',r_univ:'teacher',r_quiz:'teacher',r_exam1:'teacher',r_mock:'teacher',r_read:'teacher',r_english:'teacher',r_volun:'teacher',r_mom:'mom',r_phone:'mom',r_game:'dad',r_lost:'fa',r_sick:'mom',r_eye:'mom',r_snack:'fb',r_birth:'fa',r_sports:'sky',r_fight:'fb',r_bully:'fb',r_cheer:'fa',r_rain:'fa',r_hobby:'fb',r_trip:'fa',r_allnight:'fb'};
var WHON={sky:'하늘이',teacher:'선생님',mom:'엄마',dad:'아빠',fa:'지우',fb:'도윤'};
var TALK={
fa:['학교 앞 분식집 떡볶이, 진짜 맛있어!','친구랑 친해지면 문제 풀 때 힌트를 얻을 수 있대.','마을에 반짝이는 별사탕이 떨어져 있어. 찾아봐!'],
fb:['스트레스가 60이 넘으면 맞혀도 점수가 조금만 올라.','놀이터에서 놀면 마음이 튼튼해져.','체력이 40을 넘으면 공부해도 덜 지친대.'],
sky:['이번 학기 성적표, 내가 이길걸? 헤헤.','너 요즘 열심히 하더라. 나도 질 수 없지!','우리 끝까지 같이 가자!'],
teacher:['마음이 튼튼하면 틀려도 한 번 더 도전할 수 있단다.','네가 가고 싶은 계열의 과목을 먼저 챙겨 보렴.','쉬는 것도 실력이란다.']};
var W={x:250,y:300,d:'d',f:0,ft:0,path:null,goal:null,near:null,jx:0,jy:0,keys:{},objs:null,blk:null,q:-1,lv:-1,parts:[],amb:[],t:0,on:false,camx:0,camy:0,S:2,msg:null};
function tr2(){return W}
function heroSpec(){
var L=stageLook(),f=st.g==='f',lv=Math.min(2,st.lv),h=L.hair,sk=mmc('skin',L.skin),c=L.color?mmc('color',L.color):null;
return {hair:mmc('hairColor',L.hairColor),style:h==='short'?'short':h,skin:sk,lv:lv,uni:lv,skirt:f,
top:c||[f?'#FFB3C8':'#8FC3EE',f?'#FFF4DC':'#FFF4DC',f?'#6B7FC0':'#5B6FB0'][lv],bot:[f?'#8C7BC8':'#5B74B8',f?'#7D8FD0':'#5C6FA8',f?'#8794CC':'#4B5688'][lv],
tie:f?'#F0708F':'#4C7FD0',bag:lv===0?'#FFD25E':lv===1?'#E78F6B':'#7A6AA8',ribbon:f&&lv===0?'#FF7A9E':0,shoe:f?'#D9607F':'#6A5A88',glasses:L.glasses!=='none'}}
function npcSpec(w){
var lv=Math.min(2,st.lv);
if(w==='teacher')return {hair:'#6B4B58',style:'bob',skin:'#FFE2CC',lv:3,uni:0,skirt:1,top:'#A6DEC4',bot:'#7C6BA8',shoe:'#8C5A6A',glasses:1};
if(w==='mom')return {hair:'#8A4F3C',style:'bun',skin:'#FFE2CC',lv:3,uni:0,skirt:1,top:'#FFC08F',bot:'#E58A9C',shoe:'#A8607A',apron:1};
if(w==='mus')return {hair:'#5A3A6B',style:'long',skin:'#FFE2CC',lv:3,uni:0,skirt:1,top:'#FFE08A',bot:'#7FA8D8',shoe:'#8C5A6A'};
if(w==='dad')return {hair:'#4A3B48',style:'short',skin:'#F6CBA6',lv:3,uni:0,top:'#9DB9E8',bot:'#6B6A8C',shoe:'#5A4A58'};
if(w==='sky')return {hair:'#F0A94E',style:'spiky',skin:'#FFE2CC',lv:lv,uni:lv,top:['#8EDBB4','#FFF4DC','#5B6FB0'][lv],bot:['#E88A5C','#5C6FA8','#4B5688'][lv],tie:'#3FAE76',bag:'#FF8F6B',shoe:'#C9604A'};
if(w==='fa')return {hair:'#3F3548',style:'twin',skin:'#FFE2CC',lv:lv,uni:lv,skirt:1,top:['#FFE08A','#FFF4DC','#6B7FC0'][lv],bot:['#F08FA8','#7D8FD0','#8794CC'][lv],tie:'#F0708F',shoe:'#8C6AB0'};
return {hair:'#7A4A34',style:'short',skin:'#F0C09A',lv:lv,uni:lv,top:['#C7A8F0','#FFF4DC','#5B6FB0'][lv],bot:['#5FA39A','#5C6FA8','#4B5688'][lv],tie:'#4C7FD0',bag:'#7FB6EA',shoe:'#5A6A8A'}}
/* ---------- 배치와 충돌 ---------- */
function buildObjs(q,lv){
var o=[],add=function(c,x,y,b,bw,bh){o.push({c:c,x:x-Math.round(c.width/2),y:y-c.height,b:y,bk:b?[x-bw/2,y-bh,bw,bh]:null})};
add(bldA('school',q,lv),250,152,1,168,50);add(bldA('lib',q),426,134,1,106,44);add(bldA('snack',q),111,172,1,86,44);add(bldA('home',q),68,491,1,96,46);add(bldA('acad',q),422,466,1,84,50);
[[24,96],[18,166],[36,232],[60,70],[166,70],[352,82],[482,172],[486,250],[30,346],[84,352],[190,482],[300,352],[356,350],[484,352],[486,440],[28,566],[86,580],[150,566],[196,590],[312,548],[372,574],[438,556],[484,592],[16,430]].forEach(function(t,i){add(i%5===3?pineA(q):treeA(q,i%3),t[0],t[1],1,14,8)});
[[150,150],[206,340],[288,338],[14,300],[482,310],[140,470],[290,452],[360,458],[300,520],[200,540],[130,330],[470,480],[40,268],[330,160]].forEach(function(t){if(t[0]===330)return;add(bushA(q),t[0],t[1],1,20,7)});
[[218,266],[284,266],[222,452],[280,510],[60,318],[398,318]].forEach(function(t){add(lampA(),t[0],t[1],1,6,5);o[o.length-1].lamp=1});
add(benchA(),318,434,1,28,7);add(benchA(),200,326,1,28,7);
add(slideA(),146,414,1,46,10);add(swingA(),194,384,1,46,8);add(goalA(),318,232,1,40,6);
decor(q,add,o);
return o}
function layout(){
var o=buildObjs(st.q,st.lv);
W.objs=o;
var gw=Math.ceil(TW/8),gh=Math.ceil(TH_/8),g=new Uint8Array(gw*gh),i,j;
var blk=function(x,y,w,h){for(j=Math.floor(y/8);j<=Math.floor((y+h-1)/8);j++)for(i=Math.floor(x/8);i<=Math.floor((x+w-1)/8);i++)if(i>=0&&j>=0&&i<gw&&j<gh)g[j*gw+i]=1};
o.forEach(function(t){if(t.bk)blk.apply(null,t.bk)});
for(j=0;j<gh;j++)for(i=0;i<gw;i++){var x=i*8+4,y=j*8+4;if(Math.pow((x-318)/36,2)+Math.pow((y-393)/24,2)<1)g[j*gw+i]=1;if(i<1||j<9||i>=gw-1||j>=gh-1)g[j*gw+i]=1}
PLACES.forEach(function(p){g[Math.floor(p.y/8)*gw+Math.floor(p.x/8)]=0});
W.blk=g;W.gw=gw;W.gh=gh}
function solid(x,y){var i=Math.floor(x/8),j=Math.floor(y/8);return i<0||j<0||i>=W.gw||j>=W.gh||W.blk[j*W.gw+i]===1}
function blocked(x,y){return solid(x-3.3,y-2)||solid(x+3.3,y-2)||solid(x-3.3,y+2)||solid(x+3.3,y+2)}
function roomy(x,y){return !blocked(x,y)&&!blocked(x-1.5,y)&&!blocked(x+1.5,y)&&!blocked(x,y-1.5)&&!blocked(x,y+1.5)}
function findPath(tx,ty,rough){
var gw=W.gw,gh=W.gh,s=Math.floor(W.y/8)*gw+Math.floor(W.x/8),n=gw*gh,ok=function(c){var x=(c%gw)*8+4,y=Math.floor(c/gw)*8+4;return !blocked(x,y)};
var g=Math.floor(clamp(ty,0,TH_-1)/8)*gw+Math.floor(clamp(tx,0,TW-1)/8),prev=new Int32Array(n).fill(-1),qu=[s],h=0,best=s,bd=1e9;prev[s]=s;
while(h<qu.length){var c=qu[h++],cx=c%gw,cy=Math.floor(c/gw),d=Math.pow(cx-g%gw,2)+Math.pow(cy-Math.floor(g/gw),2);if(d<bd){bd=d;best=c}if(c===g)break;
[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(v){var x=cx+v[0],y=cy+v[1],k=y*gw+x;if(x<0||y<0||x>=gw||y>=gh||prev[k]>=0||!ok(k))return;prev[k]=c;qu.push(k)})}
var p=[],k=best;while(k!==s){p.unshift([(k%gw)*8+4,Math.floor(k/gw)*8+4]);k=prev[k]}
if(rough){p.unshift([(s%gw)*8+4,Math.floor(s/gw)*8+4]);return p}
/* 직선으로 갈 수 있으면 길을 펴요 */
var out=[],cur=[W.x,W.y],i=0;while(i<p.length){var j=p.length-1;for(;j>i;j--){var L=Math.hypot(p[j][0]-cur[0],p[j][1]-cur[1]),good=true;for(var t=3;t<=L;t+=2)if(!roomy(cur[0]+(p[j][0]-cur[0])*t/L,cur[1]+(p[j][1]-cur[1])*t/L)){good=false;break}if(good)break}out.push(p[j]);cur=p[j];i=j+1}
return out}
/* ---------- 사람들 ---------- */
function setupSem(){
var used={},R=rng(97+st.lv*1000+st.sm*131+st.turn*0+(st.nm.charCodeAt(0)||1)),pos=function(){var i,t=0;do{i=Math.floor(R()*NSPOT.length);t++}while(used[i]&&t<60);used[i]=1;return NSPOT[i]};
W.npc=(st.npcs||[]).filter(function(n){return !n.last}).map(function(n){var p=pos();return {ev:n,w:EWHO[n.id]||'fa',x:p[0],y:p[1],d:'d'}});
['fa','fb','sky','teacher'].forEach(function(w,i){if(W.npc.some(function(n){return n.w===w}))return;var p=pos();W.npc.push({w:w,x:p[0],y:p[1],hx:p[0],hy:p[1],d:'d',amb:1,wt:R()*3,f:0})});
W.cd=[];for(var t=0;t<400&&W.cd.length<5;t++){var x=30+R()*(TW-60),y=190+R()*(TH_-230);if(blocked(x,y)||blocked(x,y-6)||W.cd.some(function(c){return Math.hypot(c.x-x,c.y-y)<80})||PLACES.some(function(p){return Math.hypot(p.x-x,p.y-y)<26})||W.npc.some(function(p){return Math.hypot(p.x-x,p.y-y)<26}))continue;W.cd.push({x:Math.round(x),y:Math.round(y),i:W.cd.length})}
W.semKey=st.lv*10+st.sm;W.near=null;W.path=null;W.goal=null}
function townOn(){
var first=W.semKey!==st.lv*10+st.sm||W.who!==st.nm+st.gr+st.g;
if(W.q!==st.q||W.lv!==st.lv||!W.objs){W.q=st.q;W.lv=st.lv;layout();W.parts=[]}
if(first){W.who=st.nm+st.gr+st.g;setupSem();
if(st.tx){W.x=st.tx;W.y=st.ty}else{W.x=68;W.y=506;W.d='d'}
W.camx=0;W.snap=1;W.spx=null}
W.npc.forEach(function(n){if(n.ev)n.gone=(st.npcs.filter(function(m){return m.id===n.ev.id})[0]||{}).dn});
W.jx=W.jy=0;W.keys={};if(!W.on){W.on=true;W.last=performance.now();requestAnimationFrame(townLoop)}
sizeTown();townHud();if(first){W.msg={t:0,s:LVN[st.lv]+' '+SEA[st.sm]+' 학기',h:st.lv===0&&st.sm<2?['스틱으로 걷거나, 가고 싶은 곳을 눌러요','머리 위 ! 친구에게 말을 걸어 봐요'][st.sm]:festName(st.q,st.lv)+josa(festName(st.q,st.lv),'이')+' 열렸어요!'}}}
function townOff(){W.on=false;if(W.fest)leaveFest();W.path=null;closeSheet(1)}
function sizeTown(){
var c=$('tcv');if(!c)return;var fr=document.querySelector('.frame'),w=fr.clientWidth,dpr=Math.min(3,window.devicePixelRatio||1);
var sw=$('statwin').offsetHeight,h=Math.round(clamp(window.innerHeight-fr.offsetTop-sw-40,270,w*1.36));
$('town').style.height=h+'px';
W.S=Math.max(1,Math.round(w*dpr/232));c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px';W.dpr=dpr;W.vw=c.width/W.S;W.vh=c.height/W.S}
window.addEventListener('resize',function(){if(W.on)sizeTown()});
function townLoop(now){
if(!W.on)return;var dt=Math.min(0.05,(now-W.last)/1000);W.last=now;W.t+=dt;
if(!$('modal').classList.contains('on')&&!$('mg')&&!W.sheet)stepTown(dt);
drawTown();requestAnimationFrame(townLoop)}
function stepTown(dt){
var k=W.keys,vx=W.jx+(k.r?1:0)-(k.l?1:0),vy=W.jy+(k.d?1:0)-(k.u?1:0),m=Math.hypot(vx,vy),sp=W.fest?(W.fest.stun>0?30:W.fest.k==='treasure'?118:96):86;
if(m>0.18){W.path=null;W.goal=null;if(m>1){vx/=m;vy/=m}}
else if(W.path&&W.path.length){var p=W.path[0],dx=p[0]-W.x,dy=p[1]-W.y,L=Math.hypot(dx,dy);if(L<.6){W.path.shift();vx=vy=0;if(!W.path.length){W.path=null;W.arr=1}}else{var kk=Math.min(1,L/(sp*dt||1));vx=dx/L*kk;vy=dy/L*kk;
/* 모서리에 걸리면 칸을 따라 다시 찾아가요 */
if(W.pp!==p){W.pp=p;W.pl=L;W.pt=0}else{W.pt+=dt;if(W.pt>.35){if(W.pl-L<4){var e=W.path[W.path.length-1];if(W.rgh===e){W.path=null;W.goal=null;W.rgh=null}else{W.path=findPath(e[0],e[1],1);W.rgh=W.path[W.path.length-1]}}W.pl=L;W.pt=0}}}m=1}
else{vx=vy=0;m=0}
if(vx||vy){var nx=W.x+vx*sp*dt,ny=W.y+vy*sp*dt,mv=0;
if(!blocked(nx,W.y)||blocked(W.x,W.y)){W.x=clamp(nx,8,TW-8);mv=1}if(!blocked(W.x,ny)||blocked(W.x,W.y)){W.y=clamp(ny,76,TH_-8);mv=1}
if(Math.abs(vx)>Math.abs(vy)*1.1)W.d=vx<0?'l':'r';else W.d=vy<0?'u':'d';
W.ft+=dt*8;W.f=Math.floor(W.ft)%4;}
else{W.f=0;W.ft=0}
if(W.fest){stepFest(dt);return}
stepSp(dt);
/* 산책하는 친구들 */
W.npc.forEach(function(n){if(!n.amb)return;var near=Math.hypot(n.x-W.x,n.y-W.y)<26;if(near){n.d=Math.abs(W.x-n.x)>Math.abs(W.y-n.y)?(W.x<n.x?'l':'r'):(W.y<n.y?'u':'d');n.f=0;return}
n.wt-=dt;if(n.wt<=0){if(n.v){n.v=null;n.wt=1.5+Math.random()*3}else{var a=[[1,0,'r'],[-1,0,'l'],[0,1,'d'],[0,-1,'u']][Math.floor(Math.random()*4)];if(Math.hypot(n.x+a[0]*20-n.hx,n.y+a[1]*20-n.hy)<34){n.v=a;n.d=a[2]}n.wt=.8+Math.random()}}
if(n.v){var x=n.x+n.v[0]*22*dt,y=n.y+n.v[1]*22*dt;if(!blocked(x,y)){n.x=x;n.y=y;n.ft=(n.ft||0)+dt*5;n.f=Math.floor(n.ft)%4}else n.v=null}else n.f=0;if(n.say){n.say.t-=dt;if(n.say.t<=0)n.say=null}});
/* 별사탕 */
W.cd.forEach(function(c){if(st.cd.indexOf(c.i)<0&&Math.hypot(c.x-W.x,c.y-W.y)<13){st.cd.push(c.i);sfx('up');var d={str:-1};if(st.cd.length===5)d={str:-3,men:3};applyD(st,d);prevS=null;W.fly=W.fly||[];W.fly.push({x:c.x,y:c.y-12,t:0,s:st.cd.length===5?'별사탕 모두 찾았다! 마음 +3':'별사탕 '+st.cd.length+'/5'});statRefresh();saveGame()}});
/* 가까운 곳 */
var best=null,bd=1e9;PLACES.forEach(function(p){var d=Math.hypot(p.x-W.x,p.y-W.y);if(d<20&&d<bd){bd=d;best={p:p}}});
W.npc.forEach(function(n){if(n.gone)return;var d=Math.hypot(n.x-W.x,n.y-W.y);if(d<24&&d-6<bd){bd=d-6;best={n:n}}});
var sq=spNear();if(sq)best={s:sq};
var key=best?(best.p?best.p.k:best.s?'sp':best.n.w):'';if(key!==W.nk){W.nk=key;W.near=best;actBtn2()}else W.near=best;
if(W.arr){W.arr=0;if(W.goal&&W.near&&((W.goal.p&&W.near.p===W.goal.p)||(W.goal.n&&W.near.n===W.goal.n)))doNear();W.goal=null}
st.tx=Math.round(W.x);st.ty=Math.round(W.y)}
function actBtn2(){var b=$('tact'),n=W.near;if(!b)return;
if(W.fest){b.disabled=W.fest.k==='treasure';b.className='tact'+(b.disabled?'':' on fire');b.textContent=W.fest.k==='water'?'물총 쏘기!':'눈 던지기!';return}
if(n&&n.s){b.disabled=false;b.className='tact on';b.textContent=SPX[n.s.id].b;return}
if(n&&n.p&&n.p.k==='fest'){b.disabled=false;b.className='tact on';b.textContent='행사장 가기';return}if(!n){b.className='tact';b.textContent='';b.disabled=true;return}
b.disabled=false;b.className='tact on';b.textContent=n.p?n.p.n+' 들어가기':WHON[n.n.w]+'와(과) 이야기'.replace('와(과)',hasBatchim(WHON[n.n.w])?'과':'와')}
function doNear(){
if(W.fest){festAct();return}
var n=W.near;if(!n||W.sheet)return;
if(n.s){doSp();return}
if(n.n){var c=n.n;
if(c.ev){sfx('tap');var m=st.npcs.filter(function(q){return q.id===c.ev.id})[0];m.dn=1;openEv(st,m.id);render();return}
var L=TALK[c.w];c.say={s:L[(c.ti=((c.ti===undefined?Math.floor(Math.random()*3):c.ti)+1)%L.length)],t:3.6};sfx('tap');
if(!st.talk[c.w]){st.talk[c.w]=1;applyD(st,c.w==='teacher'?{men:1}:{fri:1});W.fly=W.fly||[];W.fly.push({x:c.x,y:c.y+14,t:0,s:c.w==='teacher'?'마음 +1':'친구 +1'});prevS=null;statRefresh();saveGame()}
return}
openPlace(n.p.k)}
function statRefresh(){$('sg').innerHTML=stat8();strBar();prevS=Object.assign({},st.s)}
/* ---------- 그리기 ---------- */
function drawTown(){
var c=$('tcv'),x=c.getContext('2d'),S=W.S,vw=W.vw,vh=W.vh,q=st.q;
var tx=clamp(W.x-vw/2,0,Math.max(0,TW-vw)),ty=clamp(W.y-22-vh/2,0,Math.max(0,TH_-vh));
if(W.snap){W.camx=tx;W.camy=ty;W.snap=0}W.camx+=(tx-W.camx)*.14;W.camy+=(ty-W.camy)*.14;
var cx=Math.round(W.camx*S)/S,cy=Math.round(W.camy*S)/S;
x.setTransform(S,0,0,S,-cx*S,-cy*S);x.imageSmoothingEnabled=false;
x.drawImage(groundA(q),0,0);
/* 물결과 오리 */
if(q!==3){x.fillStyle='#FFFFFF';for(var i=0;i<4;i++){var a=(W.t*.5+i*.25)%1;x.globalAlpha=(1-a)*.7;x.fillRect(300+i*9,386+i*5,Math.round(4+a*7),1)}x.globalAlpha=1;x.drawImage(duckA(),Math.round(312+Math.sin(W.t*.4)*12),Math.round(384+Math.sin(W.t*2)))}
var L=W.objs.map(function(o){return o});
W.cd.forEach(function(k){if(st.cd.indexOf(k.i)<0)L.push({b:k.y,cd:k})});
W.npc.forEach(function(n){if(!n.gone)L.push({b:n.y,n:n})});L.push({b:W.y,me:1});
var sh=function(px,py,w){x.fillStyle='rgba(80,50,90,.2)';x.fillRect(px-w,py-2,w*2,3);x.fillRect(px-w+2,py-3,w*2-4,5)};
festObjs(L,sh,x);spObjs(L,sh,x);
L.sort(function(a,b){return a.b-b.b});
L.forEach(function(o){
if(o.fn){o.fn();return}
if(o.c){if(o.bk&&o.c.width<50)sh(o.x+o.c.width/2,o.b-1,Math.min(16,o.c.width*.34));
var hid=o.b>W.y&&W.x>o.x+4&&W.x<o.x+o.c.width-4&&W.y>o.y+20&&o.c.width<120;if(hid)x.globalAlpha=.55;x.drawImage(o.c,o.x,o.y);x.globalAlpha=1}
else if(o.cd){var by=Math.round(Math.sin(W.t*3+o.cd.i)*2);sh(o.cd.x,o.cd.y,4);x.drawImage(candyA(),o.cd.x-7,o.cd.y-14+by);if(Math.floor(W.t*3+o.cd.i)%4===0){x.fillStyle='#FFFFFF';x.fillRect(o.cd.x+4,o.cd.y-14+by,1,3);x.fillRect(o.cd.x+3,o.cd.y-13+by,3,1)}}
else{var me=o.me,n=o.n;if(!me&&n.hit>0&&W.fest&&W.fest.k==='snow'){x.save();x.translate(Math.round(n.x),Math.round(n.y)-6);x.rotate(1.57);x.drawImage(person(npcSpec(n.w),'d',0),-16,-30);x.restore();return}
if(me&&W.fest&&W.fest.stun>0&&Math.floor(W.t*12)%2)return;
var px=Math.round(me?W.x:n.x),py=Math.round(me?W.y:n.y);sh(px,py,8);
var idle=!me&&!n.v?Math.floor(W.t*1.6+px)%2:0;
x.drawImage(person(me?heroSpec():npcSpec(n.w),me?W.d:n.d,me?W.f:(n.f||0)),px-16,py-52-idle)}});
festOver(x);spOver(x);
/* 저녁 */
var used=st.slS+st.slF,sk=[0,0,.05,.12,.2,.34][Math.min(5,used)];
if(sk){x.setTransform(1,0,0,1,0,0);x.fillStyle=used>=5?'rgba(74,60,140,'+sk+')':'rgba(255,140,90,'+sk+')';x.fillRect(0,0,c.width,c.height);x.setTransform(S,0,0,S,-cx*S,-cy*S);
if(used>=4)W.objs.forEach(function(o){if(o.lamp){var g=x.createRadialGradient(o.x+7,o.y+8,2,o.x+7,o.y+8,34);g.addColorStop(0,'rgba(255,240,170,.75)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(o.x-30,o.y-28,74,74)}})}
if(W.spx&&!W.fest&&(W.spx.id==='rain'||W.spx.id==='meteor')){x.setTransform(1,0,0,1,0,0);weather(x,W.spx.id,c.width,c.height,still?.4:W.t,S)}
/* 계절 입자 */
x.setTransform(S,0,0,S,0,0);
if(!still){while(W.parts.length<(q===1?8:22))W.parts.push({x:Math.random()*vw,y:Math.random()*vh,v:8+Math.random()*12,p:Math.random()*6});
W.parts.forEach(function(p){p.y+=p.v*.017;p.x+=Math.sin(W.t+p.p)*.18+(q===2?-.12:.05);if(p.y>vh+4){p.y=-4;p.x=Math.random()*vw}x.fillStyle=[['#FFB7CC','#FFD9E5'],['#FFF7B8','#FFFFFF'],['#E58B48','#F6C15C'],['#FFFFFF','#EAF3FF']][q][p.p>3?1:0];
var a=Math.round(p.x),b=Math.round(p.y);if(q===3){x.fillRect(a,b,2,2)}else if(q===1){x.globalAlpha=.4+.4*Math.sin(W.t*2+p.p);x.fillRect(a,b,1,1);x.globalAlpha=1}else{x.fillRect(a,b,3,1);x.fillRect(a+1,b+1,2,1)}})}
/* 글자는 선명하게 따로 */
x.setTransform(1,0,0,1,0,0);var D=W.dpr,to=function(a,b){return [(a-cx)*S,(b-cy)*S]};
x.textAlign='center';x.textBaseline='middle';
var pill=function(s,a,b,bg,fg,sz,al){x.font=(sz||13)*D+"px Jua, 'Malgun Gothic', sans-serif";var w=x.measureText(s).width+16*D,h=(sz||13)*1.75*D;a=clamp(a,w/2+4*D,c.width-w/2-4*D);x.globalAlpha=al||1;x.fillStyle='rgba(90,50,90,.18)';rr(x,a-w/2,b-h/2+2*D,w,h,h/2);x.fillStyle=bg;rr(x,a-w/2,b-h/2,w,h,h/2);x.fillStyle=fg;x.fillText(s,a,b+1*D);x.globalAlpha=1};
var cs=st.slS<STUDY_N,cf=st.slF<FREE_N;
if(!W.fest)PLACES.forEach(function(p){var t=to(p.tx,p.ty),b=Math.sin(W.t*2+p.x)*2*D,ok=p.t==='s'?cs:cf;if(p.k==='home')ok=true;if(p.k==='fest'){ok=st.fs===null||st.fs===undefined;if(ok){pill(festName(st.q,st.lv),t[0],t[1]+b,'#FFC52E','#5A3A10',14);return}}if(t[0]<-34*D||t[0]>c.width+34*D||t[1]<-30*D||t[1]>c.height+20*D)return;
pill(p.n,t[0],Math.max(t[1]+b,p.k==='school'&&W.camy<30?54*D:t[1]+b),ok?(p.t==='s'?'#5B8DEF':'#FF7AA2'):'#B9AEC2','#FFFFFF',13,ok?1:.75)});
W.npc.forEach(function(n){if(n.gone)return;var h=n.ev?58:0,t=to(n.x,n.y-(n.say?64:56));
if(n.ev){var b=Math.abs(Math.sin(W.t*4))*5*D;x.fillStyle='#FFFFFF';x.beginPath();x.arc(t[0],t[1]-8*D-b,11*D,0,7);x.fill();x.fillStyle='#FF5C86';x.beginPath();x.arc(t[0],t[1]-8*D-b,9*D,0,7);x.fill();x.fillStyle='#FFFFFF';x.font=16*D+'px Jua, sans-serif';x.fillText('!',t[0],t[1]-7*D-b)}
if(n.say)bubble(x,n.say.s,t[0],t[1],D,c.width)});
(W.fly||[]).forEach(function(f){f.t+=.017;var t=to(f.x,f.y-f.t*22);pill(f.s,t[0],t[1],'#FFF3B8','#8A5A10',12,clamp(2-f.t,0.01,1))});W.fly=(W.fly||[]).filter(function(f){return f.t<1.9});
/* 화면 밖 ! 안내 화살표 */
W.npc.forEach(function(n){if(!n.ev||n.gone)return;var t=to(n.x,n.y-26);if(t[0]>0&&t[0]<c.width&&t[1]>0&&t[1]<c.height)return;var a=Math.atan2(t[1]-c.height/2,t[0]-c.width/2),X=clamp(t[0],22*D,c.width-22*D),Y=clamp(t[1],62*D,c.height-22*D);
x.save();x.translate(X,Y);x.fillStyle='#FF5C86';x.beginPath();x.arc(0,0,12*D,0,7);x.fill();x.save();x.rotate(a);x.beginPath();x.moveTo(20*D,0);x.lineTo(10*D,-7*D);x.lineTo(10*D,7*D);x.fill();x.restore();x.fillStyle='#FFFFFF';x.font=15*D+'px Jua, sans-serif';x.fillText('!',0,D);x.restore()});
var sg=W.fest?null:spGoal();if(sg){t=to(sg[0],sg[1]);var ax=t[0]>10*D&&t[0]<c.width-10*D&&t[1]>40*D&&t[1]<c.height-10*D,bx=Math.abs(Math.sin(W.t*4))*5*D,X2=ax?t[0]:clamp(t[0],24*D,c.width-24*D),Y2=ax?t[1]-bx:clamp(t[1],64*D,c.height-24*D);if(!ax){x.save();x.translate(X2,Y2);x.rotate(Math.atan2(t[1]-Y2,t[0]-X2));x.fillStyle='#FFB91F';x.beginPath();x.moveTo(21*D,0);x.lineTo(9*D,-8*D);x.lineTo(9*D,8*D);x.fill();x.restore()}x.fillStyle='#FFFFFF';x.beginPath();x.arc(X2,Y2,12*D,0,7);x.fill();x.fillStyle='#FFB91F';x.beginPath();x.arc(X2,Y2,10*D,0,7);x.fill();x.fillStyle='#5A3A10';x.font=16*D+'px Jua, sans-serif';x.fillText(st.sp.s||W.spx.n?'♥':'?',X2,Y2+D)}
if(W.fest&&W.fest.cd>0){x.font=(W.fest.cd>1?86:58)*D+'px Jua, sans-serif';x.lineJoin='round';x.lineWidth=12*D;x.strokeStyle='#FFFFFF';x.fillStyle='#FF5F8F';var cs=W.fest.cd>1?String(Math.min(3,Math.floor(W.fest.cd))):'시작!';x.strokeText(cs,c.width/2,c.height*.32);x.fillText(cs,c.width/2,c.height*.32)}
if(W.msg&&!W.fest){W.msg.t+=.017;var end=W.msg.h?4:1.9,al=W.msg.t<.3?W.msg.t/.3:W.msg.t>end?Math.max(.01,1-(W.msg.t-end)/.5):1;if(W.msg.h)pill(W.msg.h,c.width/2,c.height*.36+42*D,'#5B3F66','#FFFFFF',14,al);pill(W.msg.s,c.width/2,c.height*.36,'#FFFFFF','#5B3F66',26,al);if(W.msg.t>end+.5)W.msg=null}}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.fill()}
function bubble(x,s,a,b,D,cw){
x.font=13*D+"px 'Gowun Dodum','Malgun Gothic',sans-serif";var ln=[],cur='';s.split(' ').forEach(function(w){if(x.measureText(cur+' '+w).width>190*D&&cur){ln.push(cur);cur=w}else cur=cur?cur+' '+w:w});ln.push(cur);
var w=Math.max.apply(null,ln.map(function(l){return x.measureText(l).width}))+22*D,h=ln.length*19*D+12*D,X=clamp(a,w/2+5*D,cw-w/2-5*D),Y=b-h;
x.fillStyle='rgba(90,50,90,.2)';rr(x,X-w/2,Y+2*D,w,h,12*D);x.fillStyle='#FFFFFF';rr(x,X-w/2,Y,w,h,12*D);x.beginPath();x.moveTo(a-6*D,Y+h-1);x.lineTo(a+6*D,Y+h-1);x.lineTo(a,Y+h+8*D);x.fill();x.fillStyle='#4A3048';ln.forEach(function(l,i){x.fillText(l,X,Y+15*D+i*19*D)})}
/* ---------- 조작 ---------- */
function townInput(){
var c=$('tcv'),J=$('joy'),K=$('joyk'),jid=null;
var tap=function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W.dpr/W.S+W.camx,y=(e.clientY-r.top)*W.dpr/W.S+W.camy;
if(W.fest){festTap(x,y);return}
var g=null;W.npc.forEach(function(n){if(!n.gone&&Math.abs(n.x-x)<16&&y<n.y+8&&y>n.y-66)g={n:n}});
if(!g)PLACES.forEach(function(p){var o={school:[162,20,176,140],lib:[368,30,116,108],field:[272,176,196,84],snack:[62,78,98,96],park:[116,352,108,80],home:[14,386,108,108],acad:[376,344,92,124],fest:[158,212,54,60]}[p.k];if(x>o[0]&&x<o[0]+o[2]&&y>o[1]&&y<o[1]+o[3])g={p:p}});
W.goal=g;if(g&&W.near&&((g.p&&W.near.p===g.p)||(g.n&&W.near.n===g.n))){W.goal=null;doNear();return}
if(g&&g.p){x=g.p.x;y=g.p.y}else if(g){x=g.n.x;y=g.n.y+12}
W.path=findPath(x,y);if(!W.path.length)W.path=null};
c.addEventListener('pointerdown',function(e){if(W.sheet){closeSheet();return}tap(e)});
var mv=function(e){var r=J.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/(r.width*.36),dy=(e.clientY-r.top-r.height/2)/(r.height*.36),m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}W.jx=dx;W.jy=dy;K.style.transform='translate('+dx*26+'px,'+dy*26+'px)'},
up=function(){jid=null;W.jx=W.jy=0;K.style.transform=''};
J.addEventListener('pointerdown',function(e){e.preventDefault();jid=e.pointerId;try{J.setPointerCapture(jid)}catch(x){}mv(e)});
J.addEventListener('pointermove',function(e){if(e.pointerId===jid)mv(e)});J.addEventListener('pointerup',up);J.addEventListener('pointercancel',up);
var KM={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d'};
window.addEventListener('keydown',function(e){if(!W.on||$('modal').classList.contains('on')||$('mg'))return;
if(W.sheet){if(e.key==='Escape')closeSheet();return}
if(KM[e.key]){W.keys[KM[e.key]]=1;e.preventDefault()}else if((e.key===' '||e.key==='Enter')&&(W.near||W.fest)&&(!document.activeElement||document.activeElement.tagName!=='BUTTON')){e.preventDefault();e.stopImmediatePropagation();doNear()}},true);
window.addEventListener('keyup',function(e){if(KM[e.key])W.keys[KM[e.key]]=0});
window.addEventListener('blur',function(){W.keys={}})}
/* ---------- 장소 화면 ---------- */
function slotDots(n,t){var h='';for(var i=0;i<t;i++)h+='<u class="'+(i<n?'on':'')+'"></u>';return h}
function townHud(){
$('thud').innerHTML='<span class="hs">공부 '+slotDots(st.slS,STUDY_N)+'</span><span class="hf">자유 '+slotDots(st.slF,FREE_N)+'</span>'+(st.fs===null||st.fs===undefined?'<button class="hx" onclick="goBooth()">행사<i> 가기</i></button>':'');
$('troom').innerHTML=artImg('item/storage_bed')+'<b>내 방</b>'+(newCount()?'<em>'+newCount()+'</em>':'');
var e=$('tend'),ov=semOver(st);e.style.display=ov?'block':'none';if(ov)$('tact').className='tact'}
function closeSheet(q){W.sheet=null;var s=$('sheet');if(s){s.className='sheet';s.innerHTML=''}if(!q)sfx('tap')}
function fx(d){return Object.keys(d).map(function(k){var v=d[k],g=k==='str'?v<0:v>0;return '<i class="'+(g?'g':'b')+'">'+LB[k]+' '+(v>0?'+':'')+v+'</i>'}).join('')}
function openPlace(k){
sfx('tap');W.sheet=k;W.path=null;W.jx=W.jy=0;
if(k==='fest'){$('sheet').innerHTML=festSheet();$('sheet').className='sheet on';return}
var p=PLACES.filter(function(p){return p.k===k})[0],h='<div class="shh"><b>'+p.n+'</b><button class="shx" onclick="closeSheet()" aria-label="닫기">✕</button></div>',core=CORE[st.dream]||[];
if(STUDY[k]){var T=STUDY[k],full=T.free?st.slF>=FREE_N:st.slS>=STUDY_N,s=Math.round(T.s*(st.s.sta>=40?.75:1));
h+='<p>'+{school:'선생님과 함께 문제를 풀어요.',lib:'조용해서 덜 지치지만 조금 천천히 늘어요.',acad:'자유 시간을 써서 한 문제 더! 많이 늘지만 많이 지쳐요.'}[k]+' <i class="b">스트레스 +'+s+'</i></p>';
if(full)h+='<p class="full">'+(T.free?'이번 학기 자유 시간을 다 썼어요.':'이번 학기 공부 3번을 모두 마쳤어요. 이제 자유 시간이에요!')+'</p>';
else h+='<div class="shg">'+SUBJ.map(function(b){return '<button class="btn sb" onclick="goStudy(\''+b+'\',\''+k+'\')">'+artImg('subject/'+b)+'<span><b>'+LB[b]+'</b><small>'+Math.round(st.s[b])+'점'+(core.indexOf(b)>=0?' · <em>핵심</em>':'')+'</small></span></button>'}).join('')+'</div>'}
else{var A={field:[['run','운동장 달리기','','run']],snack:[['play','친구와 떡볶이','','snack']],park:[['park','그네와 미끄럼틀','','star'],['park','친구와 카드놀이','','card']],home:[['rest','푹 쉬기','',''],['family','가족과 시간 보내기','','']]}[k],full2=st.slF>=FREE_N;
h+='<p>'+{field:'땀을 흘리면 머리가 맑아져요.',snack:'친구와 친해지면 문제 풀 때 힌트를 얻어요.',park:'마음이 튼튼하면 틀려도 한 번 더 도전해요.',home:'쉬고, 이야기하고, 방도 꾸며요.'}[k]+'</p>';
if(full2)h+='<p class="full">이번 학기 자유 시간을 다 썼어요.</p>';
else A.forEach(function(a){h+='<button class="btn sp" onclick="goFree(\''+a[0]+'\',\''+a[3]+'\')"><b>'+a[1]+(a[3]?' <em>미니게임</em>':'')+'</b><span>'+fx(ACT[a[0]].d)+'</span></button>'});
if(k==='home')h+='<button class="btn deco" onclick="closeSheet(1);toggleEdit()">'+artImg('item/storage_bed')+'<span><b>내 방 꾸미기</b><small>시간을 쓰지 않아요</small></span>'+(newCount()?'<em>새 물건 '+newCount()+'</em>':'')+'</button>'}
var s2=$('sheet');s2.innerHTML=h;s2.className='sheet on'}
function goStudy(b,k){closeSheet(1);sfx('tap');doAct(st,b,k);render()}
function goFree(a,m){closeSheet(1);sfx('tap');if(m){mgCur={k:m,ev:'',brk:0,place:a};mgOpen(m)}else{doAct(st,a);render()}}
function finishSem(f){
if(!f&&(st.fs===null||st.fs===undefined)){sfx('tap');W.sheet='end';W.path=null;$('sheet').innerHTML='<div class="shh"><b>잠깐!</b><button class="shx" onclick="closeSheet()" aria-label="닫기">✕</button></div><p>아직 <b>'+festName(st.q,st.lv)+'</b>에 가지 않았어요. 다녀오면 추억 사진이 생겨요.</p><button class="btn main" onclick="openPlace(\'fest\')">행사 구경하기</button><button class="btn ghost" onclick="closeSheet(1);finishSem(1)">그냥 학기 마치기</button>';$('sheet').className='sheet on';return}
sfx('fan');endSem(st);render()}
function hintBtn(){if(useHint(st)){sfx('up');render()}}
/* ---------- 학기 성적표 ---------- */
function mugs(sp){return '<img class="px mug" alt="" src="'+person(sp,'d',0).toDataURL()+'">'}
function panelReport(){
var r=st.rep,s0=r.s0||st.s,h='<p class="tag ev">'+LVN[r.lv]+' '+SEA[r.sm]+' 학기 성적표</p><h2 class="big">'+(r.win?'하늘이를 이겼어요!':'하늘이가 한 발 앞섰어요')+'</h2>';
h+='<div class="duel"><div class="du'+(r.win?' win':'')+'">'+mugs(heroSpec())+'<b>'+esc(st.nm)+'</b><i><u style="--w:'+r.me+'%"></u></i><strong>'+r.me+'</strong></div><div class="du rvl'+(r.win?'':' win')+'">'+mugs(npcSpec('sky'))+'<b>하늘이</b><i><u style="--w:'+r.rv+'%"></u></i><strong>'+r.rv+'</strong></div></div>';
h+='<div class="score"><span>이번 학기 문제 <b>'+r.ok+' / '+r.tot+'</b>개 정답 · 컨디션 <b>'+r.cond+'점</b></span><span>'+SUBJ.map(function(k){var d=Math.round(st.s[k]-s0[k]);return LB[k]+' <b>'+Math.round(st.s[k])+'</b>'+(d>0?' <em class="upv">▲'+d+'</em>':'')}).join(' · ')+'</span><span>하늘이와 승부: <b>'+(st.rw||0)+'승</b></span></div>';
if(r.tip.length)h+='<div class="msg">'+r.tip.map(esc).join('<br>')+'</div>';
h+='<p class="sub">시간이 흐르면 관계도 체력도 조금씩 줄어요.</p><div class="chips">'+chips(r.ch)+'</div>';
return h+'<button class="btn main" onclick="goNextSem()">'+(r.sm>=3?(r.lv>=2?'수능 결과 보기 ▶':LVN[r.lv]+' 졸업하기 ▶'):SEA[r.sm+1]+' 학기로 ▶')+'</button>'}
function goNextSem(){sfx('tap');nextSem(st);if(st.phase==='end'){openReel(render);return}render()}
