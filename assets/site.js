(() => {
  const burger = document.getElementById('burgerBtn');
  const menu = document.getElementById('mobileMenu');
  const main = document.querySelector('main');
  const footer = document.querySelector('footer');
  const narrow = matchMedia('(max-width: 980px)');
  function setMenu(open, restoreFocus = false) {
    menu.hidden = !open;
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    main.inert = open;
    footer.inert = open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (restoreFocus) burger.focus();
  }
  setMenu(false);
  burger.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    setMenu(false);
    const section = document.querySelector(a.getAttribute('href'));
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  }));
  document.addEventListener('keydown', e => {
    if (menu.hidden) return;
    if (e.key === 'Escape') setMenu(false, true);
    if (e.key === 'Tab') {
      const items = [burger, ...menu.querySelectorAll('a')];
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  narrow.addEventListener('change', () => { if (!narrow.matches) setMenu(false); });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduce.matches) {
    document.querySelectorAll('.grid-2 > .card, .grid-3 > .card').forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), { threshold: 0, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    document.documentElement.classList.add('motion-ready');
    reduce.addEventListener('change', () => {
      if (reduce.matches) { document.documentElement.classList.remove('motion-ready'); io.disconnect(); }
    });
  }
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.nav-links a')];
    const spy = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const on = link.hash === '#' + entry.target.id;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }), { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
    document.querySelectorAll('main section[id]').forEach(el => spy.observe(el));
  }
})();
