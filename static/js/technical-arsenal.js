(() => {
  const section=document.querySelector('#skills.technical-arsenal');
  if (!section) return;
  const list=section.querySelector('.ts-tabs');
  const tabs=[...section.querySelectorAll('.ts-tab')];
  const panels=[...section.querySelectorAll('.ts-panel')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let active=0;
  list.setAttribute('role','tablist');
  tabs.forEach((tab,i)=>{
    tab.setAttribute('role','tab');tab.style.setProperty('--ts-order',i);
    panels[i].setAttribute('role','tabpanel');
    tab.addEventListener('click',()=>select(i,true));
    tab.addEventListener('keydown',e=>{
      let n=i;
      if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+tabs.length-1)%tabs.length;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=tabs.length-1;
      else return;
      e.preventDefault();select(n,true);tabs[n].focus({preventScroll:true});
    });
  });
  function animate(){const panel=panels[active];panel.classList.remove('ts-playing');if(!reduced.matches){void panel.offsetWidth;panel.classList.add('ts-playing');}}
  function select(index,motion){active=index;tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===active));tab.tabIndex=i===active?0:-1;panels[i].hidden=i!==active;panels[i].inert=i!==active;panels[i].setAttribute("aria-hidden",String(i!==active));panels[i].classList.remove('ts-playing');});if(motion && section.classList.contains('ts-enter'))animate();}
  select(0,false);
  section.addEventListener('chapter:enter',animate);
  section.addEventListener('chapter:exit',()=>panels[active].classList.remove('ts-playing'));
  reduced.addEventListener?.('change',()=>{if(reduced.matches)panels[active].classList.remove('ts-playing');});
})();
