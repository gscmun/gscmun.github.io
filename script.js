
// GSC MUN script. Things you will probably edit are marked EDIT.
(function(){
// Shortcut: $('id') = document.getElementById('id')
// PHONE STABILITY: iOS/Android address bars grow and shrink while scrolling, which changes innerHeight and makes the
// committee slider jump. We only update VH on a real resize (width change or a big height change), not on toolbar wobble.
var VH=innerHeight,VW=innerWidth;
function fixVH(){if(innerWidth!==VW||Math.abs(innerHeight-VH)>140){VW=innerWidth;VH=innerHeight}}
var $=function(i){return document.getElementById(i)};
// ---- Word strip under the hero (EDIT the words in this list) ----
var wd=['Diplomacy','Dialogue','Peace','Resolution','Consensus','Leadership'],h='';for(var k=0;k<4;k++)wd.forEach(function(w){h+=w+'<b>◆</b>'});$('m1').innerHTML=h;
var ct='';for(k=0;k<24;k++)ct+='15 – 17 January 2027<b>◆</b>';document.querySelectorAll('.cs').forEach(function(e){e.innerHTML=ct+ct});
// ---- Sponsors: EDIT here. Example: var SPONSORS=[{name:'Acme',logo:'assets/acme.png'}]; empty = placeholder slots ----
var SPONSORS=[]; /* add {name:'Acme',logo:'data:image/...'} */
var sl=SPONSORS.length?SPONSORS.map(function(s){return'<div class="sl"><img alt="'+s.name+'" src="'+s.logo+'"></div>'}):['','','','','',''].map(function(){return'<div class="sl ph">Sponsor slot</div>'});
var hf='';while(hf.split('class="sl').length<9)hf+=sl.join('');$('st').innerHTML=hf+hf;
// About paragraph: each word is wrapped so it lights up as you scroll
var big=$('big'),ws=big.textContent.split(' ');big.innerHTML=ws.map(function(w){return'<span>'+w+'</span>'}).join(' ');var sp=big.children;
// ---- COMMITTEES (EDIT): [short name, full name, description, gradient colours, unused icon] ----
// Committee logos (files live in the assets/ folder)
var LG={UNCSW:'assets/uncsw.png',UNSC:'assets/unsc.png',PNA:'assets/pna.png',UNHRC:'assets/unhrc.png',UNODC:'assets/unodc.png'};
var C=[['UNODC','United Nations Office on Drugs and Crime','Confronting drugs, organised crime, corruption and terrorism through international cooperation.','#101a66,#4b6fd8','<path d="M32 6l20 12v28L32 58 12 46V18z"/><circle cx="32" cy="32" r="9"/><path d="M20 44l24-24"/>'],
['UNHRC','United Nations Human Rights Council','Dignity, justice and equality, argued with evidence and conviction.','#2a2a8f,#7b63e0','<path d="M32 8v44M18 16h28M22 52h20"/><path d="M18 16l-9 18h18zM46 16l-9 18h18z"/>'],
['UNCSW','Commission on the Status of Women','Advancing gender equality and the empowerment of women and girls worldwide.','#3a2a8c,#a08af0','<circle cx="32" cy="24" r="12"/><path d="M32 36v20M23 46h18"/>'],
['UNSC','United Nations Security Council','Peace and security at the highest level: mandates, sanctions and the limits of consensus.','#0a1050,#3a2fa0','<path d="M32 6l22 8v16c0 14-9 24-22 28C19 54 10 44 10 30V14z"/><path d="M32 20l4 8h8l-6 6 2 9-8-5-8 5 2-9-6-6h8z"/>'],
['PNA','Pakistan National Assembly','Legislative debate in the lower house of Parliament: bills, motions and the business of governing.','#1c0f58,#7a4fd0','<path d="M8 24L32 8l24 16z"/><path d="M16 28v20M27 28v20M37 28v20M48 28v20M10 52h44"/>']];

// ---- AGENDAS (EDIT): shown in the pop-up when someone presses "View agendas" ----
var AG={
UNCSW:['Strengthening Access to Justice for Women and Girls: Dismantling Structural Impunity, Elite Complicity, and Transnational Trafficking Networks in Light of the Unsealed Epstein Records','Addressing the Gendered Impacts of Climate-Induced Displacement and Resource Scarcity: Reforming Discriminatory Land Tenure Systems and Post-Colonial Economic Frameworks'],
UNHRC:['Regulating Commercial Spyware and State-Sponsored Mass Surveillance: Upholding the Right to Privacy, Freedom of Expression, and Protection of Human Rights Defenders in the Digital Age','Eliminating Forced Labor and Environmental Degradation in Critical Mineral Supply Chains: Establishing Binding Corporate Due Diligence and State Accountability for the Global Green Transition'],
UNSC:['Weaponisation of Outer Space and the Preservation of Orbital Security in an Era of Dual-Use Satellites','Securing Global Maritime Chokepoints and Freedom of Navigation in the Strait of Hormuz and Red Sea: Defining the Limits of UNSC Chapter VII Authorizations and Multinational Coalitions'],
PNA:['Redrawing Pakistan’s Map: Creation of New Provinces and Constitutional Amendments','Digital Censorship vs. National Security: Reviewing PECA Amendments and Firewall Regulations'],
UNODC:['Countering Criminal Governance: Addressing the Systemic Infiltration of State Institutions, Public Infrastructure, and Democratic Processes by Transnational Organized Crime','Overcrowded Prisons and the Nelson Mandela Rules: Defining Minimum Standards of Detention, Rehabilitation, and Alternatives to Custody in Developing and Developed States']};
// Agenda pop-up open/close
var ag=$('ag');
function openAg(k){var c=C.filter(function(x){return x[0]===k})[0],n=k==='PNA'?['1','2']:['A','B'];
$('agk').textContent=k;$('agt').textContent=c[1];
$('agl').innerHTML=AG[k].map(function(t,i){return'<div class="ai"><b>Agenda '+n[i]+'</b><p>'+t+'</p></div>'}).join('');
ag.hidden=false;document.documentElement.classList.add('noscroll');$('agx').focus()}
function closeAg(){ag.hidden=true;document.documentElement.classList.remove('noscroll')}
$('agx').onclick=closeAg;ag.addEventListener('click',function(e){if(e.target===ag)closeAg()});addEventListener('keydown',function(e){if(e.key==='Escape'&&!ag.hidden)closeAg()});
// Build one panel per committee (logo, name, description)
var pns=$('pns');C.forEach(function(c,i){var d=document.createElement('div');d.className='pn';d.style.background='linear-gradient(150deg,'+c[3]+')';
d.innerHTML='<span class="lb"><b>'+c[0]+'</b></span><div class="pc"><div class="ic"><img alt="" src="'+LG[c[0]]+'"></div><small>0'+(i+1)+' / 0'+C.length+'</small><h3>'+c[0]+'</h3><h4>'+c[1]+'</h4><p>'+c[2]+'</p><button class="pill" type="button">View agendas</button></div>';
d.querySelector('.pill').onclick=function(e){e.stopPropagation();openAg(c[0])};
d.onclick=function(){var s=$('committees');scrollTo({top:s.offsetTop+i/(C.length-1)*(s.offsetHeight-VH),behavior:'smooth'})};var w=document.createElement('img');w.className='wm';w.alt='';w.src=LG[c[0]];d.appendChild(w);pns.appendChild(d)});
var pn=pns.children,tg=0,cur=0,b1=document.querySelector('.b1'),b2=document.querySelector('.b2');
document.querySelectorAll('h2').forEach(function(h){h.innerHTML=h.textContent.split(' ').map(function(w,i){return'<span class="hw"><i style="transition-delay:'+i*70+'ms">'+w+'</i></span>'}).join(' ')});
// Runs on scroll: progress bar, about-text reveal, committee slider position, timeline line, blob parallax
function upd(){var st=document.documentElement.scrollTop||document.body.scrollTop,H=VH;
$('bar').style.width=(st/(document.documentElement.scrollHeight-H)*100)+'%';
var r=big.getBoundingClientRect(),p=Math.min(1,Math.max(0,(H*.85-r.top)/(H*.55)));for(var i=0;i<sp.length;i++)sp[i].classList.toggle('on',i<p*sp.length+1&&p>0);
var s=$('committees').getBoundingClientRect();tg=Math.min(1,Math.max(0,-s.top/(s.height-H)))*(C.length-1);
var t=$('tl').getBoundingClientRect();$('fl').style.height=Math.min(t.height-12,Math.max(0,H*.6-t.top))+'px';
b1.style.translate='0 '+st*.1+'px';b2.style.translate='0 '+(-st*.06)+'px'}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',function(){fixVH();upd()});upd();
// Animation loop: smoothly grows the active committee panel and fades its content
(function lp(){cur+=(tg-cur)*.08;for(var i=0;i<pn.length;i++){var k=Math.max(0,1-Math.abs(i-cur)),e=k*k*(3-2*k),c=pn[i].children;pn[i].style.flexGrow=(1+4.4*e).toFixed(3);c[1].style.opacity=Math.max(0,(e-.4)/.6);c[1].style.transform='translateY('+(1-e)*26+'px)';c[0].style.opacity=Math.max(0,1-e*2.2);c[2].style.opacity=(.16*e).toFixed(3);c[1].style.pointerEvents=e>.6?'auto':'none';c[1].querySelector('.ic').style.transform='scale('+(.7+.3*e)+') rotate('+(1-e)*-25+'deg)'}
$('pi').style.width=(cur/(C.length-1)*100)+'%';var n=Math.round(cur);$('ct').textContent='0'+(n+1)+' / 0'+C.length;requestAnimationFrame(lp)})();
document.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.16)+'px,'+((e.clientY-r.top-r.height/2)*.28-2)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
document.addEventListener('pointermove',function(e){var k=e.target.closest&&e.target.closest('.ty');if(k){var r=k.getBoundingClientRect();k.style.setProperty('--mx',e.clientX-r.left+'px');k.style.setProperty('--my',e.clientY-r.top+'px')}});
// ---- Fade-in on scroll + animated stat counters (numbers come from data-n in index.html) ----
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(function(n){var t=+n.dataset.n,s=n.dataset.s||'',v=0,id=setInterval(function(){v+=Math.max(1,t/40);if(v>=t){v=t;clearInterval(id)}n.textContent=Math.round(v)+s},30)});io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rev').forEach(function(e){io.observe(e)});
// ---- Countdown under the hero text. EDIT the date here: new Date(year, month-1, day) ----
var cd=$('cd'),T0=new Date(2027,0,15),T1=new Date(2027,0,18);
function tick(){var n=new Date(),d=Math.ceil((T0-n)/864e5);cd.textContent=n>=T1?'':n>=T0?'Happening now':d===1?'Starts tomorrow':d+' days to go'}tick();setInterval(tick,36e5);
// ---- Mouse effects: cursor glow and hero logo tilt ----
var gl=$('glow'),lg=$('lg');addEventListener('pointermove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px';if(innerWidth>860){var x=(e.clientX/innerWidth-.5)*2,y=(e.clientY/VH-.5)*2;lg.style.transform='translate('+x*14+'px,'+y*10+'px) rotateY('+x*6+'deg)'}});
// ---- REGISTRATION through GOOGLE FORMS (EDIT the link below) ----
var FORM_URL='https://forms.gle/iixia4rrcsESq2qP6';
$('pan').innerHTML='<div class="go"><p>Registration for GSC MUN, 15 to 17 January 2027, is open. Delegates, delegations and observers all use the same short form.</p><a class="btn" href="'+FORM_URL+'" target="_blank" rel="noopener"><span>Register now</span></a><small>Opens in a new tab</small></div>';
})();
