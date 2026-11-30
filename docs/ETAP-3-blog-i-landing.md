# Etap 3: blog, newsletter, polityka, 404 i landing page

Ten plik uzupełnia `CLAUDE.md` i `docs/ETAP-2-podstrony.md`. Zasady stamtąd (stack, typografia, dostępność, wydajność, „pod WordPressa”, animacje, reset odstępów, `noindex` na czas podglądu) obowiązują dalej. Etap 2 (Współpraca, Startupy, O mnie, Kontakt) ma być już zrobiony. Jeśli nie jest, zatrzymaj się i zapytaj Marcina.

## Cel

Dobudować sześć stron w tym samym stylu i na tych samych komponentach co dotychczas, z animacjami, wpiąć je w menu i stopkę oraz zrobić pełną mapę linków (`docs/mapa-linkow.md`). Całość nadal jako statyczny front na GitHub Pages do pokazania Szymonowi.

## Źródła prawdy

| Plik | Co zawiera |
|---|---|
| `docs/design-reference/blog.dc.html` | Lista artykułów |
| `docs/design-reference/wpis.dc.html` | Szablon pojedynczego wpisu (przykład: CFO vs COO) |
| `docs/design-reference/polityka.dc.html` | Polityka prywatności (szablon z placeholderami) |
| `docs/design-reference/newsletter.dc.html` | Strona „Co dostajesz w newsletterze” z zapisem |
| `docs/design-reference/404.dc.html` | Strona błędu |
| `docs/design-reference/landing.dc.html` | Landing sprzedażowy (przykład: e-book) |
| `docs/tresci-blog-i-landing.md` | Teksty i dane z pętli w czytelnej formie |
| `docs/mapa-linkow.md` | Wszystkie adresy i dokąd prowadzi każdy link |
| `docs/stara-strona/tresci-szymonmaslo-pl.md` | Pełne teksty artykułów ze starej strony (pozostałe cztery wpisy) |

Pliki `.dc.html` czytaj tak jak poprzednie (`docs/design-reference/README.md`). Ścieżki obrazów są już podmienione na pliki z `assets/` (logo, korytarz, zdjęcie w beżowym garniturze). Nie ma nowych zdjęć: okładki wpisów i okładka e-booka to czysty CSS (poświata `.path-glow` + szkło `.flute` + napis).

Projekty są tylko na desktop. Mobile zrób według `@media` (1100 px i 640 px) z plików i wzorców ze strony głównej. Mobilne zachowania, których nie ma w projekcie, opisane są niżej.

## Adresy

- `/blog/` (lista), `/blog/<slug>/` (wpis), np. `/blog/cfo-vs-coo/`
- `/polityka-prywatnosci/`
- `/newsletter/`
- `404.html` w korzeniu (GitHub Pages serwuje go automatycznie)
- `/ebook/` jako przykładowy adres landingu. Każda kolejna oferta to osobny landing pod własnym adresem, ale ten sam szablon i komponenty.

## Wspólne komponenty (zrób raz, używaj wszędzie)

Wiele z nich już istnieje po etapie 2 (nagłówek, stopka, FAQ, newsletter, `.cta-box`, przyciski, szkło `.flute`, `.path-glow`). Nowe:

- **Nagłówek slim** (`.slim`): niski nagłówek podstrony bez hero (menu + tło z korytarzem przygaszone). Używają go Blog, Wpis, Polityka, Newsletter, 404.
- **Okładka typograficzna** (`.feat-vis`, `.post-vis`, `.art-cover`): `.path-glow` + `.flute` + duży cienki napis. Klasy glow `g1`–`g4` różnicują wpisy. Napis i glow pochodzą z danych wpisu (pole „słowo okładki” i „wariant glow”), żeby w WordPressie dało się je wybrać.
- **Karta wpisu** (`.post`) i **wyróżniony wpis** (`.feat`): dane z tablicy `posts`.
- **Lista publikacji w mediach** (`.press-list`): dane z `media`.
- **Treść artykułu** (`.prose`): nagłówki h2/h3, listy (z rombem zamiast kropki), `.note` (ramka „Przykład z praktyki”), `blockquote.pull` (cytat zamykający), `.inline-cta` (wstawka z przyciskiem w środku tekstu), spis treści `.toc`.
- **Pasek newslettera** (`.news`) z linkiem `.nl-more` oraz **pełny zapis** (`.nl-card`, formularz z jasnym polem i zgodą).
- **Landing:** `.lp-top` (minimalny nagłówek), `.lp-hero` z okładką na tablecie, bloki `.lp-story`, `.lp-turn`, `.lp-chap`, `.lp-three`, `.lp-yn`, `.lp-quotes`, `.lp-offer` z kartą ceny `.lp-price`, `.lp-author`, `.lp-faq`, `.lp-sticky` (przyklejony pasek na mobile).

## Rzeczy specyficzne dla stron

**Blog**
- Bez hero. Nagłówek wyśrodkowany, potem wyróżniony wpis i siatka 2×2.
- „Zobacz więcej artykułów” ładuje kolejne karty (na razie atrapa: pokaż kolejne z danych lub ukryj, gdy brak). W WordPressie to będzie paginacja.
- Sekcja mediów prowadzi do zewnętrznych publikacji (linki do potwierdzenia).
- Blok newslettera z formularzem w karcie: atrapa (stan „wysłano”, jak na stronie głównej), nic nie wysyłaj.

**Wpis**
- Układ: okruszki, nagłówek wpisu, okładka, siatka 4/8: z lewej **sticky spis treści**, z prawej treść.
- Spis treści generuj z nagłówków h2 w treści. Aktywną pozycję podświetlaj przy przewijaniu (scroll-spy), klik przewija płynnie.
- Wpis ma datę, czas czytania (jeśli jest w danych), autora (blok `.author`), „Czytaj dalej” (dwa powiązane wpisy), pasek newslettera i CTA.
- Listy w `.prose` używają `display:block` z rombem w `::before`. **Nie** zamieniaj `li` na grid, bo pogrubiony początek rozbija się wtedy na osobne kolumny (to był błąd).
- Linki w treści mają kolor akcentu, ale przyciski (`.btn`) w treści zostają ciemne na złotym tle: `.prose a:not(.btn)`.
- Pozostałe cztery artykuły weź ze starej strony (`docs/stara-strona/tresci-szymonmaslo-pl.md`) według tych samych zasad co CFO vs COO: myślniki zamieniaj na dwukropki lub kropki (bez długich kresek), `Przykład…` jako `.note`, bez starych promo-bloków, zamykające zdanie jako `blockquote.pull`.

**Polityka prywatności**
- Szablon z nagłówkami i placeholderami `[Do uzupełnienia…]`. Treść prawną dostarczy klient albo jego prawnik. **Nie uzupełniaj ich własnym tekstem.** Lista praw osoby (RODO) jest standardowa i oznaczona do weryfikacji przez prawnika.
- Spis treści po lewej jak we wpisie.

**Newsletter**
- Hero z zapisem (karta z polem e-mail, zgodą, stanem „wysłano”), zdjęcie Szymona po prawej (lekko powiększone, `transform: scale(1.14)`), pasek „Co dostajesz”, FAQ (akordeon), CTA.
- Pole e-mail jest **jasne i pełne** (nie przezroczyste). Tak samo mają wyglądać wszystkie pola formularzy na ciemnych kartach, także zgody (checkboxy) w innych formularzach: jasne tło, beżowa obwódka i poświata po kliknięciu. Jeśli formularze z etapu 2 mają inaczej, zgłoś to Marcinowi zamiast zmieniać po cichu.
- Brak deklaracji, że Szymon „pisze sam”. Teksty: „Za każdy mail odpowiadam osobiście.” i „Za treść odpowiadam ja…”. Nie przywracaj starego sformułowania.

**404**
- Duży napis 404 w tle, nagłówek, dwa przyciski: strona główna i artykuły. Plik `404.html` w korzeniu. Linki w nim muszą być bezwzględne (`/`, `/blog/`), bo strona wyświetla się pod dowolnym adresem.

**Landing (e-book)**
- To **szablon** pod oferty (e-book, wyjazd, camp). Kolejność bloków i komponenty zostają, zmieniają się teksty i dane. Zrób komponenty konfigurowalne danymi (tytuł, rozdziały, opinie, cena, FAQ), nie sztywnym HTML-em.
- Nagłówek minimalny: logo + „Zajrzyj do środka” + „Zamów e-book”. Bez menu, żeby nic nie odciągało od zakupu. Logo prowadzi na stronę główną.
- Okładka na tablecie: ramka urządzenia z perspektywą (`rotateY(-16deg) rotateX(4deg)` na rodzicu z `perspective`), ekran z grafiką okładki, odblask szkła i trzy karty stron w tle (`.dev-back.b1–b3`). Ekran przycinany jest przez `clip-path: inset(0 round 23px)`, bo `backdrop-filter` w obróconym elemencie ignoruje samo `overflow:hidden`. **Zachowaj to przycinanie.** Na tablecie i mobile strony w tle są ukryte, a tablet jest mniejszy i na górze.
- `.lp-sticky`: przyklejony dolny pasek z ceną i przyciskiem tylko do 900 px szerokości. Można go ukrywać, gdy w widoku jest sekcja `#zamow`.
- Przycisk „Zamów e-book” prowadzi na razie do kotwicy `#zamow` / `#`. Docelowo do bramki płatności (do ustalenia). Nie dodawaj żadnej płatności ani skryptu zewnętrznego.
- **Cały tekst o e-booku jest przykładowy** (tytuł „Pierwsza sprzedaż”, rozdziały, opinie, FAQ). Zostaw go, bo to ma pokazać strukturę. Placeholdery `[…]` (cena, liczba stron, opinie, dodatki, operator płatności, gwarancja, faktura) zostaw widoczne. Liczby w bloku „przełom” (250 mln zł, 12 lat, 1000+) są zaakceptowane i takie same jak na stronie głównej.
- Landing: przy podglądzie `noindex` jak wszędzie. Po publikacji każdy landing ofertowy decyduje o indeksowaniu osobno.

## Zmiany w istniejących stronach (z tej tury)

1. **Strona główna i Kontakt, pasek newslettera:** pod opisem po lewej jest nowy link tekstowy „Co dostajesz w newsletterze →” (klasa `.nl-more`, kolor akcentu, cienkie podkreślenie, strzałka) prowadzący do `/newsletter/`. Wpis na blogu ma ten sam link. To nie przycisk.
2. **Tekst w pasku newslettera:** usuń „które piszę sam”. Nowy tekst na głównej: „Sprzedaż, zarządzanie i leadership w krótkich mailach.” (Kontakt: „Co dwa tygodnie. Sprzedaż, zarządzanie i leadership w krótkich mailach.”). Zmień też w `docs/tresci.md` i `docs/tresci-podstrony.md`, żeby stary tekst nie wrócił.
3. Menu: „Blog” prowadzi do `/blog/`. Stopka: „Polityka prywatności” do `/polityka-prywatnosci/`, „Blog” do `/blog/`.

## Animacje

Ten sam system co na stronie głównej (wejście od dołu 48 px, 1,1 s, `cubic-bezier(.2,.8,.2,1)`, kaskada 90 ms, nagłówki słowo po słowie, liczniki). Dodatkowo:

- **Landing:** blok „Zaczynałem od…” z licznikami (250 mln zł, 12 lat, 1000+), wejście kolejnych sytuacji w „Masz produkt…”, delikatny ruch okładki na tablecie (opcjonalnie, bez nadmiaru).
- **Wpis:** płynne przewijanie spisu treści i pasek postępu czytania, jeśli jest już na innych stronach.
- Wszystko wyłączone przy `prefers-reduced-motion`.

## Znany błąd w plikach projektu: odstępy

Ten sam co w etapie 2: reset `.sm h1,.sm h2,… {margin:0;padding:0}` ma wyższą specyficzność niż klasy. Pliki tej tury mają już reset o niskiej specyficzności (`:where(.sm) :where(h1,h2,h3,p,ul,ol,figure,blockquote)`), ale jeśli w repo zostało stare wyłączenie, ujednolić i sprawdź odstępy w `.prose`, `.lp-sit`, `.lp-box`.

## Do potwierdzenia przez klienta (nie zmieniaj sam)

- Temat, tytuł, rozdziały, dodatki, cena, opinie i warunki sprzedaży e-booka (cały landing to przykład).
- Operator płatności, faktura, zwroty, gwarancja.
- Pełna treść polityki prywatności, dane administratora, narzędzia analityczne i cookies. Baner cookies nie jest jeszcze zaprojektowany: dopóki nie ma analityki ani zewnętrznych skryptów, nie jest potrzebny. **Nie dodawaj** analityki ani pikseli.
- Daty, autor i czas czytania wpisów, adresy (slug) artykułów, linki do publikacji w mediach.
- Strona „Dziękuję” po zapisie na newsletter i po zakupie (jeszcze niezaprojektowane). Na razie zostaje stan „wysłano” w karcie.
- Słowo „teren” w tekstach (decyzja Marcina z etapu 2). W tej turze unikano go w nowych tekstach.

## Kolejność pracy

1. Nowe wspólne komponenty (slim, okładka typograficzna, `.prose`, spis treści, strona w tle landingu) i adresy.
2. Blog, Wpis (najpierw CFO vs COO), potem pozostałe cztery wpisy ze starej strony.
3. Newsletter, Polityka, 404.
4. Landing (komponenty konfigurowane danymi).
5. Mapa linków: podepnij wszystko według `docs/mapa-linkow.md`, w tym zmiany w paskach newslettera na głównej i w Kontakcie.
6. Animacje i mobile.
7. Deploy na GitHub Pages i lista rzeczy do decyzji Marcina.
