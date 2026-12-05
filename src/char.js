/* ---------- 종이 인형처럼 색과 소품을 바꿀 수 있는 주인공 ---------- */
var STK='#6e5047',CHAR_PAINT_ID=0;
function paintGradient(id, color, darker){
return '<linearGradient id="'+id+'" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="'+shade(color,1.08)+'"/><stop offset=".52" stop-color="'+color+'"/><stop offset="1" stop-color="'+shade(color,darker)+'"/></linearGradient>';
}
var MMO={
hair:[['spiky','포슬 머리'],['short','단정 머리'],['bob','단발'],['twin','양갈래'],['bun','똥머리'],['long','긴 머리']],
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
var shape='M-40,2 C-44,-16 -40,-30 -29,-36 C-19,-46 9,-49 24,-40 C40,-33 45,-15 36,4 C32,-12 27,-16 20,-19 C11,-11 1,-13 -4,-17 C-11,-10 -23,-9 -28,-13 Q-34,-8 -40,2Z';
if(style==='spiky')shape='M-39,4 C-44,-8 -43,-17 -37,-24 Q-46,-27 -39,-33 Q-32,-37 -25,-34 Q-29,-43 -18,-45 Q-8,-48 -2,-41 Q0,-51 10,-49 Q20,-48 22,-41 Q31,-42 37,-35 Q45,-23 36,1 Q33,-12 23,-18 C15,-11 6,-11 1,-18 C-7,-10 -16,-10 -22,-16 Q-30,-14 -39,4Z';
if(style==='bob'||style==='long')shape='M-41,9 C-50,-17 -39,-41 -20,-46 C-4,-52 10,-48 15,-44 C34,-43 44,-25 43,-7 L37,12 Q31,-15 16,-25 Q11,-32 8,-34 C2,-22 -11,-15 -28,-10 Q-37,-7 -41,9Z';
var line='M-28,-23 Q-15,-35 3,-38 M-16,-20 Q-8,-33 5,-39 M14,-37 Q30,-29 33,-17';
return '<path d="'+shape+'" fill="'+c+'" stroke="'+STK+'" stroke-width="1.5"/><path d="'+line+'" fill="none" stroke="'+shade(c,1.22)+'" stroke-width="1.25" stroke-linecap="round" opacity=".75"/>';
}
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
var dark='#4B3635',left=-15,right=11;
function eye(x){
return '<path d="M'+(x-5)+',4 q5,-4 10,0" fill="none" stroke="'+dark+'" stroke-width="1.1"/>'+
'<ellipse cx="'+(x+1)+'" cy="5" rx="3.05" ry="4.25" fill="'+dark+'"/><circle cx="'+(x+1.7)+'" cy="3.8" r="1.05" fill="#FFF7ED"/>';
}
function arc(x,high){
return '<path d="M'+(x-4)+','+(high?7:4)+' q4,'+(high?-5:4)+' 8,0" fill="none" stroke="'+dark+'" stroke-width="1.7" stroke-linecap="round"/>';
}
if(f==='focus')return '<g class="eyes">'+eye(left)+eye(right)+'</g>';
if(f==='sparkle'||f==='heart')return '<g class="eyes">'+arc(left,true)+arc(right,true)+'</g>';
if(f==='sleepy'||f==='sad')return '<g class="eyes">'+arc(left,false)+arc(right,false)+(f==='sad'?'<path d="M12,10 q-4,6 0,7 q4,-1 0,-7" fill="#8CCBFF"/>':'')+'</g>';
if(f==='wink')return '<g class="eyes">'+eye(left)+arc(right,true)+'</g>';
return '<g class="eyes blink">'+eye(left)+eye(right)+'</g>';
}
function mouthSVG(f){
var D='#3A2A2E';
if(f==='sparkle')return '<path d="M-6,14 Q0,29 6,14Z" fill="#C0394E" stroke="'+D+'" stroke-width="2" stroke-linejoin="round"/><path d="M-3,21 Q0,25 3,21Z" fill="#FF8FA3"/>';
if(f==='focus')return '<path d="M1,18 Q5,20 8,17" fill="none" stroke="'+D+'" stroke-width="1.4" stroke-linecap="round"/>';
if(f==='sad')return '<path d="M-5,21 Q0,14 5,21" fill="none" stroke="'+D+'" stroke-width="2.6" stroke-linecap="round"/>';
if(f==='sleepy')return '<ellipse cx="0" cy="18" rx="3" ry="2.4" fill="#C0394E" opacity=".85"/>';
if(f==='wink'||f==='heart')return '<path d="M-6,14 Q0,24 6,14" fill="none" stroke="'+D+'" stroke-width="2.6" stroke-linecap="round"/>';
return '<path d="M-2,16 Q3,21 8,16" fill="none" stroke="'+D+'" stroke-width="1.8" stroke-linecap="round"/>'}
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
var botc=g==='f'?shade(oc,.80):'#747FA0';
var R=31-3*s,k=R/40,legH=29+16*s,bodyH=39+12*s,feet=169,legTop=feet-legH,bodyBot=legTop+4,bodyTop=bodyBot-bodyH,cy=bodyTop-R*.75;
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
h+='<g class="student-legs"><rect x="47" y="'+legTop+'" width="10" height="'+(legH-5)+'" rx="5" fill="'+skin+'" '+st+'/><rect x="63" y="'+legTop+'" width="10" height="'+(legH-5)+'" rx="5" fill="'+skin+'" '+st+'/>';
var shoe=g==='f'?'#B87675':'#9E725A';
h+='<path d="M45,'+(feet-10)+' h11 l5,7 q-2,4 -16,3 q-5,-3 0,-10Z M64,'+(feet-11)+' h11 l6,6 q-1,5 -16,4 q-5,-2 -1,-10Z" fill="'+shoe+'" '+st+'/>'+
'<path d="M45,'+(feet-3)+' h13 m7,-1 h13" stroke="#FAE3CD" stroke-width="1.5" fill="none"/></g>';
/* 몸통 */
var bw=37,bx=60-bw/2,sy=bodyTop+9;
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
/* 얼굴과 머리카락 */
h+='<g class="student-head"><g transform="translate(60,'+cy+') scale('+k+')">';
h+='<path d="M-35,1 q-12,-4 -10,7 q1,7 10,8 M33,2 q8,-4 7,4 q0,5 -6,7" fill="'+skin+'" '+st+'/>';
h+='<path d="M-37,-4 C-39,-28 -27,-39 -4,-39 C21,-40 36,-28 37,-8 Q38,-2 36,8 L40,13 35,16 C31,29 22,36 7,38 C-15,40 -31,30 -35,12Z" fill="'+skin+'" '+st+'/>';
h+='<path d="M-22,-3 q6,-3 11,-.4 M6,-4 q6,-2 10,0" fill="none" stroke="'+shade(hc,.72)+'" stroke-width="1.25" stroke-linecap="round"/>';
h+=eyesSVG(face)+'<ellipse cx="-24" cy="13" rx="6" ry="3.3" fill="#E98787" opacity=".45"/><ellipse cx="25" cy="12" rx="5.5" ry="3.2" fill="#E98787" opacity=".43"/>'+
'<path d="M2,7 l2,5 -2,.7" fill="none" stroke="#AA725E" stroke-width="1.15" stroke-linecap="round"/>'+mouthSVG(face);
h+=hairFront(L.hair,hc);
h+=glassesSVG(L.glasses);
h+=hatSVG(L.hat);
h+='</g></g>';
var hy=bodyTop+bodyH*.62;
if(pose==='study'){
h+='<g class="student-notebook" transform="translate(60,'+(hy+1)+')">'+
'<path d="M0,0 Q-12,-8 -23,-6 L-19,12 Q-11,11 0,16 Q11,11 19,12 L23,-6 Q12,-8 0,0Z" fill="#CA7F6A" '+st+'/>'+
'<path d="M0,-2 Q-11,-10 -21,-8 L-18,10 Q-9,9 0,14 Q9,9 18,10 L21,-8 Q10,-10 0,-2Z" fill="#FFF3D7" '+st+'/>'+
'<path d="M0,-2 V13 M-16,-3 l10,3 m-9,2 8,2 M7,0 l8,-2 m-8,6 8,-2" stroke="#B9987F" stroke-width="1.1" fill="none"/>'+
'<path class="turning-sheet" d="M0,-2 Q10,-10 21,-8 L18,10 Q9,9 0,14Z" fill="#FFFAEC" stroke="#BD9D86" stroke-width="1.1"/>'+
'</g>';
}else if(L.hand&&L.hand!=='none')h+=handSVG(L.hand,bx+bw+4,hy+2);
h+='</g></svg>';
return [[skin,'skin'],[hc,'hair'],[oc,'top'],[botc,'bottom']].reduce(function(markup,entry){
return markup.split('fill="'+entry[0]+'"').join('fill="url(#'+id+'-'+entry[1]+')"');
},h)}
