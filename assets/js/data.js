/**
 * Treści dynamiczne. Strona główna: docs/tresci.md, podstrony: docs/tresci-podstrony.md.
 * W WordPressie każda tablica stanie się polem edytowalnym (ACF repeater / blok).
 * Nie zmieniać treści bez akceptacji. `[…]` = do uzupełnienia przez klienta.
 * `\n` w tekście = złamanie linii zgodne z projektem (white-space: pre-line).
 */

/** Sekcja 3: ścieżki. `stage` wskazuje opcję w kroku 1 formularza, `more` – blok na /wspolpraca/. */
export const paths = [
  { label: 'Masz pomysł', title: 'Sprawdzimy, czy ktoś za to zapłaci.', desc: 'Patrzę na pomysł oczami sprzedawcy, zanim wydasz na niego pieniądze.', format: 'Konsultacja, 90 minut', result: 'Plan pierwszej sprzedaży', stage: 'idea', more: 'wspolpraca/#pomysl' },
  { label: 'Masz firmę', title: 'Pomożemy firmie znów rosnąć.', desc: 'Strategia, model biznesowy, zespół i Twoja rola lidera. Najwyższy poziom to współpraca 1:1 ze mną.', format: 'Mentoring, 1–3 miesiące', result: 'Firma, która rośnie\nbez Ciebie', stage: 'company', more: 'wspolpraca/#firma' },
  { label: 'Szukasz kapitału', title: 'Wejdziesz na rozmowę przygotowany.', desc: 'Model, liczby i narracja, które bronią się w pierwszych minutach. Kapitału za Ciebie nie pozyskuję.', format: 'Przygotowanie do inwestora', result: 'Model, liczby i narracja', stage: 'capital', more: 'wspolpraca/#kapital' },
  { label: 'Masz startup', title: 'Wchodzę w wybrane projekty.', desc: 'Firmy po pierwszych płacących klientach, przed skalą. Buduję z Wami sprzedaż od środka.', format: 'Partnerstwo operacyjne', result: 'Odpowiedź do 10 dni roboczych', stage: 'startup', more: 'wspolpraca/#startup' }
];
export const pathsDefault = 1; // domyślnie aktywna karta 02

/** Sekcja 4: oś kariery (schody). Ostatni element jest podświetlony. */
export const career = [
  { year: '2013', role: 'Pierwsza firma', name: 'Waves Wear', gain: 'Marka od zera' },
  { year: '2014', role: 'Sprzedaż', name: 'Sprzedaż bankowa', gain: 'Rozmowy, które kończą się decyzją' },
  { year: '2016', role: 'Własne call center', name: 'Terminale płatnicze', gain: 'Zespół sprzedaży od podstaw' },
  { year: '2018', role: 'Dyrektor krajowy', name: 'Columbus Elite', gain: 'Sieć sprzedaży w całej Polsce' },
  { year: '2019', role: 'Członek zarządu', name: 'Supreme Energy', gain: 'Strategia i ekspansja w OZE' },
  { year: '2021', role: 'Prezes zarządu', name: 'Neptun Energy', gain: '250 mln zł sprzedaży w OZE' },
  { year: '2025', role: 'Rekrutacja', name: 'HR Maker', gain: 'Pozyskiwanie specjalistów' },
  { year: 'Dziś', role: 'Buduję', name: 'Energio', gain: 'Platforma dla rynku OZE' }
];

/** Sekcja 5: opinie. `img` bez rozszerzenia: komponent dokłada warianty -600/-900.webp. */
export const people = [
  { name: 'Paweł Żygowski', role: 'Klub Biznesowy', img: 'assets/img/people/pawel-zygowski',
    quote: 'W obu tych światach pokazał jedno: jest konkretny, zdecydowany i skuteczny. W biznesie nie ma u niego miejsca na przypadkowość. Ma jasną wizję, potrafi ją wdrożyć i egzekwować.' },
  { name: 'Paweł Swinarski', role: 'Przedsiębiorca, youtuber', img: 'assets/img/people/pawel-swinarski',
    // ROBOCZY cytat (na podstawie wspólnego projektu HR Maker ze starej strony). Do akceptacji przez Pawła Swinarskiego przed publikacją.
    quote: 'Z Szymonem budujemy HR Maker. Szybko przechodzi od pomysłu do działania, a ludzie wokół niego zawsze wiedzą, za co odpowiadają. Na takiego wspólnika się stawia.' },
  { name: 'Kuba Midel', role: 'Klub Aktywny Rentier', img: 'assets/img/people/kuba-midel',
    quote: 'W sprzedaży i zarządzaniu zespołami widziałem, że ma naturalny instynkt przywódcy. Ludzie chcą za nim iść. Jeśli ktoś szuka partnera, który potrafi dowozić efekty w realnym biznesie, to Szymon jest właściwym człowiekiem.' }
];
export const peopleDefault = 0;

/** Komunikaty walidacji (wspólne dla formularzy). Klucze = atrybut name pola.
 *  Nie ma ich w projekcie ani w treściach – propozycja do akceptacji. */
const formErrors = {
  full_name: 'Podaj imię i nazwisko.',
  email: 'Podaj poprawny adres e-mail.',
  phone: 'Podaj poprawny numer telefonu.',
  consent: 'Zaznacz zgodę, żebyśmy mogli się odezwać.'
};

/** Sekcja 7 strony głównej i formularz na /wspolpraca/. `value` = wartość zapisywana w zgłoszeniu (WP / CRM). */
export const applyForm = {
  chosen: 'stage',
  choices: {
    stage: [
      { value: 'idea', label: 'Mam pomysł' },
      { value: 'company', label: 'Mam działającą firmę' },
      { value: 'capital', label: 'Szukam kapitału' },
      { value: 'startup', label: 'Mam startup\nz klientami' }
    ],
    cooperation: [
      { value: 'consultation', label: 'Konsultacja' },
      { value: 'mentoring', label: 'Mentoring' },
      { value: 'partnership', label: 'Wejście w projekt' },
      { value: 'unknown', label: 'Jeszcze nie wiem' }
    ]
  },
  errors: formErrors
};

/* =====================================================================
   Podstrony (etap 2). Źródło: docs/tresci-podstrony.md.
   ===================================================================== */

/** FAQ: pierwsza pozycja otwarta. Klucz = atrybut data-faq sekcji. */
export const faq = {
  wspolpraca: [
    ['Czy jestem na odpowiednim etapie?', 'Jeśli masz firmę, zespół albo stałe przychody i czujesz, że doszedłeś do bariery rozwoju, to dobry moment na mentoring. Jeśli dopiero masz pomysł, zacznij od konsultacji.'],
    ['Co, jeśli nie wykonam zadań między spotkaniami?', 'Wtedy nie będzie efektów. Mogę wskazać drogę i dać Ci narzędzia, ale pracę w firmie wykonujesz Ty. To współpraca dla osób gotowych na działanie.'],
    ['Czy spotkania odbywają się na żywo?', 'Spotykamy się online w stałym rytmie, zwykle co dwa tygodnie. W wyjątkowych przypadkach możliwe jest spotkanie stacjonarne. Każde kończy się jasnym planem działań.'],
    ['Czy poznam innych uczestników?', 'Nie. To indywidualna współpraca, w pełni skupiona na Twojej firmie i Twoich wyzwaniach.'],
    ['Czy zgłoszenie gwarantuje współpracę?', 'Nie. Każde zgłoszenie przechodzi selekcję. Pracuję z firmami, które mają realny potencjał wzrostu i są gotowe na egzekucję.'],
    ['Co, jeśli wszystkie miejsca są zajęte?', 'Przyjmuję maksymalnie trzy nowe firmy w miesiącu. Gdy miejsca się skończą, trafisz na listę rezerwową, a my odezwiemy się, gdy zwolni się termin.'],
    ['Czy mogę zrezygnować w trakcie?', 'Tak. Selekcja na starcie sprawia, że zdarza się to rzadko, ale masz pełne prawo przerwać współpracę.']
  ],
  startupy: [
    ['Czy muszę mieć już przychody?', 'Tak. Szukam firm po pierwszych płacących klientach. Jeśli masz dopiero pomysł, zacznij od konsultacji na stronie Współpraca.'],
    ['Dlaczego nie pytacie o kwotę?', 'Bo na tym etapie liczy się sprzedaż, a nie wycena. O pieniądzach rozmawiamy dopiero wtedy, gdy wiemy, że chcemy działać razem.'],
    ['Kto czyta zgłoszenie?', 'Wstępną selekcję robi mój zespół. Jeśli projekt pasuje do etapu i branży, trafia do mnie.'],
    ['Ile czeka się na odpowiedź?', 'Do 10 dni roboczych. Odpowiadamy na każde zgłoszenie, także wtedy, gdy decyzja jest odmowna.'],
    ['Na jakich zasadach wchodzisz w projekt?', '[Do uzupełnienia przez Szymona: forma partnerstwa i zasady współpracy.]']
  ],
  newsletter: [
    ['Czy mogę w każdym momencie zrezygnować?', 'Oczywiście. W każdej chwili możesz się wypisać jednym kliknięciem. Zero zobowiązań.'],
    ['Przez kogo redagowany jest mailing?', 'Za treść odpowiadam ja. Opieram się na własnej pracy, obserwacjach i doświadczeniach z prowadzenia firm.'],
    ['Czy newsletter biznesowy jest darmowy?', 'Tak. I zostanie darmowy. To moja forma dzielenia się wiedzą i budowania wartościowej społeczności.'],
    ['Jakie treści znajdę w wysyłanych mailach?', 'Dostajesz esencję praktycznych lekcji z mojego doświadczenia: strategie sprzedażowe, podejście do zarządzania zespołem, wskazówki leadershipowe i przykłady rozwiązań, które naprawdę przynoszą wyniki.']
  ],
  kontakt: [
    ['Czy wysłanie wiadomości gwarantuje współpracę?', 'Nie. Każde zgłoszenie przechodzi selekcję. Pracuję z firmami, które mają realny potencjał wzrostu i są gotowe działać.'],
    ['Jakie są minimalne wymagania?', 'Do stałej współpracy potrzebujesz działającej firmy, zespołu albo stałych przychodów, które można skalować. Jeśli masz dopiero pomysł, zacznij od konsultacji.'],
    ['Czy mogę zacząć od jednej konsultacji?', 'Tak. Warunki ustalamy po wstępnej rozmowie, gdy wiemy już, czy konsultacja jest w stanie Ci pomóc.'],
    ['Co, jeśli wszystkie miejsca są zajęte?', 'Możesz dołączyć do listy rezerwowej. Damy znać, gdy zwolni się miejsce.'],
    ['Co, jeśli w trakcie uznam, że to nie dla mnie?', 'Możesz przerwać współpracę. Dzięki selekcji na starcie zdarza się to rzadko. Efekty przychodzą wtedy, gdy dasz sobie czas na wdrożenie.']
  ]
};

/** /startupy/: formularz zgłoszenia projektu (4 kroki). */
export const startupForm = {
  chosen: 'sector',
  stepLabels: ['Krok 1 z 4 · Firma', 'Krok 2 z 4 · Sprzedaż', 'Krok 3 z 4 · Skala', 'Krok 4 z 4 · Kontakt'],
  doneLabel: 'Wysłane',
  choices: {
    sector: [
      { value: 'direct-sales', label: 'Sprzedaż bezpośrednia' },
      { value: 'energy', label: 'Energetyka i OZE' },
      { value: 'hr', label: 'Rekrutacja i HR' },
      { value: 'marketplace', label: 'Marketplace / platforma' },
      { value: 'other', label: 'Inna branża' }
    ],
    clients: [
      { value: '1-10', label: '1–10' },
      { value: '11-50', label: '11–50' },
      { value: '51-200', label: '51–200' },
      { value: '200+', label: 'Ponad 200' }
    ]
  },
  errors: formErrors
};

/** /kontakt/: formularz prosty (jeden krok + podziękowanie). Komórki hero ustawiają temat. */
export const contactForm = {
  chosen: 'topic',
  stepLabels: ['Wiadomość'],
  doneLabel: 'Wysłane',
  choices: {
    topic: [
      { value: 'cooperation', label: 'Współpraca 1:1' },
      { value: 'consultation', label: 'Konsultacja' },
      { value: 'media', label: 'Media i wystąpienia' },
      { value: 'other', label: 'Inna sprawa' }
    ]
  },
  errors: formErrors
};

/** /o-mnie/: oś rozdziałów. [rok, rola, firma, opis, lekcja]. Ostatni rozdział jest podświetlony. */
export const chapters = [
  ['2013', 'Pierwsza firma', 'Waves Wear', 'Własna marka ubraniowa. Od pomysłu, przez projekt, po sprzedaż: pełny cykl biznesu przy ograniczonych zasobach.', 'Dobry produkt bez marketingu się nie sprzeda.'],
  ['2014–2016', 'Sprzedaż bezpośrednia', 'Produkty bankowe i pożyczki', 'Sprzedaż bezpośrednia, negocjacje i ambitne targety w wymagającym środowisku, gdzie liczyły się efekty i dyscyplina.', 'Rozmowa ma się kończyć decyzją.'],
  ['2016–2018', 'Własne call center', 'Terminale płatnicze', 'Call center sprzedające terminale w programie „Polska Bezgotówkowa”. Zespół od podstaw, operacje, rekrutacja i wyniki w skali kraju.', 'Ludzie dowożą wyniki, gdy rozumieją proces.'],
  ['2018–2019', 'Dyrektor krajowy', 'Columbus Elite', 'Odpowiedzialność za wyniki sprzedaży w całej Polsce i strukturę setek handlowców oraz liderów.', 'Cele operacyjne muszą wynikać z wizji.'],
  ['2019–2021', 'Członek zarządu', 'Supreme Energy', 'Współtworzenie strategii i ekspansji w branży OZE. Decyzje na poziomie zarządu i bezpośredni wpływ na rozwój spółki.', 'Na firmę trzeba patrzeć całościowo.'],
  ['2021', 'Prezes zarządu', 'Neptun Energy', 'Pełne przywództwo: od strategii, przez sprzedaż, po kulturę organizacji. Ponad 250 mln zł sprzedaży w OZE i tysiące wyszkolonych handlowców.', 'Firma rośnie, gdy rosną w niej ludzie.'],
  ['2025', 'Rekrutacja', 'HR Maker', 'Narzędzia i procesy, które zmieniają pozyskiwanie talentów. Sprzedażowe DNA przeniesione na budowanie zespołów.', 'Wygrywa ten, kto zbuduje lepszy zespół.'],
  ['2025', 'Misja', 'Fundacja Razem w Walce', 'Projekty wspierające dzieci chore onkologicznie. Biznesowa skuteczność w służbie misji społecznej.', 'Sukces mierzę też wpływem na ludzi.'],
  ['Dziś', 'Buduję', 'Energio', 'Platforma, która ma skończyć z podpisywaniem umów OZE po jednej rozmowie z handlowcem.', 'Najlepsze lekcje zamieniam w produkt.']
];

/**
 * Blog: wpisy od najnowszego. Pierwszy jest wyróżniony na /blog/.
 * W WP: zwykłe wpisy + pola „słowo okładki” (`word`) i „wariant poświaty” (`glow`: 1–4).
 * `titleRich`: tytuł z wyróżnioną frazą w *gwiazdkach* (wyróżniony wpis, nagłówek wpisu).
 * Daty i adresy (slug) do potwierdzenia.
 */
export const posts = [
  {
    slug: 'cfo-vs-coo', word: 'CFO vs COO', glow: 2, date: '2025-09-19', dateLabel: '19 września 2025',
    title: 'CFO vs COO: kluczowe różnice w firmie',
    titleRich: 'CFO vs COO: *kluczowe różnice w firmie.*',
    excerpt: 'Dyrektor finansowy i operacyjny stoją na szczycie firmy, ale odpowiadają za zupełnie inne obszary. Zrozumienie tej różnicy jest kluczowe dla każdego przedsiębiorcy.',
    related: ['jak-pozyskiwac-nowych-klientow', 'psychologia-decyzji-zakupowej']
  },
  {
    slug: 'jak-pozyskiwac-nowych-klientow', word: 'Klienci', glow: 1, date: '2025-08-22', dateLabel: '22 sierpnia 2025',
    title: 'Jak pozyskiwać nowych klientów B2B i B2C: 5 fundamentów skutecznej sprzedaży',
    titleRich: 'Jak pozyskiwać nowych klientów B2B i B2C: *5 fundamentów skutecznej sprzedaży.*',
    excerpt: 'Pominięcie choćby jednego fundamentu sprawia, że sprzedaż staje się mniej przewidywalna, mniej powtarzalna i mniej skuteczna.',
    related: ['dlaczego-zespol-sprzedazowy-nie-sprzedaje', 'obsluga-posprzedazowa']
  },
  {
    slug: 'obsluga-posprzedazowa', word: 'Po sprzedaży', glow: 3, date: '2025-08-22', dateLabel: '22 sierpnia 2025',
    title: 'Obsługa posprzedażowa: jak zatrzymać klienta i zbudować długoterminową współpracę',
    titleRich: 'Obsługa posprzedażowa: *jak zatrzymać klienta i zbudować długoterminową współpracę.*',
    excerpt: 'Pozyskanie klienta bywa nawet 5–7 razy droższe niż utrzymanie obecnego. Sześć fundamentów, które pomagają go zatrzymać.',
    related: ['psychologia-decyzji-zakupowej', 'jak-pozyskiwac-nowych-klientow']
  },
  {
    slug: 'psychologia-decyzji-zakupowej', word: 'Psychologia', glow: 4, date: '2025-08-22', dateLabel: '22 sierpnia 2025',
    title: 'Psychologia decyzji zakupowej: jak naprawdę kupuje klient?',
    titleRich: 'Psychologia decyzji zakupowej: *jak naprawdę kupuje klient?*',
    excerpt: 'W tle każdej decyzji zakupowej działa psychologia klienta. Rozumienie jej pozwala sprzedawać szybciej, skuteczniej i z większą marżą.',
    related: ['obsluga-posprzedazowa', 'cfo-vs-coo']
  },
  {
    slug: 'dlaczego-zespol-sprzedazowy-nie-sprzedaje', word: 'Cele', glow: 2, date: '2025-08-22', dateLabel: '22 sierpnia 2025',
    title: 'Dlaczego zespół sprzedażowy nie sprzedaje mimo wyznaczonych celów?',
    titleRich: 'Dlaczego zespół sprzedażowy *nie sprzedaje mimo wyznaczonych celów?*',
    excerpt: 'Handlowcy wiedzą, ile mają zrobić, ale realne wyniki wciąż są dalekie od oczekiwań. Dlaczego tak się dzieje?',
    related: ['jak-pozyskiwac-nowych-klientow', 'cfo-vs-coo']
  }
];
/** Ile kart pokazać na start pod wyróżnionym wpisem (kolejne: „Zobacz więcej artykułów”). W WP: paginacja. */
export const postsPerPage = 4;

/** Blog: publikacje w mediach. Linki do potwierdzenia (na razie artykuły na obecnej stronie). */
export const media = [
  { src: 'MamBiznes', date: 'Lipiec 2025', title: 'Spółka HR maker chce zrewolucjonizować branżę rekrutacyjną. Właśnie dołącza do niej twórca kanału „Dla Pieniędzy”', url: 'https://szymonmaslo.pl/spolka-hr-maker-chce-zrewolucjonizowac-branze-rekrutacyjna-wlasnie-dolacza-do-niej-tworca-kanalu-dla-pieniedzy/' },
  { src: 'Inwestycje.pl', date: 'Styczeń 2025', title: 'Neptun Energy celuje w 100 mln zł przychodów rocznie i rozwój w nowych lokalizacjach', url: 'https://szymonmaslo.pl/neptun-energy-celuje-w-100-mln-zl-przychodow-rocznie-i-rozwoj-w-nowych-lokalizacjach/' },
  { src: 'Super Biznes', date: 'Październik 2022', title: 'Pompy ciepła i fotowoltaika uratują Polaków w czasie kryzysu energetycznego? Rozmawiamy z prezesem Neptun Energy', url: 'https://szymonmaslo.pl/pompy-ciepla-i-fotowoltaika-uratuja-polakow-w-czasie-kryzysu-energetycznego-rozmawiamy-z-prezesem-neptun-energy/' }
];

/**
 * Landingi ofertowe: jeden szablon, dane per oferta (w WP: grupa pól ACF na szablonie strony „Landing”).
 * Strona wybiera konfigurację atrybutem `data-landing="<klucz>"`. Teksty e-booka są PRZYKŁADOWE.
 * `*fraza*` = wyróżnienie (<b>). `[…]` = miejsca do uzupełnienia przez klienta.
 */
export const landings = {
  ebook: {
    product: 'E-book',
    price: '[cena]',
    orderUrl: '#', // bramka płatności: do ustalenia (operator do wyboru przez Szymona)
    facts: [['Format', 'PDF'], ['Objętość', '[liczba] stron'], ['Dostęp', 'Od razu po płatności']],
    cover: { label: 'E-book', title: 'Pierwsza', titleBold: 'sprzedaż.', author: 'Szymon Masło', glow: 2 },
    // strony w tle okładki (desktop): od pierwszej (najbliżej) do trzeciej
    pages: [
      { title: 'Pierwsze *rozmowy.*', text: 'Pierwsza rozmowa z klientem nie służy sprzedaży. Służy zrozumieniu, jaki problem ma po drugiej stronie.', tip: 'Zapytaj: ile kosztuje Cię ten problem każdego miesiąca?', lines: 3 },
      { title: 'Oferta w dwóch *zdaniach.*', text: 'Klient nie potrzebuje wszystkiego, co robisz. Potrzebuje jednego zdania o swoim problemie.', lines: 3 },
      { title: 'Obiekcje*.*', text: 'Klient rzadko mówi „nie”. Częściej mówi coś, co brzmi jak „nie”.', list: ['„Za drogo”', '„Odezwę się”'], lines: 2 }
    ],
    situations: [
      'Pomysł jest dobry. Znajomi mówią, że ma sens. *Ale nikt jeszcze za niego nie zapłacił.*',
      'Myślisz o zatrudnieniu handlowca. Tylko co ma sprzedawać, *skoro Ty sam jeszcze nie wiesz, co działa?*',
      'Rozmowy z klientami kończą się słowami „odezwę się”. *I na tym się kończą.*'
    ],
    lesson: 'To rzadko jest problem produktu. Najczęściej to *brak prostego procesu sprzedaży*, który founder może zbudować sam, zanim wyda pieniądze na zespół.',
    // liczby zaakceptowane, takie same jak na stronie głównej
    numbers: [
      { value: '250', suffix: ' mln zł', text: 'obrotu wygenerowały zespoły sprzedażowe, które zbudowałem w branży OZE' },
      { value: '12', suffix: ' lat', text: 'od pierwszej sprzedaży do zarządu' },
      { value: '1000', suffix: '+', text: 'przeszkolonych handlowców B2C i B2B' }
    ],
    chapters: [
      ['Zanim zaczniesz sprzedawać', 'Jak sprawdzić, czy ktoś naprawdę zapłaci, zanim wydasz pieniądze na produkt.'],
      ['Pierwsze rozmowy', 'Jak pytać, żeby klient sam opowiedział o swoim problemie.'],
      ['Oferta w dwóch zdaniach', 'Jak opisać, co sprzedajesz, żeby klient zrozumiał to od razu.'],
      ['Obiekcje', 'Co odpowiadać na „za drogo” i „odezwę się”, nie naciskając.'],
      ['Proces od kontaktu do płatności', 'Proste kroki, które możesz powtórzyć z każdym kolejnym klientem.'],
      ['Kiedy zatrudnić pierwszego handlowca', 'Po czym poznasz, że sprzedaż da się przekazać komuś innemu.']
    ],
    outcomes: [
      ['Plan *pierwszej sprzedaży.*', 'Konkretne kroki na najbliższe tygodnie, dopasowane do Twojej firmy.'],
      ['Schemat *rozmowy z klientem.*', 'Pytania, które prowadzą rozmowę do decyzji. [Dodatek do potwierdzenia.]'],
      ['Listę *kontrolną procesu.*', 'Jedna strona, do której wrócisz przed każdą rozmową. [Dodatek do potwierdzenia.]']
    ],
    forYes: [
      'Masz pomysł lub produkt i chcesz sprawdzić, czy ktoś za niego zapłaci.',
      'Prowadzisz firmę na wczesnym etapie i sprzedaż zależy od Ciebie.',
      'Chcesz zrozumieć sprzedaż, zanim zatrudnisz kogoś do niej.'
    ],
    forNo: [
      'Szukasz gotowego sposobu na szybkie pieniądze bez rozmów z klientami.',
      'Zarządzasz dużym zespołem sprzedaży i potrzebujesz zaawansowanych narzędzi.',
      'Chcesz, żeby ktoś zrobił sprzedaż za Ciebie.'
    ],
    quotes: [
      ['[Opinia czytelnika: 2–3 zdania o tym, co zmieniła lektura.]', '[Imię i nazwisko]', '[Stanowisko, firma]'],
      ['[Opinia czytelnika: 2–3 zdania o tym, co zmieniła lektura.]', '[Imię i nazwisko]', '[Stanowisko, firma]'],
      ['[Opinia czytelnika: 2–3 zdania o tym, co zmieniła lektura.]', '[Imię i nazwisko]', '[Stanowisko, firma]']
    ],
    includes: [
      'E-book w PDF, [liczba] stron',
      '[Dodatek: schemat rozmowy z klientem]',
      '[Dodatek: lista kontrolna procesu sprzedaży]',
      'Dostęp od razu po płatności'
    ],
    priceNote: 'Jednorazowa płatność. [Cena brutto, do potwierdzenia.]',
    terms: ['Płatność przez [operator płatności].', '[Gwarancja zwrotu: warunki do ustalenia.]', '[Faktura na firmę: do potwierdzenia.]'],
    faq: [
      ['W jakim formacie jest e-book?', 'PDF, który otworzysz na komputerze, tablecie i telefonie. [Dodatkowe formaty: do potwierdzenia.]'],
      ['Kiedy dostanę e-booka?', '[Link do pobrania przychodzi na e-mail zaraz po zaksięgowaniu płatności. Do potwierdzenia z operatorem płatności.]'],
      ['Czy dostanę fakturę?', '[Do potwierdzenia: faktura na firmę po podaniu NIP przy zamówieniu.]'],
      ['Dla kogo jest ten e-book?', 'Dla founderów i właścicieli firm na wczesnym etapie, którzy chcą sami zrobić pierwszą sprzedaż.'],
      ['Czy mogę zwrócić e-booka?', '[Zasady zwrotu do ustalenia z klientem i prawnikiem.]']
    ]
  }
};
