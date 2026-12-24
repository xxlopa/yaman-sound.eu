'use strict';
document.documentElement.classList.add('js');
const sections=[...document.querySelectorAll('.chapter')];
const rail=[...document.querySelectorAll('.rail button')];
const progress=document.querySelector('.progress');
const progressBar=progress.firstElementChild;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-target]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.target).scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})));
if('IntersectionObserver' in window){
 const show=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('in-view')}),{threshold:.18});
 sections.forEach(section=>show.observe(section));
}else sections.forEach(section=>section.classList.add('in-view'));
let scheduled=false;
function onScroll(){
 if(scheduled)return;scheduled=true;
 requestAnimationFrame(()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  const percent=Math.max(0,Math.min(100,max?scrollY/max*100:100));
  progressBar.style.width=percent+'%';progress.setAttribute('aria-valuenow',String(Math.round(percent)));
  let active=0,dist=Infinity;
  sections.forEach((section,i)=>{const rect=section.getBoundingClientRect();const d=Math.abs(rect.top+rect.height/2-innerHeight/2);if(d<dist){dist=d;active=i}});
  rail.forEach((button,i)=>{button.classList.toggle('active',i===active);if(i===active)button.setAttribute('aria-current','location');else button.removeAttribute('aria-current')});
  scheduled=false;
 });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
const giftButton=document.getElementById('openGift'),intro=document.getElementById('giftIntro'),reveal=document.getElementById('giftReveal');
giftButton.addEventListener('click',()=>{
 intro.hidden=true;reveal.hidden=false;
 reveal.setAttribute('tabindex','-1');reveal.focus({preventScroll:true});
 if(!reduced){for(let i=0;i<60;i++){let p=document.createElement('span');p.className='confetti';p.style.setProperty('--c',['#dc2626','#f4f4f5','#f87171'][i%3]);p.style.setProperty('--x',Math.random()*100+'vw');p.style.setProperty('--dx',(Math.random()-.5)*230+'px');p.style.setProperty('--t',2+Math.random()*1.7+'s');p.style.setProperty('--r',Math.random()*360+'deg');document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove(),{once:true})}}
 document.getElementById('gift').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});onScroll();
});
const finalMessage=document.getElementById('finalMessage');
const blowButton=document.getElementById('claimBlowjob');
const gayButton=document.getElementById('claimGaypass');
const blowStatus=document.getElementById('blowjobStatus');
const gayStatus=document.getElementById('gaypassStatus');
const continueButton=document.getElementById('claimGift');
function attempt(button,status){
 button.hidden=true;status.hidden=false;
 if(!blowStatus.hidden&&!gayStatus.hidden)continueButton.hidden=false;
 onScroll();
}
blowButton.addEventListener('click',()=>attempt(blowButton,blowStatus));
gayButton.addEventListener('click',()=>attempt(gayButton,gayStatus));
continueButton.addEventListener('click',()=>{
 reveal.hidden=true;finalMessage.hidden=false;
 finalMessage.setAttribute('tabindex','-1');finalMessage.focus({preventScroll:true});
 document.getElementById('gift').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});onScroll();
});
document.querySelector('.replay').addEventListener('click',()=>{
 reveal.hidden=true;finalMessage.hidden=true;intro.hidden=false;
 blowButton.hidden=false;gayButton.hidden=false;blowStatus.hidden=true;gayStatus.hidden=true;continueButton.hidden=true;
 onScroll();
});
const canvas=document.getElementById('signal');
const ctx=canvas.getContext('2d');
if(ctx&&!reduced){
 let width=0,height=0,points=[],mouse={x:0,y:0};
 function resize(){const dpr=Math.min(devicePixelRatio||1,2);width=innerWidth;height=innerHeight;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:Math.min(105,Math.floor(width/12))},()=>({x:Math.random()*width,y:Math.random()*height,r:.4+Math.random()*1.1,a:.1+Math.random()*.4,v:.1+Math.random()*.24,phase:Math.random()*Math.PI*2}))}
 resize();addEventListener('resize',resize);
 addEventListener('pointermove',e=>{mouse.x=(e.clientX-width/2)*.012;mouse.y=(e.clientY-height/2)*.012},{passive:true});
 function draw(t){ctx.clearRect(0,0,width,height);for(const p of points){p.y-=p.v;if(p.y<0){p.y=height;p.x=Math.random()*width}let x=p.x+mouse.x+Math.sin(t*.0004+p.phase)*8,y=p.y+mouse.y;ctx.fillStyle='rgba(220,38,38,'+(p.a*(.6+.4*Math.sin(t*.001+p.phase)))+')';ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fill()}requestAnimationFrame(draw)}
 requestAnimationFrame(draw);
}
