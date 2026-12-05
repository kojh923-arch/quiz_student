var STC={kor:'#7B6BD0',mat:'#378ADD',eng:'#19A7A0',sci:'#E08A3C',sta:'#3FAE76',men:'#E0618F',par:'#E5604D',fri:'#D9A21B',str:'#BA7517'};
var st=newState(),sel={g:'m',gr:0,dream:'hum',goal:1},notice='',lastAcc='',codexOpen=false,lastPhase='',tab='study',twT=0,sndOn=true,AC=null,hasSave=false;
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function paras(t){return '<p class="tw">'+esc(fmt(st,t))+'</p>'}
function chips(ch){return ch.map(function(c,i){var bad=c.k==='str'?c.v>0:c.v<0,cls=bad?'down':'up';return '<span class="chip '+cls+'" style="animation-delay:'+(i*0.09)+'s"><span>'+IC[c.k]+' '+LB[c.k]+'</span><b>'+(c.v>0?'+':'')+c.v+'</b></span>'}).join('')}
var curT=0,prevS=null,lastF=0,T0=0,still=false;
function poseOf(){
var p=st.phase;
if(p==='quiz')return 'study';
if(p==='quizres')return st.qres&&st.qres.ok?'cheer':'sad';
if(p==='result'){var r=st.res;if(r.act)return {run:'run',play:'play',family:'family',rest:'rest'}[r.act]||'idle';if(r.roll)return r.roll.ok?'cheer':'sad';return 'idle'}
if(p==='slice'||p==='lvup')return 'cheer';
if(p==='end'){var e=endingOf(st.endKey);return e.ok?'cheer':((st.endKey==='burnout'||st.endKey==='late')?'sad':'idle')}
return 'idle'}
