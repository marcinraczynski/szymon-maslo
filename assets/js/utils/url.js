/**
 * Jedna zmienna bazowa dla linków generowanych w JS. Każda strona ma na <html> atrybut
 * data-root ze ścieżką względną do korzenia strony („”, „../”, „../../”), dzięki czemu
 * linki działają zarówno w domenie docelowej, jak i na GitHub Pages w podkatalogu repozytorium.
 * 404.html ustawia <base> w <head>, więc tam data-root jest pusty.
 * W WordPressie: home_url('/').
 */
const root = document.documentElement.dataset.root || '';
export const url = (path = '') => root + path;
export const postUrl = (slug) => url(`blog/${slug}/`);
