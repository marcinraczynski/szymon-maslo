# Ustalenia z wdrożenia (do wklejenia w Claude Design)

Stan repo `marcinraczynski/szymon-maslo` na 30.11.2026 (strona główna + Współpraca, Startupy, O mnie, Kontakt).
Projektuj nowe strony (np. blog) według tych zasad. Jeśli coś tu przeczy starszemu projektowi, obowiązuje ten dokument.

## 1. Tokeny i zasady wizualne

**Kolory** (jedyny akcent to beż z logo, bez innych kolorów):

| Token | Wartość | Użycie |
|---|---|---|
| `--page` | `#050504` | tło pod ramką strony |
| `--bg` | `#0B0A09` | tło strony |
| `--card` | `#12110F` | karty, panele, formularz |
| `--text` | `#EEE8DE` | tekst podstawowy |
| `--text-2` | `#CFC8BC` | akapity na ciemnym |
| `--text-soft` | `#DDD6CA` | tekst pośredni |
| `--muted` | `#A39B8E` | opisy, etykiety |
| `--placeholder` | `#8C857A` | placeholdery pól (kontrast 4.5:1) |
| `--gold` / hover | `#D6B88A` / `#E8D5B2` | przyciski, linie, lata, kropki, romby |
| `--line` | `rgba(214,184,138,.22)` | beżowe ramki |
| `--line2` | `rgba(238,232,222,.09)` | neutralne linie, kreski między sekcjami |
| `--glass-line` | `rgba(238,232,222,.14)` | ramki szkła |
| złoty gradient | `135deg, #E9D3A8, #C9A46C 55%, #A9864F` | złota karta, pasek postępu |
| `--error` | `#E7A48C` | błędy formularza |

**Typografia:** tylko Montserrat. Kontrast grubością, nie drugim fontem.
- Nagłówki waga 200, `letter-spacing: -.025em`, kluczowa fraza w `<b>` waga 600.
- H1 hero `clamp(46px, 5.4vw, 84px)`, H1 podstrony `clamp(44px, 5vw, 78px)` (telefon 38 px), H2 `clamp(38px, 4vw, 62px)` (telefon 34 px).
- Etykiety (eyebrow): 11 px, 600, wersaliki, `letter-spacing: .34em`, kolor `--gold`.
- Akapity 15–17 px, line-height 1.6–1.75. Duże liczby waga 100, cyfry tabelaryczne.
- Łamanie: nagłówki `text-wrap: balance`, akapity `text-wrap: pretty`. Bez pojedynczych liter (i, a, w, z, o, u) na końcu linii (`&nbsp;`).

**Kształty i odstępy:**
- Strona w ramce: padding 14 px (telefon 8 px), promień 28 px (telefon 20 px), ramka `--line2`.
- Karty 22–24 px, szkło 16 px, przyciski pigułki.
- Kontener `max-width: 1320px`, boki `clamp(24px, 4vw, 56px)` (telefon 20 px).
- Sekcje `padding: 120px 0` (telefon 72 px). Nagłówek sekcji: tytuł z lewej, lead (max 380 px) z prawej, 56 px nad treścią.
- Breakpointy: **1100 px** (tablet: menu znika, siatki się upraszczają) i **640 px** (telefon: jedna kolumna, slidery z kropkami).
- Reset marginesów ma niską specyficzność, więc `margin-top` na elementach sekcji działa. Nie używaj `<br><br>` do robienia odstępów.

**Komponenty wspólne (projektuj z nich, nie od nowa):**
- `.btn`: pigułka 56 px, beżowe tło, ciemny tekst, wersaliki 12 px, `letter-spacing: .2em`, strzałka. Hover: przezroczyste tło, beżowy tekst, strzałka 4 px w prawo. Wariant `.btn--ghost`: półprzezroczysty z jasną ramką.
- `.tlink`: link tekstowy w wersalikach z beżową kreską pod spodem.
- `.flute` (żłobione szkło): blur 16 px + pionowe żłobienia. Kosztowne, więc max 1–2 na ekranie.
- Poświaty `.glow--1…4`: radialne złote gradienty pod szkłem w kartach (ścieżki, oferty, Startupy, CTA).
- Kropki sliderów: 8 px, aktywna 26 px w `--gold`. Romb 7–9 px jako znacznik.
- **Hero podstrony (`.hero--sub`)**: to samo tło z korytarzem, szkło, menu i komórki co na głównej. Zdjęcie z prawej (60% szerokości, maska od lewej, przygaszone `saturate(.35) brightness(.8)`), szkło z lewej (46%), okruszki nad H1, lead, 4 komórki na dole. Wysokość ekranu (`100svh`, min 740, max 1080 px; tablet max 880 px), kreska `--line2` pod hero. Telefon: zdjęcie 340 px na górze, szkło zaczyna się pod zdjęciem, okruszki 44 px niżej (nic nie wjeżdża na zdjęcie). O mnie: złota linia pod hero zamiast szarej.
- **Okruszki**: 12 px, wersaliki, `letter-spacing: .14em`, separator „/” w `--gold`, bieżąca strona w `--text-2`.
- **FAQ**: lista z kreskami `--line2`, pytanie 20 px waga 300, ikona plus w kółku 40 px (obraca się, otwarte = złote), pierwsze pytanie otwarte. Układ 4/8 kolumn (tytuł z lewej).
- **Formularz krokowy (apply-wizard)**: jeden komponent na wszystkie strony, różni się tylko konfiguracją kroków. Karta `--card` z ramką `--line`, pasek postępu z 4 kresek, pytanie 32 px, odpowiedzi jako kafelki (2 kolumny, 76 px, zaznaczony = złota ramka), pola z samą dolną kreską, etykiety 11 px wersalikami, „Wstecz” jako tekst, „Dalej” jako `.btn`, ekran podziękowania. Po lewej opis + romb z informacją o limicie. Kontakt używa tego samego komponentu w wersji jednego kroku z tematem jako kafelkami.
- **Nagłówek**: logo, menu w szklanej pigułce, „Porozmawiajmy”. Bieżąca strona oznaczona `aria-current="page"` (jasne tło pigułki), nie osobną klasą.
- **Pasek po przewinięciu** (nie było go w projekcie): gdy hero zniknie, z góry wjeżdża jedna szklana pigułka z logo, menu i „Porozmawiajmy”. Na telefonie logo, mały CTA i przycisk menu.
- **Menu mobilne** (nie było w projekcie): pełny ekran, ciemne tło z dwiema złotymi poświatami, pas `.flute` z lewej, pozycje 30–44 px waga 200 z małym złotym numerem, na dole „Porozmawiajmy” i social. Przycisk menu pojawia się już od 1100 px (w projekcie dopiero od 640 px, przez co tablet nie miał nawigacji).

## 2. Poprawki względem paczek z Claude Design

- Tablet (641–1100 px) ma przycisk menu. W projekcie nie było żadnej nawigacji.
- Doszedł pasek nawigacji po przewinięciu i pełnoekranowe menu mobilne (opis wyżej).
- Hero podstron ma wysokość ekranu, komórki zawsze przy dolnej krawędzi, kreska pod spodem. Telefon: treść nie jest podciągana na zdjęcie.
- O mnie, liczby: mniejszy rozmiar `clamp(56px, 6vw, 92px)`, bo „1000+” najeżdżało na „100+”. „+” zawsze jako indeks górny.
- FAQ rozwija się płynnie (wysokość), a nie skokiem.
- Opinie (akordeon portretów): zdjęcie przybliża się płynnym przejściem, cytat rozwija się wysokością z opóźnieniem, stała szerokość cytatu na desktopie. Bez skoku przy kliknięciu.
- Slider ścieżek: przy zmianie slajdu tekst nie podjeżdża, karta tylko się rozjaśnia i przesuwa z torem. Karty mają link „Szczegóły” do `/wspolpraca/#pomysl|firma|kapital|startup`.
- Mobile oferty (Współpraca): panel min. 440 px, żeby numer „01” nie chował się pod faktami.
- Tło hero: przygaszone na telefonie, spokojniejsza poświata za Szymonem.
- Stopka: napis „SZYMON MASŁO” mieści się w całości na telefonie.
- Kod: wspólne style raz, nie kopiowane na każdą stronę. Klasy z prefiksem sekcji (np. `.offer__no`, `.faq__btn`), bez ogólnych `.g1`, `.cover`, które kolidowały między stronami.
- Strony podglądu mają `noindex`.

## 3. Animacje

Szymon chce efekt premium: w każdej sekcji coś dzieje się przy przewijaniu, nie tylko hovery. Ale bez utraty wydajności.
- Jeden system dla wszystkich stron: wejście z dołu (48 px, 1.1 s, krzywa `cubic-bezier(.2,.8,.2,1)`), kaskada dzieci co 90 ms, nagłówki słowo po słowie spod maski, przybliżanie zdjęć, liczniki od zera, kreski rysujące się od zera.
- Hero: intro po załadowaniu fontu (szkło wjeżdża z lewej, zdjęcie z dołu, menu z góry, potem tytuł, lead, komórki), lekka paralaksa (na telefonie wyłączona).
- Akcenty: złota karta błyska co ok. 7 s, poświaty w kartach powoli dryfują (tylko gdy sekcja jest na ekranie), cienki złoty pasek postępu przewijania u góry.
- Animujemy tylko `transform` i `opacity` (wyjątek: rozwijanie FAQ, cytatów i akordeonu portretów). Bez bibliotek. Pętle zatrzymują się poza ekranem.
- Przy `prefers-reduced-motion` wszystko jest statyczne.
- W projekcie wystarczy opisać, co ma się dziać (np. „rozdziały pojawiają się po kolei”). Czasy i krzywe są już w kodzie.

## 4. Treści

- Teksty z repo (`docs/tresci.md`, `docs/tresci-podstrony.md`) mają pierwszeństwo przed tekstami w paczkach.
- Bez „w terenie” / „Teren” i skojarzeń z domokrążcą. Zamiast: „Od handlowca po zarząd spółki”, „w budowaniu sprzedaży, zespołów i firm”, „Od własnego call center po ogólnopolską sieć handlowców”, rola na osi 2014: „Sprzedaż”.
- Bez długich myślników (—), także w cytatach. Zamiast nich kropka, przecinek albo dwukropek.
- Nie dopisuj liczb ani faktów. Liczby (250 mln, 12 lat, 1000+, 100+) czekają na potwierdzenie Szymona.
- Teksty w `[…]` to miejsca dla klienta. Zostają widoczne.
- Bez przycisków „kup teraz”. Ścieżka: zgłoszenie, kwalifikacja, rozmowa.
