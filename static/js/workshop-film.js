(()=>{
 const section=document.querySelector('#mentoring.workshop-film');if(!section)return;
 const thumbs=[...section.querySelectorAll('.wm-thumb')],frames=[...section.querySelectorAll('.wm-frame')],counter=section.querySelector('.wm-counter'),reduce=matchMedia('(prefers-reduced-motion: reduce)');let active=0;
 function animate(){const frame=frames[active];frame.classList.remove('wm-playing');if(!reduce.matches){void frame.offsetWidth;frame.classList.add('wm-playing');}}
 function select(n,motion=true){active=n;thumbs.forEach((t,i)=>{const on=i===n;t.setAttribute('aria-pressed',String(on));frames[i].classList.toggle('wm-active',on);frames[i].setAttribute('aria-hidden',String(!on));frames[i].classList.remove('wm-playing');});counter.textContent=String(n+1).padStart(2,'0')+' / '+String(thumbs.length).padStart(2,'0');if(motion&&section.classList.contains('chapter-visible'))animate();}
 thumbs.forEach((t,i)=>{t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%thumbs.length;else if(e.key==='ArrowLeft')n=(i+thumbs.length-1)%thumbs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=thumbs.length-1;else return;e.preventDefault();select(n);thumbs[n].focus({preventScroll:true});});});
 select(0,false);section.addEventListener('chapter:enter',animate);section.addEventListener('chapter:exit',()=>frames[active].classList.remove('wm-playing'));
})();
