import { t, rich, plain } from '../utils/typography.js';
import { initFaq } from './faq.js';

/**
 * Landing ofertowy: jeden szablon, treść z data.js → landings[<data-landing>].
 * Bloki w HTML mają stałe nagłówki (pola szablonu), a listy i ceny wypełnia ten moduł
 * w kontenerach [data-lp="…"]. W WP: grupa pól ACF + ten sam markup w PHP.
 */
const fill = (root, key, html) => root.querySelectorAll(`[data-lp="${key}"]`).forEach((el) => { el.innerHTML = html; });

export function initLanding(root, cfg) {
  if (!cfg) return;

  // hero: fakty, okładka, strony w tle
  fill(root, 'facts', cfg.facts.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join(''));
  const c = cfg.cover;
  fill(root, 'cover', `<div class="glow glow--${c.glow}" aria-hidden="true"></div><div class="flute" aria-hidden="true"></div>
    <div class="lp-cover"><small>${t(c.label)}</small><div><div class="lp-cover__title">${t(c.title)} <b>${t(c.titleBold)}</b></div><span class="lp-cover__author">${t(c.author)}</span></div></div>`);
  const dev = root.querySelector('.lp-dev');
  if (dev) dev.setAttribute('aria-label', `Okładka: ${plain(c.title)} ${plain(c.titleBold)} ${c.author}, wyświetlona na tablecie`);
  const stage = root.querySelector('[data-lp="pages"]');
  if (stage) {
    const pages = cfg.pages.map((p, i) => `<div class="lp-page lp-page--${i + 1}" aria-hidden="true"><h4>${rich(p.title)}</h4><p>${t(p.text)}</p>`
      + (p.tip ? `<div class="lp-page__tip">${t(p.tip)}</div>` : '')
      + (p.list ? `<ul>${p.list.map((li) => `<li>${t(li)}</li>`).join('')}</ul>` : '')
      + Array.from({ length: p.lines }, (_, k) => `<i${k === p.lines - 1 ? ' class="s"' : ''}></i>`).join('') + '</div>');
    stage.insertAdjacentHTML('afterbegin', pages.reverse().join(''));
  }

  // problem
  fill(root, 'situations', cfg.situations.map((s) => `<p>${rich(s)}</p>`).join(''));
  fill(root, 'lesson', rich(cfg.lesson));

  // przełom: liczby (data-count: licznik od zera, gdy wartość jest liczbą)
  fill(root, 'numbers', cfg.numbers.map((n) => `<div><b>${/^\d+$/.test(n.value) ? `<span data-count>${n.value}</span>` : t(n.value)}${t(n.suffix || '')}</b><span>${t(n.text)}</span></div>`).join(''));

  // w środku, efekty, dla kogo, opinie
  fill(root, 'chapters', cfg.chapters.map(([h, p]) => `<li><div><h3>${t(h)}</h3><p>${t(p)}</p></div></li>`).join(''));
  fill(root, 'outcomes', cfg.outcomes.map(([h, p]) => `<div class="lp-card"><h3 class="thin">${rich(h)}</h3><p>${t(p)}</p></div>`).join(''));
  fill(root, 'yes', cfg.forYes.map((s) => `<li>${t(s)}</li>`).join(''));
  fill(root, 'no', cfg.forNo.map((s) => `<li>${t(s)}</li>`).join(''));
  fill(root, 'quotes', cfg.quotes.map(([q, n, r]) => `<figure class="lp-q"><blockquote><p>${t(q)}</p></blockquote><figcaption><b>${t(n)}</b><span>${t(r)}</span></figcaption></figure>`).join(''));

  // oferta
  fill(root, 'includes', cfg.includes.map((s) => `<li>${t(s)}</li>`).join(''));
  fill(root, 'product', t(cfg.product));
  fill(root, 'price', t(cfg.price));
  fill(root, 'price-note', t(cfg.priceNote));
  fill(root, 'terms', cfg.terms.map((s) => `<li>${t(s)}</li>`).join(''));
  root.querySelectorAll('[data-lp-order]').forEach((a) => { a.href = cfg.orderUrl || '#'; });

  // FAQ: ten sam komponent co na podstronach
  root.querySelectorAll('[data-lp-faq]').forEach((el) => initFaq(el, cfg.faq));

  initStickyBar(root);
  initBookTilt(root);
}

/** Pasek z ceną (≤900 px): ukryty, gdy widać hero albo sekcję zamówienia. */
function initStickyBar(root) {
  const bar = root.querySelector('.lp-sticky');
  if (!bar) return;
  const watched = [root.querySelector('.lp-hero'), root.querySelector('#zamow')].filter(Boolean);
  const seen = new Set();
  const set = () => {
    const hide = seen.size > 0;
    bar.classList.toggle('is-hidden', hide);
    bar.inert = hide;
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    set();
  }, { threshold: 0.15 });
  watched.forEach((el) => io.observe(el));
  set();
}

/** Okładka na tablecie lekko podąża za kursorem (desktop, bez reduced-motion). Tylko transform. */
function initBookTilt(root) {
  const stage = root.querySelector('.lp-book__stage');
  const hero = root.querySelector('.lp-hero');
  if (!stage || !hero || !document.documentElement.classList.contains('motion')) return;
  if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1101px)').matches) return;
  let raf = 0;
  hero.addEventListener('pointermove', (e) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
      stage.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
    });
  });
  hero.addEventListener('pointerleave', () => { stage.style.setProperty('--ry', '0deg'); stage.style.setProperty('--rx', '0deg'); });
}
