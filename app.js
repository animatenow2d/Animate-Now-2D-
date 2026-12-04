const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const MAIL='animatenow2d@gmail.com',IG='https://www.instagram.com/animatenow2d?avpt=MXV4Nndwa25vOWw4cw==',FB='https://www.facebook.com/share/1CWd7QLaE4/';
const PAGES=[['index.html','Home','home'],['animation.html','2D Samples','anim'],['packages.html','Packages & Price','pack'],['wedding.html','Wedding Cards','wed'],['contact.html','Contact','con']];
const cur=document.body.dataset.p;
document.body.insertAdjacentHTML('afterbegin',`<div id="pg"></div><header class="nav"><a href="index.html"><img src="logo.png" alt="Animate Now 2D"></a><button class="mb" aria-label="Menu">☰</button><nav>${PAGES.map(p=>`<a href="${p[0]}" class="${p[2]==cur?'on':''}">${p[1]}</a>`).join('')}</nav></header>`+Array.from({length:22},(_,i)=>`<i class="em" style="left:${(i*4.7)%100}%;--s:${3+i%4*2}px;--x:${(i%2?1:-1)*(20+i*5)}px;--t:${9+i%6*2}s;--dl:${-i*1.1}s"></i>`).join(''));
$('.mb').onclick=()=>$('.nav nav').classList.toggle('open');
const ft=document.createElement('footer');ft.className='ft';
ft.innerHTML=`<div class="wrap"><div class="row"><a href="${IG}" target="_blank" rel="noopener">Instagram</a><a href="${FB}" target="_blank" rel="noopener">Facebook</a><a href="mailto:${MAIL}">${MAIL}</a></div>© Animate Now 2D · Your story, animated.</div>`;
document.body.appendChild(ft);
/* scroll progress */
let tk=0;addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(()=>{tk=0;const h=document.documentElement.scrollHeight-innerHeight;$('#pg').style.transform=`scaleX(${h>0?scrollY/h:0})`}))},{passive:true});
/* 3D tilt */
const fine=matchMedia('(hover:hover)').matches;
if(fine)document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('[data-tilt]');$$('[data-tilt].hot').forEach(o=>{if(o!==t){o.classList.remove('hot');o.style.setProperty('--tx','0deg');o.style.setProperty('--ty','0deg')}});if(t){const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.classList.add('hot');t.style.setProperty('--ty',x*14+'deg');t.style.setProperty('--tx',-y*14+'deg')}});
/* hero rig follows pointer / phone tilt */
const rig=$('.rig');if(rig){const set=(x,y)=>{rig.style.setProperty('--ry',(-18+x*26)+'deg');rig.style.setProperty('--rx',(8-y*16)+'deg')};addEventListener('pointermove',e=>set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5));addEventListener('deviceorientation',e=>{if(e.gamma!=null)set(Math.max(-.5,Math.min(.5,e.gamma/60)),Math.max(-.5,Math.min(.5,(e.beta-40)/80)))})}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});$$('.rv,.br').forEach(e=>io.observe(e));
/* count-up helper */
const inr=v=>'₹'+Math.round(v).toLocaleString('en-IN');
function countTo(el,to,ms=700){const f=+el.dataset.v||0,s=performance.now();el.dataset.v=to;(function k(n){const q=Math.min(1,(n-s)/ms);el.textContent=inr(f+(to-f)*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(k)})(s)}
$$('.cnt').forEach(e=>{const o=new IntersectionObserver(a=>{if(a[0].isIntersecting){e.dataset.v=e.dataset.from;countTo(e,+e.dataset.n,1800);o.disconnect()}});o.observe(e)});
/* phones: load only when visible, scale 360x640 page to fit */
const fs=$('#fs');
function fit(w){const s=w.querySelector('.scr'),f=w.querySelector('iframe');if(!f)return;const L=w.classList.contains('ls'),W=L?640:360,H=L?360:640;f.style.width=W+'px';f.style.height=H+'px';f.style.transform=`scale(${s.clientWidth/W})`}
const po=new IntersectionObserver(es=>es.forEach(e=>{const w=e.target,s=w.querySelector('.scr');let f=s.querySelector('iframe');if(e.isIntersecting&&!f){f=document.createElement('iframe');f.title=w.dataset.t;f.allow='autoplay;fullscreen';f.src=w.dataset.src;s.appendChild(f);fit(w)}else if(!e.isIntersecting&&f){f.remove()}}),{rootMargin:'-8% 0px -8% 0px',threshold:.35});
$$('.pw[data-src]').forEach(w=>{po.observe(w);new ResizeObserver(()=>fit(w)).observe(w.querySelector('.scr'));w.querySelector('.full').onclick=()=>{fs.querySelector('iframe')?.remove();const f=document.createElement('iframe');f.src=w.dataset.src;f.allow='autoplay;fullscreen';fs.appendChild(f);fs.classList.add('on')}});
if(fs){fs.querySelector('button').onclick=()=>{fs.classList.remove('on');fs.querySelector('iframe')?.remove()};addEventListener('keydown',e=>e.key=='Escape'&&fs.querySelector('button').click())}
