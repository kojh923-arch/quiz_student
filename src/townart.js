/* ===== 파스텔 도트 마을: 모든 그림을 코드로 한 점씩 찍어요 ===== */
var TW=496,TH_=600;
var SEAP=[
{g:'#A9DB9A',gd:'#8CC783',gl:'#C3EBAE',leaf:['#E88BAB','#F7AFC6','#FFD3E0','#FFECF2'],bush:['#6FB57A','#8CCB8B','#B1E0A2'],path:'#F6E3C6',pd:'#DDBF98',fl:['#FF8FB3','#FFFFFF','#FFD84A'],pond:'#8FD0EE'},
{g:'#8FD28C',gd:'#70BB76',gl:'#AFE3A0',leaf:['#4B9A62','#66B674','#8CD08A','#B8E8A4'],bush:['#4E9E68','#69B779','#93D190'],path:'#F4DFBC',pd:'#D8B88C',fl:['#FFD84A','#FF9E6B','#FFFFFF'],pond:'#79C6EC'},
{g:'#D3D490',gd:'#B9BB74',gl:'#E8E4AC',leaf:['#C76A3C','#E58B48','#F6B15C','#FFD98A'],bush:['#B98B48','#D3A75A','#EBC87C'],path:'#F2DBB8',pd:'#CFAC82',fl:['#F08A5D','#FFFFFF','#E5608A'],pond:'#8AC4DE'},
{g:'#EEF3FA',gd:'#D3DEEE',gl:'#FFFFFF',leaf:['#6E9FA8','#93BFC4','#D8E8F2','#FFFFFF'],bush:['#8DB4BC','#C9DDE8','#FFFFFF'],path:'#E6DFE2',pd:'#C5BBC9',fl:['#E6EEF8','#FFFFFF','#F3C6D6'],pond:'#C9E4F4'}];
var OUT='#6B4A5E';
function PC(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.imageSmoothingEnabled=false;return {c:c,x:x,w:w,h:h,
r:function(a,b,ww,hh,col){x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.round(ww),Math.round(hh));return this},
e:function(cx,cy,rx,ry,col){x.fillStyle=col;for(var y=-ry;y<=ry;y++){var t=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.4)*(ry+.4)))));x.fillRect(Math.round(cx-t),Math.round(cy+y),t*2+1,1)}return this},
clr:function(a,b,ww,hh){x.clearRect(a,b,ww,hh);return this},
line:function(col){ /* 실루엣 외곽선 */
var d=x.getImageData(0,0,w,h),s=d.data,o=[],i,a,b;
for(b=0;b<h;b++)for(a=0;a<w;a++){i=(b*w+a)*4;if(s[i+3]>120)continue;
if((a>0&&s[i-1]>120)||(a<w-1&&s[i+7]>120)||(b>0&&s[i-w*4+3]>120)||(b<h-1&&s[i+w*4+3]>120))o.push(a,b)}
x.fillStyle=col||OUT;for(i=0;i<o.length;i+=2)x.fillRect(o[i],o[i+1],1,1);return this}}}
function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function mix(a,b,t){var p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16),f=function(s){return Math.round(((p>>s)&255)*(1-t)+((q>>s)&255)*t)};return '#'+((1<<24)+(f(16)<<16)+(f(8)<<8)+f(0)).toString(16).slice(1)}
/* ---------- 사람 (32×54) ---------- */
var CHC={};
/* o: hair 색, style(short/spiky/long/bob/bun/twin), skin, top, bot, skirt, lv(0~2,3=어른), uni(0~2), bag, apron, glasses */
function person(o,dir,fr){
var key=JSON.stringify(o)+dir+fr;if(CHC[key])return CHC[key];
var p=PC(32,54),lv=o.lv||0,bh=[10,13,15,16][lv],lh=[6,9,12,12][lv],hr=[10,10,9,9][lv],hv=[9,9,9,9][lv];
var step=fr===1?1:fr===3?-1:0,bob=step?1:0,ft=51,hip=ft-lh,sh=hip-bh+bob,cx=16,hy=sh-hv+2;
var H=o.hair,Hd=mix(H,'#2A1A35',.32),Hl=mix(H,'#FFFFFF',.3),S=o.skin,Sd=mix(S,'#D9705A',.28),T=o.top,Td=mix(T,'#5A3D78',.24),Tl=mix(T,'#FFFFFF',.38),B=o.bot,Bd=mix(B,'#2A1A45',.25);
var side=dir==='l'||dir==='r',back=dir==='u',bw=side?5:[7,7,7,7][lv]-(lv<1?0:0),long=o.style==='long',sk=o.skirt;
/* 긴 머리 뒤쪽 */
if(long&&!back){if(side)p.r(cx+1,hy-2,hr-1,hv+bh-3,Hd);else{p.r(cx-hr,hy-1,hr*2+1,hv+bh-4,Hd);p.r(cx-hr+1,hy+hv+bh-5,3,2,Hd);p.r(cx+hr-3,hy+hv+bh-5,3,2,Hd)}}
if(o.style==='twin'&&!side){p.e(cx-hr-1,hy+5,2,6,Hd);p.e(cx+hr+1,hy+5,2,6,Hd)}
/* 다리 */
var leg=function(x,dx,up){p.r(x+dx,hip,4,lh-2-up,sk?S:(lv===0&&!sk?S:B));if(!sk&&lv===0)p.r(x+dx,hip,4,3,B);p.r(x+dx,ft-3-up,4,1,'#FFFFFF');p.r(x+dx-(dir==='l'?1:0),ft-2-up,side?5:4,2,o.shoe||'#7A5A6E')};
if(side){leg(cx-2,step*3,step>0?0:step<0?1:0);leg(cx-2,-step*3,step>0?1:0)}
else{leg(cx-5,0,step>0?2:0);leg(cx+1,0,step<0?2:0)}
/* 몸 */
if(o.bag&&back)p.r(cx-6,sh+2,12,bh-3,o.bag);
if(o.bag&&side)p.r(cx+2,sh+2,5,bh-4,o.bag),p.r(cx+5,sh+3,1,bh-6,mix(o.bag,'#5A3D30',.3));
p.r(cx-bw+1,sh,bw*2-1,bh,T);p.r(cx-bw,sh+2,bw*2+1,bh-3,T);
p.r(cx+bw-2,sh+2,2,bh-3,Td);p.r(cx-bw+1,sh+1,2,3,Tl);
if(sk){p.r(cx-bw,hip-3+bob,bw*2+1,3,B);p.r(cx-bw-1,hip+bob,bw*2+3,lv===0?2:3,B);for(var i=0;i<bw;i++)if(i%2)p.r(cx-bw+i*2,hip-1+bob,1,3,Bd)}
else p.r(cx-bw+1,hip-2+bob,bw*2-1,2,B);
if(o.uni>=1&&!back){ /* 교복 */
if(side)p.r(cx-bw+1,sh+1,2,3,'#FFFFFF');
else{p.r(cx-2,sh,5,3,'#FFFFFF');p.r(cx-1,sh+3,3,1,'#FFFFFF');
if(sk){p.r(cx-3,sh+3,3,2,o.tie);p.r(cx+1,sh+3,3,2,o.tie);p.r(cx,sh+3,1,2,mix(o.tie,'#4A2040',.4))}
else p.r(cx,sh+2,1,6,o.tie),p.r(cx-1,sh+6,3,2,o.tie);
if(o.uni===2){p.r(cx-4,sh+2,1,bh-4,Tl);p.r(cx+4,sh+2,1,bh-4,Td);p.r(cx+3,sh+6,2,2,'#FFD84A')}}}
else if(!back&&!side&&lv===0){p.r(cx-2,sh,5,2,Tl);p.r(cx,sh+4,1,1,Td);p.r(cx,sh+7,1,1,Td)}
if(o.bag&&!back&&!side){p.r(cx-bw+2,sh,1,bh-3,o.bag);p.r(cx+bw-3,sh,1,bh-3,o.bag)}
if(o.apron&&!back){p.r(cx-4,sh+4,side?6:9,bh-2,'#FFFFFF');p.r(cx-2,sh+6,side?3:5,2,'#FFB7C9')}
/* 팔 */
var al=bh-3;
if(side){p.r(cx-2+(-step*2),sh+3,4,al-2,Td);p.r(cx-2+(-step*3),sh+al,4,2,S)}
else{p.r(cx-bw-3,sh+2+(step>0?1:0),3,al-2,T);p.r(cx-bw-3,sh+al+(step>0?1:0),3,2,S);p.r(cx+bw+1,sh+2+(step<0?1:0),3,al-2,Td);p.r(cx+bw+1,sh+al+(step<0?1:0),3,2,S)}
/* 머리 */
p.r(cx-2,sh-1,5,2,Sd);
p.e(cx,hy,hr,hv,S);
if(back){p.e(cx,hy-1,hr,hv,H);p.r(cx-hr+2,hy+3,hr*2-3,4,H);p.r(cx-hr+3,hy+6,hr*2-5,1,Hd);if(long){p.r(cx-hr+1,hy,hr*2-1,hv+bh-5,H);for(i=-3;i<4;i+=2)p.r(cx+i*2,hy+4,1,hv+bh-10,Hd);p.r(cx-hr+1,hy+hv+bh-7,hr*2-1,2,Hd)}
p.r(cx-5,hy-6,7,1,Hl);p.r(cx-6,hy-5,3,1,Hl)}
else{
p.r(cx-(side?4:hr-2),hy+5,side?3:hr*2-3,1,mix(S,'#D9705A',.12));
if(side){ /* 왼쪽을 봄 */
p.r(cx-hr,hy+2,1,2,S);for(i=-hv;i<=-3;i++){var tw=Math.round(hr*Math.sqrt(Math.max(0,1-i*i/((hv+.4)*(hv+.4)))));p.r(cx-tw,hy+i,tw*2+1,1,H)}p.e(cx+2,hy-2,hr-2,hv-2,H);p.r(cx+1,hy-2,hr-1,8,H);p.r(cx+2,hy+6,hr-3,2,Hd);p.r(cx-hr+2,hy-hv+3,hr+3,4,H);p.r(cx-hr+1,hy-4,6,2,H);p.r(cx-hr+2,hy-2,2,1,H);
p.r(cx,hy+1,3,4,S);p.r(cx+1,hy+2,1,2,Sd);p.r(cx-3,hy-7,6,1,Hl);
if(long){p.r(cx+3,hy+2,hr-3,hv+bh-7,H);p.r(cx+7,hy+3,1,hv+bh-9,Hd)}
p.r(cx-6,hy,2,4,'#3B2638');p.r(cx-6,hy+1,1,1,'#FFFFFF');p.r(cx-5,hy+5,2,1,'#FF9FB0');p.r(cx-8,hy+5,1,1,'#C75A6A')}
else{
p.e(cx,hy-4,hr,hv-4,H);p.r(cx-hr,hy-4,2,6,H);p.r(cx+hr-1,hy-4,2,6,H);p.r(cx-hr+1,hy-2,hr*2-1,2,H);
if(o.style==='long'||o.style==='bob'||o.style==='twin'||o.style==='bun'){p.r(cx-hr+1,hy-1,hr*2-1,1,H);p.r(cx-hr,hy,2,o.style==='bun'?3:7,H);p.r(cx+hr-1,hy,2,o.style==='bun'?3:7,H);for(i=-6;i<=6;i+=4)p.r(cx+i,hy-1,1,1,Hd)}
else{for(i=-7;i<=6;i+=3){p.r(cx+i,hy-1,2,1,H)}p.r(cx-9,hy-1,2,4,H);p.r(cx+8,hy-1,2,4,H);if(o.style==='spiky'){p.r(cx-3,hy-hv-1,3,2,H);p.r(cx+2,hy-hv-1,2,2,H);p.r(cx-8,hy-hv+2,2,2,H);p.r(cx+7,hy-hv+2,2,2,H)}}
p.r(cx-5,hy-7,6,1,Hl);p.r(cx-7,hy-6,3,1,Hl);
if(long){p.r(cx-hr,hy+5,2,bh-3,H);p.r(cx+hr-1,hy+5,2,bh-3,H)}
if(o.ribbon){p.r(cx+4,hy-8,3,3,o.ribbon);p.r(cx+8,hy-8,3,3,o.ribbon);p.r(cx+7,hy-7,1,1,mix(o.ribbon,'#5A2040',.4))}
[-5,4].forEach(function(ex){p.r(cx+ex,hy+1,2,4,'#3B2638');p.r(cx+ex+(ex<0?1:0),hy+2,1,1,'#FFFFFF');p.r(cx+ex,hy+4,2,1,'#7A4A70')});
p.r(cx-7,hy+5,2,1,'#FF9FB0');p.r(cx+6,hy+5,2,1,'#FF9FB0');p.r(cx-1,hy+6,3,1,'#C75A6A');
if(o.glasses){p.r(cx-7,hy,5,1,'#5A4A78');p.r(cx-7,hy+5,5,1,'#5A4A78');p.r(cx+3,hy,5,1,'#5A4A78');p.r(cx+3,hy+5,5,1,'#5A4A78');p.r(cx-2,hy+2,5,1,'#5A4A78')}}}
if(o.style==='bun')p.e(cx+(side?6:0),hy-hv-1,4,3,H);
p.line(OUT);
if(dir==='r'){var q=PC(32,54);q.x.translate(32,0);q.x.scale(-1,1);q.x.drawImage(p.c,0,0);p=q}
return CHC[key]=p.c}
/* ---------- 나무 · 덤불 · 소품 ---------- */
var ARTC={};
function art(k,f){return ARTC[k]||(ARTC[k]=f())}
function treeA(q,s){return art('tr'+q+s,function(){
var P=SEAP[q],L=P.leaf,p=PC(46,60),R=rng(77+s*31+q),i;
p.r(20,40,7,17,'#A9775A').r(20,40,2,17,'#C79673').r(25,42,2,15,'#8A5C48').r(18,55,11,2,'#8A5C48');
[[23,33,16,9],[13,27,11,10],[33,27,11,10],[23,18,15,13]].forEach(function(b){p.e(b[0],b[1],b[2],b[3],L[0])});
[[22,30,14,8],[13,24,9,8],[32,24,9,8],[22,16,13,11]].forEach(function(b){p.e(b[0],b[1],b[2],b[3],L[1])});
[[17,22,8,6],[29,20,7,6],[20,12,9,6],[12,22,5,4]].forEach(function(b){p.e(b[0],b[1],b[2],b[3],L[2])});
[[17,10,5,3],[12,20,3,2],[27,18,3,2]].forEach(function(b){p.e(b[0],b[1],b[2],b[3],L[3])});
var d=p.x.getImageData(0,0,46,60).data;
for(i=0;i<95;i++){var x=Math.floor(R()*44)+1,y=Math.floor(R()*38)+2;if(d[(y*46+x)*4+3]>0&&y<39){var c=y<18?L[3]:R()<.5?L[2]:L[0];p.r(x,y,2,1,c);if(R()<.5)p.r(x,y+1,1,1,c)}}
p.line(mix(L[0],'#4A2F55',.5));return p.c})}
function pineA(q){return art('pn'+q,function(){var p=PC(34,58),A=q===3?['#5E9490','#7FB3AC','#FFFFFF']:['#4E9270','#6DB088','#9AD3A4'],i;
p.r(14,46,6,10,'#A9775A').r(18,46,2,10,'#8A5C48');
[[34,14,13],[23,12,12],[12,9,12],[3,5,9]].forEach(function(t){for(i=0;i<t[2]+3;i++){var w=Math.round(t[1]*(i+2)/(t[2]+4));p.r(17-w,t[0]+i,w*2,1,i>t[2]?A[0]:A[1])}
for(i=0;i<t[2]-4;i++){w=Math.round(t[1]*(i+1)/(t[2]+4));p.r(17-w+1,t[0]+i,Math.max(2,w),1,A[2])}});
p.line(mix(A[0],'#2F2A45',.45));return p.c})}
function bushA(q){return art('bs'+q,function(){var B=SEAP[q].bush,F=SEAP[q].fl,p=PC(26,18);p.e(8,11,7,5,B[0]).e(17,11,7,5,B[0]).e(12,8,8,6,B[1]).e(18,9,5,4,B[1]).e(10,6,5,3,B[2]).e(18,7,3,2,B[2]);
[[6,10],[13,6],[19,11],[12,13],[21,8]].forEach(function(a,i){p.r(a[0],a[1],2,2,F[i%3]);p.r(a[0],a[1],1,1,'#FFFFFF')});p.line(mix(B[0],'#4A2F55',.45));return p.c})}
function lampA(){return art('lamp',function(){var p=PC(14,44);p.r(6,12,2,28,'#8C7BA8').r(6,12,1,28,'#B5A5CC').r(4,39,6,3,'#7A6A96').r(3,3,8,9,'#FFF3B8').r(4,4,2,6,'#FFFFFF').r(2,1,10,2,'#8C7BA8').r(3,12,8,1,'#8C7BA8');p.line();return p.c})}
function benchA(){return art('bench',function(){var p=PC(32,20);p.r(2,3,28,3,'#E3A877').r(2,3,28,1,'#F6C699').r(2,8,28,4,'#D9986A').r(2,8,28,1,'#F6C699').r(4,12,3,6,'#8C7BA8').r(25,12,3,6,'#8C7BA8');p.line();return p.c})}
function slideA(){return art('slide',function(){var p=PC(62,56),i;p.r(8,10,3,42,'#7FB6EA').r(22,10,3,42,'#7FB6EA');for(i=0;i<6;i++)p.r(11,18+i*6,11,2,'#B8DAF7');p.r(6,16,22,3,'#FFD84A');
for(i=0;i<30;i++){p.r(26+i,17+i,9,4,'#FF9FBC');p.r(26+i,17+i,9,1,'#FFD3E0');p.r(34+i-1,14+i,2,5,'#E5708F')}p.r(54,47,7,4,'#FF9FBC');
for(i=0;i<9;i++)p.r(16-i,1+i,2+i*2,1,i%4<2?'#FF9FBC':'#FFFFFF');p.line();return p.c})}
function swingA(){return art('swing',function(){var p=PC(56,46),i;p.r(4,2,48,3,'#A68BD8').r(4,2,48,1,'#CDB8F5');for(i=0;i<40;i++){p.r(5-Math.floor(i/14),4+i,3,1,'#A68BD8');p.r(48+Math.floor(i/14),4+i,3,1,'#8A70BE')}
[15,34].forEach(function(x){p.r(x,5,1,24,'#8C8098');p.r(x+8,5,1,24,'#8C8098');p.r(x-1,28,11,3,'#FFD84A')});p.line();return p.c})}
function goalA(){return art('goal',function(){var p=PC(44,30),i;for(i=4;i<42;i+=4)p.r(i,4,1,22,'#DDE6F2');for(i=6;i<26;i+=4)p.r(3,i,38,1,'#DDE6F2');p.r(1,2,3,26,'#FFFFFF').r(40,2,3,26,'#FFFFFF').r(1,1,42,3,'#FFFFFF').r(3,3,1,24,'#C9D3E6');p.line('#8C8AA8');return p.c})}
function candyA(){return art('candy',function(){var p=PC(14,14);p.r(6,1,2,3,'#FFE680').r(4,4,6,2,'#FFE680').r(1,5,12,3,'#FFD84A').r(3,8,8,2,'#FFD84A').r(3,10,3,2,'#F2B93A').r(8,10,3,2,'#F2B93A').r(5,4,2,3,'#FFFBE0');p.line('#B97A2A');return p.c})}
function duckA(){return art('duck',function(){var p=PC(18,14);p.e(9,9,6,3,'#FFFFFF').e(5,5,3,3,'#FFFFFF').r(1,5,2,2,'#FF9F45').r(4,4,1,1,'#3B2638').r(9,8,5,2,'#E3E6F2');p.line('#8C8AA8');return p.c})}
/* ---------- 건물 ---------- */
function roofP(p,x,y,w,h,ins,c,snow){
var d=mix(c,'#5A2F55',.28),l=mix(c,'#FFFFFF',.4),i,j;
for(i=0;i<h;i++){var k=Math.round((1-i/h)*ins);p.r(x+k,y+i,w-k*2,1,i%6===5?d:i%6===0?l:c);
if(i%6!==5&&i%6!==0)for(j=(Math.floor(i/6)%2)*5;j<w-k*2;j+=10)p.r(x+k+j,y+i,1,1,d)}
p.r(x+ins,y-2,w-ins*2,3,l);p.r(x-2,y+h,w+4,3,d);p.r(x-2,y+h,w+4,1,l);
if(snow){for(i=0;i<h*.55;i++){k=Math.round((1-i/h)*ins);p.r(x+k,y+i,w-k*2,1,'#FFFFFF')}for(j=0;j<w-ins;j+=7)p.r(x+ins/2+j,y+h*.55,4,2+(j%3),'#FFFFFF');p.r(x+ins,y-3,w-ins*2,3,'#FFFFFF')}}
function winP(p,x,y,w,h,fr){fr=fr||'#FFFFFF';p.r(x-2,y-2,w+4,h+4,mix(fr,'#8A6A88',.45)).r(x-1,y-1,w+2,h+2,fr).r(x,y,w,h,'#9CD3F2').r(x,y,w,2,'#7BBBE2');
p.r(x+2,y+3,2,h-5,'#D8F1FF').r(x+5,y+3,1,h-6,'#D8F1FF');if(w>9)p.r(x+Math.floor(w/2),y,1,h,fr);p.r(x,y+Math.floor(h/2),w,1,fr);p.r(x-3,y+h+2,w+6,2,mix(fr,'#8A6A88',.25))}
function wallP(p,x,y,w,h,c,brick){var d=mix(c,'#8A5A78',.16),l=mix(c,'#FFFFFF',.35),i,j;p.r(x,y,w,h,c);
for(i=5;i<h;i+=5){p.r(x,y+i,w,1,d);if(brick)for(j=(i/5%2)*6+3;j<w;j+=12)p.r(x+j,y+i-4,1,4,d)}p.r(x,y,w,4,mix(c,'#6A3F68',.28));p.r(x,y+4,2,h-4,l);p.r(x+w-3,y+4,3,h-4,d);p.r(x,y+h-4,w,4,mix(c,'#7A6A8A',.4))}
function doorP(p,x,y,w,h,c){var d=mix(c,'#4A2040',.3);p.r(x-2,y-2,w+4,h+2,'#FFFFFF').r(x,y,w,h,c).r(x+w-2,y,2,h,d).r(x+3,y+3,w-6,7,mix(c,'#FFFFFF',.45)).r(x+w-5,y+h/2,2,2,'#FFE680').r(x-4,y+h,w+8,2,'#D9CBD8')}
function flowerBox(p,x,y,w){p.r(x,y+3,w,4,'#C98A62').r(x,y+3,w,1,'#E3A877');for(var i=1;i<w-1;i+=3){p.r(x+i,y+1,2,2,'#7DBE7C');p.r(x+i,y,2,2,['#FF8FB3','#FFD84A','#FFFFFF'][i%3])}}
function bldA(k,q,lv){return art('b'+k+q+(k==='school'?lv:0),function(){
var sn=q===3,p,i;
if(k==='school'){var fl=lv+1,wh=34+lv*22,H=wh+66;p=PC(176,H);var y=52,wc=['#FFE9C9','#FFDCD0','#E9E0FA'][lv],rc=['#F28FA8','#7FA9E0','#9B86D0'][lv];
wallP(p,8,y,160,wh+10,wc,1);roofP(p,4,y-26,168,26,14,rc,sn);
for(var f=0;f<fl;f++)for(i=0;i<8;i++){if(i===3||i===4)continue;winP(p,16+i*19,y+9+f*20,11,11)}
p.r(68,16,40,wh+46,mix(wc,'#FFFFFF',.35));p.r(68,16,2,wh+46,'#FFFFFF');p.r(105,16,3,wh+46,mix(wc,'#8A5A78',.2));
for(i=0;i<14;i++)p.r(88-i*1.6,2+i,i*3.2+1,1,i%5===4?mix(rc,'#5A2F55',.28):rc);p.r(64,16,48,3,mix(rc,'#5A2F55',.28));if(sn)p.r(66,14,44,3,'#FFFFFF');
p.e(88,30,9,9,'#8C6A88').e(88,30,8,8,'#FFFFFF').r(88,24,1,7,'#5A4A78').r(88,30,5,1,'#5A4A78').r(87,29,2,2,'#E8708F');
for(f=0;f<fl-1;f++)winP(p,76,y+8+f*20,24,11);
doorP(p,75,y+wh-14,12,24,'#8FC7B0');doorP(p,89,y+wh-14,12,24,'#8FC7B0');p.r(70,y+wh+10,36,3,'#D9CBD8').r(66,y+wh+12,44,2,'#C5B5C8');
flowerBox(p,14,y+wh+3,40);flowerBox(p,122,y+wh+3,40);
p.line();return p.c}
if(k==='lib'){p=PC(116,104);wallP(p,8,42,100,58,'#DCEBFA',0);
for(i=0;i<26;i++){var w=Math.round(i*2.15);p.r(58-w,14+i,w*2,1,i%6===5?'#5F8FC4':i%6===0?'#B5D5F5':'#86B4E6')}p.r(2,40,112,4,'#5F8FC4').r(2,40,112,1,'#CFE4FA');if(sn)for(i=0;i<12;i++)p.r(58-i*2.15,13+i,i*4.3,1,'#FFFFFF');
p.r(48,24,20,12,'#FFFFFF').r(50,26,8,8,'#FF9FB8').r(59,26,7,8,'#FFD84A').r(58,25,1,10,'#8C6A88');
[14,32,78,96].forEach(function(x){p.r(x,44,6,54,'#FFFFFF').r(x+4,44,2,54,'#C6D6EA').r(x-1,44,8,3,'#EEF5FD').r(x-1,95,8,4,'#C6D6EA')});
winP(p,22,56,8,24);winP(p,86,56,8,24);doorP(p,48,68,20,30,'#C98A62');p.r(40,98,36,3,'#D9CBD8');p.line();return p.c}
if(k==='snack'){p=PC(98,92);wallP(p,8,38,82,50,'#FFF0D6',0);roofP(p,4,14,90,22,10,'#F6A65C',sn);
for(i=0;i<82;i++){var s=Math.floor(i/8)%2;p.r(8+i,40,1,11,s?'#FF8FA3':'#FFFFFF');p.r(8+i,51,1,(i%8>1&&i%8<6)?3:1,s?'#E8708F':'#EEDFE8')}
p.r(14,57,36,16,'#7A5060').r(15,58,34,14,'#FFE9B8');[18,27,36].forEach(function(x){p.r(x,64,7,5,'#E8505B').r(x+1,63,5,2,'#FFB08A').r(x,68,7,3,'#8C7BA8')});p.r(12,73,40,4,'#C98A62').r(12,73,40,1,'#F6C699');
doorP(p,62,58,18,30,'#E8908A');p.r(65,62,12,12,'#FFF3D0');
p.r(80,56,8,12,'#E8505B').r(79,58,10,8,'#FF7A85').r(83,54,2,2,'#7A5060').r(80,68,8,1,'#FFD84A');p.line();return p.c}
if(k==='home'){p=PC(108,106);p.r(78,8,10,22,'#D9A08C').r(76,6,14,4,'#B97A6A');wallP(p,8,52,92,50,'#FFF7EA',0);roofP(p,2,20,104,32,18,'#F29CA8',sn);
p.r(38,26,30,18,'#FFF7EA');for(i=0;i<12;i++)p.r(53-i*1.6,16+i,i*3.2+1,1,i%5===4?'#B86A80':'#F7B4BE');winP(p,46,32,14,9);
winP(p,16,64,18,16);flowerBox(p,12,83,26);winP(p,76,64,16,16);flowerBox(p,72,83,24);doorP(p,45,68,18,34,'#7FBFA8');p.e(54,79,4,4,'#FFE680');p.r(40,102,28,3,'#D9CBD8');p.line();return p.c}
if(k==='acad'){p=PC(92,122);wallP(p,6,18,80,100,'#EBDDF8',1);p.r(3,12,86,7,'#9B86D0').r(3,12,86,2,'#CDBDF0');if(sn)p.r(3,9,86,4,'#FFFFFF');
for(i=0;i<3;i++)for(var j=0;j<3;j++)winP(p,14+j*25,46+i*18-(i?0:0),14,9,'#FFFFFF');
p.r(12,24,68,14,'#5C4A8C').r(13,25,66,12,'#7560AE');doorP(p,36,96,20,22,'#F2B45C');p.r(30,92,32,4,'#FFD84A').r(30,95,32,1,'#D9A21B');p.line();return p.c}
if(k==='pic'){p=PC(1,1);return p.c}})}
/* ---------- 땅 ---------- */
function groundA(q,lv){return art('gr'+q,function(){
var P=SEAP[q],p=PC(TW,TH_),x=p.x,R=rng(1234+q),i,a,b;
p.r(0,0,TW,TH_,P.g);
for(i=0;i<70;i++){a=R()*TW;b=R()*TH_;p.e(a,b,12+Math.floor(R()*22),5+Math.floor(R()*9),mix(P.g,P.gl,.4))}
for(i=0;i<1500;i++){a=Math.floor(R()*TW);b=Math.floor(R()*TH_);var c=R()<.5?P.gd:P.gl;p.r(a,b,1,2,c);p.r(a+2,b+1,1,2,c);if(R()<.3)p.r(a+1,b+2,1,1,c)}
/* 길 */
var paths=[[228,150,44,430],[24,272,448,36],[118,168,30,110],[320,148,121,22],[54,488,180,26],[228,462,212,26]];
var m=PC(TW,TH_);paths.forEach(function(t){m.r(t[0]+3,t[1],t[2]-6,t[3],'#000000');m.r(t[0],t[1]+3,t[2],t[3]-6,'#000000');m.r(t[0]+1,t[1]+1,t[2]-2,t[3]-2,'#000000')});
m.e(250,290,46,30,'#000000');m.r(172,146,156,26,'#000000');
var d=m.x.getImageData(0,0,TW,TH_).data,on=function(a,b){return a>=0&&b>=0&&a<TW&&b<TH_&&d[(b*TW+a)*4+3]>0};
for(b=0;b<TH_;b++)for(a=0;a<TW;a++)if(on(a,b)){
var e=!on(a-1,b)||!on(a+1,b)||!on(a,b+1)||!on(a,b-1),e2=!on(a-3,b)||!on(a+3,b)||!on(a,b+3)||!on(a,b-3);
var row=Math.floor(b/8),bx=(a+(row%2)*7)%14,by=b%8;
x.fillStyle=e?P.pd:e2?mix(P.path,P.pd,.45):(by===7||bx===13)?mix(P.path,P.pd,.4):(by===0||bx===0)?mix(P.path,'#FFFFFF',.5):P.path;x.fillRect(a,b,1,1)}
/* 광장 무늬 */
for(i=0;i<3;i++){var rr=[26,18,8][i];p.e(250,290,rr,Math.round(rr*.62),['#FFFFFF','#FFD9E3','#FFF3B8'][i])}
/* 운동장 트랙 */
var tr=function(k,c){p.e(352,214,k,Math.round(k*.42),c)};
p.e(330,218,58,40,'#C7775F').e(410,218,58,40,'#C7775F').r(330,178,80,81,'#C7775F');
p.e(330,218,56,38,'#EDA58C').e(410,218,56,38,'#EDA58C').r(330,180,80,77,'#EDA58C');
[[48,31],[40,24]].forEach(function(t){p.e(330,218,t[0],t[1],'#FFF5EC').e(410,218,t[0],t[1],'#FFF5EC').r(330,218-t[1],80,t[1]*2+1,'#FFF5EC');p.e(330,218,t[0]-1,t[1]-1,'#EDA58C').e(410,218,t[0]-1,t[1]-1,'#EDA58C').r(330,219-t[1],80,t[1]*2-1,'#EDA58C')});
p.e(330,218,33,18,P.gd).e(410,218,33,18,P.gd).r(330,200,80,37,P.gd);for(i=0;i<6;i++)p.r(312+i*20,201,10,35,mix(P.gd,P.gl,.45));p.r(370,201,1,35,'#FFFFFF');p.e(370,218,8,7,'#FFFFFF').e(370,218,7,6,mix(P.gd,P.gl,.3));
/* 놀이터 모래 */
p.e(150,392,34,34,'#D9BC8C').e(196,392,26,34,'#D9BC8C').r(150,358,46,69,'#D9BC8C');p.e(150,392,32,32,'#F7E6BE').e(196,392,24,32,'#F7E6BE').r(150,360,46,65,'#F7E6BE');
for(i=0;i<90;i++){a=122+R()*94;b=364+R()*56;p.r(a,b,1,1,R()<.5?'#E3CB98':'#FFF6DC')}
/* 연못 */
p.e(318,392,36,24,mix(P.g,'#8A7A70',.4)).e(318,391,34,22,'#E9E2EE').e(318,393,31,20,mix(P.pond,'#3A6AA8',.25)).e(318,395,30,18,P.pond);
[[300,388,9],[326,398,12],[312,406,7],[334,386,6]].forEach(function(t){p.r(t[0],t[1],t[2],1,'#FFFFFF');p.r(t[0]+3,t[1]+2,t[2]-4,1,mix(P.pond,'#FFFFFF',.5))});
if(q!==3)[[298,402],[338,396],[330,408]].forEach(function(t){p.e(t[0],t[1],4,2,'#7DBE7C');p.r(t[0]-1,t[1]-2,3,2,'#FFB7D0')});
/* 꽃밭 */
for(i=0;i<230;i++){a=Math.floor(R()*TW);b=Math.floor(R()*TH_);if(on(a,b)||on(a+3,b+3)||(a>270&&b>172&&b<262)||(a>112&&a<226&&b>354&&b<430)||(a>278&&a<358&&b>364&&b<420))continue;var f=P.fl[i%3];p.r(a,b+2,1,3,P.gd);p.r(a-1,b,3,1,f);p.r(a,b-1,1,3,f);p.r(a,b,1,1,'#FFD84A')}
return p.c})}
