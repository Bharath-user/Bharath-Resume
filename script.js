(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Footer year */
  $('#year').textContent = new Date().getFullYear();

  /* Sticky navbar + back-to-top */
  const nav = $('#nav'), toTop = $('#toTop');
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 30);
    toTop.classList.toggle('show', scrollY > 500);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* Mobile menu */
  const burger = $('#burger'), links = $('#navLinks');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* Active link on scroll */
  const sections = $$('main section[id]');
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        $$('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* Scroll reveal + skill bars + counters */
  const animateCount = el => {
    const target = +el.dataset.count; let n = 0;
    const t = setInterval(() => { el.textContent = ++n; if (n >= target) clearInterval(t); }, 220);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-w]', e.target).forEach(b => b.style.width = b.dataset.w + '%');
      $$('[data-count]', e.target).forEach(animateCount);
      io.unobserve(e.target);
    });
  }, { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); });

  /* Typing effect */
  const words = ['Frontend Developer', 'Web Designer', 'CSE Student', 'Problem Solver'];
  const typed = $('#typed'); let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 45 : 90);
  })();

  /* Project filter */
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    $$('.project').forEach(p => p.classList.toggle('hide', f !== 'all' && p.dataset.cat !== f));
  }));

  /* Photo colour toggle (blue theme <-> original) */
  $('#photoToggle').addEventListener('click', () => $('#heroImg').classList.toggle('original'));

  /* Contact form -> opens the visitor's email app */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`;
    location.href = `mailto:bharath@example.com?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
    $('#formNote').textContent = 'Opening your email app... thank you!';
    e.target.reset();
  });
})();