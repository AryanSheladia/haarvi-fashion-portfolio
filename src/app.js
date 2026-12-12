(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => { menu?.setAttribute('aria-expanded', 'false'); nav?.classList.remove('is-open'); };
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav?.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  let lenis = null;
  let ticker = null;
  const setUpScrolling = () => {
    if (lenis) { gsap?.ticker.remove(ticker); lenis.destroy(); lenis = null; }
    if (!reduced.matches && finePointer.matches && window.Lenis && gsap) {
      lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, anchors: { offset: -24 } });
      lenis.on('scroll', () => ScrollTrigger?.update());
      ticker = time => lenis?.raf(time * 1000);
      gsap.ticker.add(ticker);
    }
  };
  setUpScrolling();
  reduced.addEventListener('change', setUpScrolling);
  finePointer.addEventListener('change', setUpScrolling);

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (document.querySelector('.hero')) {
        gsap.from('.hero-intro, .hero-line, .hero-description, .hero-copy .button', { y: 25, opacity: 0, duration: 1, stagger: .1, ease: 'power2.out', clearProps: 'all' });
        gsap.from('.hero-primary', { opacity: 0, y: 30, duration: 1.2, delay: .15, ease: 'power2.out', clearProps: 'all' });
        gsap.from('.hero-secondary', { opacity: 0, y: 35, duration: 1.2, delay: .45, ease: 'power2.out', clearProps: 'opacity,translate' });
        if (finePointer.matches) gsap.to('.hero-parallax', { yPercent: 3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      }
      document.querySelectorAll('[data-reveal]').forEach(element => {
        gsap.from(element, { opacity: 0, y: 24, duration: .85, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 94%', once: true }, clearProps: 'all' });
      });
    });
    window.addEventListener('load', () => ScrollTrigger.refresh(), {once:true});
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }

  const progress = document.querySelector('.reading-progress');
  let progressPending = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1,Math.max(0,window.scrollY / max)) : 0})`;
    progressPending = false;
  };
  window.addEventListener('scroll', () => { if (!progressPending) { progressPending = true; requestAnimationFrame(updateProgress); } }, { passive: true });
  window.addEventListener('resize', updateProgress, {passive:true});
  updateProgress();

  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card')];
  filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let count = 0;
    filters.forEach(item => { const active = item === button; item.classList.toggle('is-active', active); item.setAttribute('aria-pressed', String(active)); });
    cards.forEach(card => {
      const show = category === 'All' || card.dataset.category === category;
      card.hidden = !show;
      if (show) count++;
      if (gsap) { gsap.killTweensOf(card); gsap.set(card, { clearProps: 'opacity,visibility,transform' }); }
    });
    document.querySelector('.project-grid')?.classList.toggle('is-filtered', category !== 'All');
    document.querySelector('.work-count').textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
    ScrollTrigger?.refresh();
    updateProgress();
  }));

  const dialog = document.querySelector('.lightbox');
  const images = [...document.querySelectorAll('[data-lightbox]')];
  let index = 0;
  let returnFocus = null;
  function showImage(nextIndex) {
    index = (nextIndex + images.length) % images.length;
    const target = images[index];
    const image = dialog.querySelector('.lightbox-image');
    image.src = target.dataset.lightbox;
    image.alt = target.dataset.caption || target.querySelector('img')?.alt || '';
    dialog.querySelector('.lightbox-caption').textContent = image.alt;
    dialog.querySelector('.lightbox-count').textContent = `${index + 1} / ${images.length}`;
    dialog.querySelector('.lightbox-prev').hidden = images.length < 2;
    dialog.querySelector('.lightbox-next').hidden = images.length < 2;
  }
  images.forEach((button, i) => button.addEventListener('click', () => {
    if (!dialog || typeof dialog.showModal !== 'function') { window.open(button.dataset.lightbox, '_blank', 'noopener'); return; }
    returnFocus = button;
    showImage(i);
    lenis?.stop();
    document.documentElement.classList.add('dialog-open');
    dialog.showModal();
  }));
  dialog?.querySelector('.lightbox-close')?.addEventListener('click', () => dialog.close());
  dialog?.querySelector('.lightbox-prev')?.addEventListener('click', () => showImage(index - 1));
  dialog?.querySelector('.lightbox-next')?.addEventListener('click', () => showImage(index + 1));
  dialog?.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); showImage(index + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(index - 1); }
  });
  dialog?.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect=dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog?.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
    lenis?.start();
    returnFocus?.focus({ preventScroll: true });
  });

  // Keep local previews current after a rebuild. This endpoint exists only in the dev server.
  if (location.port === '4173') {
    let version;
    const events = new EventSource('/__events');
    events.onmessage = event => { if (version && version !== event.data) location.reload(); version = event.data; };
    window.addEventListener('pagehide', () => events.close(), {once:true});
  }
})();
