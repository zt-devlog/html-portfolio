/* Accessible progressive enhancement for Zoe's portfolio. */
(() => {
  'use strict';
  const body = document.body;
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu-panel');
  const menuLinks = [...(menu?.querySelectorAll('a') ?? [])];
  let previousFocus = null;
  const isMenuOpen = () => !!menu && !menu.hidden;

  function closeMenu(restoreFocus = true) {
    if (!menu || !isMenuOpen()) return;
    menu.hidden = true;
    body.classList.remove('menu-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open site navigation');
    if (restoreFocus) (previousFocus ?? menuButton)?.focus();
  }
  function openMenu() {
    if (!menu) return;
    previousFocus = document.activeElement;
    menu.hidden = false;
    body.classList.add('menu-open');
    menuButton?.setAttribute('aria-expanded', 'true');
    menuButton?.setAttribute('aria-label', 'Close site navigation');
    menuLinks[0]?.focus();
  }
  menuButton?.addEventListener('click', () => isMenuOpen() ? closeMenu() : openMenu());
  menuLinks.forEach(link => link.addEventListener('click', () => closeMenu(false)));

  // Scroll progress is decorative; it never interrupts keyboard navigation.
  const progress = document.querySelector('.progress');
  let scrollScheduled = false;
  const updateProgress = () => {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.width = `${total > 0 ? Math.max(0, Math.min(100, scrollY / total * 100)) : 0}%`;
      scrollScheduled = false;
    });
  };
  addEventListener('scroll', updateProgress, { passive: true });
  addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: .08, rootMargin: '0px 0px -10px 0px' });
    reveals.forEach(node => observer.observe(node));
  } else reveals.forEach(node => node.classList.add('visible'));

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Artwork filter state remains exposed to assistive technology.
  const filterButtons = [...document.querySelectorAll('.filter')];
  const tiles = [...document.querySelectorAll('.art-tile')];
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach(candidate => {
      const selected = candidate === button;
      candidate.classList.toggle('is-active', selected);
      candidate.setAttribute('aria-pressed', String(selected));
    });
    let visible = 0;
    tiles.forEach(tile => {
      const match = category === 'all' || tile.dataset.category === category;
      tile.hidden = !match;
      if (match) visible++;
    });
    const counter = document.getElementById('gallery-count');
    if (counter) counter.textContent = `${String(visible).padStart(2, '0')} works`;
  }));

  // Native <dialog> provides focus trapping, Escape and return-focus behavior.
  const lightbox = document.querySelector('#lightbox');
  const openers = [...document.querySelectorAll('[data-lightbox]')];
  const image = lightbox?.querySelector('img');
  const title = lightbox?.querySelector('#lightbox-title');
  const caption = lightbox?.querySelector('.lightbox-caption p');
  let activeIndex = -1;
  function displayImage(index) {
    if (!lightbox || !openers.length) return;
    activeIndex = (index + openers.length) % openers.length;
    const item = openers[activeIndex];
    if (image) {
      image.src = item.dataset.lightbox;
      image.alt = item.querySelector('img')?.alt || item.dataset.title || 'Artwork';
    }
    if (title) title.textContent = item.dataset.title || 'Artwork';
    if (caption) caption.textContent = item.dataset.desc || '';
  }
  openers.forEach((item, index) => item.addEventListener('click', () => {
    if (!lightbox) return;
    displayImage(index);
    lightbox.showModal();
    body.classList.add('modal-open');
    lightbox.querySelector('.lightbox-close')?.focus();
  }));
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', () => lightbox.close());
  lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => displayImage(activeIndex - 1));
  lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => displayImage(activeIndex + 1));
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox?.addEventListener('close', () => {
    body.classList.remove('modal-open');
    image?.removeAttribute('src');
  });

  document.addEventListener('keydown', event => {
    if (isMenuOpen()) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
      } else if (event.key === 'Tab') {
        // The trigger precedes the overlay in DOM order. Cycle within
        // the expanded navigation so keyboard focus cannot reach the page behind it.
        const first = menuLinks[0];
        const last = menuLinks.at(-1);
        if (event.shiftKey && (document.activeElement === first || document.activeElement === menuButton)) {
          event.preventDefault();
          (document.activeElement === first ? menuButton : last)?.focus();
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === menuButton)) {
          event.preventDefault();
          (document.activeElement === last ? menuButton : first)?.focus();
        }

      }
    }
    if (!lightbox?.open) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); displayImage(activeIndex + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); displayImage(activeIndex - 1); }
  });
})();
