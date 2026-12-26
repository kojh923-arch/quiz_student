/* ---------- 내 방: 가구 해금 · 배치 · 미니미 옷장 ---------- */
function artImg(key, cls){
return '<img'+(cls?' class="'+cls+'"':'')+' src="'+ART[key]+'" alt="" draggable="false">';
}
var WALLC=['#FDE7EE','#E6F1FF','#FFF4D2','#E4F6E0','#EFE6FF','#FFE8D4','#ECECEC','#D6F0EE'];
var FLOORC=['#E8C79A','#D2A774','#C8B8A0','#F2E0BB','#E9B9C6','#B8D3A4'];
var WALLI=['dday_calendar','design_frame','memo_board','mini_board','mini_shelf','wall_pocket','starter_picture'];
var TURNI=['desktop_pc','laptop','sitting_chair','study_desk','swivel_chair'];
var SMALLI=['desktop_pc','laptop','keyboard_mouse','tablet_pencil','mood_lamp','mini_bookrack','pencil_sharpener','scissors_tape','memo_clip','phone_stand','headphone_stand','tumbler_rack','eraser_cleaner','power_strip_box'];
var START_POS={
storage_bed:[29,66],study_desk:[69,64],starter_rug:[49,77],starter_plant:[83,68],starter_picture:[71,35]
};
var SURFACES={study_desk:[15,17],floor_table:[12,8],drawer3:[9,19],storage_stool:[5,8]};
var ROOM_THEMES=[
['rosy','장밋빛 다락방','#F1DDD9','#D6AA83','stripe','wood'],
['leaf','민트빛 정원','#DCE9D8','#CCB58C','check','wood'],
['blue','푸른 독서실','#DCE9F5','#D7C7B3','plain','parquet'],
['peach','살구빛 작업실','#F6E4D5','#DCB89A','check','parquet']
];
var TURNS=[[0,0],[1,0],[0,1],[1,1]];
function KN(){return st.s.kor+st.s.mat+st.s.eng+st.s.sci}
function SS(k,v){return function(){return st.s[k]>=v}}
function YY(v){return function(){return st.yr>=v}}
function QQ(v){return function(){return st.qOk>=v}}
/* [id, 이름, 폭%, 기본x, 기본y, 해금 조건 설명, 조건 함수(없으면 처음부터)] */
var CAT=[
['storage_bed','수납 침대',28,25,57,'처음부터',null],
['study_desk','스터디 책상',28,74,51,'처음부터',null],
['starter_rug','타원 러그',47,49,77,'정답 2개 달성',QQ(2)],
['starter_plant','작은 화분',12,83,68,'정답 5개 달성',QQ(5)],
['starter_picture','풍경 액자',18,71,35,'초등 여름이 되면',YY(1)],
['sitting_chair','좌식 의자',20,63,67,'정답 4개 달성',function(){return st.qOk>=4}],
['floor_cushion','방석',24,34,76,'정답 8개 달성',function(){return st.qOk>=8}],
['bookcase5','5단 책장',15,89,46,'국어 25 달성',SS('kor',25)],
['desktop_pc','데스크톱',23,73,37,'수학 30 달성',SS('mat',30)],
['headphone_stand','헤드폰 거치대',16,86,66,'영어 25 달성',SS('eng',25)],
['monstera','몬스테라',19,14,67,'탐구 25 달성',SS('sci',25)],
['mini_bookrack','소형 책꽂이',20,63,41,'지식 합계 80',function(){return KN()>=80}],
['laptop','노트북',22,70,43,'지식 합계 140',function(){return KN()>=140}],
['memo_board','메모 보드',22,61,26,'정답 10개',QQ(10)],
['tablet_pencil','태블릿',21,79,45,'정답 20개',QQ(20)],
['design_frame','액자',19,76,25,'정답 35개',QQ(35)],
['pencil_sharpener','연필깎이',19,68,47,'정답 6개',QQ(6)],
['scissors_tape','가위와 테이프',20,80,40,'정답 16개',QQ(16)],
['keyboard_mouse','키보드',28,74,46,'정답 25개',QQ(25)],
['mini_shelf','미니 선반',25,40,28,'정답 45개',QQ(45)],
['mini_board','미니 보드',20,20,40,'정답 3개',QQ(3)],
['memo_clip','메모 집게',13,84,50,'정답 8개',QQ(8)],
['study_partition','독서실 가림막',23,52,62,'정답 55개',QQ(55)],
['stand_lamp','스탠드 조명',9,12,56,'초등 가을이 되면',YY(2)],
['phone_stand','폰 거치대',17,66,47,'초등 겨울이 되면',YY(3)],
['drawer3','서랍장',20,17,50,'중등에 올라가면',YY(4)],
['wall_pocket','벽걸이 포켓',17,31,30,'초등 여름이 되면',YY(1)],
['eraser_cleaner','지우개 청소기',18,86,44,'중등 여름이 되면',YY(5)],
['full_mirror','전신 거울',13,92,55,'중등 여름이 되면',YY(5)],
['clothes_hanger','옷걸이',19,10,59,'중등 가을이 되면',YY(6)],
['swivel_chair','회전 의자',18,58,70,'고등에 올라가면',YY(7)],
['dday_calendar','디데이 달력',20,15,42,'고등에 올라가면',YY(7)],
['air_purifier','공기청정기',15,50,50,'고등 여름이 되면',YY(8)],
['tumbler_rack','텀블러 건조대',24,60,52,'고등 여름이 되면',YY(8)],
['power_strip_box','멀티탭 박스',24,35,76,'고등 가을이 되면',YY(9)],
['sitting_ball','짐볼',18,35,82,'체력 40 달성',SS('sta',40)],
['mood_lamp','무드 등',16,81,35,'마음 58 달성',SS('men',58)],
['acoustic_guitar','어쿠스틱 기타',11,8,66,'마음 65 달성',SS('men',65)],
['blanket_basket','담요 수납함',22,42,58,'부모 45 달성',SS('par',45)],
['floor_table','좌식 테이블',25,48,72,'친구 45 달성',SS('fri',45)],
['storage_stool','수납 스툴',18,56,86,'친구 40 달성',SS('fri',40)],
['book_cart','북카트',21,36,45,'국어 45 달성',SS('kor',45)],
['pet_cat','고양이',10,58,80,'부모 55 달성',SS('par',55)],
['pet_hamster','햄스터',9,46,79,'친구 50 달성',SS('fri',50)],
['pet_panda','판다',11,76,82,'엔딩 「꿈꾸던 합격」…',null,'perfect'],
['pet_shiba','시바견',11,70,86,'엔딩 「합격의 기쁨」',null,'dream'],
['pet_blackcat','검은 고양이',10,40,84,'엔딩 「외로운 합격」',null,'lonely'],
['pet_turtle','거북이',11,82,78,'엔딩 「번아웃」',null,'burnout'],
['pet_chick','병아리',8,52,88,'엔딩 「재도전」',null,'second'],
['pet_penguin','펭귄',10,30,86,'엔딩 「운동 특기생」',null,'athlete'],
['pet_rabbit','토끼',10,24,80,'엔딩 「친구 부자」',null,'friends'],
['pet_dog','강아지',11,64,86,'엔딩 「가족의 힘」',null,'family']
];
CAT.forEach(function(c){c[2]=Math.round(c[2]*(WALLI.indexOf(c[0])>=0?0.68:0.8)*10)/10});
/* 옷장 잠금 */
var WEARC={
'color:lavender':['라벤더 옷','탐구 30 달성',SS('sci',30)],'color:peach':['복숭아색 옷','부모 50 달성',SS('par',50)],
'color:coral':['산호색 옷','체력 35 달성',SS('sta',35)],'color:white':['흰 옷','국어 35 달성',SS('kor',35)],
'hat:cap':['야구모자','체력 40 달성',SS('sta',40)],'hat:headphone':['헤드폰','영어 30 달성',SS('eng',30)],'hat:beanie':['털모자','중등 가을이 되면',YY(6)],
'hat:leaf':['새싹','탐구 20 달성',SS('sci',20)],'hat:wizard':['마법사 모자','수학 40 달성',SS('mat',40)],'hat:cat':['고양이 귀','친구 50 달성',SS('fri',50)],
'hat:bear':['곰돌이 귀','부모 50 달성',SS('par',50)],'hat:crown':['왕관','엔딩 「꿈꾸던 합격」',null,'perfect'],
'glasses:round':['동그란 안경','지식 합계 100',function(){return KN()>=100}],'glasses:heart':['하트 선글라스','친구 60 달성',SS('fri',60)],
'hand:book':['책','정답 5개',QQ(5)],'hand:balloon':['풍선','친구 50 달성',SS('fri',50)],
'hand:flower':['꽃','마음 55 달성',SS('men',55)],'hand:bear':['곰인형','부모 60 달성',SS('par',60)]
};
var ENDREW={perfect:['pet_panda','hat:crown'],dream:['pet_shiba'],lonely:['pet_blackcat'],burnout:['pet_turtle'],second:['pet_chick'],athlete:['pet_penguin'],friends:['pet_rabbit'],family:['pet_dog'],free:['hat:leaf'],late:['hat:beanie']};
var CI={};CAT.forEach(function(c){CI[c[0]]=c});
var R=null,toastQ=[];
function dfLook(g){return g==='f'?{skin:'light',hair:'long',hairColor:'brown',color:null,hat:'none',glasses:'none',hand:'none'}:{skin:'light',hair:'spiky',hairColor:'brown',color:null,hat:'none',glasses:'none',hand:'none'}}
function dfPut(id){
var c=CI[id],start=START_POS[id],pos=start?{x:start[0],y:start[1]}:floorOrWall(id,c[3],c[4]+(WALLI.indexOf(id)>=0?0:5),false);
return {id:id,x:pos.x,y:pos.y,flip:0,back:0};
}
function roomInit(){
var o=null;try{o=JSON.parse(localStorage.getItem('grow_room')||'null')}catch(x){}
R=o&&o.own?o:{own:{},put:[],wall:ROOM_THEMES[0][2],floor:ROOM_THEMES[0][3],look:dfLook('m'),theme:'rosy'};
if(!R.look||R.look.top!==undefined||R.look.face!==undefined||!('color' in R.look)){R.look=dfLook('m');R.custom=0}
if(!Array.isArray(R.put))R.put=[];
if(R.layout!==2){
R.put=R.put.filter(function(p){return CI[p.id]&&Number.isFinite(p.x)&&Number.isFinite(p.y)}).map(function(p){
var c=CI[p.id],base=START_POS[p.id],wall=WALLI.indexOf(p.id)>=0;
var pos=base&&p.x===c[3]&&p.y===c[4]?{x:base[0],y:base[1]}:floorOrWall(p.id,p.x,p.y+(wall?0:c[2]*.36),false);
return Object.assign({},p,pos);
});
Object.keys(START_POS).forEach(function(id){
if(!R.own[id]){R.own[id]=1;R.put.push(dfPut(id))}
});
R.avatar={x:51,y:83};R.layout=2;
}
if(!R.avatar||!Number.isFinite(R.avatar.x)||!Number.isFinite(R.avatar.y))R.avatar={x:51,y:83};
R.wallPattern=R.wallPattern||'stripe';R.floorPattern=R.floorPattern||'wood';
roomSave();
}
function freshRoom(){
/* 새 이야기는 침대와 책상만 있는 방에서 시작해요 */
R.own={storage_bed:1,study_desk:1};R.put=['storage_bed','study_desk'].map(dfPut);R.avatar={x:51,y:83};
if(!R.custom)R.look=dfLook(sel.g);
roomSave();
}
var undoQ=[],undoLast='';
function snapRoom(){return JSON.stringify({put:R.put,avatar:R.avatar,look:R.look,wall:R.wall,floor:R.floor,wallPattern:R.wallPattern,floorPattern:R.floorPattern,theme:R.theme})}
function undoRoom(){if(!undoQ.length)return;Object.assign(R,JSON.parse(undoQ.pop()));undoLast=snapRoom();selId=null;sfx('tap');try{localStorage.setItem('grow_room',JSON.stringify(R))}catch(x){}refreshRoom()}
function newCount(){return Object.keys(R.nw||{}).length}
function roomSave(){if(typeof edit!=='undefined'&&edit){var s=snapRoom();if(s!==undoLast){if(undoLast)undoQ.push(undoLast);if(undoQ.length>30)undoQ.shift();undoLast=s}}try{localStorage.setItem('grow_room',JSON.stringify(R))}catch(x){}}
function wearName(id){return WEARC[id]?WEARC[id][0]:id}
function nameOf(id){return CI[id]?CI[id][1]:wearName(id)}
function giveItem(id,msg){
if(R.own[id])return false;R.own[id]=1;
if(CI[id]){toastQ.push({i:'item/'+id,t:CI[id][1],s:'내 방에 놓을 수 있어요'});R.nw=R.nw||{};R.nw[id]=1}
else{var p=id.split(':'),g=p[0];
if(g!=='color'&&R.look[g]==='none'){R.look[g]=p[1];toastQ.push({w:1,t:WEARC[id][0],s:'새 옷을 입었어요!'})}
else toastQ.push({w:1,t:WEARC[id][0],s:'옷장에서 입어 보세요'});R.nw=R.nw||{};R.nw[id]=1}
return true}
function checkUnlocks(){
if(!R)return;var ch=false;
CAT.forEach(function(c){if(!R.own[c[0]]&&c[6]&&c[6]()){giveItem(c[0],c[5]);ch=true}});
for(var k in WEARC){var w=WEARC[k];if(!R.own[k]&&w[2]&&w[2]()){giveItem(k,w[1]);ch=true}}
if(ch)roomSave()}
function endRewards(key){
var l=ENDREW[key]||[],ch=false;
l.forEach(function(id){var m=CI[id]?CI[id][5]:WEARC[id][1];if(giveItem(id,m))ch=true});
if(ch)roomSave()}
/* 잠긴 물건 조건을 쉬운 말로 */
function easyLock(t){return String(t).replace(/^정답 (\d+)개( 달성)?$/,'문제 $1개 맞히기').replace(/^지식 합계 (\d+)$/,'네 과목 합쳐 $1점').replace(/^(국어|수학|영어|탐구|체력|마음|부모|친구) (\d+) 달성$/,'$1 $2점 되기')}
function lockText(id){return easyLock(CI[id]?CI[id][5]:WEARC[id][1])}
/* ---------- 캐릭터 ---------- */
function stageLook(){
var look=st.phase==='title'&&!R.custom?dfLook(sel.g):R.look;
return Object.assign({outfit:'school'},look);
}
var HANDP={family:'bear'};
var EMOP={rest:'💤',play:'🎶',family:'💕',run:'💨'};
function bubbleOf(){
var p=st.phase;
if(p==='quiz')return '음… 생각해 보자!';
if(p==='quizres')return st.qres.ok?'앗싸, 맞았다!':'앗, 아쉽다…';
if(p==='result'){if(st.res.roll)return st.res.roll.ok?'해냈다!':'다음엔 꼭!';var a=st.res.act;return a==='rest'?'푹 쉬니 좋다~':a==='run'?'상쾌해!':a==='play'?'신난다!':a==='family'?'가족이 최고야':''}
if(p==='end')return endingOf(st.endKey).ok?'합격이다!!':'그래도 괜찮아';
if(p==='slice'||p==='lvup')return '진급이다!';
if(p==='act'){var s=st.s;if(s.str>=75)return '너무 지쳤어…';if(s.sta<25&&st.turn%3===0)return '몸이 무거워';return ''}
return ''}
/* ---------- 방 그리기 ---------- */
function floorOrWall(id,x,y,snap){
var wall=WALLI.indexOf(id)>=0,c=CI[id];
if(wall){
var margin=c[2]*.5;
x=x<50?clamp(x,6.25+margin,50-margin):clamp(x,50+margin,93.75-margin);
var wallTop=6+Math.abs(x-50)*27/43.75;
return {x:x,y:clamp(y,wallTop+8,wallTop+27)};
}
var a=(y-42)/27,b=(x-50)/43.75;
var edge=id==='starter_rug'?.25:(c&&c[2]>20?.14:.08);
var hi=id==='starter_rug'?1-edge:.985;
var u=clamp((a+b)/2,edge,hi),v=clamp((a-b)/2,edge,hi);
if(snap){u=clamp(Math.round(u*12)/12,edge,hi);v=clamp(Math.round(v*12)/12,edge,hi)}
return {x:50+43.75*(u-v),y:42+27*(u+v)};
}
function stagePos(p){
var table=p.table&&putOf(p.table),size=table&&SURFACES[table.id];
return size?{x:table.x+p.dx,y:table.y-size[1]+p.dy,depth:table.y}:p;
}
function fitItem(p,x,y,snap){
p.table=null;
if(SMALLI.indexOf(p.id)>=0){
var space=R.put.map(function(q){
var s=SURFACES[q.id];
return s?{p:q,s:s,d:Math.hypot((x-q.x)*.8,y-q.y+s[1])}:null;
}).filter(Boolean).sort(function(a,b){return a.d-b.d})[0];
if(space&&space.d<12){
p.table=space.p.id;
p.dx=clamp(x-space.p.x,-space.s[0]*.44,space.s[0]*.44);
p.dy=clamp(y-space.p.y+space.s[1],-2.5,2.5);
return;
}}
var pos=floorOrWall(p.id,x,y,snap);
p.x=pos.x;p.y=pos.y;
}
function itemZ(p){
if(WALLI.indexOf(p.id)>=0)return 2;
if(p.id==='starter_rug')return 3;
var pos=stagePos(p);
return Math.round((pos.depth||pos.y)*8)+(pos.depth?4:0);
}
function itemSrc(p){return ART['item/'+p.id+(p.back&&TURNI.indexOf(p.id)>=0?'_back':'')]}
function placeStyle(p){
var pos=stagePos(p);
return 'left:'+pos.x+'%;top:'+pos.y+'%;z-index:'+itemZ(p)+';--turn:'+(p.flip?-1:1)+';--skew:'+(WALLI.indexOf(p.id)<0?0:pos.x<50?-26.57:26.57)+'deg';
}
function itemHTML(p,isNew){
var c=CI[p.id],layer=WALLI.indexOf(p.id)>=0?' wall-item':p.id==='starter_rug'?' rug-item':'';
var selected=edit&&selId===p.id;
return '<button type="button" class="ri'+layer+(isNew?' pin':'')+(selected?' sel':'')+'" data-id="'+p.id+'" aria-label="'+c[1]+'"'+(edit?' aria-pressed="'+selected+'"':' tabindex="-1" disabled')+' style="width:'+c[2]+'%;'+placeStyle(p)+'">'+
'<img src="'+itemSrc(p)+'" alt="" draggable="false"></button>';
}
var newPut=null;
function drawItems(){
var h='';R.put.forEach(function(p){h+=itemHTML(p,newPut===p.id)});
$('items').innerHTML=h;newPut=null}
function drawMini(){
var pose=poseOf(),L=stageLook(),g=st.phase==='title'?sel.g:st.g;
var lv=st.phase==='title'?0:Math.min(2,st.lv);
var profile=PAINTED_STUDENTS[paintedStudent(g,lv)];
var w=(28+lv*2)*708/875*profile.w/300;
if(L.hand==='none'&&HANDP[pose])L.hand=HANDP[pose];
var el=$('mm');
el.className='mmw p-'+(edit?'idle':pose)+(edit&&selId==='avatar'?' sel':'');
el.style.width=w+'%';el.style.left=R.avatar.x+'%';el.style.top=R.avatar.y+'%';el.style.zIndex=Math.round(R.avatar.y*8)+2;
el.disabled=!edit;
el.setAttribute('aria-pressed',String(edit&&selId==='avatar'));
var emo=EMOP[pose]?'<span class="emo">'+EMOP[pose]+'</span>':'',bb=edit?'':bubbleOf();
el.innerHTML='<span class="mmf"><span class="mms">'+paintedAvatar(L,g,lv,edit?'idle':pose)+'</span></span>'+emo+(bb?'<span class="bub">'+esc(bb)+'</span>':'')}
var lastAmb=-1;
function drawAmb(q){
if(q===lastAmb)return;lastAmb=q;
var sk=$('sky'),h='',i;
sk.className='sky s'+q;
for(i=0;i<3;i++)h+='<b class="cl" style="top:'+(6+i*9)+'%;width:'+(16+i*5)+'%;animation-duration:'+(70+i*28)+'s;animation-delay:-'+(i*29)+'s"></b>';
for(i=0;i<7;i++)h+='<u class="bk" style="left:'+(6+i*14)+'%;width:'+(4+i%3*3)+'px;height:'+(4+i%3*3)+'px;animation-duration:'+(16+i*3)+'s;animation-delay:-'+(i*4)+'s"></u>';
sk.innerHTML=h;
var P=['🌸','✨','🍂','❄️'][q],a='';
for(i=0;i<9;i++)a+='<i style="left:'+(4+i*11)+'%;animation-duration:'+(17+(i%4)*4)+'s;animation-delay:-'+(i*3.1)+'s">'+P+'</i>';
var am=$('amb');am.className='s'+q;am.innerHTML=a}
function drawWindow(){
var q=st.phase==='title'?0:(st.phase==='end'?1:st.q),sw=$('swin');
sw.className='swin s'+q;drawAmb(q);
if(sw.dataset.season!==String(q)){
sw.dataset.season=q;
sw.innerHTML=artImg('season/'+q);
}}
var EVM={e1:'class',a1:'newkid',a2:'stars',e2:'sun',e3:'race',e4:'cere',a3:'versus',a4:'family',a5:'class',a6:'letter',a7:'versus',a8:'letter',e5:'class',e6:'rain',e7:'talk',m1:'letter',m2:'talk',m3:'family',m4:'newkid',m5:'stars',m6:'night',e8:'talk',e9:'rain',e10:'stars',e11:'sun',fin:'night',burn:'rain'};
var EVR=[[/떡볶이|생일|파티|간식/,'family'],[/운동|피구|체육|달리|축구/,'race'],[/비 오|비가|우산/,'rain'],[/야간|야자|밤|모의|입시/,'night'],[/여행|취미|게임/,'sun'],[/봉사|독서|대회|칭찬/,'stars'],[/면담|상담|따돌림|싸움|다툼/,'talk'],[/시험|퀴즈|평가|준비물|영어/,'class']];
function motifOf(ev){var k=EVM[ev.id];if(k)return k;for(var i=0;i<EVR.length;i++)if(EVR[i][0].test(ev.title))return EVR[i][1];return 'sun'}
var EVENT_ANIM={
class:'dust',newkid:'arrival',race:'stride',sun:'petals',cere:'confetti',
letter:'letter',family:'hearts',versus:'stride',night:'stars',talk:'dust',rain:'rain',stars:'confetti'
};
function sceneMotion(kind){
var mark=kind==='hearts'?'♥':kind==='stars'||kind==='confetti'?'✦':'';
var count=kind==='rain'?20:12;
var h='<div class="event-motion motion-'+kind+'" aria-hidden="true">';
if(kind==='letter')h+='<span class="event-envelope"><i></i></span>';
if(kind==='arrival')h+='<span class="event-door-light"></span>';
if(kind==='stride')h+='<span class="event-speed"></span>';
for(var i=0;i<count;i++){
var x=(i*37+7)%101,y=(i*23+11)%87;
h+='<i class="scene-particle" style="--x:'+x+'%;--y:'+y+'%;--delay:-'+(i*.31)+'s;--dur:'+(2.8+i%4*.58)+'s;--size:'+(4+i%5*2)+'px;--tint:'+['#fff0bc','#fac0b3','#d7daaa','#eee5ff'][i%4]+'">'+mark+'</i>';
}
return h+'</div>';
}
function drawScene(){
var el=$('scene'),key='',actor='',label='',motion='',eventId='';
if(!edit){
if(st.phase==='title'){
key='cover';
actor=artImg('student/'+sel.g+'0','full-student');
}else if(st.phase==='event'&&st.evt){
var motif=motifOf(st.evt);
key='event/'+motif;eventId=st.evt.id;motion=EVENT_ANIM[motif];label=st.evt.title;
actor=paintedAvatar(stageLook(),st.g,Math.min(2,st.lv),motion==='rain'?'sad':'idle');
}else if((st.phase==='quiz'||st.phase==='quizres')&&st.qctx&&st.qctx.pl){
key='event/class';actor=paintedAvatar(stageLook(),st.g,Math.min(2,st.lv),st.phase==='quiz'?'study':(st.qres.ok?'cheer':'sad'));eventId=st.phase+(st.qres?st.qres.ok:'');
}else if(st.phase==='report'){
key='season/'+st.rep.sm;motion=st.rep.win?'confetti':'petals';eventId='rep'+st.rep.lv;actor=paintedAvatar(stageLook(),st.g,Math.min(2,st.lv),st.rep.win?'cheer':'idle');
}else if(st.phase==='lvup'){
key='ending/graduation';motion='confetti';
label=LVN[st.lv-1]+' 졸업';
actor=artImg('student/'+st.g+st.lv,'full-student');
}else if(st.phase==='end'){
key='ending/'+st.endKey;motion=endingOf(st.endKey).ok?'confetti':'dust';
}}
var sceneId=key+':'+eventId+':'+label+':'+sel.g;
if(el.dataset.k===sceneId)return;
el.dataset.k=sceneId;
el.className=key?'on'+(motion?' cinematic shot-'+motion:''):'';
el.innerHTML=key?artImg(key,'scene-art')+
(motion?sceneMotion(motion):'')+
(actor?'<div class="scene-actor">'+actor+'</div>':'')+
(label?'<div class="scene-title">'+esc(label)+'</div>':''):'';
}
var SUBJECT_ANIM={
kor:['가','글','문','책'],
mat:['+','×','÷','△'],
eng:['A','B','C','Aa'],
sci:['⚛','✦','○','✧']
};
function drawStudy(){
var el=$('studyfx');
var active=(st.phase==='quiz'||st.phase==='quizres')&&st.quiz&&!edit;
var key=active?[st.quiz.k,st.phase,st.qctx.i,st.qTot,st.turn].join(':'):'';
if(el.dataset.k===key)return;
el.dataset.k=key;
if(!active){el.className='';el.innerHTML='';return}
var subject=st.quiz.k,feedback=st.phase==='quizres',hit=feedback&&st.qres.ok;
el.className='on s-'+subject+(feedback?(hit?' study-hit':' study-miss'):' study-open');
el.style.setProperty('--card-x',R.avatar.x>=50?'25%':'75%');
el.style.setProperty('--avatar-x',R.avatar.x+'%');
el.style.setProperty('--avatar-y',R.avatar.y+'%');
var burst='';
for(var i=0;i<8;i++){
var a=i*Math.PI/4;
burst+='<i style="--dx:'+Math.round(Math.cos(a)*55)+'px;--dy:'+Math.round(Math.sin(a)*46)+'px;--delay:'+(i%3*.055)+'s">✦</i>';
}
var glyphs=SUBJECT_ANIM[subject].map(function(g,i){return '<i style="--step:'+i+'">'+g+'</i>'}).join('');
el.innerHTML='<div class="study-aura"></div><div class="study-card">'+
artImg('subject/'+subject,'study-picture')+'<div class="study-glyphs">'+glyphs+'</div></div>'+
(feedback?'<div class="study-result"><b>'+(hit?'✓':'↺')+'</b>'+(hit?burst:'')+'</div>':'');
}
function drawRoom(){
var rm=$('room');rm.style.setProperty('--wall',R.wall);rm.style.setProperty('--floor',R.floor);
rm.classList.toggle('editing',!!edit);
rm.dataset.wallPattern=R.wallPattern;
rm.dataset.floorPattern=R.floorPattern;
drawWindow();drawItems();drawMini();drawScene();drawStudy();drawTool();
var fx=$('fx');if((st.phase==='slice')||(st.phase==='lvup')||(st.phase==='end'&&endingOf(st.endKey).ok)){if(!fx.firstChild){var h='';for(var i=0;i<18;i++)h+='<i style="left:'+(i*5.5+2)+'%;animation-delay:'+((i*0.37)%3)+'s;animation-duration:'+(3+(i%4)*0.6)+'s">'+['🎉','✨','🌟','🎊'][i%4]+'</i>';fx.innerHTML=h}}else fx.innerHTML=''}
function showToast(){
var t=$('toast');if(!toastQ.length)return;
if(W.fest||W.sheet||$('photo')||$('mg')){clearTimeout(showToast.tm);showToast.tm=setTimeout(showToast,900);return}
var a=toastQ.splice(0,typeof toastQ[0]==='object'?1:2),x=a[0];
t.innerHTML=typeof x==='object'?'<span class="tp">'+(x.i?artImg(x.i):ico(x.l?'lock':'album',44))+'</span><span><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></span>'+(x.l?'':'<em>NEW</em>'):'<span><b>'+esc(a.join(' '))+'</b></span>';
t.classList.remove('on');void t.offsetWidth;t.classList.add('on');
clearTimeout(showToast.tm);showToast.tm=setTimeout(function(){t.classList.remove('on');if(toastQ.length)setTimeout(showToast,250)},2600)}
/* ---------- 꾸미기 상태 ---------- */
var edit=false,selId=null,eTab='floor',wGroup='outfit',fGroup='floor';
function putOf(id){for(var i=0;i<R.put.length;i++)if(R.put[i].id===id)return R.put[i];return null}
function togglePut(id){
if(!R.own[id])return;
var p=putOf(id);
if(!p){
p=dfPut(id);R.put.push(p);newPut=id;
if(SMALLI.indexOf(id)>=0&&putOf('study_desk')){
var desk=putOf('study_desk'),count=R.put.filter(function(q){return q.table==='study_desk'}).length;
fitItem(p,desk.x+((count%3)-1)*5,desk.y-SURFACES.study_desk[1]+Math.floor(count/3)*1.5,false);
}
}
selId=id;roomSave();refreshRoom();
}
function selItem(id){
selId=id;refreshRoom();
}
function refreshRoom(){
drawRoom();
if(!edit)return;
var panel=$('panel'),old=panel.querySelector('.tray'),offset=old&&old.dataset.t===eTab+wGroup?old.scrollTop:0;
var active=document.activeElement,control=active&&panel.contains(active)?active.getAttribute('onclick'):null;
panel.innerHTML=panelEdit();
var tray=panel.querySelector('.tray');if(tray)tray.scrollTop=offset;
if(control){
var next=Array.from(panel.querySelectorAll('button')).find(function(el){return el.getAttribute('onclick')===control});
if(next)next.focus({preventScroll:true});
}
}
function turnSel(){var p=putOf(selId);if(!p)return;
if(TURNI.indexOf(p.id)>=0){var i=0;TURNS.forEach(function(t,j){if(!!t[0]===!!p.flip&&!!t[1]===!!p.back)i=j});var n=TURNS[(i+1)%4];p.flip=n[0];p.back=n[1]}
else p.flip=p.flip?0:1;
roomSave();refreshRoom()}
function flipSel(){var p=putOf(selId);if(!p)return;p.flip=p.flip?0:1;roomSave();refreshRoom()}
function removeSel(){
var p=putOf(selId);if(!p)return;
R.put.filter(function(q){return q.table===p.id}).forEach(function(q){
var pos=stagePos(q);
q.table=null;Object.assign(q,floorOrWall(q.id,pos.x,p.y+4,false));
});
R.put=R.put.filter(function(q){return q!==p});selId=null;roomSave();refreshRoom();
}
function moveSelected(dx,dy){
var who=selId==='avatar',p=who?R.avatar:putOf(selId);
if(!p)return;
var pos=who?p:stagePos(p);
if(who)Object.assign(p,floorOrWall('avatar',pos.x+dx,pos.y+dy,false));
else fitItem(p,pos.x+dx,pos.y+dy,false);
roomSave();refreshRoom();
}
function setFGroup(key){fGroup=key;refreshRoom()}
function setTheme(key){
var theme=ROOM_THEMES.find(function(t){return t[0]===key});
if(!theme)return;
R.theme=key;R.wall=theme[2];R.floor=theme[3];R.wallPattern=theme[4];R.floorPattern=theme[5];roomSave();refreshRoom();
}
function changePattern(kind,value){R[kind+'Pattern']=value;R.theme=null;roomSave();refreshRoom()}

function toggleEdit(){
if(st.phase==='quiz'||st.phase==='quizres'){toastQ.push('문제를 푸는 중에는 방을 꾸밀 수 없어요');showToast();return}
if(st.phase==='end'&&!edit){}
edit=!edit;selId=null;undoQ=[];undoLast=edit?snapRoom():'';if(!edit){R.nw={};roomSave()}sfx('tap');render();window.scrollTo(0,0)}
function setETab(t){eTab=t;if(['floor','surface','wall','pet'].indexOf(t)>=0)fGroup=t;selId=null;sfx('tap');refreshRoom()}
function setWG(g){wGroup=g;sfx('tap');refreshRoom()}
function setWall(c){R.wall=c;R.theme=null;roomSave();refreshRoom()}
function setFloor(c){R.floor=c;R.theme=null;roomSave();refreshRoom()}
function resetRoom(){R.put=Object.keys(START_POS).filter(function(i){return R.own[i]}).map(dfPut);R.avatar={x:51,y:83};selId=null;roomSave();sfx('tap');refreshRoom()}
function wearOpt(g,k){
if(!R.custom&&st.phase==='title')R.look=dfLook(sel.g);
var id=g+':'+k;
if(WEARC[id]&&!R.own[id]){toastQ.push({l:1,t:nameOf(id),s:lockText(id)});showToast();return}
R.look[g]=k;R.custom=1;roomSave();sfx('tap');refreshRoom()}
var WGROUPS=[['outfit','옷'],['color','옷 색'],['hair','머리'],['hairColor','머리색'],['hat','모자'],['glasses','안경'],['hand','손'],['skin','피부']];
function wearCards(g){
var cur=stageLook()[g],g2=(st.phase==='title'?sel.g:st.g);
return MMO[g].map(function(o){
var id=g+':'+o[0],lk=WEARC[id]&&!R.own[id],L=stageLook();L[g]=o[0];
var on=(cur===o[0])||(g==='color'&&!cur&&((g2==='f'&&o[0]==='pink')||(g2!=='f'&&o[0]==='sky')));
var thumb=paintedAvatar(L,g2,st.phase==='title'?0:Math.min(2,st.lv),'idle');
return '<button class="wc'+(on?' on':'')+(lk?' lk':'')+'" onclick="wearOpt(\''+g+'\',\''+o[0]+'\')">'+(lk?'<span class="lock">'+ico('lock',26)+'</span>':R.nw&&R.nw[id]?'<em class="nw">NEW</em>':'')+'<span class="mms thumb">'+thumb+'</span><b>'+esc(o[1])+'</b>'+(lk?'<small>'+esc(lockText(id))+'</small>':'')+'</button>'}).join('')}
function itemGroup(id){
return id.indexOf('pet_')===0?'pet':WALLI.indexOf(id)>=0?'wall':SMALLI.indexOf(id)>=0?'surface':'floor';
}
function furnCards(){
var ids=CAT.map(function(c){return c[0]}).filter(function(id){return itemGroup(id)===fGroup}),nw=R.nw||{};
var own=ids.filter(function(i){return R.own[i]}).sort(function(a,b){return (nw[b]?1:0)-(nw[a]?1:0)}),lock=ids.filter(function(i){return !R.own[i]});
var card=function(id){
var c=CI[id],o=!!R.own[id],p=putOf(id);
return '<button class="fc'+(o?'':' lk')+(p?' on':'')+(selId===id?' active':'')+'" aria-label="'+esc(c[1])+(o?(p?', 방에 있음':', 놓기'):', 잠김: '+esc(c[5]))+'" onclick="'+(p?'selItem(\''+id+'\')':o?'togglePut(\''+id+'\')':'lockMsg(\''+id+'\')')+'"><img src="'+ART['item/'+id]+'" alt="" draggable="false"><b>'+esc(c[1])+'</b>'+(o?(p?'<i class="ck">'+ico('check',18)+'</i>':''):'<small>'+esc(easyLock(c[5]))+'</small>')+(nw[id]?'<em class="nw">NEW</em>':'')+'</button>'};
return (own.length?'<div class="cards">'+own.map(card).join('')+'</div>':'<p class="empty">아직 없어요. 아래 물건을 모아 보세요!</p>')+
(lock.length?'<p class="th">'+ico('lock',22)+'앞으로 모을 물건</p><div class="cards">'+lock.map(card).join('')+'</div>':'');
}
function lockMsg(id){toastQ.push({l:1,t:nameOf(id),s:lockText(id)});showToast();sfx('tap')}
/* 고른 물건 바로 위에 뜨는 버튼 */
function drawTool(){
var t=$('rtool');if(!t)return;var p=putOf(selId);
if(!edit||!selId||(selId!=='avatar'&&!p)||drawTool.hide){t.className='rtool';return}
var el=selId==='avatar'?$('mm'):$('items').querySelector('[data-id="'+selId+'"]'),fr=$('room').getBoundingClientRect(),b=el.getBoundingClientRect();
t.innerHTML=(p?'<button onclick="turnSel()">'+ico('turn',28)+'<span>돌리기</span></button><button onclick="removeSel()">'+ico('box',28)+'<span>치우기</span></button>':'')+'<button class="ok" onclick="selItem(null)">'+ico('check',24)+'<span>됐어요</span></button>';
t.className='rtool on';
var w=t.offsetWidth,h=t.offsetHeight,x=b.left-fr.left+b.width/2-w/2,y=b.top-fr.top-h-8;if(y<6)y=b.bottom-fr.top+8;
t.style.left=clamp(x,6,Math.max(6,fr.width-w-6))+'px';t.style.top=clamp(y,6,Math.max(6,fr.height-h-6))+'px'}
var ETABS=[['floor','가구','item/study_desk'],['surface','소품','item/stand_lamp'],['wall','벽 장식','item/design_frame'],['pet','동물','item/pet_shiba'],['wear','옷장',''],['color','벽지','']];
function panelEdit(){
var n=CAT.filter(function(c){return R.own[c[0]]}).length,nw=R.nw||{},h='<div class="eh"><button class="bk" onclick="undoRoom()" '+(undoQ.length?'':'disabled ')+'aria-label="되돌리기">'+ico('undo',26)+'</button><div class="col"><span>모은 물건 <b>'+n+'</b> / '+CAT.length+'</span><i><u style="width:'+n/CAT.length*100+'%"></u></i></div><button class="btn main fin" onclick="toggleEdit()">다 꾸몄어요</button></div>';
h+='<div class="etabs" role="tablist">'+ETABS.map(function(t){
var dot=Object.keys(nw).some(function(id){return CI[id]?itemGroup(id)===t[0]:t[0]==='wear'});
var pic=t[2]?artImg(t[2]):t[0]==='wear'?'<span class="tw1">'+paintedAvatar(stageLook(),st.phase==='title'?sel.g:st.g,Math.min(2,st.lv),'idle')+'</span>':'<span class="sw2" style="--a:'+R.wall+';--b:'+R.floor+'"></span>';
return '<button role="tab" class="et'+(eTab===t[0]?' on':'')+'" aria-selected="'+(eTab===t[0])+'" onclick="setETab(\''+t[0]+'\')">'+pic+'<b>'+t[1]+'</b>'+(dot?'<em></em>':'')+'</button>'}).join('')+'</div>';
if(eTab==='wear')h+='<div class="subt">'+WGROUPS.map(function(g){return '<button class="chipb'+(wGroup===g[0]?' on':'')+'" aria-pressed="'+(wGroup===g[0])+'" onclick="setWG(\''+g[0]+'\')">'+g[1]+'</button>'}).join('')+'</div>';
h+='<div class="tray" data-t="'+eTab+wGroup+'">';
if(eTab==='wear')h+='<div class="cards w">'+wearCards(wGroup)+'</div>';
else if(eTab==='color'){
h+='<p class="th">방 분위기</p><div class="cards two">'+ROOM_THEMES.map(function(t){return '<button class="thm'+(R.theme===t[0]?' on':'')+'" aria-pressed="'+(R.theme===t[0])+'" onclick="setTheme(\''+t[0]+'\')"><span class="mini '+t[4]+'" style="--a:'+t[2]+';--b:'+t[3]+'"></span><b>'+t[1]+'</b></button>'}).join('')+'</div>'+
'<p class="th">벽 색</p>'+sws(WALLC,R.wall,'setWall','벽')+'<div class="subt">'+[['plain','민무늬'],['stripe','줄무늬'],['check','체크']].map(function(o){return pbtn(o,R.wallPattern,'chooseWallPattern')}).join('')+'</div>'+
'<p class="th">바닥 색</p>'+sws(FLOORC,R.floor,'setFloor','바닥')+'<div class="subt">'+[['wood','나무'],['parquet','격자']].map(function(o){return pbtn(o,R.floorPattern,'chooseFloorPattern')}).join('')+'</div>';
}else h+=furnCards()+(eTab==='floor'?'<button class="btn ghost" onclick="resetRoom()">처음 모습으로</button>':'');
return h+'</div>'}
function pbtn(o,c,f){return '<button class="chipb'+(c===o[0]?' on':'')+'" aria-pressed="'+(c===o[0])+'" onclick="'+f+'(\''+o[0]+'\')">'+o[1]+'</button>'}
function sws(a,c,f,n){return '<div class="sws">'+a.map(function(x,i){return '<button class="sw'+(c===x?' on':'')+'" style="background:'+x+'" onclick="'+f+'(\''+x+'\')" aria-pressed="'+(c===x)+'" aria-label="'+n+' 색 '+(i+1)+'"></button>'}).join('')+'</div>'}
function chooseWallPattern(k){changePattern('wall',k)}
function chooseFloorPattern(k){changePattern('floor',k)}
/* 터치·마우스 드래그 */
(function(){
var drag=null;
document.addEventListener('pointerdown',function(e){
if(!edit||drag||e.button!==0)return;
var hit=e.target.closest&&e.target.closest('.ri,#mm');if(!hit){if(selId&&e.target.closest&&e.target.closest('#room'))selItem(null);return}
var id=hit=== $('mm')?'avatar':hit.dataset.id;
var p=id==='avatar'?R.avatar:putOf(id);if(!p)return;
var r=$('room').getBoundingClientRect(),pos=stagePos(p);
drag={id:id,p:p,rect:r,pointer:e.pointerId,hit:hit,startX:e.clientX,startY:e.clientY,
ox:(e.clientX-r.left)/r.width*100-pos.x,oy:(e.clientY-r.top)/r.height*100-pos.y,
original:Object.assign({},p),moved:false};
selId=id;
[].forEach.call(document.querySelectorAll('.ri.sel,#mm.sel'),function(n){n.classList.remove('sel')});
hit.classList.add('sel');
try{hit.setPointerCapture(e.pointerId)}catch(x){}
});
document.addEventListener('pointermove',function(e){
if(!drag||e.pointerId!==drag.pointer)return;
if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<4)return;
drag.moved=true;if(!drawTool.hide){drawTool.hide=1;drawTool()}
var r=drag.rect,p=drag.p,x=(e.clientX-r.left)/r.width*100-drag.ox,y=(e.clientY-r.top)/r.height*100-drag.oy;
if(drag.id==='avatar'){
Object.assign(p,floorOrWall('avatar',x,y,true));
drag.hit.style.left=p.x+'%';drag.hit.style.top=p.y+'%';drag.hit.style.zIndex=Math.round(p.y*8)+2;
}else{
fitItem(p,x,y,true);
R.put.filter(function(q){return q===p||q.table===p.id}).forEach(function(q){
var el=$('items').querySelector('[data-id="'+q.id+'"]');
if(el)el.style.cssText='width:'+CI[q.id][2]+'%;'+placeStyle(q);
});
}
});
function finish(e){
if(!drag||e.pointerId!==drag.pointer)return;
if(e.type==='pointercancel')Object.assign(drag.p,{table:null,dx:0,dy:0},drag.original);
drag=null;drawTool.hide=0;R.hinted=1;roomSave();refreshRoom();
}
document.addEventListener('keydown',function(e){
if(!edit||$('modal').classList.contains('on'))return;var m={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[e.key];
if(m&&selId){e.preventDefault();moveSelected(m[0],m[1])}else if(e.key==='Escape'){if(selId)selItem(null);else toggleEdit()}});
document.addEventListener('pointerup',finish);
document.addEventListener('pointercancel',finish);
document.addEventListener('click',function(e){
if(!edit||e.detail!==0||!e.target.closest)return;
var hit=e.target.closest('.ri,#mm');
if(hit)selItem(hit.id==='mm'?'avatar':hit.dataset.id);
});
})();
