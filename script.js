(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroHeading = document.querySelector('.hero h1');
  if (heroHeading && !reduced) {
    const walker = document.createTreeWalker(heroHeading, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let delay = 0;
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      [...node.nodeValue].forEach(char => {
        const letter = document.createElement('span');
        letter.className = 'letter';
        letter.textContent = char === ' ' ? '\u00a0' : char;
        letter.style.animationDelay = `${delay}ms`;
        delay += 26;
        fragment.append(letter);
      });
      node.replaceWith(fragment);
    });
  }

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
  const metrics = document.getElementById('profile-metrics');
  if (metrics) {
    fetch('https://api.github.com/users/sudalaidevv', { headers: { Accept: 'application/vnd.github+json' } })
      .then(response => { if (!response.ok) throw new Error('GitHub profile unavailable'); return response.json(); })
      .then(profile => {
        const values = [profile.public_repos, profile.followers, profile.following,
          profile.created_at ? new Date(profile.created_at).getFullYear() : '—'];
        metrics.querySelectorAll('.metric strong').forEach((item, index) => { item.textContent = values[index] ?? '—'; });
      })
      .catch(() => {
        metrics.classList.add('unavailable');
        metrics.querySelectorAll('.metric strong').forEach(item => { item.textContent = 'Unavailable'; });
      });
  }
  const video = document.querySelector('.backdrop');
  if (video) {
    video.addEventListener('error', () => { video.style.display = 'none'; });
    if (reduced) video.pause();
  }
})();
