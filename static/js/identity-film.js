(() => {
  const about = document.getElementById('about');
  if (!about || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && entry.intersectionRatio >= .2) about.classList.add('if-enter');
    else if (!entry.isIntersecting) about.classList.remove('if-enter');
  }, {threshold:[0,.2]});
  observer.observe(about);
})();
