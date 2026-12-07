
(() => {
  const targets = document.querySelectorAll('.reveal-up, .reveal-card');
  if (!targets.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
  targets.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index * 80, 220)}ms`;
    observer.observe(el);
  });
})();
