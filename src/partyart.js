/* ===== 축제 장식과 깜짝 사건 도트 그림 ===== */
function puppyA(f){return art('pup'+f,function(){var p=PC(24,20);p.e(12,11,7,4,'#F3C98B').e(18,7,4,4,'#F3C98B');p.r(6,14,3,f?4:3,'#E0AE68').r(10,14,2,f?3:4,'#F3C98B').r(14,14,3,f?3:4,'#E0AE68').r(17,14,2,f?4:3,'#F3C98B');
p.r(15,3,3,6,'#B9793F').r(19,7,1,2,'#3B2638').r(21,9,2,2,'#3B2638').r(18,10,3,1,'#FFF3DC').r(16,11,4,2,'#E8505B').r(18,12,1,1,'#FFD84A').r(3,6+f,3,3,'#F3C98B').r(2,5+f,2,2,'#FFF3DC').e(10,12,3,1,'#FFE4B8');p.line();return p.c})}
function catA(k,f){return art('cat'+k+f,function(){var c=[['#F2A65E','#FFD9A8'],['#8D95A8','#D5DAE4'],['#4A4458','#7A738C'],['#FFF3E0','#F2C38B']][k],b=k===3,w=b?26:18,p=PC(w,b?22:16),X=b?8:5,Y=b?9:7;
if(b){p.e(15,14,7,5,c[0]).e(8,8,5,5,c[0]);p.r(4,2,3,4,c[1]).r(10,2,3,4,c[0]).r(18,10,4,3,c[1]).r(9,17,3,3,c[0]).r(17,17,3,3,c[0]).r(21,5+f,2,8,c[1])}
else{p.e(10,10,5,3,c[0]).e(5,6,4,3,c[0]);p.r(2,1,2,3,c[0]).r(7,1,2,3,c[0]).r(7,12,2,2+f,c[0]).r(12,12,2,3-f,c[0]).r(14,4+f,2,6,c[1])}
p.r(X-3,Y-1,1,2,'#3B2638').r(X+1,Y-1,1,2,'#3B2638').r(X-1,Y+1,1,1,'#FF8FB3');p.line();return p.c})}
function walletA(){return art('wal',function(){var p=PC(18,14);p.r(2,3,13,9,'#B9794A').r(2,3,13,2,'#DBA06C').r(11,6,5,4,'#8A5434').r(12,7,2,2,'#FFD84A').r(4,1,8,3,'#9BD6A3').r(4,1,8,1,'#D3F2D6');p.line();return p.c})}
function hatA(){return art('hat',function(){var p=PC(24,14);p.e(12,6,6,4,'#FFE08A').r(2,9,20,3,'#FFE08A').r(2,9,20,1,'#FFF4C4').r(6,7,13,2,'#F0708F').r(18,5,3,3,'#F0708F');p.line();return p.c})}
function chestA(){return art('chest',function(){var p=PC(22,20);p.r(3,8,16,10,'#C98A52').r(3,8,16,2,'#7A4F34').r(3,3,16,6,'#E3A86B').r(3,3,16,2,'#F9CC92').r(9,7,4,5,'#FFD84A').r(10,9,2,2,'#7A4F34').r(3,16,16,2,'#A36B3E');p.r(5,1,2,2,'#FFF3B8').r(15,1,2,2,'#FFF3B8');p.line();return p.c})}
function truckA(q){return art('truck'+q,function(){var C=[['#FFB3CB','#FFF0F6'],['#8FD0F0','#FFFFFF'],['#F0A45C','#FFE9C8'],['#E8737F','#FFF3E0']][q],p=PC(70,54),i;
p.r(3,16,44,28,C[1]).r(3,32,44,12,C[0]).r(3,16,44,3,mix(C[0],'#5A2F55',.2)).r(47,22,17,22,C[0]).r(50,25,11,9,'#A9DDF5').r(52,26,2,6,'#E3F6FF').r(62,36,3,4,'#FFE680');
for(i=0;i<44;i++){p.r(3+i,8,1,9,Math.floor(i/6)%2?'#FFFFFF':C[0]);p.r(3+i,17,1,i%6>0&&i%6<5?3:1,Math.floor(i/6)%2?'#EADDE6':mix(C[0],'#5A2F55',.15))}
p.r(8,21,24,10,'#6A4458').r(9,22,22,8,'#FFE9B8').r(6,31,28,3,'#C98A62');
if(q===0){p.e(15,25,3,3,'#FFB7D3').e(24,25,3,3,'#B8E3FF').r(15,28,1,3,'#C98A62').r(24,28,1,3,'#C98A62')}
else if(q===1){[13,20,27].forEach(function(x,j){p.e(x,24,2,2,['#FFD0E0','#C9F0D0','#FFF0B0'][j]);p.r(x-1,27,3,2,'#D9A05E');p.r(x,29,1,1,'#D9A05E')})}
else if(q===2){[13,20,27].forEach(function(x){p.e(x,26,3,2,'#A8456A');p.r(x-1,25,2,1,'#FFD070')})}
else{[12,20,27].forEach(function(x){p.e(x,26,3,2,'#E0A55C');p.r(x+3,25,2,3,'#C98A44');p.r(x-2,25,1,1,'#3B2638')})}
[14,54].forEach(function(x){p.e(x,45,5,5,'#5A4A60').e(x,45,2,2,'#D5CFE0')});p.r(37,22,6,9,'#FFFFFF').r(38,23,4,7,C[0]);p.line();return p.c})}
function guitarA(){return art('gtr',function(){var p=PC(24,16);p.e(8,10,4,4,'#D98B4A').e(12,8,3,3,'#D98B4A').e(9,9,1,1,'#6A3F28').r(14,5,8,2,'#8A5A3C').r(21,3,2,3,'#6A3F28').r(6,8,9,1,'#FFF3DC');p.line();return p.c})}
function boothA(q){return art('booth'+q,function(){var C=['#FF9CBA','#7FC4F0','#F2A04E','#8FA8E8'][q],p=PC(54,50),i;
p.r(7,20,3,26,'#B98A5B').r(44,20,3,26,'#B98A5B').r(6,33,42,13,'#FFF6E6').r(6,33,42,3,'#E3B988');
for(i=0;i<44;i++)for(var y=0;y<13;y++){var k=Math.round((12-y)*.45);if(i>=k&&i<44-k)p.r(5+i,8+y,1,1,Math.floor(i/6)%2?'#FFFFFF':C)}for(i=0;i<44;i++)p.r(5+i,21,1,(i%6>0&&i%6<5)?4:2,Math.floor(i/6)%2?'#F1E4EC':mix(C,'#5A2F55',.14));
p.r(25,1,2,8,'#B98A5B').r(27,1,9,5,'#FFD84A').r(27,1,9,1,'#FFF3B8');
if(q===0)p.r(14,38,10,7,'#C98A52').r(14,38,10,2,'#F9CC92').r(18,40,2,2,'#FFD84A').r(31,38,3,6,'#FF9CBA').r(36,39,3,5,'#9BD6A3');
if(q===1)p.r(13,39,12,4,'#4C9BE8').r(16,43,3,3,'#2F6FB5').r(24,40,3,2,'#FFD84A').e(35,41,3,3,'#FF9CBA').e(41,41,3,3,'#8FE0B0');
if(q===2)p.r(15,37,8,4,'#FFD84A').r(18,41,2,3,'#D9A21B').r(16,44,6,2,'#D9A21B').r(31,38,7,7,'#FFFFFF').r(33,40,3,3,'#E8505B');
if(q===3)p.e(17,42,4,4,'#FFFFFF').e(26,42,4,4,'#EAF2FF').e(35,42,4,4,'#FFFFFF').e(26,38,3,3,'#FFFFFF');
p.line();return p.c})}
function matA(c){return art('mat'+c,function(){var p=PC(46,26),i,j;for(j=0;j<18;j++)for(i=0;i<42;i++)p.r(2+i,5+j,1,1,(Math.floor(i/5)+Math.floor(j/5))%2?'#FFFFFF':c);p.r(8,3,13,9,'#C98A52').r(8,3,13,2,'#E9B67F').r(10,1,9,2,'#A36B3E').e(29,12,4,3,'#FFFFFF').r(27,11,2,2,'#8FC97A').r(30,11,2,2,'#F0708F').e(36,18,2,2,'#F29C5C');p.line();return p.c})}
function poolA(){return art('pool',function(){var p=PC(64,34);p.e(32,18,29,13,'#FF9CBA').e(32,16,29,13,'#FFC4D6').e(32,16,24,9,'#5FB6E8').e(32,17,23,8,'#8FD6F5');p.r(18,14,8,1,'#FFFFFF').r(34,19,10,1,'#FFFFFF').r(28,11,6,1,'#D6F2FF');p.e(42,14,5,3,'#FFD84A').e(42,14,2,1,'#8FD6F5').e(24,18,3,2,'#FFE680').r(26,16,2,1,'#F29C3E');p.line();return p.c})}
function parasolA(){return art('para',function(){var p=PC(50,52),i,y;p.r(24,12,2,36,'#FFFFFF').r(25,12,1,36,'#CFC5DA');for(y=0;y<15;y++){var w=Math.round(22*Math.sin((y+3)/18*1.57));for(i=-w;i<=w;i++)p.r(25+i,3+y,1,1,Math.floor((i+w)/(w*2+1)*6)%2?'#FFFFFF':'#FF8FA3')}p.r(10,42,30,3,'#F6C699').r(12,45,2,5,'#C98A62').r(36,45,2,5,'#C98A62').r(18,37,4,5,'#FFD84A').r(19,35,1,2,'#FF7AA2');p.line();return p.c})}
function tentA(){return art('tent',function(){var p=PC(64,50),y,i;for(y=0;y<18;y++){var w=Math.round((y+3)*1.45);p.r(32-w,3+y,w*2,1,'#FFFFFF');p.r(32,3+y,w,1,'#E6EBF5')}for(i=0;i<60;i++)p.r(2+i,21,1,i%8<5?4:2,Math.floor(i/8)%2?'#F0A04E':'#FFFFFF');p.r(4,24,3,23,'#A9A3B8').r(57,24,3,23,'#A9A3B8').r(12,36,40,3,'#D9A878').r(14,39,2,8,'#A9785A').r(48,39,2,8,'#A9785A').r(20,30,5,6,'#FFD84A').r(21,28,3,2,'#FFF3B8').r(31,31,4,5,'#C9D2DE').r(41,32,4,4,'#D98B5A');p.line();return p.c})}
function xmasA(){return art('xmas',function(){var p=PC(60,92),i,R=rng(5);p.r(26,78,8,11,'#A9775A').r(32,78,2,11,'#8A5C48');
[[52,27,24],[33,22,22],[16,16,20]].forEach(function(t){for(i=0;i<t[2]+4;i++){var w=Math.round(t[1]*(i+2)/(t[2]+5));p.r(30-w,t[0]+i,w*2,1,i>t[2]?'#3F8565':'#57A67E');if(i<t[2]-3)p.r(30-w+1,t[0]+i,Math.max(2,Math.round(w*.55)),1,'#7CC49A')}p.r(30-t[1]+3,t[0]+t[2]+2,8,2,'#FFFFFF');p.r(30+t[1]-12,t[0]+t[2]+2,9,2,'#FFFFFF')});
for(i=0;i<26;i++){var y=22+Math.floor(R()*54),m=Math.max(3,(y-14)*.33);p.r(30+(R()*2-1)*m,y,2,2,['#FF6F86','#FFD84A','#8FD0F5','#FFFFFF'][i%4])}
p.r(28,4,4,12,'#FFD84A').r(24,8,12,4,'#FFD84A').r(26,6,8,8,'#FFE680').r(29,7,2,4,'#FFFBE0');p.r(8,82,11,8,'#E8737F').r(12,82,3,8,'#FFF3B8').r(41,80,12,10,'#7FA8F0').r(41,84,12,2,'#FFFFFF').r(46,78,3,3,'#FFFFFF');p.line();return p.c})}
function snowmanA(){return art('sman',function(){var p=PC(34,44);p.e(17,33,11,9,'#FFFFFF').e(17,17,8,8,'#FFFFFF').e(20,36,6,5,'#E3ECF8').e(20,20,4,4,'#E9F0FA');p.r(10,4,14,3,'#6B5A8C').r(12,0,10,5,'#6B5A8C').r(12,3,10,1,'#FF7AA2').r(13,15,2,2,'#3B2638').r(19,15,2,2,'#3B2638').r(16,18,6,2,'#F59A4A').r(9,24,17,3,'#F0708F').r(22,26,3,7,'#F0708F').r(16,30,2,2,'#7A6A8C').r(16,35,2,2,'#7A6A8C').r(3,26,6,2,'#A9775A').r(26,27,6,2,'#A9775A');p.line('#8C98B8');return p.c})}
function buntA(w,q){return art('bunt'+w+q,function(){var p=PC(w,24),i,C=[['#FF9CBA','#FFFFFF','#FFE07A','#9BE0B0'],['#6FC3F0','#FFE07A','#FFFFFF','#FF9CBA'],['#F2A04E','#FFFFFF','#E8737F','#7FA8F0'],['#E8737F','#FFFFFF','#7CC49A','#FFE07A']][q];
for(i=0;i<w;i++){var t=i/(w-1),y=2+Math.round(Math.sin(t*3.14)*9);p.r(i,y,1,1,'#8C7BA8')}
for(i=4;i<w-6;i+=9){t=i/(w-1);y=3+Math.round(Math.sin(t*3.14)*9);var c=C[Math.floor(i/9)%4];p.r(i-2,y,7,2,c).r(i-1,y+2,5,2,c).r(i,y+4,3,2,c).r(i+1,y+6,1,2,mix(c,'#5A2F55',.2))}return p.c})}
function puddleA(){return art('pud',function(){var p=PC(30,14);p.e(15,7,13,5,'#7FB4DC').e(15,7,11,4,'#A9D6F2').r(8,5,7,1,'#FFFFFF').r(17,8,5,1,'#D9F0FF');return p.c})}
function gunA(){return art('gun',function(){var p=PC(18,12);p.r(2,3,12,4,'#FF9F45').r(2,3,12,1,'#FFD0A0').r(13,4,4,2,'#4C9BE8').r(4,7,3,4,'#4C9BE8').r(6,0,5,3,'#8FD6F5');p.line();return p.c})}
/* 계절마다 마을에 놓이는 축제 장식 */
function decor(q,add,o){
add(boothA(q),184,268,1,44,10);
var A=[[matA('#FF9CBA'),176,210],[matA('#8FC9F0'),84,220]],B=[[poolA(),178,214],[parasolA(),84,226]],C=[[tentA(),178,216],[tentA(),84,226]],D=[[xmasA(),180,218],[snowmanA(),84,222]];
[A,B,C,D][q].forEach(function(t){add(t[0],t[1],t[2],q>0,Math.min(48,t[0].width-8),9);if(q===0)o[o.length-1].b=t[2]-22});
var hang=function(x,y,w,b){o.push({c:buntA(w,q),x:x,y:y,b:b,bk:null})};
hang(218,222,72,267);hang(166,104,72,153);hang(262,104,72,153);hang(400,276,66,320);
if(q===2)hang(290,176,80,240),hang(370,176,80,240)}
