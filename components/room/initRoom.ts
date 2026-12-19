/* eslint-disable */
// @ts-nocheck
// Interaction layer ported from the office mock v0.11 (same logic, scoped to .room-root, cleanup-safe, localized).
import { getStrings } from './strings';

export type NbPage = { t: string; l: string[]; raw?: string };
export type RoomConfig = { locale: 'en' | 'ar'; nb: NbPage[] };

export function initRoom(cfg: RoomConfig): () => void {
  const root = document.querySelector('.room-root') as HTMLElement | null;
  if (!root) return () => {};
  const L10 = getStrings(cfg.locale);
  const RT = cfg.locale === 'ar';
  const cl: Array<() => void> = [];
  const addEventListener = (...a: any[]) => { (window as any).addEventListener(...a); cl.push(() => (window as any).removeEventListener(...a)); };
  const docL = (...a: any[]) => { (document as any).addEventListener(...a); cl.push(() => (document as any).removeEventListener(...a)); };
const $=s=>root.querySelector(s),ui=$('#ui'),body=$('#dbody'),sc=$('.scene'),xb=$('#dclose'),R=root;
docL('click',e=>{const b=e.target.closest('[data-nb]');if(!b)return;const n=b.closest('.nbk'),ps=[...n.querySelectorAll('.nbp')];let i=ps.findIndex(p=>!p.hidden);i=(i+ +b.dataset.nb+ps.length)%ps.length;ps.forEach((p,j)=>p.hidden=j!==i);n.querySelector('.nbc').textContent=(i+1)+' / '+ps.length});
const T=L10.names;
const Z={drawer:{r:[632,398,186,86],s:4.6},notebook:{r:[629,315,124,74],s:8},laptop:{r:[283,269,154,98],s:5.71},phone:{r:[517,302,34,66],s:8.2},docs:{r:[657,449,180,110],s:4},board:{r:[560,70,250,150],s:3.6},projects:{r:[284,92,192,86],s:4.6},about:{r:[444,91,146,86],s:7}};
const mob=matchMedia('(max-width:699px)'),vb=()=>[0,0,1000,600],sheet=$('#sheet'),shb=$('#shb'),svg=$('.room');let opener=null,zT;
const lscr=$('#lscr'),pscr=$('#pscr'),zoomed=()=>sc.classList.contains('zoom')||!sheet.hidden;
lscr.appendChild($('#t-laptop').content.cloneNode(true));pscr.appendChild($('#t-phone').content.cloneNode(true));
function tick(){const d=new Date(),t=d.toLocaleTimeString([L10.loc],{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});['#lclock','#pclock','#pbig','#plbig'].forEach(q=>$(q).textContent=t);$('#pdate').textContent=d.toLocaleDateString([L10.loc],{weekday:'short',day:'numeric',month:'short'})}
let tk;(function loop(){tick();tk=setTimeout(loop,60000-Date.now()%60000+50)})();
function lockUp(L,I,B,E,k,root,sel){let ok=false;try{ok=sessionStorage.getItem(k)==='1'}catch(e){}
  const set=()=>{L.hidden=ok;root.querySelectorAll(sel).forEach(x=>x.inert=!ok)};
  const go=()=>{if(I.value.trim().toLowerCase()==='stars'){ok=true;try{sessionStorage.setItem(k,'1')}catch(e){}I.value='';E.textContent='';set()}else{E.textContent=L10.wrongPw;I.value='';L.classList.remove('shk');void L.offsetWidth;L.classList.add('shk')}};
  B.onclick=go;L.querySelector('.skip').onclick=()=>{I.value='stars';go()};I.addEventListener('keydown',e=>{if(e.key==='Enter')go()});set()}
(function(){const i=lscr.querySelector('#bu'),b=lscr.querySelector('#bgo');if(!i||!b)return;const go=()=>{const v=i.value.trim();if(!v)return;const u=/^https?:\/\//i.test(v)?v:/^[^\s]+\.[a-z]{2,}(\/\S*)?$/i.test(v)?'https://'+v:'https://duckduckgo.com/?q='+encodeURIComponent(v);window.open(u,'_blank','noopener');i.value=''};b.onclick=go;i.addEventListener('keydown',e=>{if(e.key==='Enter')go()})})();
function powerUp(){
  const L=$('#lock'),B=$('#boot'),lg=$('#bootlog'),pb=$('#pwron');let on=false,busy=false;try{on=sessionStorage.getItem('unl')==='1'}catch(e){}
  const set=()=>{L.hidden=on||busy;B.hidden=!busy;lscr.querySelectorAll('.dki,.win,.tb').forEach(x=>x.inert=!on)};
  const OK='[<span class="ok">  OK  </span>] ',LN=['[    0.000000] Linux version 6.x booting…','[    0.214882] CPU: online','[    0.531204] Memory: ok',OK+'Reached target Local File Systems',OK+'Started Network Manager',OK+'Started Sound Service',OK+'Reached target Graphical Interface','Starting desktop session for zain…'];
  pb.onclick=()=>{if(busy||on)return;busy=true;lg.replaceChildren();set();const fast=rm();let i=0;
    const nx=()=>{if(i<LN.length){const d=document.createElement('div');d.innerHTML=LN[i++];lg.appendChild(d);setTimeout(nx,fast?0:215+Math.random()*70)}
      else setTimeout(()=>{busy=false;on=true;try{sessionStorage.setItem('unl','1')}catch(e){}set();const di=lscr.querySelector('.di:not(.off)');if(di&&zoomed())di.focus({preventScroll:true})},fast?200:1300)};nx()};
  set()}
powerUp();
lockUp($('#plock'),$('#ppw'),$('#punl'),$('#pperr'),'unlp',pscr,'.pbar,.phm,.pap,.pind');
function setZoom(k){const z=Z[k],[x,y,w,h]=z.r,[vx,vy,vw,vh]=vb(),S=z.s*1000/vw,st=sc.style;
  st.setProperty('--zx',((((x+w/2-vx)/vw)*S-.5)/(S-1)*100)+'%');st.setProperty('--zy',((((y+h/2-vy)/vh)*S-.5)/(S-1)*100)+'%');st.setProperty('--zs',S);
  st.setProperty('--uw',(w*S/vw*100)+'%');st.setProperty('--uh',(h*S/vh*100)+'%');sc.dataset.z=k;sc.classList.add('zoom');lscr.inert=k!=='laptop';pscr.inert=k!=='phone'}
const rm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function foc(k){setTimeout(()=>{const e=k==='phone'?pscr:lscr;(e.querySelector('.lock:not([hidden]) input, .lock:not([hidden]) .pwrb')||e.querySelector('button:not([hidden])'))?.focus({preventScroll:true})},rm()?0:420)}
function sheetOpen(k){sheetClose();const dev=k==='laptop'||k==='phone';
  sheet.style.setProperty('--shh',(dev?55:42)+'dvh');$('#sht').textContent=T[k];
  if(dev){const e=k==='phone'?pscr:lscr;e.inert=false;shb.replaceChildren(e)}else shb.replaceChildren($('#t-'+k).content.cloneNode(true));
  sheet.hidden=false;$('#o-'+k).classList.add('hl');
  const z=Z[k],b=rm()?'auto':'smooth',kk=parseFloat(getComputedStyle(svg).height)/600,sh=sheet.offsetHeight;sc.style.paddingBottom=sh+'px';
  sc.scrollTo({left:(z.r[0]+z.r[2]/2)*kk-sc.clientWidth/2,top:Math.max(0,(z.r[1]+z.r[3]/2)*kk-(innerHeight-sh)*.55),behavior:b});sc.scrollIntoView({block:'start',behavior:b});
  if(dev)foc(k);else shb.focus({preventScroll:true})}
function sheetClose(){if(sheet.hidden)return;[[lscr,'#fo-laptop'],[pscr,'#fo-phone']].forEach(([e,q])=>{if(shb.contains(e)){e.inert=true;$(q).appendChild(e)}});shb.replaceChildren();sheet.hidden=true;sc.scrollTo({top:0,behavior:rm()?'auto':'smooth'});setTimeout(()=>{if(sheet.hidden)sc.style.paddingBottom=''},400);document.querySelectorAll('.o.hl').forEach(o=>o.classList.remove('hl'))}
function show(k){opener=opener||document.activeElement;$('#o-drawer').classList.toggle('open',k==='drawer');$('#o-notebook').classList.toggle('open',k==='notebook'&&!mob.matches);
  if(mob.matches){sc.classList.remove('zoom');xb.hidden=true;ui.hidden=true;sheetOpen(k);return}
  sheetClose();setZoom(k);xb.hidden=false;sc.scrollIntoView({block:'center',behavior:rm()?'auto':'smooth'});
  if(k==='laptop'||k==='phone'||k==='drawer'||k==='notebook'||k==='about'){ui.hidden=true;if(k==='drawer'||k==='notebook'||k==='about')setTimeout(()=>xb.focus({preventScroll:true}),rm()?0:420);else foc(k);return}
  ui.setAttribute('aria-label',T[k]);body.replaceChildren($('#t-'+k).content.cloneNode(true));ui.hidden=false;ui.focus({preventScroll:true})}
function hide(){clearTimeout(zT);$('#o-drawer').classList.remove('open');$('#o-notebook').classList.remove('open');sheetClose();ui.hidden=true;xb.hidden=true;sc.classList.remove('zoom');delete sc.dataset.z;lscr.inert=true;pscr.inert=true;if(opener&&opener.isConnected)opener.focus({preventScroll:true});opener=null}
let NB=cfg.nb;let nbi=0;
// Wrap notebook text by measured width in the real font (Arabic and English), 9 lines per page.
function nbPaginate(src){const m=document.createElement('span');m.className='nbx';m.setAttribute('aria-hidden','true');m.style.cssText='position:absolute;visibility:hidden;white-space:pre;left:-9999px;top:0;fill:none';if(RT)m.dir='rtl';R.appendChild(m);
  const W=162,cache=new Map(),w=s=>{let v=cache.get(s);if(v==null){m.textContent=s;v=m.getBoundingClientRect().width;cache.set(s,v)}return v};
  try{if(!(w('MMMMMMMMMM')>0))return src;const out=[];
  for(const p of src){if(p.raw==null){out.push(p);continue}
    const lines=[];for(const para of String(p.raw).split(/\n/)){if(!para.trim()){lines.push('');continue}
      let line='';for(let word of para.trim().split(/\s+/)){
        while(w(word)>W&&Array.from(word).length>1){const ch=Array.from(word);let k=1;while(k<ch.length&&w(ch.slice(0,k+1).join(''))<=W)k++;if(line){lines.push(line);line=''}lines.push(ch.slice(0,k).join(''));word=ch.slice(k).join('')}
        if(!line)line=word;else if(w(line+' '+word)<=W)line+=' '+word;else{lines.push(line);line=word}}
      if(line)lines.push(line)}
    while(lines.length&&lines[lines.length-1]==='')lines.pop();
    if(!lines.length){out.push({t:p.t,l:[]});continue}
    for(let i=0;i<lines.length;i+=9)out.push({t:i===0?p.t:p.t+' ('+(i/9+1)+')',l:lines.slice(i,i+9)})}
  return out}finally{m.remove()}}
NB=nbPaginate(cfg.nb);
function nbDraw(){const N='http://www.w3.org/2000/svg',mk=(g,tag,at,tx)=>{const e=document.createElementNS(N,tag);for(const k in at)e.setAttribute(k,at[k]);if(tx!=null)e.textContent=tx;g.appendChild(e)};[['#nbL',0],['#nbR',1]].forEach(([q,o])=>{const g=$(q),n=nbi*2+o,p=NB[n];g.replaceChildren();if(!p)return;for(let i=0;i<10;i++)mk(g,'line',{x1:-1,x2:166,y1:20+i*20,y2:20+i*20,stroke:'#1F7A5C','stroke-opacity':.18,'stroke-width':.8});mk(g,'text',RT?{x:166,y:16,class:'nbt',direction:'rtl'}:{y:16,class:'nbt'},p.t);p.l.slice(0,9).forEach((s,i)=>mk(g,'text',RT?{x:166,y:36+i*20,class:'nbx',direction:'rtl'}:{y:36+i*20,class:'nbx'},s));mk(g,'text',{x:82,y:236,'text-anchor':'middle',class:'nbf'},L10.nbFoot(n+1,Math.min(10,p.l.length+1)))});$('#nbn').textContent=L10.nbPages(nbi*2+1,Math.min(NB.length,nbi*2+2),NB.length);$('#nbprev').disabled=nbi===0;$('#nbnext').disabled=(nbi+1)*2>=NB.length}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{NB=nbPaginate(cfg.nb);nbi=Math.min(nbi,Math.max(0,Math.ceil(NB.length/2)-1));if($('#nbn'))nbDraw()});
const nbGo=d=>{nbi=Math.min(Math.ceil(NB.length/2)-1,Math.max(0,nbi+d));nbDraw()};$('#nbprev').onclick=()=>nbGo(-1);$('#nbnext').onclick=()=>nbGo(1);addEventListener('keydown',e=>{if(sc.dataset.z==='notebook'){if(e.key==='ArrowRight')nbGo(1);if(e.key==='ArrowLeft')nbGo(-1)}});nbDraw();
const hk=()=>{const h=location.hash.slice(1);return h.indexOf('room-')===0?h.slice(5):''};
function route(){const k=hk();if(T[k])show(k);else if(zoomed())hide()}
function leave(){if(T[hk()]){history.pushState(null,'',location.pathname+location.search);route()}else hide()}
addEventListener('hashchange',route);
xb.onclick=leave;$('#shx').onclick=leave;addEventListener('keydown',e=>{if(e.key==='Escape'&&zoomed())leave()});
sc.addEventListener('click',e=>{if(zoomed()&&!ui.contains(e.target)&&!xb.contains(e.target)&&!e.target.closest('.fo,.hs,.nbc'))leave()});
function zoomTo(k){clearTimeout(zT);if(mob.matches){location.hash='room-'+k;return}setZoom(k);zT=setTimeout(()=>{location.hash='room-'+k},rm()?0:380)}
let swpDone=false,armed=false,init=false,rotDone=false;try{rotDone=sessionStorage.getItem('rot')==='1'}catch(e){}
const swp=$('#swp'),rot=$('#rot'),coarse=matchMedia('(pointer:coarse)'),portraitDev=()=>screen.orientation?screen.orientation.type.startsWith('portrait'):innerHeight>=innerWidth;
function place(){const lt=R.dataset.theme==='light';$('#cat').dataset.b=lt?'100,452,116,56':'610,520.8,110,45';const p=mob.matches,k=p?parseFloat(getComputedStyle(svg).height)/600:sc.clientWidth/1000;
  document.querySelectorAll('.hs[data-b]').forEach(b=>{const [x,y,w,h]=b.dataset.b.split(',').map(Number),pw=w*k,ph=h*k;
    Object.assign(b.style,{left:x*k-Math.max(0,44-pw)/2+'px',top:y*k-Math.max(0,44-ph)/2+'px',width:Math.max(pw,44)+'px',height:Math.max(ph,44)+'px'})});
  [['#catcap',lt?158:628,lt?446:480],['#cattip',lt?230:730,lt?500:543]].forEach(([q,x,y])=>{const e=$(q);e.style.left=x*k+'px';e.style.top=y*k+'px'});
  if(p&&!init){sc.scrollLeft=500*k-sc.clientWidth/2;init=true}if(!p)init=false;
  swp.hidden=!p||swpDone;swp.style.left=sc.scrollLeft+sc.clientWidth/2+'px'}
function rotUpd(){const on=mob.matches&&coarse.matches&&portraitDev()&&!rotDone;rot.hidden=!on;if(on)$('#rotx').focus({preventScroll:true})}
$('#rotx').onclick=()=>{rotDone=true;try{sessionStorage.setItem('rot','1')}catch(e){}rotUpd()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!rot.hidden)$('#rotx').click()});
sc.addEventListener('scroll',()=>{if(armed){swpDone=true;swp.hidden=true}});setTimeout(()=>armed=true,700);
const ro=new ResizeObserver(place);ro.observe(sc);cl.push(()=>ro.disconnect());
const mobL=()=>{if(T[hk()])leave();place();rotUpd()};mob.addEventListener('change',mobL);cl.push(()=>mob.removeEventListener('change',mobL));
place();setTimeout(rotUpd,700);if(screen.orientation){screen.orientation.addEventListener('change',rotUpd);cl.push(()=>screen.orientation.removeEventListener('change',rotUpd))}
route();
docL('click',e=>{
  const b=e.target.closest('[data-k]');if(b){opener=b;zoomTo(b.dataset.k);return}
  const g=e.target.closest('[data-go]');if(!g)return;
  (g.closest('[data-root]')||body).querySelectorAll('[data-v]').forEach(v=>v.hidden=v.dataset.v!==g.dataset.go);
  if(g.dataset.go==='chess')board();
});
function hl(e,on){const b=e.target.closest('[data-k]');if(b)$('#o-'+b.dataset.k).classList.toggle('hl',on)}
docL('mouseover',e=>hl(e,true));docL('mouseout',e=>hl(e,false));
docL('focusin',e=>hl(e,true));docL('focusout',e=>hl(e,false));
function board(){
  const P={r:'♜',n:'♞',b:'♝',q:'♛',k:'♚',p:'♟\uFE0E',R:'♖',N:'♘',B:'♗',Q:'♕',K:'♔',P:'♙'};
  const rows='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR'.split('/');
  function sq(x,y,g){const s=document.createElement('span');s.className='sq '+((x+y)%2?'d':'l');s.textContent=g;return s}
  document.querySelectorAll('.bd').forEach(bd=>{const out=[];
    rows.forEach((r,y)=>{let x=0;for(const c of r){if(/\d/.test(c)){for(let i=0;i<+c;i++)out.push(sq(x++,y,''))}else out.push(sq(x++,y,P[c]))}});
    bd.replaceChildren(...out)})
}
// Lamp: drag the shade (or use arrow keys) to tilt it; the beam and the light pool follow.
const lamp=$('#lamp'),lHead=$('#lamp-head'),lBeam=$('#lamp-beam'),lPool=$('#lamp-pool'),lBulb=$('#lamp-bulb');let la=-42,lOff=0,ld=false;
function lampSet(a){la=Math.max(-70,Math.min(-14,a));const dl=la+42,r=Math.PI/180,rot=(x,y)=>{const c=Math.cos(dl*r),s=Math.sin(dl*r),dx=x-554,dy=y-258;return[554+dx*c-dy*s,258+dx*s+dy*c]};
  const A=rot(562,268),B=rot(590,243),dA=(Math.atan2(114,86)/r+dl)*r,dB=(Math.atan2(139,138)/r+dl)*r,dm=(dA+dB)/2;
  const end=(P,d)=>{const l=Math.min(260,(382-P[1])/Math.sin(d));return[P[0]+Math.cos(d)*l,P[1]+Math.sin(d)*l]},EA=end(A,dA),EB=end(B,dB),f=n=>n.toFixed(1);
  lHead.setAttribute('transform','rotate('+la+' 554 258)');lBulb.setAttribute('transform','rotate('+la+' 554 258)');
  lBeam.setAttribute('d','M'+f(A[0])+' '+f(A[1])+'L'+f(B[0])+' '+f(B[1])+'L'+f(EB[0])+' '+f(EB[1])+'L'+f(EA[0])+' '+f(EA[1])+'z');
  const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;lPool.setAttribute('cx',f(Math.max(250,Math.min(800,mx+Math.cos(dm)*(382-my)/Math.sin(dm)))));
  lamp.setAttribute('aria-valuenow',Math.round(la))}
const lAng=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());return Math.atan2(q.y-258,q.x-554)*180/Math.PI};
lamp.addEventListener('pointerdown',e=>{ld=true;lOff=la-lAng(e);try{lamp.setPointerCapture(e.pointerId)}catch(x){}lamp.classList.add('drag')});
lamp.addEventListener('pointermove',e=>{if(ld)lampSet(lAng(e)+lOff)});
const lEnd=()=>{ld=false;lamp.classList.remove('drag')};lamp.addEventListener('pointerup',lEnd);lamp.addEventListener('pointercancel',lEnd);
lamp.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowUp'||k==='ArrowLeft'){e.preventDefault();lampSet(la-4)}else if(k==='ArrowDown'||k==='ArrowRight'){e.preventDefault();lampSet(la+4)}});
let manual=false;try{const t0=localStorage.getItem('th');manual=!!t0;root.dataset.theme=t0||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')}catch(e){}
const S=[[0,'#060B22','#16254F',1],[5,'#121C4A','#3A4F8C',1],[6.6,'#6C8FC7','#F7A35C',.2],[8,'#8EC5F0','#FCE9C0',0],[12,'#6FB6EA','#D8EEFA',0],[16,'#8EC5F0','#FBE3B0',0],[18,'#5B6FB5','#F28C52',0],[19.3,'#1F2F66','#5A6FB0',.5],[21,'#0A1233','#1B2B5C',1],[24,'#060B22','#16254F',1]];
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),mix=(a,b,t)=>'rgb('+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*t)).join()+')';
function rays(x,y,o){const g=$('#raysR');if(!g.firstChild){const N='http://www.w3.org/2000/svg';for(let i=0;i<14;i++){const p=document.createElementNS(N,'path'),L=i%2?120:175,w=i%2?5:9;p.setAttribute('d','M0 0L'+(-w)+' '+(-L)+'L'+w+' '+(-L)+'z');p.setAttribute('fill','url(#rg)');p.setAttribute('transform','rotate('+(i*360/14)+')');g.appendChild(p)}}
  $('#raysP').setAttribute('transform','translate('+x+' '+y+')');R.style.setProperty('--rays',o)}
function sky(){
  const z=R.style,w=$('#orb'),d=R.dataset.theme==='dark';
  z.setProperty('--sky1',d?'#0A1530':'#7FB2E5');z.setProperty('--sky2',d?'#2E4580':'#FFC48A');z.setProperty('--stars',d?.85:0);
  w.setAttribute('cx',194);w.setAttribute('cy',d?186:184);w.setAttribute('r',d?17:21);z.setProperty('--orb',d?'#E8E4D0':'#FF9640');
}
sky();const si=setInterval(()=>{if(!manual)sky()},300000);cl.push(()=>clearInterval(si));
let pets=0,hits=0,lastP=0,lx=null,ly=0,acc=0,moved=false,hitT,madT,tipT;
const cat=$('#cat'),oc=$('#o-cat'),tip=$('#cattip'),capEl=$('#catcap');let capT;
function say(t,ms){capEl.textContent=t;capEl.hidden=false;clearTimeout(capT);capT=setTimeout(()=>capEl.hidden=true,ms)}
function re(c){oc.classList.remove(c);void oc.getBoundingClientRect();oc.classList.add(c)}
function calm(){oc.classList.remove('mad');tip.hidden=true;clearTimeout(madT);clearTimeout(tipT)}
function mad(){oc.classList.remove('bother');oc.classList.add('mad');tip.hidden=false;clearTimeout(madT);clearTimeout(tipT);madT=setTimeout(()=>oc.classList.remove('mad'),3500);tipT=setTimeout(()=>tip.hidden=true,4500)}
cat.addEventListener('click',()=>{
  if(moved){moved=false;return}
  if(R.dataset.theme==='light'){say(L10.zzz,1400);return}
  clearTimeout(hitT);hits++;hitT=setTimeout(()=>hits=0,4000);
  if(hits>=3){hits=0;mad();hiss();say(L10.hiss,2200)}else{re('bother');meow();say(L10.meow,1200)}
});
let ac,env,ps,pb,pOn=false,pT,pS,muted=false;try{muted=localStorage.getItem('snd')==='0'}catch(e){}
const snd=$('#snd');snd.setAttribute('aria-pressed',!muted);snd.setAttribute('aria-label',muted?L10.soundOff:L10.soundOn);
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('snd',muted?'0':'1')}catch(e){}snd.setAttribute('aria-pressed',!muted);snd.setAttribute('aria-label',muted?L10.soundOff:L10.soundOn)};
['pointerdown','touchend'].forEach(t=>$('#cat').addEventListener(t,()=>{if(!muted)try{ctx()}catch(e){}}));
function ctx(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}
function meow(){if(muted)return;try{const c=ctx(),t=c.currentTime,D=.95,f0=430*(.92+Math.random()*.16);
  const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*1.55,t+.28);o.frequency.linearRampToValueAtTime(f0*1.2,t+.6);o.frequency.linearRampToValueAtTime(f0*.8,t+D);
  const v=c.createOscillator();v.frequency.value=6;const vg=c.createGain();vg.gain.value=f0*.025;v.connect(vg);vg.connect(o.frequency);
  const f1=c.createBiquadFilter(),f2=c.createBiquadFilter();f1.type=f2.type='bandpass';f1.Q.value=f2.Q.value=6;
  f1.frequency.setValueAtTime(450,t);f1.frequency.linearRampToValueAtTime(900,t+.3);f1.frequency.linearRampToValueAtTime(500,t+D);
  f2.frequency.setValueAtTime(2300,t);f2.frequency.linearRampToValueAtTime(1500,t+.3);f2.frequency.linearRampToValueAtTime(900,t+D);
  const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.2,t+.05);g.gain.setValueAtTime(1.2,t+.5);g.gain.linearRampToValueAtTime(0,t+D);
  o.connect(f1);o.connect(f2);f1.connect(g);f2.connect(g);g.connect(c.destination);o.start(t);v.start(t);o.stop(t+D+.05);v.stop(t+D+.05)}catch(e){}}
function hiss(){if(muted)return;try{const c=ctx(),t=c.currentTime,D=1.1,n=Math.round(c.sampleRate*D),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=c.createBufferSource();s.buffer=b;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=6500;bp.Q.value=.6;
  const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.7,t+.04);g.gain.exponentialRampToValueAtTime(.4,t+.3);g.gain.exponentialRampToValueAtTime(.001,t+D);
  const am=c.createOscillator();am.frequency.value=38;const ag=c.createGain();ag.gain.value=.12;am.connect(ag);ag.connect(g.gain);
  s.connect(hp);hp.connect(bp);bp.connect(g);g.connect(c.destination);s.start(t);am.start(t);s.stop(t+D);am.stop(t+D)}catch(e){}}
function purrBuf(){const sr=ac.sampleRate,P=Math.round(sr/26),N=P*52,b=ac.createBuffer(1,N,sr),d=b.getChannelData(0);
  for(let k=0;k<52;k++){const st=Math.round(k*P+(k?(Math.random()-.5)*P*.08:0)),amp=.7+Math.random()*.3,len=Math.round(sr*.045);
    for(let n=0;n<len;n++){const t=n/sr;d[(st+n)%N]+=Math.exp(-t/.011)*Math.sin(2*Math.PI*130*t)*amp+Math.exp(-t/.006)*(Math.random()*2-1)*.35}}
  let m=0;for(let i=0;i<N;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<N;i++)d[i]/=m;return b}
function purrSfx(){if(muted)return;try{
  ctx();
  const t=ac.currentTime;clearTimeout(pS);
  if(!pOn){pb=pb||purrBuf();ps=ac.createBufferSource();ps.buffer=pb;ps.loop=true;
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;
    const br=ac.createGain();br.gain.value=.75;env=ac.createGain();env.gain.value=0;
    const l1=ac.createOscillator();l1.frequency.value=.45;const g1=ac.createGain();g1.gain.value=.22;l1.connect(g1);g1.connect(br.gain);
    const l2=ac.createOscillator();l2.frequency.value=.3;const g2=ac.createGain();g2.gain.value=.03;l2.connect(g2);g2.connect(ps.playbackRate);
    ps.connect(lp);lp.connect(br);br.connect(env);env.connect(ac.destination);ps.start();l1.start();l2.start();ps._l=[l1,l2];pOn=true}
  env.gain.cancelScheduledValues(t);env.gain.setTargetAtTime(.4,t,.15);
  clearTimeout(pT);pT=setTimeout(()=>{env.gain.setTargetAtTime(0,ac.currentTime,.2);pS=setTimeout(()=>{try{ps.stop();ps._l.forEach(o=>o.stop())}catch(e){}pOn=false},1000)},450)
}catch(e){}}
function purr(e){
  const now=performance.now();if(now-lastP<120)return;lastP=now;
  calm();re('pet');purrSfx();say(L10.purr,900);
  pets++;$('#catchip').textContent=L10.purrChip(pets);cat.setAttribute('aria-label',L10.catPurring(pets));
  const sc=$('.scene').getBoundingClientRect(),x=(e.clientX||sc.left+sc.width*.66)-sc.left+$('.scene').scrollLeft,y=(e.clientY||sc.top+sc.height*.9)-sc.top;
  const N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),u=document.createElementNS(N,'use');
  s.setAttribute('class','icon heart');u.setAttribute('href','#i-heart');s.appendChild(u);
  s.style.left=x-9+'px';s.style.top=y-18+'px';s.style.setProperty('--dx',(Math.random()*40-20)+'px');
  s.addEventListener('animationend',()=>s.remove());$('.scene').appendChild(s);
}
cat.addEventListener('pointerdown',e=>{lx=e.clientX;ly=e.clientY;acc=0;moved=false});
cat.addEventListener('pointermove',e=>{
  if(lx===null||e.buttons!==1)return;
  const d=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;acc+=d;
  if(acc>10)moved=true;
  if(acc>=28){acc=0;purr(e)}
});
addEventListener('pointerup',()=>{lx=null});
cat.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();purr(e)}});
$('#theme').onclick=()=>{
  const n=R.dataset.theme==='dark'?'light':'dark',sys=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  R.dataset.theme=n;manual=n!==sys;try{manual?localStorage.setItem('th',n):localStorage.removeItem('th')}catch(e){}sky();place();
};
  cl.push(() => { clearTimeout(tk); clearTimeout(zT); clearTimeout(hitT); clearTimeout(madT); clearTimeout(tipT); clearTimeout(capT); clearTimeout(pT); clearTimeout(pS); try { ac && ac.close(); } catch (e) {} });
  return () => cl.forEach((f) => { try { f(); } catch (e) {} });
}
