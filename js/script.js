(() => {
  const header = document.querySelector('.header, .site-header');
  if (!header) return;

  const nav = header.querySelector('nav, .nav');
  const cta = header.querySelector('.head-cta, .top-reserve');

  // Header shadow after scrolling.
  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  // Mobile menu button is created by JS so desktop HTML stays clean.
  if (nav) {
    const btn = document.createElement('button');
    btn.className = 'menu-toggle';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'メニューを開く');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';

    if (cta) header.querySelector('.wrap, .inner')?.insertBefore(btn, cta);
    else header.querySelector('.wrap, .inner')?.appendChild(btn);

    btn.addEventListener('click', () => {
      const open = header.classList.toggle('mobile-open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        header.classList.remove('mobile-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth in-page scrolling with sticky-header offset.
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = header.getBoundingClientRect().height;
      const y = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();
