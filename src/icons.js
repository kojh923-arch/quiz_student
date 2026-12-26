/* ===== 이모지 대신 쓰는 도트 아이콘 (20×20) ===== */
var ICOC={};
function icoURL(n){
if(ICOC[n])return ICOC[n];
var p=PC(20,20),i,r=function(a,b,w,h,c){p.r(a,b,w,h,c)};
var face=function(c,l,d){p.e(10,10,8,8,c);p.e(8,7,4,3,l);r(4,16,12,2,d)};
switch(n){
case 'kor':r(2,4,16,12,'#7B6BD0');r(3,3,7,11,'#FFFFFF');r(11,3,6,11,'#FFFFFF');r(10,3,1,12,'#CFC5F2');for(i=0;i<3;i++){r(4,5+i*3,5,1,'#B9ACEA');r(12,5+i*3,4,1,'#B9ACEA')}break;
case 'mat':r(3,2,14,16,'#4C9BE8');r(5,4,10,4,'#E3F4D7');r(11,5,3,2,'#5FA36A');for(i=0;i<9;i++)r(5+(i%3)*4,10+Math.floor(i/3)*3-1,2,2,i%3===2?'#FFD84A':'#FFFFFF');break;
case 'eng':r(2,4,16,12,'#2FB5AA');r(2,4,16,2,'#7FDDD2');r(5,8,1,6,'#FFFFFF');r(8,8,1,6,'#FFFFFF');r(6,7,2,1,'#FFFFFF');r(6,10,2,1,'#FFFFFF');r(11,7,1,7,'#FFFFFF');r(12,10,2,1,'#FFFFFF');r(14,11,1,2,'#FFFFFF');r(12,13,2,1,'#FFFFFF');break;
case 'sci':r(8,2,4,6,'#DDF0FF');r(7,2,6,1,'#FFFFFF');for(i=0;i<9;i++)r(9-Math.floor(i*.75)-1,8+i,4+Math.floor(i*.75)*2,1,i<3?'#DDF0FF':'#F4A24C');r(6,13,2,2,'#FFD9A0');r(11,14,1,1,'#FFFFFF');r(9,11,2,2,'#FFD9A0');break;
case 'sta':r(2,6,3,8,'#3FAE76');r(5,4,3,12,'#6FD19B');r(12,4,3,12,'#6FD19B');r(15,6,3,8,'#3FAE76');r(8,9,4,2,'#8D95A8');r(5,4,1,12,'#B5EDCB');r(12,4,1,12,'#B5EDCB');break;
case 'men':p.e(6,7,4,4,'#FF7AA2').e(13,7,4,4,'#FF7AA2');for(i=0;i<8;i++)r(3+i,9+i,14-i*2,1,'#FF7AA2');p.e(5,6,1,1,'#FFD3E0');break;
case 'par':for(i=0;i<8;i++)r(10-i-1,2+i,i*2+2,1,'#F0705E');r(4,10,12,7,'#FFF3DC');r(8,12,4,5,'#B97A5A');r(13,3,2,4,'#B97A5A');r(5,11,2,3,'#9CD3F2');r(13,11,2,3,'#9CD3F2');break;
case 'fri':p.e(6,8,4,4,'#FFD9B8').e(14,8,4,4,'#FFD9B8');r(2,4,8,3,'#8A5A3C');r(11,4,8,3,'#F0A94E');r(4,8,1,2,'#3B2638');r(7,8,1,2,'#3B2638');r(13,8,1,2,'#3B2638');r(16,8,1,2,'#3B2638');r(2,13,8,5,'#7FB6EA');r(11,13,8,5,'#FFB3C8');break;
case 'str':case 'str0':face('#9BE3B0','#D3F7DC','#6CC98A');r(6,8,2,2,'#2F5B40');r(12,8,2,2,'#2F5B40');r(7,12,1,1,'#2F5B40');r(8,13,4,1,'#2F5B40');r(12,12,1,1,'#2F5B40');break;
case 'str1':face('#FFE07A','#FFF5C4','#EDBE45');r(6,8,2,2,'#6B4A10');r(12,8,2,2,'#6B4A10');r(7,13,6,1,'#6B4A10');break;
case 'str2':face('#FFB26B','#FFD8AE','#EB8B3C');r(5,8,3,1,'#6B3310');r(12,8,3,1,'#6B3310');r(7,14,1,1,'#6B3310');r(8,13,4,1,'#6B3310');r(12,14,1,1,'#6B3310');r(16,4,2,3,'#8FD0F5');break;
case 'str3':face('#FF7F88','#FFB9BE','#D9505C');[5,12].forEach(function(x){r(x,7,1,1,'#5A1020');r(x+2,7,1,1,'#5A1020');r(x+1,8,1,1,'#5A1020');r(x,9,1,1,'#5A1020');r(x+2,9,1,1,'#5A1020')});r(7,13,6,3,'#5A1020');r(8,13,4,1,'#FFFFFF');break;
case 'snd':r(3,8,4,5,'#7B5E9C');for(i=0;i<4;i++)r(7+i,7-i,1,7+i*2,'#7B5E9C');r(13,8,1,5,'#FF7AA2');r(15,6,1,9,'#FF7AA2');break;
case 'mute':r(3,8,4,5,'#A79BB5');for(i=0;i<4;i++)r(7+i,7-i,1,7+i*2,'#A79BB5');for(i=0;i<5;i++){r(13+i,8+i,1,1,'#E5604D');r(17-i,8+i,1,1,'#E5604D')}break;
case 'help':p.e(10,10,8,8,'#6FA8F0');r(7,5,6,2,'#FFFFFF');r(12,6,2,4,'#FFFFFF');r(9,9,4,2,'#FFFFFF');r(9,11,2,2,'#FFFFFF');r(9,14,2,2,'#FFFFFF');break;
case 'album':r(3,2,14,16,'#FF9CBA');r(3,2,3,16,'#E0688E');r(9,6,6,6,'#FFF3B8');p.e(11,8,1,1,'#FF7AA2');r(9,14,6,1,'#FFFFFF');break;
case 'turn':for(i=0;i<9;i++)r(5+i,3,1,2,'#5B8DEF');r(13,4,2,6,'#5B8DEF');r(11,9,6,1,'#5B8DEF');r(12,10,4,1,'#5B8DEF');r(13,11,2,1,'#5B8DEF');r(5,15,9,2,'#5B8DEF');r(4,10,2,6,'#5B8DEF');r(2,10,6,1,'#5B8DEF');r(3,9,4,1,'#5B8DEF');r(4,8,2,1,'#5B8DEF');break;
case 'box':r(2,7,16,11,'#E0A66E');r(2,7,16,2,'#F4C798');r(8,7,4,11,'#F7DDB8');r(9,1,2,4,'#7B5E9C');r(7,4,6,1,'#7B5E9C');r(8,5,4,1,'#7B5E9C');break;
case 'undo':r(6,5,8,2,'#7B5E9C');r(14,6,2,7,'#7B5E9C');r(7,13,8,2,'#7B5E9C');r(5,3,1,6,'#7B5E9C');r(4,4,1,4,'#7B5E9C');r(3,5,1,2,'#7B5E9C');break;
case 'lock':r(6,3,8,2,'#A79BB5');r(5,4,2,6,'#A79BB5');r(13,4,2,6,'#A79BB5');r(3,9,14,9,'#C9BED6');r(9,12,2,3,'#7B6A8C');break;
case 'check':for(i=0;i<4;i++)r(3+i,9+i,2,3,'#FFFFFF');for(i=0;i<8;i++)r(7+i,12-i,2,3,'#FFFFFF');break;
case 'talk':r(3,3,14,10,'#FFFFFF');r(6,13,3,3,'#FFFFFF');r(9,4,2,5,'#FF5C86');r(9,10,2,2,'#FF5C86');break;
}
if(n!=='check')p.line(n==='talk'?'#C9446F':'#5A4060');
return ICOC[n]=p.c.toDataURL()}
function ico(n,s,c){return '<img class="px ico '+(c||'')+'" src="'+icoURL(n)+'" width="'+(s||24)+'" height="'+(s||24)+'" alt="" draggable="false">'}
function strFace(v){return v>=80?'str3':v>=60?'str2':v>=30?'str1':'str0'}
function seasonIcon(q){return '<img class="px ico" src="'+art('sic'+q,function(){return {u:treeA(q,0).toDataURL()}}).u+'" width="31" height="40" alt="">'}
