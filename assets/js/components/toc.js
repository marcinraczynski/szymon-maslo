import { esc } from '../utils/typography.js';

/**
 * Spis treści wpisu i polityki: generowany z nagłówków h2 w treści (w WP: z the_content),
 * podświetla bieżącą pozycję przy przewijaniu (scroll-spy), pokazuje postęp czytania
 * (złota kreska nad listą, zmienna --read). Klik przewija płynnie (scroll-behavior + scroll-margin).
 */
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export function initToc(toc) {
  const content = document.querySelector(toc.dataset.toc || '[data-toc-content]');
  const list = toc.querySelector('.toc__list');
  if (!content || !list) return;
  const heads = [...content.querySelectorAll('h2')];
  const used = new Set();
  heads.forEach((h) => {
    if (!h.id) {
      let id = slugify(h.textContent) || 'sekcja';
      while (used.has(id) || document.getElementById(id)) id += '-2';
      h.id = id;
    }
    used.add(h.id);
  });
  list.innerHTML = heads
    .map((h) => `<li><a href="#${h.id}"><span>${esc(h.textContent.trim().replace(/\s+/g, ' '))}</span></a></li>`).join('');
  const links = [...list.querySelectorAll('a')];

  let current = -1;
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = Math.min(160, window.innerHeight * 0.3);
    let idx = -1;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= line) idx = i; });
    if (idx !== current) {
      links.forEach((a, i) => (i === idx ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      current = idx;
    }
    const r = content.getBoundingClientRect();
    const read = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height));
    list.style.setProperty('--read', read.toFixed(4));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}
