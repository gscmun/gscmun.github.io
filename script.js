(function(){
var VH=innerHeight,VW=innerWidth;
function fixVH(){if(innerWidth!==VW||Math.abs(innerHeight-VH)>140){VW=innerWidth;VH=innerHeight}}
var $=function(i){return document.getElementById(i)};
var wd=['Diplomacy','Dialogue','Peace','Resolution','Consensus','Leadership'],h='';for(var k=0;k<4;k++)wd.forEach(function(w){h+=w+'<b>◆</b>'});$('m1').innerHTML=h;
var ct='';for(k=0;k<24;k++)ct+='15 – 17 January 2027<b>◆</b>';document.querySelectorAll('.cs').forEach(function(e){e.innerHTML=ct+ct});
var SPONSORS=[{name:'Jetour',logo:'assets/1.png'},{name:'Dar Ceramics',logo:'assets/2.jpeg'},{name:'Ayub Shafi Dairy Farm',logo:'assets/3.jpeg'},{name:'Sitara Jewellers',logo:'assets/4.png'},{name:'Suleman Sweets & Bakers',logo:'assets/5.png'},{name:'Second Cup Coffee Company',logo:'assets/6.jpeg'},{name:'Inspire',logo:'assets/7.jpeg'},{name:'Shahzad Collection',logo:'assets/8.jpeg'}];
var one=SPONSORS.map(function(s){return'<div class="sl"><img alt="'+s.name+'" src="'+s.logo+'" decoding="async"></div>'}).join('');
var half=one+one;$('st').innerHTML=half+half.replace(/<div class="sl">/g,'<div class="sl dup" aria-hidden="true">');
var big=$('big'),ws=big.textContent.split(' ');big.innerHTML=ws.map(function(w){return'<span>'+w+'</span>'}).join(' ');var sp=big.children;
var LG={UNCSW:'assets/uncsw.png',UNSC:'assets/unsc.png',PNA:'assets/pna.png',UNHRC:'assets/unhrc.png',UNODC:'assets/unodc.png'};
var C=[['UNODC','United Nations Office on Drugs and Crime','Confronting drugs, organised crime, corruption and terrorism through international cooperation.','#101a66,#4b6fd8','<path d="M32 6l20 12v28L32 58 12 46V18z"/><circle cx="32" cy="32" r="9"/><path d="M20 44l24-24"/>'],
['UNHRC','United Nations Human Rights Council','Dignity, justice and equality, argued with evidence and conviction.','#2a2a8f,#7b63e0','<path d="M32 8v44M18 16h28M22 52h20"/><path d="M18 16l-9 18h18zM46 16l-9 18h18z"/>'],
['UNCSW','Commission on the Status of Women','Advancing gender equality and the empowerment of women and girls worldwide.','#3a2a8c,#a08af0','<circle cx="32" cy="24" r="12"/><path d="M32 36v20M23 46h18"/>'],
['UNSC','United Nations Security Council','Peace and security at the highest level: mandates, sanctions and the limits of consensus.','#0a1050,#3a2fa0','<path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z"/><path d="M32 20l4 8h8l-6 6 2 9-8-5-8 5 2-9-6-6h8z"/>'],
['PNA','Pakistan National Assembly','Legislative debate in the lower house of Parliament: bills, motions and the business of governing.','#1c0f58,#7a4fd0','<path d="M8 24L32 8l24 16z"/><path d="M16 28v20M27 28v20M37 28v20M48 28v20M10 52h44"/>']];

var AG={
UNCSW:['Strengthening Access to Justice for Women and Girls: Dismantling Structural Impunity, Elite Complicity, and Transnational Trafficking Networks in Light of the Unsealed Epstein Records','Addressing the Gendered Impacts of Climate-Induced Displacement and Resource Scarcity: Reforming Discriminatory Land Tenure Systems and Post-Colonial Economic Frameworks'],
UNHRC:['Regulating Commercial Spyware and State-Sponsored Mass Surveillance: Upholding the Right to Privacy, Freedom of Expression, and Protection of Human Rights Defenders in the Digital Age','Eliminating Forced Labor and Environmental Degradation in Critical Mineral Supply Chains: Establishing Binding Corporate Due Diligence and State Accountability for the Global Green Transition'],
UNSC:['Weaponisation of Outer Space and the Preservation of Orbital Security in an Era of Dual-Use Satellites','Securing Global Maritime Chokepoints and Freedom of Navigation in the Strait of Hormuz and Red Sea: Defining the Limits of UNSC Chapter VII Authorizations and Multinational Coalitions'],
PNA:['Redrawing Pakistan’s Map: Creation of New Provinces and Constitutional Amendments','Digital Censorship vs. National Security: Reviewing PECA Amendments and Firewall Regulations'],
UNODC:['Countering Criminal Governance: Addressing the Systemic Infiltration of State Institutions, Public Infrastructure, and Democratic Processes by Transnational Organized Crime','Overcrowded Prisons and the Nelson Mandela Rules: Defining Minimum Standards of Detention, Rehabilitation, and Alternatives to Custody in Developing and Developed States']};
var ag=$('ag');
function openAg(k){var c=C.filter(function(x){return x[0]===k})[0],n=k==='PNA'?['1','2']:['A','B'];
$('agk').textContent=k;$('agt').textContent=c[1];
$('agl').innerHTML=AG[k].map(function(t,i){return'<div class="ai"><b>Agenda '+n[i]+'</b><p>'+t+'</p></div>'}).join('');
ag.hidden=false;document.documentElement.classList.add('noscroll');$('agx').focus()}
function closeAg(){if(ag.hidden||ag.classList.contains('out'))return;ag.classList.add('out');setTimeout(function(){ag.hidden=true;ag.classList.remove('out');document.documentElement.classList.remove('noscroll')},260)}
$('agx').onclick=closeAg;ag.addEventListener('click',function(e){if(e.target===ag)closeAg()});addEventListener('keydown',function(e){if(e.key==='Escape'&&!ag.hidden)closeAg()});
var pns=$('pns');C.forEach(function(c,i){var d=document.createElement('div');d.className='pn';d.style.background='linear-gradient(150deg,'+c[3]+')';
d.innerHTML='<span class="lb"><b>'+c[0]+'</b></span><div class="pc"><div class="ic"><img alt="" src="'+LG[c[0]]+'"></div><small>0'+(i+1)+' / 0'+C.length+'</small><h3>'+c[0]+'</h3><h4>'+c[1]+'</h4><p>'+c[2]+'</p><button class="pill" type="button">View agendas</button></div>';
d.querySelector('.pill').onclick=function(e){e.stopPropagation();openAg(c[0])};
d.onclick=function(){if(matchMedia('(max-width:860px)').matches){pns.scrollTo({left:d.offsetLeft-(pns.clientWidth-d.offsetWidth)/2,behavior:'smooth'});return}var s=$('committees');scrollTo({top:s.getBoundingClientRect().top+scrollY+i/(C.length-1)*(s.offsetHeight-s.firstElementChild.offsetHeight),behavior:'smooth'})};var w=document.createElement('img');w.className='wm';w.alt='';w.src=LG[c[0]];d.appendChild(w);pns.appendChild(d)});
var pn=pns.children,tg=0,cur=0,b1=document.querySelector('.b1'),b2=document.querySelector('.b2');
document.querySelectorAll('h2').forEach(function(h){h.innerHTML=h.textContent.split(' ').map(function(w,i){return'<span class="hw"><i style="transition-delay:'+i*70+'ms">'+w+'</i></span>'}).join(' ')});
var cm=$('committees'),stick=cm.firstElementChild,mq=matchMedia('(max-width:860px)'),calm=matchMedia('(prefers-reduced-motion: reduce)');
var TAB=50,gap=0,raf=0,last=0,queued=false,links=document.querySelectorAll('nav a:not(.btn)');
function clamp(v){return Math.min(1,Math.max(0,v))}
function smooth(v){return v*v*(3-2*v)}
function measure(){
var m=mq.matches;TAB=84;
if(m){for(var k=0;k<pn.length;k++){var el=pn[k],ch=el.children;el.style.cssText='background:'+el.style.background;ch[0].style.cssText=ch[1].style.cssText=ch[2].style.cssText='';for(var q=0;q<ch[1].children.length;q++)ch[1].children[q].style.transform=''}return}
var open=(m?pns.clientHeight:pns.clientWidth)-TAB*(C.length-1);gap=open-TAB;
for(var i=0;i<pn.length;i++){var s=pn[i].style;s.height=m?open+'px':'';s.width=m?'':open+'px'}
kick()}
function paint(){
var m=mq.matches;if(m)return;
for(var i=0;i<pn.length;i++){
var e=smooth(Math.max(0,1-Math.abs(i-cur))),p=pn[i],c=p.children,pos=(i*TAB+gap*clamp(i-cur)).toFixed(2)+'px';
p.style.transform=m?'translate3d(0,'+pos+',0)':'translate3d('+pos+',0,0)';
c[1].style.opacity=clamp((e-.25)/.75);
c[1].style.visibility=e>.02?'visible':'hidden';
c[1].style.pointerEvents=e>.6?'auto':'none';
for(var k=0,q=c[1].children;k<q.length;k++)q[k].style.transform='translate3d(0,'+((1-e)*(12+k*9)).toFixed(2)+'px,0)';
c[0].style.opacity=clamp(1-e*1.8);
c[2].style.opacity=(.16*e).toFixed(3);
c[2].style.transform='translate3d('+(m?0:((i-cur)*60).toFixed(1))+'px,-50%,0)'}
$('pi').style.transform='scaleX('+cur/(C.length-1)+')';
$('ct').textContent='0'+(Math.round(cur)+1)+' / 0'+C.length}
function step(t){
var dt=last?Math.min(64,t-last):16;last=t;
cur+=(tg-cur)*(calm.matches?1:1-Math.exp(-dt/(mq.matches?70:90)));
if(Math.abs(tg-cur)<.001)cur=tg;
paint();
if(cur!==tg)raf=requestAnimationFrame(step);else{raf=0;last=0}}
function kick(){if(!raf)raf=requestAnimationFrame(step)}
var snap;
function upd(){
queued=false;
var H=VH,st=scrollY,r=big.getBoundingClientRect(),p=clamp((H*.85-r.top)/(H*.55));
$('bar').style.transform='scaleX('+clamp(st/(document.documentElement.scrollHeight-innerHeight))+')';
for(var i=0;i<sp.length;i++)sp[i].classList.toggle('on',i<p*sp.length+1&&p>0);
if(!mq.matches){var box=cm.getBoundingClientRect(),x=clamp(-box.top/(box.height-stick.offsetHeight))*(C.length-1),n=Math.floor(x);
var f=x-n;tg=n+f*.45+smooth(f)*.55;clearTimeout(snap);snap=setTimeout(function(){tg=Math.round(tg);kick()},160);kick()}
var t=$('tl').getBoundingClientRect();
$('fl').style.transform='scaleY('+clamp((H*.6-t.top)/(t.height-12))+')';
var active='';document.querySelectorAll('section[id]').forEach(function(s){if(s.getBoundingClientRect().top<H*.4)active='#'+s.id});
links.forEach(function(a){a.classList.toggle('now',a.getAttribute('href')===active)});
if(!mq.matches&&!calm.matches){b1.style.translate='0 '+st*.1+'px';b2.style.translate='0 '+(-st*.06)+'px'}}
function queue(){if(!queued){queued=true;requestAnimationFrame(upd)}}
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',function(){fixVH();measure();queue()});
measure();upd();cur=tg;
if(document.fonts)document.fonts.ready.then(function(){measure();queue()});
document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.16)+'px,'+((e.clientY-r.top-r.height/2)*.28-2)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
document.addEventListener('pointermove',function(e){var k=e.target.closest&&e.target.closest('.ty');if(k){var r=k.getBoundingClientRect();k.style.setProperty('--mx',e.clientX-r.left+'px');k.style.setProperty('--my',e.clientY-r.top+'px')}});
var vis=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})});
document.querySelectorAll('.hero,.mq,.tp,#partners').forEach(function(e){vis.observe(e)});
document.querySelectorAll('.tl .s,#faq details').forEach(function(e,i){e.style.transitionDelay=(i%4)*90+'ms';e.classList.add('rev')});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(function(n){var t=+n.dataset.n,s=n.dataset.s||'',t0=0;requestAnimationFrame(function f(now){t0=t0||now;var q=Math.min(1,(now-t0)/1600);n.textContent=Math.round(t*(1-Math.pow(1-q,4)))+s;if(q<1)requestAnimationFrame(f)})});io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rev').forEach(function(e){io.observe(e)});
var cd=$('cd'),T0=new Date(2027,0,15),T1=new Date(2027,0,18);
function tick(){var n=new Date(),d=Math.ceil((T0-n)/864e5);cd.textContent=n>=T1?'':n>=T0?'Happening now':d===1?'Starts tomorrow':d+' days to go'}tick();setInterval(tick,36e5);
var gl=$('glow'),lg=$('lg');addEventListener('pointermove',function(e){gl.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)';if(innerWidth>860){var x=(e.clientX/innerWidth-.5)*2,y=(e.clientY/VH-.5)*2;lg.style.transform='translate('+x*14+'px,'+y*10+'px) rotateY('+x*6+'deg)'}});
var FORM_URL='https://forms.gle/iixia4rrcsESq2qP6';
$('pan').innerHTML='<div class="go"><p>Registration for GSC MUN, 15 to 17 January 2027, is open. Delegates, delegations and observers all use the same short form.</p><a class="btn" href="'+FORM_URL+'" target="_blank" rel="noopener"><span>Register now</span></a><small>Opens in a new tab</small></div>';
var veil=document.createElement('div');veil.id='veil';document.body.appendChild(veil);
document.addEventListener('click',function(e){
var a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
var t=$(a.getAttribute('href').slice(1));if(!t||t===cm||mq.matches)return;
var from=scrollY,to=from+t.getBoundingClientRect().top,top=from+cm.getBoundingClientRect().top;
if(!(Math.min(from,to)<top+cm.offsetHeight-50&&Math.max(from,to)>top+50))return;
e.preventDefault();veil.classList.add('on');
setTimeout(function(){t.scrollIntoView({behavior:'instant',block:'start'});history.replaceState(null,'',a.getAttribute('href'));upd();cur=tg;paint();veil.classList.remove('on')},220)});
var dots=document.createElement('div');dots.className='dots';stick.appendChild(dots);
function centre(p){return p.offsetLeft-(pns.clientWidth-p.offsetWidth)/2}
function mark(){var best=0;for(var i=1;i<pn.length;i++)if(Math.abs(centre(pn[i])-pns.scrollLeft)<Math.abs(centre(pn[best])-pns.scrollLeft))best=i;
for(i=0;i<dots.children.length;i++)dots.children[i].classList.toggle('on',i===best)}
C.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show '+c[0]);b.onclick=function(){pns.scrollTo({left:centre(pn[i]),behavior:'smooth'})};dots.appendChild(b)});
pns.addEventListener('scroll',mark,{passive:true});mark();
var rail=$('sp'),track=$('st'),pos=0,prev=0,until=0,hover=false,drag=null,seen=false;
function loopW(){return track.scrollWidth/2}
function wrap(v){var w=loopW();return w?((v%w)+w)%w:0}
function hold(){until=performance.now()+1500}
new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(rail);
rail.addEventListener('touchstart',hold,{passive:true});
rail.addEventListener('touchmove',hold,{passive:true});
rail.addEventListener('touchend',hold,{passive:true});
rail.addEventListener('wheel',hold,{passive:true});
rail.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hover=true});
rail.addEventListener('pointerleave',function(){hover=false});
rail.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;e.preventDefault();drag={x:e.clientX,s:rail.scrollLeft};rail.setPointerCapture(e.pointerId);rail.classList.add('drag')});
rail.addEventListener('pointermove',function(e){if(drag)rail.scrollLeft=wrap(drag.s+drag.x-e.clientX)});
function drop(){if(!drag)return;drag=null;rail.classList.remove('drag');hold()}
rail.addEventListener('pointerup',drop);rail.addEventListener('pointercancel',drop);
function roll(t){
var dt=prev?Math.min(64,t-prev):0;prev=t;
if(seen&&!calm.matches){
if(!drag&&!hover&&t>until){pos=wrap(pos+dt*.035);rail.scrollLeft=pos}
else{var x=rail.scrollLeft,w=loopW();if(!drag&&(x<1||x>=w+1)){x=x<1?x+w-1:x-w;rail.scrollLeft=x}pos=x}}
requestAnimationFrame(roll)}
requestAnimationFrame(roll);
})();
