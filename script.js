(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver((entries, io) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    items.forEach(item => observer.observe(item));
  } else items.forEach(item => item.classList.add('visible'));

  const el = document.getElementById('typed');
  const title = 'AI Python Full Stack Developer';
  if (el && !reduced) {
    el.textContent = '';
    let index = 0;
    const type = () => {
      if (index < title.length) {
        el.textContent += title[index++];
        window.setTimeout(type, 62);
      }
    };
    window.setTimeout(type, 450);
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  const video = document.querySelector('.backdrop');
  if (video) {
    video.addEventListener('error', () => { video.style.display = 'none'; });
    if (reduced) video.pause();
  }
})();
