# Treści: Blog, Wpis, Polityka prywatności, Newsletter, 404, Landing e-book

Teksty wyciągnięte z plików `design-reference/*.dc.html` w kolejności na stronie. To pomocnicza lista do poprawek klienta i pól pod WordPressa. **Źródłem prawdy jest plik projektu**, nie ten dokument. `**tekst**` to fraza w `<b>`. `[…]` to miejsca do uzupełnienia, zostaw je widoczne. Elementy z pętli (`sc-for`) mają dane w skrypcie na dole każdego pliku (`posts`, `media`, `faq`, `ch`). Tu są wypisane w części „Dane z pętli”.

---

## Blog (`/blog/`)

### Sekcja 1: nagłówek / hero


### Sekcja 2 (kotwica `#artykuly`)

# Artykuły o sprzedaży **i zarządzaniu.**
- Krótkie, konkretne teksty o tym, co działa w sprzedaży, zespołach i firmach.
**H3:** CFO vs COO: **kluczowe różnice w firmie.**
- Dyrektor finansowy i operacyjny stoją na szczycie firmy, ale odpowiadają za zupełnie inne obszary. Zrozumienie tej różnicy jest kluczowe dla każdego przedsiębiorcy.
**H3:** {{p.title}}
- {{p.text}}
- [przycisk/link] Zobacz więcej artykułów

### Sekcja 3 (kotwica `#media`)

**H2:** Rozmowy i publikacje **w mediach.**
- Wywiady i artykuły o firmach, które buduję.
- {{m.src}}{{m.date}}{{m.title}}
- [przycisk/link] Zobacz więcej publikacji

### Sekcja 4 (kotwica `#newsletter`)

**H2:** Lekcje na maila **co dwa tygodnie.**
- Sprzedaż, zarządzanie i leadership w krótkich mailach. Bez lania wody.
- Gotowe schematy sprzedażowe i organizacyjne
- Strategie skalowania zespołów handlowych
- Praktyczne lekcje z życia lidera, mentora i CEO
- E-mail
- Zgadzam się na otrzymywanie newslettera. Mogę wypisać się jednym kliknięciem. Szczegóły w polityce prywatności.
- [przycisk] Zapisz się
**H3:** Dziękuję. **Do zobaczenia w skrzynce.**
- Pierwszy mail dostaniesz przy najbliższej wysyłce.
- [przycisk] Zapisz inny adres

### Sekcja 5 (kotwica `#porozmawiajmy`)

**H2:** Porozmawiajmy o **Twojej firmie.**
- [przycisk/link] Porozmawiajmy
- [przycisk/link] Formy współpracy

### Dane z pętli (ze skryptu pliku)

`posts`:
```js
[
      ['path-glow g1', 'Klienci', '22 sierpnia 2025', 'Jak pozyskiwać nowych klientów B2B i B2C: 5 fundamentów skutecznej sprzedaży', 'Pominięcie choćby jednego fundamentu sprawia, że sprzedaż staje się mniej przewidywalna, mniej powtarzalna i mniej skuteczna.'],
      ['path-glow g3', 'Po sprzedaży', '22 sierpnia 2025', 'Obsługa posprzedażowa: jak zatrzymać klienta i zbudować długoterminową współpracę', 'Pozyskanie klienta bywa nawet 5–7 razy droższe niż utrzymanie obecnego. Sześć fundamentów, które pomagają go zatrzymać.'],
      ['path-glow g4', 'Psychologia', '22 sierpnia 2025', 'Psychologia decyzji zakupowej: jak naprawdę kupuje klient?', 'W tle każdej decyzji zakupowej działa psychologia klienta. Rozumienie jej pozwala sprzedawać szybciej, skuteczniej i z większą marżą.'],
      ['path-glow g2', 'Cele', '22 sierpnia 2025', 'Dlaczego zespół sprzedażowy nie sprzedaje mimo wyznaczonych celów?', 'Handlowcy wiedzą, ile mają zrobić, ale realne wyniki wciąż są dalekie od oczekiwań. Dlaczego tak się dzieje?']
    ]
```

`media`:
```js
[
      ['MamBiznes', 'Lipiec 2025', 'Spółka HR maker chce zrewolucjonizować branżę rekrutacyjną. Właśnie dołącza do niej twórca kanału „Dla Pieniędzy”'],
      ['Inwestycje.pl', 'Styczeń 2025', 'Neptun Energy celuje w 100 mln zł przychodów rocznie i rozwój w nowych lokalizacjach'],
      ['Super Biznes', 'Październik 2022', 'Pompy ciepła i fotowoltaika uratują Polaków w czasie kryzysu energetycznego? Rozmawiamy z prezesem Neptun Energy']
    ]
```


---

## Wpis na blogu (szablon pojedynczego artykułu)

### Sekcja 1: nagłówek / hero


### Sekcja 2

# CFO vs COO: **kluczowe różnice w firmie.**
- W świecie nowoczesnego biznesu pozycje CFO i COO to jedne z najważniejszych ról w strukturze organizacyjnej każdej firmy. Choć oba stanowiska znajdują się na szczycie hierarchii zarządczej, różnice między dyrektorem finansowym a operacyjnym są fundamentalne i dotyczą odmiennych obszarów odpowiedzialności. Zrozumienie tych różnic jest kluczowe dla każdego przedsiębiorcy planującego rozwój swojej organizacji.
- Kim jest CFO: dyrektor finansowy?
- Kim jest COO: dyrektor operacyjny?
- Kluczowe różnice w obowiązkach
- Współpraca CFO i COO w praktyce
- Kiedy firma potrzebuje CFO, a kiedy COO?
- Wyzwania i perspektywy rozwoju
- Podsumowanie
**H2:** Kim jest CFO: **dyrektor finansowy?**
- CFO jest liderem w firmie, choć z bardziej precyzyjnym ukierunkowaniem. Dyrektor finansowy, zazwyczaj najwyższy rangą członek i lider zespołu finansowego, powinien być biegły w kwestiach związanych ze środkami pieniężnymi, planowaniem finansowym i strategią finansową.
- Dyrektor finansowy to strategiczny partner CEO, odpowiedzialny za wszystkie aspekty finansowe organizacji. Jego główne obszary działania obejmują:
**H3:** Kluczowe obowiązki CFO
- **Strategia finansowa**: opracowywanie długoterminowych planów finansowych
- **Kontrola przepływów pieniężnych**: zarządzanie płynnością firmy
- **Raportowanie finansowe**: przygotowywanie sprawozdań dla akcjonariuszy i organów nadzoru
- **Analiza inwestycyjna**: ocena rentowności projektów i akwizycji
- **Zarządzanie ryzykiem finansowym**: identyfikacja i mitygacja zagrożeń
- W praktyce CFO to osoba, która odpowiada na pytania: „Czy nas na to stać?”, „Jakie będą konsekwencje finansowe tej decyzji?” oraz „Jak zoptymalizować koszty bez utraty jakości?”.
**H2:** Kim jest COO: **dyrektor operacyjny?**
- Chief Operating Officer to określenie dyrektora operacyjnego firmy. COO zarządza i koordynuje działania operacyjne oraz zapewnia sprawne funkcjonowanie procesów wewnętrznych. COO jest odpowiedzialny za codzienne funkcjonowanie firmy i podlega najwyższemu rangą dyrektorowi. COO to zwykle zastępca prezesa.
- Dyrektor operacyjny koncentruje się na efektywności działania firmy na co dzień. To praktyk, który przekłada strategię na konkretne działania.
**H3:** Kluczowe obowiązki COO
- **Optymalizacja procesów**: usprawnianie przepływu pracy w organizacji
- **Zarządzanie łańcuchem dostaw**: koordynacja z dostawcami i partnerami
- **Kontrola jakości**: zapewnienie standardów produktów i usług
- **Zarządzanie zespołami operacyjnymi**: nadzór nad działami produkcji, logistyki, sprzedaży
- **Implementacja strategii**: przekładanie celów biznesowych na konkretne działania
- COO to menedżer, który odpowiada na pytania: „Jak to zrobić szybciej?”, „Gdzie można zaoszczędzić czas?” oraz „Jak zwiększyć efektywność bez dodatkowych kosztów?”.
**H2:** Kluczowe różnice w obowiązkach
- CFO i COO dbają o stabilność finansową i operacyjną, podczas gdy CEO wyznacza kierunek strategiczny.
- Główne różnice między obydwoma stanowiskami odzwierciedlają się w sposobie myślenia o biznesie. Dyrektor finansowy patrzy przez pryzmat liczb i finansowych prognoz, natomiast dyrektor operacyjny analizuje procesy i koncentruje się na praktycznej realizacji założeń.
- CFO myśli strategicznie w długim horyzoncie czasowym (3-5 lat), podczas gdy COO skupia się na bieżących wyzwaniach w perspektywie kwartalnej lub rocznej. W codziennej pracy CFO opiera decyzje na analizach finansowych i modelach ekonomicznych, a COO wykorzystuje wskaźniki wydajności i mapy procesów.
**H3:** Przykład z praktyki
- Wyobraźmy sobie firmę e-commerce planującą ekspansję na nowe rynki:
- CFO skupi się na analizie kosztów wejścia, prognozach przychodów i zapotrzebowaniu na kapitał
- COO będzie analizować, jak dostosować procesy logistyczne, czy istniejące systemy IT wytrzymają zwiększony ruch, i jak przeszkolić zespoły obsługi klienta
**H2:** Współpraca CFO i COO w praktyce
- CFO raportuje do CEO i współpracuje z COO, dyrektorem operacyjnym, aby zapewnić stabilność finansową oraz efektywność działalności.
- Skuteczna współpraca między dyrektorem finansowym a operacyjnym to fundament sukcesu każdej organizacji. Oto kluczowe obszary ich wzajemnego oddziaływania:
**H3:** Budżetowanie i planowanie
- CFO ustala ramy finansowe projektów
- COO określa potrzeby operacyjne i zasoby
- Wspólnie optymalizują alokację budżetu
**H3:** Kontrola kosztów
- CFO monitoruje odchylenia budżetowe
- COO implementuje działania korygujące w procesach
- Razem identyfikują obszary oszczędności
**H3:** Projekty inwestycyjne
- CFO ocenia opłacalność finansową
- COO analizuje możliwości implementacji
- Wspólnie rekomendują decyzje inwestycyjne
- Potrzebujesz wsparcia w koordynacji działań finansowych **i operacyjnych?**
**H2:** Kiedy firma potrzebuje CFO, a kiedy COO?
- Decyzja o zatrudnieniu CFO czy COO zależy od etapu rozwoju firmy i jej specyficznych wyzwań:
**H3:** Firma potrzebuje CFO gdy
- Planuje pozyskanie finansowania zewnętrznego
- Rozważa wejście na giełdę lub sprzedaż
- Ma złożoną strukturę finansową (międzynarodowe operacje, różne waluty)
- Potrzebuje lepszej kontroli kosztów i rentowności
- Boryka się z problemami płynności finansowej
**H3:** Firma potrzebuje COO gdy
- Szybko rośnie i traci kontrolę nad procesami
- Ma problemy z efektywnością operacyjną
- Wchodzi na nowe rynki geograficznie
- Potrzebuje usprawnienia łańcucha dostaw
- Czuje, że CEO jest przeciążony codziennymi sprawami operacyjnymi
**H3:** Przykład decyzyjny
- Startup technologiczny po 3 latach działania osiąga 10 mln zł przychodów rocznie:
- Jeśli priorytetem jest przygotowanie do kolejnej rundy finansowania: potrzebuje CFO
- Jeśli głównym problemem są opóźnienia w dostawach i niezadowolenie klientów: potrzebuje COO
**H2:** Wyzwania i perspektywy rozwoju
- Współczesne role CFO i COO ewoluują wraz z digitalizacją i zmieniającym się otoczeniem biznesowym:
**H3:** Nowe wyzwania dla CFO
- **Digitalizacja procesów finansowych**: implementacja automatyzacji i AI
- **Zrównoważony rozwój**: raportowanie ESG i impact investing
- **Cyberbezpieczeństwo**: ochrona danych finansowych
- **Predictive analytics**: wykorzystanie danych do prognozowania
**H3:** Nowe wyzwania dla COO
- **Praca hybrydowa**: zarządzanie rozproszonymi zespołami
- **Automatyzacja procesów**: robotyzacja i lean management
- **Agile management**: elastyczne podejście do projektów
- **Supply chain resilience**: odporność łańcuchów dostaw
- Ścisła współpraca z innymi członkami zarządu, w tym dyrektorem finansowym (CFO) i dyrektorem generalnym (CEO), w celu zapewnienia spójności działań firmy staje się jeszcze bardziej kluczowa w erze cyfrowej transformacji.
**H2:** Podsumowanie
- Różnice między CFO a COO to nie tylko kwestia zakresów obowiązków, ale przede wszystkim odmiennych perspektyw na biznes:
- Dyrektor finansowy myśli w kategoriach liczb i długoterminowej wartości
- Dyrektor operacyjny koncentruje się na efektywności i codziennej realizacji celów
- Obie role są komplementarne i w pełni wykorzystują swój potencjał tylko we wzajemnej współpracy. Firmy, które potrafią skutecznie zintegrować kompetencje finansowe z operacyjnymi, osiągają lepsze wyniki i są bardziej odporne na wyzwania rynkowe.
> Kluczem jest zrozumienie, że CFO i COO to nie konkurenci, ale partnerzy w drodze do sukcesu organizacji.
- [przycisk/link] Porozmawiajmy

### Sekcja 3

- Przedsiębiorca, mentor i prezes zarządu Neptun Energy. Od ponad dekady buduję zespoły, które sprzedają, i firmy, które rosną.
- [przycisk/link] Więcej o mnie

### Sekcja 4

**H2:** Czytaj **dalej.**
**H3:** Jak pozyskiwać nowych klientów B2B i B2C: 5 fundamentów skutecznej sprzedaży
**H3:** Psychologia decyzji zakupowej: jak naprawdę kupuje klient?

### Sekcja 5 (kotwica `#newsletter`)

**H2:** Chcesz regularnie otrzymywać **podobne treści?**
- Newsletter co dwa tygodnie: strategie testowane w prawdziwych firmach, narzędzia, które oszczędzają czas, i konkretne case studies. Bez zbędnych słów.
- Adres e-mail
- [przycisk] Zapisz się
- Zapisując się, akceptujesz politykę prywatności. Wypiszesz się jednym kliknięciem.

### Sekcja 6 (kotwica `#porozmawiajmy`)

**H2:** Porozmawiajmy o **Twojej firmie.**
- [przycisk/link] Porozmawiajmy
- [przycisk/link] Formy współpracy


---

## Polityka prywatności (`/polityka-prywatnosci/`)

### Sekcja 1: nagłówek / hero


### Sekcja 2

# Polityka **prywatności.**
- Ostatnia aktualizacja: [data].
- [Układ strony jest gotowy. Treść prawną uzupełnia klient albo jego prawnik. Nagłówki sekcji są standardowe, teksty w nawiasach kwadratowych to miejsca do uzupełnienia.]

### Sekcja 3

- Kto jest administratorem danych
- Jakie dane zbieramy i po co
- Podstawa prawna i okres przechowywania
- Komu przekazujemy dane
- Twoje prawa
- Pliki cookies i narzędzia analityczne
- Bezpieczeństwo danych
- Kontakt w sprawie danych
- Zmiany polityki
**H2:** Kto jest administratorem danych
- [Do uzupełnienia: pełna nazwa, adres, NIP i adres e-mail administratora. W stopce strony: Szymon Masło Consulting.]
**H2:** Jakie dane zbieramy i po co
- Dane podajesz sam w formularzach na stronie:
- **Formularz kontaktowy:** imię i nazwisko, firma, e-mail, telefon, treść wiadomości
- **Formularz zgłoszeniowy (Współpraca, Startupy):** dane o firmie i jej sytuacji, imię i nazwisko, e-mail, telefon
- **Newsletter:** adres e-mail
- [Do uzupełnienia: cele przetwarzania dla każdego z formularzy.]
**H2:** Podstawa prawna i okres przechowywania
- [Do uzupełnienia: podstawy prawne (zgoda, rozmowy przed zawarciem umowy, prawnie uzasadniony interes) oraz okres przechowywania dla każdego celu.]
**H2:** Komu przekazujemy dane
- [Do uzupełnienia: odbiorcy danych, m.in. dostawca hostingu, narzędzie do wysyłki newslettera, narzędzia do obsługi zgłoszeń i poczty.]
**H2:** Twoje prawa
- Masz prawo do dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu. Możesz też wycofać zgodę w dowolnym momencie i złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.
- [Do weryfikacji przez prawnika.]
**H2:** Pliki cookies i narzędzia analityczne
- [Do uzupełnienia po wyborze narzędzi: lista plików cookies oraz opis narzędzi analitycznych i reklamowych (np. Google Analytics, Meta Pixel) razem z informacją o banerze zgód.]
**H2:** Bezpieczeństwo danych
- [Do uzupełnienia: opis środków ochrony danych.]
**H2:** Kontakt w sprawie danych
- [Do uzupełnienia: adres e-mail do spraw ochrony danych.]
**H2:** Zmiany polityki
- [Do uzupełnienia: sposób informowania o zmianach. Data ostatniej aktualizacji jest na górze strony.]

### Sekcja 4 (kotwica `#porozmawiajmy`)

**H2:** Porozmawiajmy o **Twojej firmie.**
- [przycisk/link] Porozmawiajmy
- [przycisk/link] Formy współpracy


---

## Newsletter (`/newsletter/`)

### Sekcja 1: nagłówek / hero


### Sekcja 2 (kotwica `#zapis`)

# Lekcje na maila **co dwa tygodnie.**
- Sprzedaż, zarządzanie i leadership w krótkich mailach. Bez lania wody, prosto na skrzynkę.
- E-mail
- Zgadzam się na otrzymywanie newslettera. Mogę wypisać się jednym kliknięciem. Szczegóły w polityce prywatności.
- [przycisk] Zapisz się
**H3:** Dziękuję. **Do zobaczenia w skrzynce.**
- Pierwszy mail dostaniesz przy najbliższej wysyłce.
- [przycisk] Zapisz inny adres

### Sekcja 3

**H2:** Co dostajesz **w mailach.**
- Esencja praktycznych lekcji z firm, które współtworzę i prowadzę na co dzień.
**H3:** Sprzedaż
- Gotowe schematy sprzedażowe i organizacyjne.
**H3:** Zarządzanie
- Strategie skalowania zespołów handlowych.
**H3:** Leadership
- Praktyczne lekcje z życia lidera, mentora i CEO.

### Sekcja 4

- Dla właścicieli firm, menedżerów i liderów, którzy chcą działać **mądrzej, a nie ciężej.**

### Sekcja 5

**H2:** Co musisz wiedzieć **o newsletterze?**
- [przycisk] {{f.q}}
- {{f.a}}

### Sekcja 6 (kotwica `#porozmawiajmy`)

**H2:** Dołącz **do newslettera.**
- Adres e-mail
- [przycisk] Zapisz się

### Dane z pętli (ze skryptu pliku)

`faq`:
```js
[
      ['Czy mogę w każdym momencie zrezygnować?', 'Oczywiście. W każdej chwili możesz się wypisać jednym kliknięciem. Zero zobowiązań.'],
      ['Przez kogo redagowany jest mailing?', 'Za treść odpowiadam ja. Opieram się na własnej pracy, obserwacjach i doświadczeniach z prowadzenia firm.'],
      ['Czy newsletter biznesowy jest darmowy?', 'Tak. I zostanie darmowy. To moja forma dzielenia się wiedzą i budowania wartościowej społeczności.'],
      ['Jakie treści znajdę w wysyłanych mailach?', 'Dostajesz esencję praktycznych lekcji z mojego doświadczenia: strategie sprzedażowe, podejście do zarządzania zespołem, wskazówki leadershipowe i przykłady rozwiązań, które naprawdę przynoszą wyniki.']
    ]
```


---

## Strona 404 (`404.html`)

### Sekcja 1: nagłówek / hero


### Sekcja 2

# Tej strony **tu nie ma.**
- Mogła zmienić adres albo nigdy nie istniała. Wróć na stronę główną albo zajrzyj do artykułów.
- [przycisk/link] Strona główna
- [przycisk/link] Artykuły


---

## Landing page: e-book (szablon landingów ofert)

### Sekcja 1: nagłówek / hero

# Pierwsza sprzedaż, **zanim zatrudnisz handlowca.**
- E-book dla founderów i właścicieli firm na wczesnym etapie. Jak samodzielnie sprzedać pierwszym klientom i sprawdzić, czy ktoś za to zapłaci.
- [przycisk/link] Zamów e-book
- [przycisk/link] Zajrzyj do środka

### Sekcja 2 (kotwica `#problem`)

**H2:** Masz produkt. **Nie masz jeszcze sprzedaży.**
- Pomysł jest dobry. Znajomi mówią, że ma sens. **Ale nikt jeszcze za niego nie zapłacił.**
- Myślisz o zatrudnieniu handlowca. Tylko co ma sprzedawać, **skoro Ty sam jeszcze nie wiesz, co działa?**
- Rozmowy z klientami kończą się słowami „odezwę się”. **I na tym się kończą.**
- To rzadko jest problem produktu. Najczęściej to **brak prostego procesu sprzedaży**, który founder może zbudować sam, zanim wyda pieniądze na zespół.

### Sekcja 3 (kotwica `#historia`)

**H2:** Zaczynałem od **pierwszej rozmowy z klientem.**
- Pierwsze sprzedaże robiłem sam, bez zespołu i bez gotowych skryptów. [Krótka historia przełomu: moment, w którym sprzedaż przestała być przypadkiem i stała się powtarzalnym procesem.]
- Te same kroki przekazałem zespołom, które zbudowałem. Teraz zapisałem je dla Ciebie.

### Sekcja 4 (kotwica `#w-srodku`)

**H2:** W środku **znajdziesz.**
- Sześć rozdziałów, od sprawdzenia pomysłu po moment, w którym warto zatrudnić pierwszego handlowca. [Liczba rozdziałów do potwierdzenia.]
- Zanim zaczniesz sprzedawaćJak sprawdzić, czy ktoś naprawdę zapłaci, zanim wydasz pieniądze na produkt.
- Pierwsze rozmowyJak pytać, żeby klient sam opowiedział o swoim problemie.
- Oferta w dwóch zdaniachJak opisać, co sprzedajesz, żeby klient zrozumiał to od razu.
- ObiekcjeCo odpowiadać na „za drogo” i „odezwę się”, nie naciskając.
- Proces od kontaktu do płatnościProste kroki, które możesz powtórzyć z każdym kolejnym klientem.
- Kiedy zatrudnić pierwszego handlowcaPo czym poznasz, że sprzedaż da się przekazać komuś innemu.

### Sekcja 5

**H2:** Po lekturze **będziesz mieć.**
**H3:** Plan **pierwszej sprzedaży.**
- Konkretne kroki na najbliższe tygodnie, dopasowane do Twojej firmy.
**H3:** Schemat **rozmowy z klientem.**
- Pytania, które prowadzą rozmowę do decyzji. [Dodatek do potwierdzenia.]
**H3:** Listę **kontrolną procesu.**
- Jedna strona, do której wrócisz przed każdą rozmową. [Dodatek do potwierdzenia.]

### Sekcja 6

**H2:** Dla kogo **jest ten e-book.**
**H3:** Dla Ciebie, **jeśli:**
- Masz pomysł lub produkt i chcesz sprawdzić, czy ktoś za niego zapłaci.
- Prowadzisz firmę na wczesnym etapie i sprzedaż zależy od Ciebie.
- Chcesz zrozumieć sprzedaż, zanim zatrudnisz kogoś do niej.
**H3:** Nie dla Ciebie, **jeśli:**
- Szukasz gotowego sposobu na szybkie pieniądze bez rozmów z klientami.
- Zarządzasz dużym zespołem sprzedaży i potrzebujesz zaawansowanych narzędzi.
- Chcesz, żeby ktoś zrobił sprzedaż za Ciebie.

### Sekcja 7

**H2:** Co mówią **czytelnicy.**
- [Opinia czytelnika: 2–3 zdania o tym, co zmieniła lektura.]
- [Opinia czytelnika: 2–3 zdania o tym, co zmieniła lektura.]
- [Opinia czytelnika: 2–3 zdania o tym, co zmieniła lektura.]

### Sekcja 8 (kotwica `#zamow`)

**H2:** Co **dostajesz.**
- E-book w PDF, [liczba] stron
- [Dodatek: schemat rozmowy z klientem]
- [Dodatek: lista kontrolna procesu sprzedaży]
- Dostęp od razu po płatności
- Jednorazowa płatność. [Cena brutto, do potwierdzenia.]
- Płatność przez [operator płatności].
- [Gwarancja zwrotu: warunki do ustalenia.]
- [Faktura na firmę: do potwierdzenia.]
- [przycisk/link] Zamów e-book

### Sekcja 9

**H2:** Napisał **Szymon Masło.**
- Od sprzedaży do zarządu spółki. Zbudowałem zespoły sprzedażowe, które wygenerowały 250 mln zł obrotu w branży OZE, i przeszkoliłem ponad tysiąc handlowców. Dziś doradzam founderom i rozwijam własne firmy.
- [przycisk/link] Poznaj Szymona

### Sekcja 10

**H2:** Pytania **przed zakupem.**
- Najczęstsze wątpliwości. Jeśli nie znajdziesz odpowiedzi, napisz.
- [przycisk] {{f.q}}
- {{f.a}}

### Sekcja 11

**H2:** Pierwsza sprzedaż **zaczyna się od rozmowy.**
- Treść przykładowa. Temat e-booka, tytuł, rozdziały, dodatki, opinie i warunki sprzedaży do ustalenia z klientem. Elementy w […] to miejsca do uzupełnienia.
- [przycisk/link] Zamów e-book
- [przycisk/link] Zapisz się na newsletter

### Sekcja 12: nagłówek / hero

- [przycisk/link] Zamów e-book

### Dane z pętli (ze skryptu pliku)

`faq`:
```js
[
      ['W jakim formacie jest e-book?', 'PDF, który otworzysz na komputerze, tablecie i telefonie. [Dodatkowe formaty: do potwierdzenia.]'],
      ['Kiedy dostanę e-booka?', '[Link do pobrania przychodzi na e-mail zaraz po zaksięgowaniu płatności. Do potwierdzenia z operatorem płatności.]'],
      ['Czy dostanę fakturę?', '[Do potwierdzenia: faktura na firmę po podaniu NIP przy zamówieniu.]'],
      ['Dla kogo jest ten e-book?', 'Dla founderów i właścicieli firm na wczesnym etapie, którzy chcą sami zrobić pierwszą sprzedaż.'],
      ['Czy mogę zwrócić e-booka?', '[Zasady zwrotu do ustalenia z klientem i prawnikiem.]']
    ]
```


---
