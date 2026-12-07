(()=>{
 const section=document.querySelector('#projects.featured-film');if(!section)return;
 const tabs=[...section.querySelectorAll('.fp-tab')],panels=[...section.querySelectorAll('.fp-panel')],position=section.querySelector('.fp-position'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let active=0;section.classList.add('fp-enhanced');section.querySelector('.fp-tabs').setAttribute('role','tablist');
 function animate(){const p=panels[active];p.classList.remove('fp-playing');if(!reduce.matches){void p.offsetWidth;p.classList.add('fp-playing');}}
 function select(n,motion){active=n;tabs.forEach((t,i)=>{const on=i===n;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;panels[i].classList.toggle('fp-active',on);panels[i].classList.remove('fp-playing');panels[i].inert=!on;panels[i].setAttribute('aria-hidden',String(!on));});position.textContent=String(n+1).padStart(2,'0')+' / '+String(tabs.length).padStart(2,'0');if(motion&&section.classList.contains('chapter-visible'))animate();}
 tabs.forEach((t,i)=>{t.setAttribute('role','tab');panels[i].setAttribute('role','tabpanel');t.addEventListener('click',()=>select(i,true));t.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();select(n,true);tabs[n].focus({preventScroll:true});});});
 select(0,false);section.addEventListener('chapter:enter',animate);section.addEventListener('chapter:exit',()=>panels[active].classList.remove('fp-playing'));reduce.addEventListener?.('change',()=>{if(reduce.matches)panels[active].classList.remove('fp-playing');});
})();
