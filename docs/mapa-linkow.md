# Mapa linków i adresów

W plikach projektu większość linków to `#`, bo są to makiety. Tu jest, dokąd każdy ma prowadzić w froncie. Adresy końcowe, ze slashem, takie same jak docelowo w WordPressie.

## Adresy stron

| Strona | Adres |
|---|---|
| Strona główna | `/` |
| Współpraca | `/wspolpraca/` |
| Startupy | `/startupy/` |
| O mnie | `/o-mnie/` |
| Kontakt | `/kontakt/` |
| Blog (lista) | `/blog/` |
| Wpis | `/blog/<slug>/` (np. `/blog/cfo-vs-coo/`) |
| Newsletter | `/newsletter/` |
| Polityka prywatności | `/polityka-prywatnosci/` |
| 404 | `404.html` |
| Landing e-book (przykład) | `/ebook/` |

## Elementy wspólne (każda strona)

| Element | Cel |
|---|---|
| Logo | `/` |
| Menu: Współpraca, Startupy, O mnie, Blog, Kontakt | adresy z tabeli |
| Przycisk „Porozmawiajmy” w menu | na stronach z formularzem: kotwica formularza. Na pozostałych: sekcja CTA `#porozmawiajmy` na tej samej stronie |
| Stopka: menu | jak wyżej |
| Stopka: LinkedIn, Instagram | adresy zewnętrzne ze strony głównej |
| Stopka: „Polityka prywatności” | `/polityka-prywatnosci/` |

## Przyciski i linki w treści

| Gdzie | Element | Cel |
|---|---|---|
| Strona główna, pas newslettera | „Zapisz się” | atrapa (stan „wysłano”) |
| Strona główna, pas newslettera | **nowy** „Co dostajesz w newsletterze” | `/newsletter/` |
| Kontakt, pas newslettera | **nowy** „Co dostajesz w newsletterze” | `/newsletter/` |
| Strona główna / O mnie | „Pełna historia” | `/o-mnie/` |
| Strona główna, karty ścieżek | „Porozmawiajmy” | `/wspolpraca/#pomysl`, `#firma`, `#kapital`, `#startup` |
| Blog | karta wpisu, wyróżniony wpis | `/blog/<slug>/` |
| Blog | „Zobacz więcej artykułów” | kolejne karty (ładowanie lub paginacja) |
| Blog | lista „w mediach” | adresy zewnętrzne publikacji (do potwierdzenia), nowa karta |
| Blog | „Zobacz więcej publikacji” | do potwierdzenia (strona lub zewnętrzny wykaz) |
| Blog | formularz newslettera, „polityce prywatności” | atrapa, `/polityka-prywatnosci/` |
| Blog, Wpis, Polityka, Newsletter | CTA „Porozmawiajmy” | `/kontakt/` (formularz) |
| Blog, Wpis, Polityka, Newsletter | CTA „Formy współpracy” | `/wspolpraca/` |
| Wpis | okruszki | `/` → `/blog/` → bieżący wpis |
| Wpis | „Więcej o mnie” (blok autora) | `/o-mnie/` |
| Wpis | „Czytaj dalej” (dwie karty) | powiązane wpisy `/blog/<slug>/` |
| Wpis | pasek newslettera: link „Co dostajesz w newsletterze” | `/newsletter/` |
| Wpis | „politykę prywatności” | `/polityka-prywatnosci/` |
| Wpis | `.inline-cta` w treści | `/kontakt/` |
| Wpis, Polityka | spis treści | kotwice nagłówków na tej stronie |
| Newsletter | formularz | atrapa |
| Newsletter | zgoda: „polityce prywatności” | `/polityka-prywatnosci/` |
| Newsletter | CTA „Porozmawiajmy” / „Formy współpracy” | `/kontakt/`, `/wspolpraca/` |
| 404 | „Strona główna” | `/` |
| 404 | „Artykuły” | `/blog/` |
| Landing | logo | `/` |
| Landing | „Zajrzyj do środka” | kotwica `#w-srodku` |
| Landing | „Zamów e-book” (wszystkie) | kotwica `#zamow`. Przycisk w karcie ceny: bramka płatności (do ustalenia, na razie `#`) |
| Landing | „Poznaj Szymona” | `/o-mnie/` |
| Landing | „Zapisz się na newsletter” (CTA końcowe) | `/newsletter/` |

## Kotwice

- Strona główna: `#porozmawiajmy`.
- Współpraca: `#pomysl`, `#firma`, `#kapital`, `#startup`.
- Kontakt: formularz.
- Blog: `#artykuly`, `#media`, `#newsletter`, `#porozmawiajmy`.
- Wpis: `#newsletter`, `#porozmawiajmy`, kotwice nagłówków h2 (generowane).
- Landing: `#problem`, `#historia`, `#w-srodku`, `#zamow`.

## Uwagi

- `robots.txt` z `Disallow: /` i `noindex` na wszystkich stronach na czas podglądu.
- Wszystkie linki wewnętrzne względem korzenia (`/blog/`), z uwzględnieniem tego, że GitHub Pages może działać w podkatalogu repozytorium. Ustal jedną zmienną bazową i używaj jej w całym froncie.
