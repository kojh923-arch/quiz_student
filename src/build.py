d='/home/claude/grow/'
import glob,base64,os
def pack(name,files):
    o='window.IMG=Object.assign(window.IMG||{},{'+','.join('"%s":"data:image/png;base64,%s"'%(f,base64.b64encode(open(d+f,'rb').read()).decode()) for f in files)+'});'
    open(d+name,'w').write(o)
allf=sorted(os.path.relpath(f,d) for f in glob.glob(d+'assets/room/dot/**/*.png',recursive=True))
pack('a_items.js',[f for f in allf if '/minimi/' not in f])
t=open(d+'template.html',encoding='utf8').read()
js='\n'.join(open(d+f,encoding='utf8').read() for f in ['char.js','room.js','data.js','endings.js','logic.js','ui.js'])
assert '/*SCRIPT*/' in t
open(d+'index.html','w',encoding='utf8').write(t.replace('/*SCRIPT*/',js))
open(d+'dist.js','w',encoding='utf8').write(js)
def variant(name,code):
    open(d+name,'w',encoding='utf8').write(t.replace('/*SCRIPT*/',js+"\nwindow.addEventListener('load',function(){try{"+code+"}catch(e){document.title='ERR '+e;document.body.insertAdjacentHTML('afterbegin','<pre style=color:#fff>'+e+e.stack+'</pre>')}});"))
variant('t_title.html',"")
variant('t_act.html',"sel.g='f';sel.dream='sci';startNew();st.yr=5;st.q=2;st.s.kor=45;st.s.mat=50;st.s.eng=40;st.s.sci=35;st.s.sta=55;st.s.men=60;st.s.par=72;st.s.fri=62;st.s.str=35;st.phase='act';st.evt=null;st.note='관계는 돌보지 않으면 조금씩 멀어져요';render()")
variant('t_quiz.html',"startNew();st.yr=8;doAct(st,'mat');render()")
variant('t_ev.html',"sel.g='f';startNew();st.yr=6;st.q=3;st.phase='event';st.evt=EVENTS[6];render()")
variant('t_end.html',"sel.g='f';startNew();st.s.kor=60;st.s.mat=60;st.s.eng=60;st.s.sci=60;st.s.sta=70;st.s.men=80;st.s.par=75;st.s.fri=70;st.s.str=20;st.f.bf=1;st.f.club=1;st.qctx={fin:1,ks:SUBJ,n:4,i:3,ok:3};calcEnding(st);render()")
variant('t_room.html',"CAT.forEach(function(c){R.own[c[0]]=1});for(var k in WEARC)R.own[k]=1;R.put=[];CAT.forEach(function(c){R.put.push(dfPut(c[0]))});sel.g='f';startNew();st.yr=6;st.q=1;st.phase='act';render()")
variant('t_room2.html',"startNew();st.yr=2;st.q=0;st.phase='act';render()")
variant('t_edit.html',"startNew();st.yr=5;st.q=2;st.s.kor=40;st.s.sta=45;st.phase='act';checkUnlocks();edit=true;render()")
variant('t_auto.html',"startNew();var g=0;while(st.phase!=='end'&&g++<900){if(st.phase==='act'){act(['kor','mat','eng','sci'][g%4])}else if(st.phase==='lvup'){goLv()}else if(st.phase==='event'){pickChoice(g%3)}else if(st.phase==='quiz'){pickQuiz(Math.random()<.7?st.quiz.ans:0)}else if(st.phase==='quizres'){afterQuiz()}else if(st.phase==='result'){goNext()}}document.title='END '+st.phase+st.endKey+' steps '+g+' q '+st.qTot+' ok '+st.qOk+' own '+Object.keys(R.own).length+' put '+R.put.length")
variant('t_wear.html',"startNew();st.yr=6;st.q=1;st.s.sta=45;st.s.par=60;st.phase='act';checkUnlocks();edit=true;eTab='wear';wGroup='hat';render()")
variant('t_slice.html',"startNew();st.yr=3;st.q=3;st.qTot=20;st.qOk=15;st.s.kor=40;st.s.par=65;st.s.fri=55;st.s.sta=45;checkUnlocks();st.yr=4;st.q=0;begin(st);render()")
variant('t_poses.html',"startNew();st.yr=2;st.q=1;st.s.kor=45;st.phase='act';render();var w=document.createElement('div');w.style.cssText='display:flex;flex-wrap:wrap;gap:6px;background:#fff;padding:8px';var P=[['smile','idle'],['sparkle','cheer'],['sad','sad'],['sleepy','rest'],['wink','play'],['heart','family']],i;for(i=0;i<6;i++){var L=stageLook();if(i==1)L.hat='crown';if(i==2)L.glasses='round';if(i==3)L.hat='beanie';if(i==4){L.hair='twin';L.hand='balloon'}if(i==5){L.hair='long';L.hat='ribbon';L.hand='flower'}w.innerHTML+='<div class=\\'p-'+P[i][1]+'\\' style=\\'width:120px\\'><span class=\\'mms\\'>'+charSVG(L,{face:P[i][0],pose:P[i][1],g:i>3?'f':'m',s:i*0.18})+'</span></div>'}document.body.appendChild(w)")
variant('t_dbg.html',"localStorage.setItem('grow_room',JSON.stringify({own:{storage_bed:1,monstera:1,floor_cushion:1,desktop_pc:1},put:[],wall:'#fff',floor:'#eee',look:dfLook('m'),custom:0}));roomInit();startNew();var o0=Object.keys(R.own).join();var g=0;while(g++<14){if(st.phase==='act')act('kor');else if(st.phase==='event')pickChoice(0);else if(st.phase==='quiz')pickQuiz(st.quiz.ans);else if(st.phase==='quizres')afterQuiz();else if(st.phase==='result')goNext()}document.title='T0:'+o0+' | now:'+Object.keys(R.own).join()+' | '+st.phase+st.qn+' hair '+R.look.hair")
