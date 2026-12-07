
(() => {
  const targets = document.querySelectorAll('.about-v2-reveal');
  if (!targets.length) return;
  const show = (el) => el.classList.add('is-visible');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        show(entry.target);
      }
    });
  }, { threshold: 0.22, rootMargin: '0px 0px -10% 0px' });
  targets.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index * 120, 260)}ms`;
    observer.observe(el);
  });
})();
