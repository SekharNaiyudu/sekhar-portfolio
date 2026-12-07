/* Shared chapter gate. All visual states are committed together before paint. */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const chapters = [...document.querySelectorAll('main > section:not(#home), body > footer')];
  const classes = {about:'if-enter',skills:'ts-enter',experience:'ce-enter'};
  const animationGroups = {

        /* ABOUT */
        about: [
            [".about-section .section-heading", "reveal-heading"],
            [".about-section .section-tag", "reveal-left"],
            [".about-section .about-content > p:nth-of-type(1)", "reveal-left"],
            [".about-section .about-content > p:nth-of-type(2)", "reveal-left-delay"],
            [".about-section .about-content > p:nth-of-type(3)", "reveal-left-delay-2"],
            [".about-section .about-highlights > div:nth-child(1)", "reveal-number"],
            [".about-section .about-highlights > div:nth-child(2)", "reveal-number-delay"],
            [".about-section .about-highlights > div:nth-child(3)", "reveal-number-delay-2"],
            [".about-section .about-profile-image", "reveal-image"]
        ],

        /* SKILLS */
        skills: [
            [".skills-section .section-heading", "reveal-heading"],
            [".skills-section .skill-card:nth-child(1)", "reveal-card-left"],
            [".skills-section .skill-card:nth-child(2)", "reveal-card-up"],
            [".skills-section .skill-card:nth-child(3)", "reveal-card-right"],
            [".skills-section .skill-card:nth-child(4)", "reveal-card-up-delay"],
            [".skills-section .skill-card:nth-child(5)", "reveal-card-left-delay"]
        ],

        /* EXPERIENCE */
        experience: [
            [".experience-section .section-heading", "reveal-heading"],
            [".experience-section .timeline-item:nth-child(1)", "reveal-timeline-left"],
            [".experience-section .timeline-item:nth-child(2)", "reveal-timeline-right"]
        ],

        /* PROJECTS */
        projects: [
            [".projects-section .section-heading", "reveal-heading"],
            [".projects-section .project-card:nth-child(1)", "reveal-project-1"],
            [".projects-section .project-card:nth-child(2)", "reveal-project-2"],
            [".projects-section .project-card:nth-child(3)", "reveal-project-3"],
            [".projects-section .project-card:nth-child(4)", "reveal-project-4"],
            [".projects-section .project-card:nth-child(5)", "reveal-project-5"],
            [".projects-section .project-card:nth-child(6)", "reveal-project-6"]
        ],

        /* CERTIFICATES */
        certificates: [
            [".certificates-section .section-heading", "reveal-heading"],
            [".certificates-section .certificate-card:nth-child(1)", "reveal-certificate-1"],
            [".certificates-section .certificate-card:nth-child(2)", "reveal-certificate-2"],
            [".certificates-section .certificate-card:nth-child(3)", "reveal-certificate-3"],
            [".certificates-section .certificate-card:nth-child(4)", "reveal-certificate-4"]
        ],

        /* EDUCATION */
        education: [
            [".education-section .section-heading", "reveal-heading"],
            [".education-section .education-card", "reveal-education"]
        ],

        /* KNOWLEDGE */
        knowledge: [
            [".knowledge-section .section-heading", "reveal-heading"],
            [".knowledge-section .knowledge-item:nth-child(1)", "reveal-knowledge-1"],
            [".knowledge-section .knowledge-item:nth-child(2)", "reveal-knowledge-2"],
            [".knowledge-section .knowledge-item:nth-child(3)", "reveal-knowledge-3"],
            [".knowledge-section .knowledge-item:nth-child(4)", "reveal-knowledge-4"],
            [".knowledge-section .knowledge-item:nth-child(5)", "reveal-knowledge-5"],
            [".knowledge-section .knowledge-item:nth-child(6)", "reveal-knowledge-6"],
            [".knowledge-section .knowledge-item:nth-child(7)", "reveal-knowledge-7"],
            [".knowledge-section .knowledge-item:nth-child(8)", "reveal-knowledge-8"]
        ],

        /* MENTORING */
        mentoring: [
            [".mentoring-section .section-heading", "reveal-heading"],
            [".mentoring-section .mentoring-text", "reveal-left"],
            [".mentoring-section .mentor-image.image-one", "reveal-gallery-1"],
            [".mentoring-section .mentor-image.image-two", "reveal-gallery-2"],
            [".mentoring-section .mentor-image.image-three", "reveal-gallery-3"],
            [".mentoring-section .mentor-image.image-four", "reveal-gallery-4"],
            [".mentoring-section .mentor-terminal", "reveal-terminal"]
        ],

        /* CONTACT */
        contact: [
            [".contact-section .section-heading", "reveal-heading"],
            [".contact-info > h3, .contact-info > p, .contact-info > .contact-resume-link", "reveal-left"],
            [".contact-section .contact-item:nth-child(1)", "reveal-contact-1"],
            [".contact-section .contact-item:nth-child(2)", "reveal-contact-2"],
            [".contact-section .contact-item:nth-child(3)", "reveal-contact-3"],
            [".contact-section .contact-item:nth-child(4)", "reveal-contact-4"],
            [".contact-section .contact-item:nth-child(5)", "reveal-contact-5"],
            [".contact-section .contact-terminal", "reveal-terminal"]
        ]
    };
  const legacy = new Map();
  for (const group of Object.values(animationGroups)) {
    for (const [selector, name] of group) {
      for (const el of document.querySelectorAll(selector)) {
        const owner = el.closest('main > section');
        if (!owner || classes[owner.id]) continue;
        if (!legacy.has(owner)) legacy.set(owner,new Map());
        legacy.get(owner).set(el,name);
      }
    }
  }
  // All existing legacy cards retain their original movement and timing.
  function prepareLegacy(enabled) {
    for (const items of legacy.values()) for (const [el,name] of items) {
      el.classList.toggle('scroll-item',enabled);
      el.classList.toggle(name,enabled);
      if(!enabled)el.classList.remove('animate-in');
    }
  }
  function enter(section) {
    if(section.classList.contains('chapter-visible'))return;
    const name=classes[section.id];
    if(name)section.classList.add(name);
    section.dispatchEvent(new Event('chapter:enter'));
    section.classList.add('chapter-visible');
    if(section.matches('footer'))section.classList.add('footer-enter');
  }
  function exit(section) {
    if(!section.classList.contains('chapter-visible'))return;
    section.classList.remove('chapter-visible','footer-enter');
    const name=classes[section.id];
    if(name)section.classList.remove(name);
    section.dispatchEvent(new Event('chapter:exit'));
    for(const el of legacy.get(section)?.keys() || [])el.classList.remove('animate-in');
  }
  let queued=false;
  function visiblePixels(rect,height){return Math.max(0,Math.min(rect.bottom,height)-Math.max(rect.top,0));}
  function update() {
    queued=false;
    if(reduce.matches)return;
    const vh=document.documentElement.clientHeight;
    // Read geometry first, then commit states. Threshold uses visible pixels,
    // not total section height, so even long chapters reveal naturally.
    const measurements=chapters.map(section=>{
      const rect=section.getBoundingClientRect();
      const pixels=visiblePixels(rect,vh);
      const threshold=Math.min(vh*.12,rect.height*.18);
      const items=[...(legacy.get(section)?.keys() || [])].map(el=>{
        const box=el.getBoundingClientRect();
        return [el,visiblePixels(box,vh),Math.min(26,box.height*.12)];
      });
      return {section,pixels,threshold,items};
    });
    for(const {section,pixels,threshold,items} of measurements){
      if(pixels<=0){exit(section);continue;}
      if(pixels>=threshold)enter(section);
      if(!section.classList.contains('chapter-visible'))continue;
      for(const [el,shown,min] of items){
        if(shown>=Math.max(1,min))el.classList.add('animate-in');
        else if(shown<=0)el.classList.remove('animate-in');
      }
    }
  }
  function requestUpdate(){if(!queued){queued=true;requestAnimationFrame(update);}}
  function configure(){
    if(reduce.matches){
      html.classList.remove('scroll-gate');
      chapters.forEach(exit);
      prepareLegacy(false);
    }else{
      html.classList.add('scroll-gate');
      prepareLegacy(true);
      // Commit the hidden starting styles before applying any entrance state.
      void document.body.offsetHeight;
      update();
    }
  }
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate,{passive:true});
  window.addEventListener('pageshow',requestUpdate);
  window.addEventListener('load',requestUpdate);
  document.fonts?.ready.then(requestUpdate);
  if('ResizeObserver' in window){const ro=new ResizeObserver(requestUpdate);chapters.forEach(el=>ro.observe(el));}
  reduce.addEventListener?.('change',configure);
  configure();
  window.chapterRevealReady=true;
})();
