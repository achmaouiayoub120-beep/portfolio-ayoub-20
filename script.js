const btn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
const v=document.getElementById('heroVideo');
if(v&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){v.play().catch(()=>{});}
