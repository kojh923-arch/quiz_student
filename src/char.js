/* ---------- 종이 인형처럼 색과 소품을 바꿀 수 있는 주인공 ---------- */
var STK='#6e5047',CHAR_PAINT_ID=0;
function paintGradient(id, color, darker){
return '<linearGradient id="'+id+'" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+shade(color,1.08)+'"/><stop offset=".52" stop-color="'+color+'"/><stop offset="1" stop-color="'+shade(color,darker)+'"/></linearGradient>';
}
var MMO={
hair:[['spiky','삐죽 머리'],['short','단정 머리'],['bob','단발'],['twin','양갈래'],['bun','똥머리'],['long','긴 머리']],
hairColor:[['brown','갈색','#8A5A3C'],['black','검정','#3A3340'],['chestnut','밤색','#B8693A'],['blonde','금발','#F2C86A'],['pink','분홍','#F29BBB'],['sky','하늘','#7FB6EA']],
skin:[['light','밝은 피부','#FFE2CC'],['tan','보통 피부','#F6CBA6'],['brown','구릿빛 피부','#D9A27A']],
outfit:[['school','기본 교복'],['knit','가디건'],['overalls','멜빵바지'],['sailor','세일러복']],
color:[['sky','하늘색','#9AD0F5'],['pink','분홍색','#FFB7C5'],['mint','민트색','#A8E6CF'],['lemon','레몬색','#FFE29A'],['lavender','라벤더','#CDB8F0'],['peach','복숭아색','#FFC9A3'],['coral','산호색','#FF9E9E'],['white','흰색','#FFFFFF']],
hat:[['none','없음'],['ribbon','리본'],['cap','야구모자'],['crown','왕관'],['wizard','마법사 모자'],['bear','곰돌이 귀'],['cat','고양이 귀'],['headphone','헤드폰'],['leaf','새싹'],['beanie','털모자']],
glasses:[['none','없음'],['round','동그란 안경'],['heart','하트 선글라스']],
hand:[['none','없음'],['book','책'],['balloon','풍선'],['flower','꽃'],['bear','곰인형']]};
function mmc(g,k){var a=MMO[g].filter(function(o){return o[0]===k})[0];return a?a[2]:'#fff'}
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;r=Math.min(255,Math.round(r*f));g=Math.min(255,Math.round(g*f));b=Math.min(255,Math.round(b*f));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function hairBack(style,c){
var s='fill="'+c+'" stroke="'+STK+'" stroke-width="1.6" stroke-linejoin="round"';
if(style==='bob')return '<path d="M-45,4 Q-47,-42 0,-45 Q47,-42 45,4 Q45,34 36,41 L-36,41 Q-45,34 -45,4Z" '+s+'/>';
if(style==='long')return '<path d="M-44,0 Q-47,-42 0,-45 Q47,-42 44,0 L49,62 Q0,74 -49,62Z" '+s+'/>';
if(style==='twin')return '<circle cx="-49" cy="2" r="14" '+s+'/><circle cx="49" cy="2" r="14" '+s+'/><rect x="-55" y="-8" width="12" height="7" rx="3" fill="#FF8FB1" stroke="'+STK+'" stroke-width="1.6"/><rect x="43" y="-8" width="12" height="7" rx="3" fill="#FF8FB1" stroke="'+STK+'" stroke-width="1.6"/>';
if(style==='bun')return '<circle cx="0" cy="-50" r="15" '+s+'/>';
return ''}
function hairFront(style,c){
var s='fill="'+c+'" stroke="'+STK+'" stroke-width="1.6" stroke-linejoin="round"';
var base='<path d="M-42,-2 Q-46,-46 0,-46 Q46,-46 42,-2 Q38,-22 24,-25 Q12,-13 0,-27 Q-12,-13 -24,-25 Q-38,-22 -42,-2Z" '+s+'/>';
if(style==='spiky')base='<path d="M-42,-2 Q-48,-34 -34,-44 L-26,-54 L-16,-45 L-6,-58 L4,-46 L14,-56 L22,-44 L34,-50 Q48,-34 42,-2 Q38,-22 24,-25 Q12,-13 0,-27 Q-12,-13 -24,-25 Q-38,-22 -42,-2Z" '+s+'/>';
if(style==='bob'||style==='long')base='<path d="M-44,6 Q-48,-47 0,-47 Q48,-47 44,6 Q40,-18 26,-24 Q8,-30 0,-20 Q-8,-30 -26,-24 Q-40,-18 -44,6Z" '+s+'/>';
return base}
function hatSVG(h){
var o='stroke="'+STK+'" stroke-width="2" stroke-linejoin="round"';
if(h==='ribbon')return '<g transform="translate(26,-34)"><path d="M0,0 L-14,-9 L-14,9Z M0,0 L14,-9 L14,9Z" fill="#FF8FB1" '+o+'/><circle r="4.5" fill="#FF6B97" '+o+'/></g>';
if(h==='cap')return '<path d="M-41,-12 Q-42,-48 0,-48 Q42,-48 41,-12 Q0,-24 -41,-12Z" fill="#FF8A80" '+o+'/><path d="M-6,-17 L52,-12 Q56,-6 48,-4 L-8,-10Z" fill="#E8665D" '+o+'/><circle cx="0" cy="-48" r="3" fill="#fff" '+o+'/>';
if(h==='crown')return '<path d="M-22,-40 L-24,-62 L-11,-52 L0,-68 L11,-52 L24,-62 L22,-40Z" fill="#FFD84A" '+o+'/><circle cx="0" cy="-58" r="3" fill="#FF6B97"/>';
if(h==='wizard')return '<path d="M-38,-30 L0,-84 L38,-30 Q0,-20 -38,-30Z" fill="#9C8CE8" '+o+'/><path d="M-40,-30 Q0,-18 40,-30" fill="none" stroke="#FFD84A" stroke-width="5"/><circle cx="8" cy="-52" r="3.5" fill="#FFD84A"/>';
if(h==='bear')return '<circle cx="-30" cy="-36" r="11" fill="#B98055" '+o+'/><circle cx="-30" cy="-36" r="5" fill="#E8B796"/><circle cx="30" cy="-36" r="11" fill="#B98055" '+o+'/><circle cx="30" cy="-36" r="5" fill="#E8B796"/>';
if(h==='cat')return '<path d="M-38,-26 L-34,-58 L-14,-42Z" fill="#FFB7C5" '+o+'/><path d="M38,-26 L34,-58 L14,-42Z" fill="#FFB7C5" '+o+'/>';
if(h==='headphone')return '<path d="M-44,2 Q-46,-52 0,-52 Q46,-52 44,2" fill="none" stroke="#7D8FCF" stroke-width="6" stroke-linecap="round"/><rect x="-52" y="-6" width="14" height="22" rx="6" fill="#FF8FB1" '+o+'/><rect x="38" y="-6" width="14" height="22" rx="6" fill="#FF8FB1" '+o+'/>';
if(h==='leaf')return '<path d="M0,-44 Q-14,-56 -16,-68 Q-2,-66 0,-44Z" fill="#7BD88F" '+o+'/><path d="M0,-44 Q14,-56 16,-68 Q2,-66 0,-44Z" fill="#9BE8A6" '+o+'/>';
if(h==='beanie')return '<path d="M-41,-14 Q-42,-50 0,-50 Q42,-50 41,-14Z" fill="#FFB38A" '+o+'/><rect x="-43" y="-20" width="86" height="12" rx="6" fill="#FF9A6B" '+o+'/><circle cx="0" cy="-54" r="7" fill="#fff" '+o+'/>';
return ''}
function glassesSVG(g){
if(g==='round')return '<g fill="rgba(255,255,255,.25)" stroke="#5A4A5A" stroke-width="2.4"><circle cx="-14" cy="5" r="10.5"/><circle cx="14" cy="5" r="10.5"/><path d="M-3.5,5 L3.5,5" fill="none"/></g>';
if(g==='heart')return '<g fill="#FF8FB1" stroke="#6B4A4A" stroke-width="1.8"><path d="M-14,16 C-30,4 -22,-6 -14,2 C-6,-6 2,4 -14,16Z"/><path d="M14,16 C-2,4 6,-6 14,2 C22,-6 30,4 14,16Z"/></g>';
return ''}
function eyesSVG(f){
var D='#3A2A2E',L=-14,Rr=14,e=function(x){return '<ellipse cx="'+x+'" cy="5" rx="4.3" ry="5.6" fill="'+D+'"/><circle cx="'+(x-1.4)+'" cy="2.6" r="1.7" fill="#fff"/><circle cx="'+(x+1.6)+'" cy="7" r=".9" fill="#fff"/>'};
var arc=function(x,up){return '<path d="M'+(x-5)+','+(up?8:3)+' Q'+x+','+(up?-1:11)+' '+(x+5)+','+(up?8:3)+'" fill="none" stroke="'+D+'" stroke-width="3" stroke-linecap="round"/>'};
var heart=function(x){return '<path d="M'+x+',11 C'+(x-12)+',2 '+(x-6)+',-4 '+x+',2 C'+(x+6)+',-4 '+(x+12)+',2 '+x+',11Z" fill="#FF6B97"/>'};
if(f==='sparkle')return '<g class="eyes">'+arc(L,1)+arc(Rr,1)+'</g>';
if(f==='sleepy'||f==='sad')return '<g class="eyes">'+arc(L,0)+arc(Rr,0)+(f==='sad'?'<path d="M-17,13 Q-19,18 -16,19 Q-13,18 -17,13Z" fill="#8CCBFF"/>':'')+'</g>';
if(f==='wink')return '<g class="eyes">'+e(L)+arc(Rr,1)+'</g>';
if(f==='heart')return '<g class="eyes">'+heart(L)+heart(Rr)+'</g>';
return '<g class="eyes blink">'+e(L)+e(Rr)+'</g>'}
function mouthSVG(f){
var D='#3A2A2E';
if(f==='sparkle')return '<path d="M-6,14 Q0,29 6,14Z" fill="#C0394E" stroke="'+D+'" stroke-width="2" stroke-linejoin="round"/><path d="M-3,21 Q0,25 3,21Z" fill="#FF8FA3"/>';
if(f==='sad')return '<path d="M-5,21 Q0,14 5,21" fill="none" stroke="'+D+'" stroke-width="2.6" stroke-linecap="round"/>';
if(f==='sleepy')return '<ellipse cx="0" cy="18" rx="3" ry="2.4" fill="#C0394E" opacity=".85"/>';
if(f==='wink'||f==='heart')return '<path d="M-6,14 Q0,24 6,14" fill="none" stroke="'+D+'" stroke-width="2.6" stroke-linecap="round"/>';
return '<path d="M-4.5,16 Q0,21 4.5,16" fill="none" stroke="'+D+'" stroke-width="2.6" stroke-linecap="round"/>'}
function handSVG(h,x,y){
var o='stroke="'+STK+'" stroke-width="2" stroke-linejoin="round"';
if(h==='book')return '<g transform="translate('+x+','+y+')"><rect x="-13" y="-12" width="26" height="22" rx="3" fill="#FFD0A8" '+o+'/><path d="M0,-12 L0,10" '+o+'/><path d="M-9,-6 L-3,-6 M-9,0 L-3,0 M3,-6 L9,-6 M3,0 L9,0" stroke="#B98055" stroke-width="1.6"/></g>';
if(h==='balloon')return '<g transform="translate('+x+','+y+')"><path d="M0,0 Q-4,-20 6,-34" fill="none" stroke="#8A7A8A" stroke-width="1.6"/><ellipse cx="6" cy="-46" rx="12" ry="14" fill="#FF8FB1" '+o+'/><circle cx="2" cy="-52" r="3" fill="#fff" opacity=".7"/></g>';
if(h==='flower')return '<g transform="translate('+x+','+y+')"><path d="M0,0 L0,-18" stroke="#5BBE78" stroke-width="3" stroke-linecap="round"/><g fill="#FFB7C5" '+o+'><circle cx="0" cy="-27" r="6"/><circle cx="-7" cy="-22" r="6"/><circle cx="7" cy="-22" r="6"/><circle cx="-4" cy="-31" r="6"/><circle cx="4" cy="-31" r="6"/></g><circle cx="0" cy="-26" r="4" fill="#FFD84A"/></g>';
if(h==='bear')return '<g transform="translate('+x+','+(y-6)+')"><circle cx="-8" cy="-9" r="5" fill="#B98055" '+o+'/><circle cx="8" cy="-9" r="5" fill="#B98055" '+o+'/><ellipse cx="0" cy="0" rx="12" ry="11" fill="#C99A70" '+o+'/><circle cx="-4" cy="-2" r="1.6" fill="#3A2A2E"/><circle cx="4" cy="-2" r="1.6" fill="#3A2A2E"/><ellipse cx="0" cy="3" rx="3.5" ry="2.6" fill="#F3D6BD"/></g>';
return ''}
/* L: {skin,hair,hairColor,color,hat,glasses,hand}, o: {face, pose, g(성별), s(성장 0~1)} */
function charSVG(L,o,cls){
o=o||{};var s=Math.max(0,Math.min(1,o.s||0)),pose=o.pose||'idle',face=o.face||'smile',g=o.g||'m';
var skin=mmc('skin',L.skin),hc=mmc('hairColor',L.hairColor),oc=L.color?mmc('color',L.color):(g==='f'?'#FFB7C5':'#9AD0F5');
var botc=g==='f'?shade(oc,.9):'#8EA3D8';
var R=34-5*s,k=R/40,legH=26+14*s,bodyH=36+14*s,feet=169,legTop=feet-legH,bodyBot=legTop+4,bodyTop=bodyBot-bodyH,cy=bodyTop-R*.70;
var st='stroke="'+STK+'" stroke-width="1.6" stroke-linejoin="round"';
var id='paper-'+(++CHAR_PAINT_ID);
var filters='<defs>'+paintGradient(id+'-skin',skin,.88)+paintGradient(id+'-hair',hc,.73)+
paintGradient(id+'-top',oc,.81)+paintGradient(id+'-bottom',botc,.82)+
'<filter id="'+id+'-grain" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">'+
'<feTurbulence type="fractalNoise" baseFrequency=".52" numOctaves="3" seed="8" result="noise"/>'+
'<feColorMatrix in="noise" type="saturate" values="0" result="gray"/><feComposite in="gray" in2="SourceAlpha" operator="in" result="paper"/>'+
'<feComponentTransfer in="paper" result="texture"><feFuncA type="linear" slope=".19"/></feComponentTransfer>'+
'<feBlend in="SourceGraphic" in2="texture" mode="multiply"/></filter></defs>';
var h='<svg class="chr '+(cls||'')+'" viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
h+=filters+'<ellipse cx="60" cy="'+(feet+1)+'" rx="24" ry="4.5" fill="rgba(90,60,70,.18)"/><g filter="url(#'+id+'-grain)">';
h+='<g transform="translate(60,'+cy+') scale('+k+')">'+hairBack(L.hair,hc)+'</g>';
/* 다리·신발 */
h+='<rect x="47" y="'+legTop+'" width="10" height="'+(legH-5)+'" rx="5" fill="'+skin+'" '+st+'/><rect x="63" y="'+legTop+'" width="10" height="'+(legH-5)+'" rx="5" fill="'+skin+'" '+st+'/>';
var shoe=g==='f'?'#F4A6B8':'#8FA8E0';
h+='<ellipse cx="50" cy="'+(feet-4)+'" rx="8.8" ry="5.2" fill="'+shoe+'" '+st+'/><ellipse cx="70" cy="'+(feet-4)+'" rx="8.8" ry="5.2" fill="'+shoe+'" '+st+'/>';
/* 몸통 */
var bw=39,bx=60-bw/2,sy=bodyTop+9;
var armL='<g class="arm aL" style="transform-origin:'+(bx+3)+'px '+sy+'px"><rect x="'+(bx-7)+'" y="'+(sy-3)+'" width="11" height="'+(16+12*s)+'" rx="5.5" fill="'+oc+'" '+st+'/><circle cx="'+(bx-1.5)+'" cy="'+(sy+13+12*s)+'" r="5.6" fill="'+skin+'" '+st+'/></g>';
var armR='<g class="arm aR" style="transform-origin:'+(bx+bw-3)+'px '+sy+'px"><rect x="'+(bx+bw-4)+'" y="'+(sy-3)+'" width="11" height="'+(16+12*s)+'" rx="5.5" fill="'+oc+'" '+st+'/><circle cx="'+(bx+bw+1.5)+'" cy="'+(sy+13+12*s)+'" r="5.6" fill="'+skin+'" '+st+'/></g>';
h+=armL;
if(g==='f')h+='<path d="M'+(bx+2)+','+(bodyBot-bodyH*0.45)+' L'+(bx-7)+','+(bodyBot+3)+' Q60,'+(bodyBot+9)+' '+(bx+bw+7)+','+(bodyBot+3)+' L'+(bx+bw-2)+','+(bodyBot-bodyH*0.45)+'Z" fill="'+botc+'" '+st+'/>';
else h+='<rect x="'+(bx+1)+'" y="'+(bodyBot-bodyH*0.5)+'" width="'+(bw-2)+'" height="'+(bodyH*0.5+2)+'" rx="8" fill="'+botc+'" '+st+'/>';
h+='<rect x="'+bx+'" y="'+bodyTop+'" width="'+bw+'" height="'+(bodyH*0.66)+'" rx="10" fill="'+oc+'" '+st+'/>';
h+='<path d="M52,'+(bodyTop+1)+' Q60,'+(bodyTop+9)+' 68,'+(bodyTop+1)+'" fill="#fff" '+st+' stroke-width="1.8"/>';
var LVL=o.lv||0;
if(L.outfit==='knit'){
h+='<path d="M60,'+(bodyTop+7)+' v'+(bodyH*.54)+' M54,'+(bodyTop+19)+' h-7 m19,0 h7" stroke="'+shade(oc,.66)+'" stroke-width="1.5" fill="none"/>';
[11,17,23].forEach(function(y){h+='<circle cx="60" cy="'+(bodyTop+y)+'" r="1.4" fill="#FFF0D7"/>'});
}else if(L.outfit==='overalls'){
h+='<path d="M49,'+(bodyTop+2)+' L50,'+(bodyTop+22)+' H70 L71,'+(bodyTop+2)+' M45,'+(bodyTop+26)+' V'+(bodyBot+2)+' H75 V'+(bodyTop+26)+'Z" fill="'+botc+'" stroke="'+STK+'" stroke-width="1.4"/>'+
'<path d="M55,'+(bodyTop+23)+' h10 l-2,5 h-6Z" fill="#F4DCC1"/>';
}else if(L.outfit==='sailor'){
h+='<path d="M45,'+(bodyTop+3)+' Q60,'+(bodyTop+27)+' 75,'+(bodyTop+3)+' L69,'+(bodyTop+1)+' L60,'+(bodyTop+11)+' L51,'+(bodyTop+1)+'Z" fill="#FFF8E9" stroke="'+STK+'" stroke-width="1.4"/>'+
'<path d="M60,'+(bodyTop+14)+' l-7,6 7,-2 7,2Z" fill="#B76F7D"/>';
}else if(LVL>=1){var tc=g==='f'?'#E8607F':'#4A6FD0';h+='<path d="M52,'+(bodyTop+1)+' L60,'+(bodyTop+10)+' L68,'+(bodyTop+1)+'" fill="#fff" '+st+' stroke-width="1.8"/>';if(g==='f')h+='<path d="M60,'+(bodyTop+9)+' l-6,4 3,5 3,-3 3,3 3,-5Z" fill="'+tc+'" '+st+' stroke-width="1.4"/>';else h+='<path d="M58,'+(bodyTop+9)+' h4 l1.5,12 -3.5,3 -3.5,-3Z" fill="'+tc+'" '+st+' stroke-width="1.4"/>';if(LVL>=2)h+='<path d="M'+(bx+2)+','+(bodyTop+12)+' L'+(bx+2)+','+(bodyTop+bodyH*0.62)+' M'+(bx+bw-2)+','+(bodyTop+12)+' L'+(bx+bw-2)+','+(bodyTop+bodyH*0.62)+'" stroke="'+STK+'" stroke-width="1.4" opacity=".5" fill="none"/>'}
else if(s<0.55)h+='<path d="M60,'+(bodyTop+bodyH*0.3)+' l2.4,5 5.4,.7 -4,3.7 1,5.3 -4.8,-2.6 -4.8,2.6 1,-5.3 -4,-3.7 5.4,-.7Z" fill="#fff" opacity=".9"/>';
else if(LVL<1)h+='<rect x="'+(bx+2)+'" y="'+(bodyTop+bodyH*0.32)+'" width="'+(bw-4)+'" height="5" fill="#fff" opacity=".7"/>';
h+=armR;
/* 머리 */
h+='<g class="student-head"><g transform="translate(60,'+cy+') scale('+k+')">';
h+='<circle cx="-40" cy="6" r="6.5" fill="'+skin+'" '+st+'/><circle cx="40" cy="6" r="6.5" fill="'+skin+'" '+st+'/>';
h+='<path d="M-38,-4 Q-39,-34 0,-38 Q39,-34 38,-4 Q37,28 16,36 Q0,43 -16,36 Q-37,28 -38,-4Z" fill="'+skin+'" '+st+'/>';
h+=eyesSVG(face)+'<ellipse cx="-26" cy="14" rx="7" ry="4.6" fill="#FF9DA8" opacity=".55"/><ellipse cx="26" cy="14" rx="7" ry="4.6" fill="#FF9DA8" opacity=".55"/>'+mouthSVG(face);
h+=glassesSVG(L.glasses);
h+=hairFront(L.hair,hc);
h+='<path d="M-29,-16 Q-21,-37 -5,-39 M-16,-22 Q-10,-35 1,-41 M6,-39 Q20,-37 30,-20 M18,-25 Q23,-29 29,-26" fill="none" stroke="'+shade(hc,1.26)+'" stroke-width="1.5" stroke-linecap="round" opacity=".8"/>';

h+=hatSVG(L.hat);
h+='</g></g>';
var hy=bodyTop+bodyH*.62;
if(pose==='study'){
h+=studyNotebook(60,hy+1);
}else if(L.hand&&L.hand!=='none')h+=handSVG(L.hand,bx+bw+4,hy+2);
h+='</g></svg>';
return [[skin,'skin'],[hc,'hair'],[oc,'top'],[botc,'bottom']].reduce(function(markup,entry){
return markup.split('fill="'+entry[0]+'"').join('fill="url(#'+id+'-'+entry[1]+')"');
},h)}

function studyNotebook(x,y){
var st='stroke="#6e5047" stroke-width="1.6" stroke-linejoin="round"';
return '<g class="student-notebook" transform="translate('+x+','+y+')">'+
'<path d="M0,0 Q-12,-8 -23,-6 L-19,12 Q-11,11 0,16 Q11,11 19,12 L23,-6 Q12,-8 0,0Z" fill="#CA7F6A" '+st+'/>'+
'<path d="M0,-2 Q-11,-10 -21,-8 L-18,10 Q-9,9 0,14 Q9,9 18,10 L21,-8 Q10,-10 0,-2Z" fill="#FFF3D7" '+st+'/>'+
'<path d="M0,-2 V13 M-16,-3 l10,3 m-9,2 8,2 M7,0 l8,-2 m-8,6 8,-2" stroke="#B9987F" stroke-width="1.1" fill="none"/>'+
'<path class="turning-sheet" d="M0,-2 Q10,-10 21,-8 L18,10 Q9,9 0,14Z" fill="#FFFAEC" stroke="#BD9D86" stroke-width="1.1"/>'+'</g>';
}

/* Landmarks of the original full-body paintings, normalized to 100 × 300. */
var PAINTED_STUDENTS={
m0:{w:115,eyes:57,head:44,neck:85,hem:177,shirt:'36,93 61,88 75,98 90,142 82,151 78,177 47,178 29,164 27,132',hair:'20,40 25,16 45,4 66,6 84,19 91,42 82,58 71,47 65,36 55,52 41,57 33,66'},
m1:{w:101,eyes:43,head:38,neck:69,hem:169,shirt:'31,77 49,69 68,74 82,85 94,151 89,166 72,169 31,170 11,164 5,151 17,94',hair:'13,35 21,17 39,4 69,5 90,26 88,47 72,38 61,28 53,43 40,37 30,48 20,53'},
m2:{w:99,eyes:38,head:32,neck:68,hem:162,shirt:'27,70 48,64 68,72 81,83 92,147 85,164 58,159 29,165 10,153 12,107 18,81',hair:'19,31 26,15 42,4 69,6 84,15 90,34 79,45 73,31 62,33 52,40 38,37 29,47'},
f0:{w:139,eyes:58,head:44,neck:89,hem:207,shirt:'43,93 58,96 69,93 70,130 83,205 61,212 33,203 28,195 39,137',hair:'12,91 19,75 22,30 40,8 65,4 83,21 90,62 98,100 77,124 72,92 77,62 70,42 62,34 58,47 44,51 34,65 40,91 31,117 10,121'},
f1:{w:115,eyes:51,head:40,neck:79,hem:164,shirt:'29,81 51,72 71,79 89,145 92,160 73,167 32,166 15,157 13,148',hair:'7,91 18,60 22,26 36,10 53,4 74,10 86,32 90,69 99,104 84,123 78,96 73,77 77,55 71,34 59,30 50,44 38,48 35,63 36,86 23,112 9,115'},
f2:{w:117,eyes:46,head:36,neck:77,hem:164,shirt:'32,85 51,74 73,81 79,101 91,164 76,165 69,151 56,161 32,160 21,169 18,164',hair:'7,100 15,79 20,37 28,18 45,7 68,4 82,19 88,59 98,93 90,111 81,105 77,77 80,56 70,37 61,27 53,39 43,46 34,59 38,85 25,116 13,116'}
};
var PAINT_HAIR={black:'grayscale(.92) brightness(.62)',chestnut:'sepia(.25) saturate(1.9) hue-rotate(-10deg)',blonde:'sepia(.7) saturate(1.55) brightness(1.57)',pink:'sepia(.6) saturate(2.5) hue-rotate(295deg) brightness(1.55)',sky:'sepia(.65) saturate(2) hue-rotate(155deg) brightness(1.45)'};
function paintedStudent(g,lv){return (g==='f'?'f':'m')+Math.min(2,Math.max(0,lv||0))}
function paintedAvatar(look,g,lv,pose){
var key=paintedStudent(g,lv),a=PAINTED_STUDENTS[key],src=ART['student/'+key];
if(!src)return charSVG(look,{g:g,lv:lv,pose:pose});
var id='painting-'+(++CHAR_PAINT_ID),defs='',parts='',detail='',neck=a.neck;
var base='<image id="'+id+'" href="'+src+'" width="100" height="300" preserveAspectRatio="none"/>';
function clip(part,polygon){
var tag=id+'-'+part;
defs+='<clipPath id="'+tag+'"><polygon points="'+polygon+'"/></clipPath>';
return 'url(#'+tag+')';
}
if(look.hairColor&&PAINT_HAIR[look.hairColor]){
parts+='<g clip-path="'+clip('hair',a.hair)+'"><use href="#'+id+'" style="filter:'+PAINT_HAIR[look.hairColor]+'"/></g>';
}
if(look.skin&&look.skin!=='light'){
var y=a.eyes;
var skin='33,'+(y-2)+' 41,'+(y-12)+' 67,'+(y-12)+' 76,'+(y-2)+' 72,'+(y+16)+' 60,'+(y+24)+' 44,'+(y+22)+' 34,'+(y+12);
parts+='<g clip-path="'+clip('skin',skin)+'"><use href="#'+id+'" style="filter:brightness('+(look.skin==='brown'?'.76':'.90')+') saturate(1.2)"/></g>';
}
if(look.color){
parts+='<g clip-path="'+clip('outfit',a.shirt)+'"><rect width="100" height="300" fill="'+mmc('color',look.color)+'" opacity=".54" style="mix-blend-mode:color"/><rect width="100" height="300" fill="'+mmc('color',look.color)+'" opacity=".15"/></g>';
}
if(look.outfit==='knit')detail+='<path d="M50,'+(neck+12)+' v'+Math.max(30,a.hem-neck-24)+' M32,'+(neck+50)+' h10 m16,0 h10" stroke="#574032" opacity=".52" stroke-width="1.4" fill="none"/>'+
[21,32,43].map(function(y){return '<circle cx="52" cy="'+(neck+y)+'" r="1.7" fill="#ffead0" stroke="#9c765b" stroke-width=".6"/>'}).join('');
if(look.outfit==='overalls')detail+='<path d="M37,'+(neck+5)+' l3,35 h24 l3,-35 M36,'+(neck+35)+' h30 l4,35 q-20,10 -40,0Z" fill="'+(look.color?mmc('color',look.color):'#8296ae')+'" fill-opacity=".88" stroke="#786659" stroke-width="1.2"/><path d="M40,'+(neck+51)+' h21 l-3,10 h-15Z" fill="#f6e2be" fill-opacity=".75"/>';
if(look.outfit==='sailor')detail+='<path d="M30,'+(neck+6)+' L50,'+(neck+31)+' 72,'+(neck+6)+' 64,'+neck+' 50,'+(neck+15)+' 38,'+neck+'Z" fill="#fff4dd" stroke="#8f7565" stroke-width="1.2"/><path d="M50,'+(neck+22)+' l-9,12 9,-4 8,4Z" fill="#b8767d"/>';
var defaultHair=g==='f'?'long':'spiky';
if(look.hair&&look.hair!==defaultHair){
var h=mmc('hairColor',look.hairColor||'brown');
var style=look.hair==='bun'||look.hair==='twin'?hairBack(look.hair,h):hairFront(look.hair,h);
detail+='<g transform="translate(53,'+(a.head+3)+') scale(.69 .77)" opacity=".84">'+style+'</g>';
}
if(look.hat&&look.hat!=='none')detail+='<g transform="translate(53,'+(a.head+2)+') scale(.72 .77)" opacity=".91">'+hatSVG(look.hat)+'</g>';
if(look.glasses&&look.glasses!=='none')detail+='<g transform="translate(54,'+(a.eyes-3)+') scale(.84 .74)" opacity=".92">'+glassesSVG(look.glasses)+'</g>';
if(pose==='study')detail+='<g transform="translate(51,'+(neck+51)+') scale(1.05 1.3)">'+studyNotebook(0,0)+'</g>';
else if(look.hand&&look.hand!=='none')detail+=handSVG(look.hand,79,neck+86);
return '<svg class="painted-avatar" viewBox="0 0 100 300" preserveAspectRatio="none" style="--paint-ratio:'+a.w+'/300" aria-hidden="true"><defs>'+defs+'</defs>'+base+parts+detail+'</svg>';
}
