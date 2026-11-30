import { t, rich } from '../utils/typography.js';
import { postUrl } from '../utils/url.js';

/**
 * Blog: wyróżniony wpis, karty wpisów, „Zobacz więcej artykułów” i „Czytaj dalej” we wpisie.
 * Dane z data.js → posts (w WP: WP_Query + pola „słowo okładki” i „wariant poświaty”).
 */
const arrow = '<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4"/></svg>';

const cover = (p) => `<div class="tcover" aria-hidden="true"><div class="glow glow--${p.glow}"></div><div class="flute"></div><span class="tcover__word">${t(p.word)}</span></div>`;
const meta = (label, p) => `<div class="post-meta"><small>${label}</small><time datetime="${p.date}">${t(p.dateLabel)}</time></div>`;
const go = `<div class="post-go"><span class="tlink">Czytaj artykuł ${arrow}</span></div>`;

export function featCard(p, h = 'h2') {
  return `<a class="post-feat" href="${postUrl(p.slug)}">
    ${cover(p)}
    <div class="post-feat__txt">
      ${meta('Najnowszy artykuł', p)}
      <${h} class="post-feat__title thin">${rich(p.titleRich)}</${h}>
      <p>${t(p.excerpt)}</p>
      ${go}
    </div>
  </a>`;
}

export function postCard(p, { h = 'h2', excerpt = true } = {}) {
  return `<a class="post-card" href="${postUrl(p.slug)}">
    ${cover(p)}
    <div class="post-card__txt">
      ${meta('Artykuł', p)}
      <${h} class="post-card__title">${t(p.title)}</${h}>
      ${excerpt ? `<p>${t(p.excerpt)}</p>` : ''}
      ${go}
    </div>
  </a>`;
}

/** /blog/: [data-posts] z [data-posts-feat], [data-posts-grid] i przyciskiem [data-posts-more]. */
export function initPostList(root, { posts, perPage = 4 }) {
  const feat = root.querySelector('[data-posts-feat]');
  const grid = root.querySelector('[data-posts-grid]');
  const more = root.querySelector('[data-posts-more]');
  const [first, ...rest] = posts;
  if (feat && first) feat.innerHTML = featCard(first);
  let shown = 0;
  const showNext = (focus) => {
    const next = rest.slice(shown, shown + perPage);
    const html = next.map((p) => postCard(p)).join('');
    grid.insertAdjacentHTML('beforeend', html);
    // nowe karty wchodzą kaskadą (indeks od zera w każdej porcji)
    [...grid.children].slice(shown).forEach((el, i) => el.style.setProperty('--i', i));
    if (focus) grid.children[shown]?.focus();
    shown += next.length;
    if (more) more.hidden = shown >= rest.length;
  };
  if (grid) showNext(false);
  more?.addEventListener('click', () => showNext(true));
}

/** Wpis: „Czytaj dalej” – [data-related="<slug bieżącego wpisu>"]. */
export function initRelated(grid, { posts }) {
  const current = posts.find((p) => p.slug === grid.dataset.related);
  const slugs = current?.related ?? posts.filter((p) => p.slug !== grid.dataset.related).slice(0, 2).map((p) => p.slug);
  grid.innerHTML = slugs.map((s) => posts.find((p) => p.slug === s)).filter(Boolean)
    .map((p) => postCard(p, { h: 'h3', excerpt: false })).join('');
}

/** Blog: lista publikacji w mediach (ten sam komponent .press co na /o-mnie/). */
export function renderMedia(list, { media }) {
  const ext = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6"/></svg>';
  list.innerHTML = media.map((m) => `<li><a href="${m.url}" target="_blank" rel="noopener"><small>${t(m.src)}</small><span class="press__date">${t(m.date)}</span><h3>${t(m.title)}<span class="visually-hidden"> (otwiera się w nowej karcie)</span></h3>${ext}</a></li>`).join('');
}
