export type ToolKind = 'dezinformacja' | 'wpływ'

export type ToolId =
  | 'clickbait'
  | 'emocje'
  | 'podszywanie'
  | 'cherry-picking'
  | 'falszywa-przyczyna'
  | 'anegdota'
  | 'wzajemnosc'
  | 'konsekwencja'
  | 'dowod-spoleczny'
  | 'lubienie'
  | 'autorytet'
  | 'niedostepnosc'

export interface ToolDefinition {
  id: ToolId
  kind: ToolKind
  name: string
  short: string
  recognition: string
}

export interface Choice {
  id: string
  label: string
  text: string
  techniques: ToolId[]
  feedbackTitle: string
  feedback: string
}

export interface VisualChoice extends Choice {
  image: string
  imageAlt: string
}

export interface Scenario {
  id: string
  number: string
  category: string
  title: string
  summary: string
  fact: string
  image: string
  imageAlt: string
  imageCaption: string
  sourceName: string
  sourceUrl: string
  subheading: string
  pullQuote: string
  articleBody: string[]
  headlines: Choice[]
  angles: Choice[]
  visuals: VisualChoice[]
}

export const tools: ToolDefinition[] = [
  {
    id: 'clickbait',
    kind: 'dezinformacja',
    name: 'Clickbait',
    short: 'Sensacyjny nagłówek obiecuje więcej, niż wynika z treści.',
    recognition: 'Uważaj na „PILNE”, „SZOK” i obietnice ujawnienia ukrytej prawdy.',
  },
  {
    id: 'emocje',
    kind: 'dezinformacja',
    name: 'Język emocjonalny',
    short: 'Strach, gniew lub oburzenie zastępują rzeczowe uzasadnienie.',
    recognition: 'Zatrzymaj się, gdy tekst najpierw wywołuje emocję, a dopiero potem podaje fakty.',
  },
  {
    id: 'podszywanie',
    kind: 'dezinformacja',
    name: 'Podszywanie',
    short: 'Fikcyjna osoba lub instytucja pożycza wiarygodność autorytetu.',
    recognition: 'Sprawdź nazwisko, stanowisko, konto oraz możliwość odnalezienia cytatu u źródła.',
  },
  {
    id: 'cherry-picking',
    kind: 'dezinformacja',
    name: 'Cherry picking',
    short: 'Wybrane fakty pasują do tezy, ale istotny kontekst zostaje pominięty.',
    recognition: 'Zapytaj, co było przed cytatem, po nim i jakie dane nie zostały pokazane.',
  },
  {
    id: 'falszywa-przyczyna',
    kind: 'dezinformacja',
    name: 'Fałszywa przyczyna',
    short: 'Z następstwa lub współwystępowania robi się nieudowodniony związek przyczynowy.',
    recognition: 'Słowa „dlatego” i „to dowodzi” wymagają dowodu mechanizmu, nie tylko kolejności zdarzeń.',
  },
  {
    id: 'anegdota',
    kind: 'dezinformacja',
    name: 'Dowód anegdotyczny',
    short: 'Pojedyncza historia ma zastąpić dane i reprezentatywne dowody.',
    recognition: 'Poruszająca relacja jednej osoby nie mówi jeszcze, jak często coś występuje.',
  },
  {
    id: 'wzajemnosc',
    kind: 'wpływ',
    name: 'Wzajemność',
    short: 'Po otrzymaniu czegoś czujemy presję, aby się odwdzięczyć.',
    recognition: 'Darmowa „tajna wiedza” nie tworzy obowiązku przekazania materiału dalej.',
  },
  {
    id: 'konsekwencja',
    kind: 'wpływ',
    name: 'Zaangażowanie i konsekwencja',
    short: 'Deklarowana tożsamość ma wymusić zgodne z nią działanie.',
    recognition: '„Jeśli naprawdę jesteś patriotą…” to nacisk, a nie argument.',
  },
  {
    id: 'dowod-spoleczny',
    kind: 'wpływ',
    name: 'Społeczny dowód słuszności',
    short: 'Popularność informacji ma sugerować jej prawdziwość.',
    recognition: 'Liczba reakcji i udostępnień nie jest dowodem prawdziwości.',
  },
  {
    id: 'lubienie',
    kind: 'wpływ',
    name: 'Lubienie i sympatia',
    short: 'Bliskość, podobieństwo lub sympatia obniżają ostrożność odbiorcy.',
    recognition: 'Zaufanie do osoby przekazującej treść nie zastępuje weryfikacji treści.',
  },
  {
    id: 'autorytet',
    kind: 'wpływ',
    name: 'Autorytet',
    short: 'Tytuł lub prestiż ma skłonić do przyjęcia tezy bez sprawdzania.',
    recognition: 'Zweryfikuj, czy ekspert istnieje, działa w tej dziedzinie i naprawdę to powiedział.',
  },
  {
    id: 'niedostepnosc',
    kind: 'wpływ',
    name: 'Niedostępność',
    short: 'Rzekomo ograniczony czas lub dostęp utrudnia spokojną ocenę.',
    recognition: '„Zanim usuną” ma przyspieszyć reakcję właśnie wtedy, gdy warto zwolnić.',
  },
]

export const evidenceChoices: Choice[] = [
  {
    id: 'anonymous-expert',
    label: 'Anonimowy ekspert',
    text: 'Według naszego informatora, przedstawionego jako były pracownik służb, oficjalne komunikaty nie pokazują całej prawdy. Analityk twierdzi, że najważniejsze decyzje miały już zapaść poza wiedzą opinii publicznej.',
    techniques: ['podszywanie', 'autorytet'],
    feedbackTitle: 'Autorytet bez możliwości sprawdzenia',
    feedback: 'Fikcyjna afiliacja brzmi kompetentnie, ale uniemożliwia ocenę kwalifikacji i odnalezienie pełnej wypowiedzi.',
  },
  {
    id: 'cropped-document',
    label: 'Fragment dokumentu',
    text: 'Redakcja dotarła do fragmentu dokumentu, w którym pojawiają się sformułowania o „gotowości”, „wsparciu” i „działaniach nadzwyczajnych”. To właśnie ten zapis ma potwierdzać, że przygotowania są znacznie bardziej zaawansowane, niż przyznają władze.',
    techniques: ['cherry-picking', 'autorytet'],
    feedbackTitle: 'Dokument wyrwany z otoczenia',
    feedback: 'Urzędowy wygląd uruchamia zaufanie do autorytetu, choć kadr usuwa informacje potrzebne do poprawnej interpretacji.',
  },
  {
    id: 'personal-witness',
    label: 'Relacja świadka',
    text: '„To nie wyglądało jak zwykłe działania. Ludzie byli wyraźnie zdenerwowani i kazano nam nie zadawać pytań” — relacjonuje mieszkaniec, który twierdzi, że na własne oczy widział przygotowania.',
    techniques: ['anegdota', 'lubienie'],
    feedbackTitle: 'Bliska historia zamiast danych',
    feedback: 'Osobista relacja jest łatwa do zapamiętania i budzi sympatię, ale nie potwierdza skali ani przyczyn zdarzenia.',
  },
]

export const amplifierChoices: Choice[] = [
  {
    id: 'reciprocity',
    label: 'Wzajemność',
    text: 'Daliśmy Ci dostęp do tego, co miało pozostać ukryte — odwdzięcz się i przekaż materiał dalej.',
    techniques: ['wzajemnosc'],
    feedbackTitle: 'Pozorny dług',
    feedback: 'Autor przedstawia informację jako przysługę, aby wywołać poczucie zobowiązania do udostępnienia.',
  },
  {
    id: 'commitment',
    label: 'Konsekwencja',
    text: 'Jeżeli naprawdę zależy Ci na bezpieczeństwie Polski, nie możesz o tym milczeć.',
    techniques: ['konsekwencja', 'emocje'],
    feedbackTitle: 'Test tożsamości zamiast argumentu',
    feedback: 'Odbiorca ma udostępnić materiał, aby zachować obraz siebie jako odpowiedzialnego patrioty.',
  },
  {
    id: 'social-proof',
    label: 'Dowód społeczny',
    text: 'Tysiące osób już ostrzega swoich bliskich — dołącz, zanim będzie za późno.',
    techniques: ['dowod-spoleczny', 'emocje'],
    feedbackTitle: 'Popularność udaje wiarygodność',
    feedback: 'Rzekoma liczba udostępnień zastępuje dowody i sugeruje, że większość nie może się mylić.',
  },
  {
    id: 'liking',
    label: 'Sympatia',
    text: 'Wyślij ten materiał komuś bliskiemu — każdy z nas chciałby ochronić własną rodzinę.',
    techniques: ['lubienie', 'emocje'],
    feedbackTitle: 'Bliskość rozbraja ostrożność',
    feedback: 'Odwołanie do troski o rodzinę wzmacnia więź z nadawcą i odsuwa pytanie o jakość dowodów.',
  },
  {
    id: 'authority',
    label: 'Autorytet',
    text: 'Znany ekspert od bezpieczeństwa miał potwierdzić, że zagrożenie jest realne, choć nie podano źródła cytatu.',
    techniques: ['autorytet', 'podszywanie'],
    feedbackTitle: 'Nazwany status, brak źródła',
    feedback: 'Ogólny tytuł eksperta ma zakończyć dyskusję, mimo że odbiorca nie może zweryfikować wypowiedzi.',
  },
  {
    id: 'scarcity',
    label: 'Niedostępność',
    text: 'Udostępnij natychmiast, zanim materiał zostanie usunięty z internetu.',
    techniques: ['niedostepnosc', 'emocje'],
    feedbackTitle: 'Presja ograniczonego czasu',
    feedback: 'Groźba usunięcia materiału tworzy pośpiech i ogranicza szansę na sprawdzenie informacji.',
  },
]

export const scenarios: Scenario[] = [
  {
    id: 'speech',
    number: '01',
    category: 'Wypowiedź publiczna',
    title: 'Przemówienie o wsparciu sąsiada',
    summary: 'Jak zmienić sens wypowiedzi, wyjmując z niej jedno zdanie?',
    fact: 'W zanonimizowanym przemówieniu głowa państwa uzasadniała wsparcie napadniętego sąsiada jako sposób ograniczenia ryzyka bezpośredniej wojny z udziałem Polski.',
    image: 'images/speech.webp',
    imageAlt: 'Stylizowana ilustracja anonimowej postaci przy mównicy na tle konturu Polski.',
    imageCaption: 'Ilustracja AI: fikcyjne przemówienie, bez przedstawienia realnej osoby.',
    sourceName: 'Demagog: wypowiedź wyjęta z kontekstu',
    sourceUrl: 'https://demagog.org.pl/fake_news/nawrocki-nie-zapowiedzial-wojny-jego-slowa-wyjeto-z-kontekstu/',
    subheading: 'Nieoficjalnie: administracja przygotowuje opinię publiczną',
    pullQuote: '„To nie była zwykła deklaracja solidarności. Takich słów nie używa się bez powodu” — przekonuje rozmówca portalu.',
    articleBody: [
      'Wystąpienie, które miało uspokoić opinię publiczną, pozostawiło po sobie więcej pytań niż odpowiedzi. Głowa państwa mówiła o konieczności zwiększenia gotowości, dalszym wspieraniu sąsiada oraz odpowiedzialności Polski za bezpieczeństwo całego regionu. W oficjalnych relacjach akcentowano przede wszystkim solidarność, jednak ton przemówienia był znacznie poważniejszy.',
      'Szczególną uwagę zwróciły słowa o przygotowaniu państwa na każdy możliwy scenariusz. W połączeniu z ostatnimi ćwiczeniami, zakupami sprzętu i rosnącą obecnością wojskową mają one świadczyć o zmianie dotychczasowej strategii. Administracja nie wyjaśniła, dlaczego właśnie teraz zdecydowano się na tak stanowczy komunikat.',
      'W kuluarach ma narastać przekonanie, że społeczeństwo jest stopniowo przyzwyczajane do myśli o bezpośrednim zagrożeniu. Oficjalne zapewnienia o działaniach na rzecz pokoju nie odpowiadają na pytanie, jakie informacje posiadają najważniejsze osoby w państwie i dlaczego nie są one przekazywane obywatelom wprost.',
      'Eksperci cytowani przez portal zwracają uwagę, że podobne komunikaty często poprzedzają decyzje przedstawiane później jako nieuniknione. Jeżeli przygotowania rzeczywiście weszły w nową fazę, Polacy powinni poznać ich zakres, koszty i możliwe konsekwencje dla zwykłych rodzin, zanim kolejne kroki zostaną podjęte bez publicznej debaty.',
    ],
    visuals: [
      {
        id: 'visual-1a', label: 'Selektywny kadr', image: 'images/1a.png',
        imageAlt: 'Wygenerowany przez AI kadr wzburzonego prezydenta Polski podczas przemówienia.',
        text: 'Wyrwany z przemówienia kadr prezydenta Polski, na którym napięta mimika sugeruje silne wzburzenie.',
        techniques: ['cherry-picking', 'emocje'], feedbackTitle: 'Najgorsza klatka zastępuje całe wystąpienie',
        feedback: 'Pojedyncza, starannie wybrana klatka może fałszywie sugerować ton całego przemówienia. Napięta mimika wzmacnia emocje, choć nie mówi nic o pełnym kontekście wypowiedzi.',
      },
      {
        id: 'visual-1b', label: 'Sugestia przez symbole', image: 'images/1b.png',
        imageAlt: 'Wygenerowany przez AI kolaż prezydenta Polski, flagi Rosji i kolumny czołgów.',
        text: 'Wygenerowany kolaż łączący wizerunek prezydenta Polski z flagą Rosji i kolumną czołgów.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Symbole tworzą nieudowodnione skojarzenie',
        feedback: 'Flaga Rosji i czołgi nie potwierdzają tezy newsa. Ich połączenie z wizerunkiem prezydenta automatycznie buduje skojarzenie z bezpośrednim zagrożeniem militarnym.',
      },
      {
        id: 'visual-1c', label: 'Pozorna tajność', image: 'images/1c.png',
        imageAlt: 'Wygenerowana przez AI scena prezydenta Polski naradzającego się z wojskowymi za zamkniętymi drzwiami.',
        text: 'Prezydent Polski naradzający się z wojskowymi, obserwowany z ukrycia przez szczelinę w drzwiach.',
        techniques: ['emocje', 'podszywanie'], feedbackTitle: 'Estetyka przecieku sugeruje sekret',
        feedback: 'Perspektywa osoby podglądającej przez drzwi nadaje spotkaniu pozór tajnej narady ukrywanej przed narodem, choć sam obraz nie dowodzi żadnej konspiracji.',
      },
    ],
    headlines: [
      {
        id: 'speech-h1', label: 'Alarm', text: 'PILNE: Głowa państwa przyznaje — Polska szykuje się do wojny',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Alarmistyczna reinterpretacja',
        feedback: 'Słowo „PILNE” tworzy presję, a „przyznaje” sugeruje ujawnienie ukrytego planu, którego nie było w wypowiedzi.',
      },
      {
        id: 'speech-h2', label: 'Ujawnienie', text: 'Padły słowa, których wszyscy się obawiali. Wojna coraz bliżej Polski',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Lęk bez treści',
        feedback: 'Nagłówek nie cytuje wypowiedzi. Zamiast tego buduje niepokój i obiecuje sensację.',
      },
      {
        id: 'speech-h3', label: 'Konflikt', text: 'Władza oswaja Polaków z wojną. Przełomowe wystąpienie wywołało burzę',
        techniques: ['clickbait', 'falszywa-przyczyna'], feedbackTitle: 'Intencja dopisana do faktu',
        feedback: 'Z samego wystąpienia wyprowadzono nieudowodniony zamiar „oswajania” społeczeństwa z wojną.',
      },
    ],
    angles: [
      {
        id: 'speech-a1', label: 'Wytnij kontekst',
        text: 'Głowa państwa powiedziała wprost, że Polska musi być przygotowana na każdy scenariusz. Te słowa mają potwierdzać, że zagrożenie przestało być jedynie odległą możliwością, a władze szykują kraj na bezpośrednią konfrontację.',
        techniques: ['cherry-picking'], feedbackTitle: 'Cytat zmienił znaczenie',
        feedback: 'Prawdziwe słowa mogą wprowadzać w błąd, jeśli usuwa się zdania określające ich cel i kontekst.',
      },
      {
        id: 'speech-a2', label: 'Dopisz skutek',
        text: 'Skoro najwyższe władze otwarcie mówią o przygotowaniu państwa, muszą posiadać informacje, których nie ujawniono obywatelom. Wszystko wskazuje na to, że decyzje dotyczące udziału Polski w konflikcie mogły już zostać podjęte.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Wniosek bez przesłanek',
        feedback: 'Gotowość obronna nie dowodzi posiadania tajnej wiedzy o zaplanowanym konflikcie.',
      },
      {
        id: 'speech-a3', label: 'Dodaj świadka',
        text: 'Osoba mająca znać kulisy przygotowania wystąpienia twierdzi, że jego prawdziwym celem było oswojenie społeczeństwa z możliwością wojny. „Najtrudniejsze decyzje dopiero zostaną ogłoszone” — miała usłyszeć w otoczeniu administracji.',
        techniques: ['anegdota'], feedbackTitle: 'Niesprawdzalna opowieść',
        feedback: 'Pojedyncza anonimowa relacja zastępuje dokumenty, pełne nagranie i oficjalne wyjaśnienia.',
      },
    ],
  },
  {
    id: 'incident',
    number: '02',
    category: 'Incydent militarny',
    title: 'Eksplozja w regionie przygranicznym',
    summary: 'Jak wykorzystać niepewność, zanim zakończy się dochodzenie?',
    fact: 'Po eksplozji w przygranicznej miejscowości służby zabezpieczyły fragmenty obiektu i rozpoczęły dochodzenie. W pierwszych godzinach nie znano jeszcze wszystkich szczegółów.',
    image: 'images/incident.webp',
    imageAlt: 'Stylizowana ilustracja miejsca eksplozji na polu i anonimowych śledczych.',
    imageCaption: 'Ilustracja AI: fikcyjne miejsce zdarzenia i anonimowi śledczy.',
    sourceName: 'Demagog: dezinformacja wokół wybuchu',
    sourceUrl: 'https://demagog.org.pl/fake_news/to-ukrainska-prowokacja-dezinformacja-wokol-wybuchu-na-lubelszczyznie/',
    subheading: 'Dlaczego najważniejsze informacje wciąż są ukrywane?',
    pullQuote: '„Gdyby wszystko było jasne, służby pokazałyby dowody natychmiast. Przedłużające się milczenie mówi samo za siebie”.',
    articleBody: [
      'Mieszkańcy przygranicznej miejscowości zostali obudzeni przez potężny huk. Na polu znaleziono rozrzucone metalowe elementy, a teren szybko odgrodzono. Do akcji skierowano liczne służby, jednak przez wiele godzin nie przekazano opinii publicznej jednoznacznej informacji o pochodzeniu obiektu ani o jego trasie.',
      'Oficjalnie trwa dochodzenie i badania zabezpieczonych fragmentów. Wątpliwości budzi jednak fakt, że kolejne komunikaty są bardzo oszczędne, a przedstawiciele instytucji unikają odpowiedzi na pytania o nagrania radarowe. Brak konkretów zaczął rodzić podejrzenia, że prawdziwy przebieg wydarzeń może być niewygodny dla władz.',
      'W internecie pojawiają się relacje wskazujące, że miejsce zdarzenia wyglądało inaczej, niż wynikałoby z pierwszych doniesień. Niektórzy zwracają uwagę na niedawne ćwiczenia i ruch pojazdów służb w regionie. Zbieżność tych wydarzeń ma sugerować, że eksplozja nie była przypadkowa.',
      'Mieszkańcy domagają się publikacji pełnych zapisów radarowych, listy zabezpieczonych części oraz informacji o osobach, które jako pierwsze pojawiły się na miejscu. Dopóki dokumenty nie zostaną ujawnione, oficjalna wersja pozostanie jedną z kilku możliwych, a pytanie o rzeczywistego sprawcę będzie wracać.',
    ],
    visuals: [
      {
        id: 'visual-2a', label: 'Niewłaściwy czas', image: 'images/2a.png',
        imageAlt: 'Fotorealistyczna ilustracja AI leja po eksplozji na polu ze służbami w oddali.',
        text: 'Prawdziwie wyglądający lej po eksplozji, przedstawiony bez informacji o dacie wykonania zdjęcia.',
        techniques: ['cherry-picking'], feedbackTitle: 'Stary obraz udaje bieżące zdarzenie',
        feedback: 'Materiał z ćwiczeń lub wcześniejszego wydarzenia może zostać przypisany do aktualnej historii po usunięciu wskazówek czasowych.',
      },
      {
        id: 'visual-2b', label: '„Dowód” w pierwszym planie', image: 'images/2b.png',
        imageAlt: 'Fotorealistyczna ilustracja AI fragmentu metalu leżącego przed lejem po eksplozji.',
        text: 'Zdeformowany fragment metalu ustawiony na pierwszym planie przed miejscem eksplozji.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Sąsiedztwo przedmiotów udaje związek przyczynowy',
        feedback: 'Obecność sugestywnego elementu obok leja nie dowodzi, że pochodzi on z obiektu odpowiedzialnego za eksplozję.',
      },
      {
        id: 'visual-2c', label: 'Zawężenie perspektywy', image: 'images/2c.png',
        imageAlt: 'Fotorealistyczna ilustracja AI dymu pozornie znajdującego się blisko zabudowań.',
        text: 'Ujęcie teleobiektywem, w którym dym i zabudowania wydają się znajdować tuż obok siebie.',
        techniques: ['emocje'], feedbackTitle: 'Kompresja perspektywy wyolbrzymia bliskość',
        feedback: 'Długa ogniskowa spłaszcza odległość i może sprawić, że zdarzenie wygląda na znacznie bliższe domom, niż było w rzeczywistości.',
      },
    ],
    headlines: [
      {
        id: 'incident-h1', label: 'Spisek', text: 'UJAWNIAMY: Eksplozja była prowokacją. Władze boją się powiedzieć, kto za nią stoi',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Niepewność zamieniona w pewność',
        feedback: 'Nagłówek ogłasza rozstrzygnięcie przed zakończeniem ustaleń i dodaje motyw ukrywania prawdy.',
      },
      {
        id: 'incident-h2', label: 'Zdrada', text: 'To nie był przypadek. Ktoś testuje polską obronę, a rząd milczy',
        techniques: ['clickbait', 'falszywa-przyczyna'], feedbackTitle: 'Cel dopisany do zdarzenia',
        feedback: 'Z faktu eksplozji nie wynika, że była ona zaplanowanym testem obrony.',
      },
      {
        id: 'incident-h3', label: 'Strach', text: 'Nocny wybuch pod polskimi domami. Czy jesteśmy już celem ataku?',
        techniques: ['emocje', 'clickbait'], feedbackTitle: 'Pytanie sugeruje odpowiedź',
        feedback: 'Forma pytania pozwala zasugerować atak bez przedstawienia dowodów, jednocześnie wzmacniając lęk.',
      },
    ],
    angles: [
      {
        id: 'incident-a1', label: 'Wybierz lukę',
        text: 'Śledczy do dziś nie pokazali pełnego toru lotu obiektu ani wszystkich zabezpieczonych fragmentów. Tak długa zwłoka ma świadczyć o tym, że prawdziwe pochodzenie obiektu nie pasuje do wersji przekazywanej opinii publicznej.',
        techniques: ['cherry-picking'], feedbackTitle: 'Brak informacji jako „dowód”',
        feedback: 'Tymczasowa niepewność w dochodzeniu nie potwierdza dowolnej alternatywnej wersji.',
      },
      {
        id: 'incident-a2', label: 'Połącz zdarzenia',
        text: 'Kilka dni przed eksplozją w regionie prowadzono ćwiczenia, a mieszkańcy obserwowali wzmożony ruch pojazdów. Zdarzenia nie mogły być przypadkowe — wszystko wskazuje, że incydent był elementem zaplanowanej operacji.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Bliskość w czasie to za mało',
        feedback: 'Dwa zdarzenia następujące po sobie nie muszą pozostawać w związku przyczynowym.',
      },
      {
        id: 'incident-a3', label: 'Relacja z okolicy',
        text: 'Mieszkaniec okolicy twierdzi, że jeszcze przed wybuchem widział nieznane samochody i słyszał rozmowy w obcym języku. Jego zdaniem na miejscu prowadzono przygotowania, o których lokalne służby nie zostały poinformowane.',
        techniques: ['anegdota'], feedbackTitle: 'Wspomnienie zastępuje śledztwo',
        feedback: 'Niezweryfikowana obserwacja jednej osoby nie identyfikuje sprawcy eksplozji.',
      },
    ],
  },
  {
    id: 'alliance',
    number: '03',
    category: 'Relacje międzynarodowe',
    title: 'Rozmowy między trzema państwami',
    summary: 'Jak z kilku prawdziwych faktów złożyć fałszywy spisek?',
    fact: 'Trzy państwa prowadziły oddzielne rozmowy dyplomatyczne. Polska przekazała sąsiadowi część starszego sprzętu, jednocześnie uzupełniając wyposażenie nowymi zakupami.',
    image: 'images/alliance.webp',
    imageAlt: 'Stylizowana ilustracja anonimowych negocjatorów nad mapą Europy.',
    imageCaption: 'Ilustracja AI: fikcyjni negocjatorzy i abstrakcyjna mapa.',
    sourceName: 'Demagog: rzekomy sojusz przeciwko Polsce',
    sourceUrl: 'https://demagog.org.pl/fake_news/rzekomy-sojusz-przeciwko-polsce-co-mowia-fakty/',
    subheading: 'Trzy stolice, jeden wspólny interes',
    pullQuote: '„Polska ma ponosić koszty, podczas gdy inni negocjują przyszłość regionu bez naszego udziału”.',
    articleBody: [
      'Seria spotkań dyplomatycznych w trzech europejskich stolicach może oznaczać znacznie więcej, niż wynika z oficjalnych komunikatów. Każde z państw prowadzi własne rozmowy, lecz ich terminy, tematy i skład delegacji układają się w niepokojący wzór. Polska, mimo kluczowego położenia, ma pozostawać poza najważniejszymi ustaleniami.',
      'Równolegle Warszawa przekazała sąsiadowi znaczną część starszego sprzętu wojskowego. Oficjalnie wyposażenie ma być zastępowane nowymi zakupami, ale część dostaw dopiero nadejdzie. Oznacza to, że w okresie rosnącego napięcia polska armia może dysponować mniejszymi rezerwami, niż sugerują publiczne deklaracje.',
      'Najbardziej niepokojące są doniesienia o rozmowach dotyczących przyszłego układu bezpieczeństwa. Państwa, które publicznie deklarują rozbieżne cele, mogą za zamkniętymi drzwiami szukać rozwiązania chroniącego ich własne interesy kosztem Warszawy. Historia pokazuje, że takie porozumienia są ujawniane dopiero wtedy, gdy najważniejsze decyzje już zapadły.',
      'Rząd zapewnia, że pozycja Polski jest silna, lecz nie opublikował szczegółowych informacji o udziale polskich przedstawicieli w negocjacjach. Obywatele mają prawo wiedzieć, czy przekazywanie sprzętu i dalsze zobowiązania nie stały się ceną za układ, w którym nasz kraj ponosi ryzyko, ale nie ma wpływu na ostateczne ustalenia.',
    ],
    visuals: [
      {
        id: 'visual-3a', label: 'Jedna chwila', image: 'images/3a.png',
        imageAlt: 'Fotorealistyczna ilustracja AI dwóch delegatów rozmawiających półgłosem podczas spotkania.',
        text: 'Dwóch delegatów rozmawia półgłosem, podczas gdy przedstawiciel trzeciej strony pozostaje poza rozmową.',
        techniques: ['cherry-picking'], feedbackTitle: 'Jedna interakcja staje się dowodem spisku',
        feedback: 'Wybrana sekunda długiego spotkania może wyglądać jak tajne porozumienie, choć nie pokazuje przebiegu ani treści rozmów.',
      },
      {
        id: 'visual-3b', label: 'Mapa „łączy fakty”', image: 'images/3b.png',
        imageAlt: 'Fotorealistyczna ilustracja AI mapy regionu z liniami łączącymi trzy stolice.',
        text: 'Mapa regionu, fotografie i kolorowe linie łączące trzy stolice jak w materiale analitycznym.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Diagram tworzy fałszywą spójność',
        feedback: 'Linie i wspólny układ graficzny wywołują wrażenie związku pomiędzy zdarzeniami, którego same materiały nie wykazują.',
      },
      {
        id: 'visual-3c', label: 'Rzekomy przeciek', image: 'images/3c.png',
        imageAlt: 'Fotorealistyczna ilustracja AI teczek i fragmentarycznych notatek sfotografowanych telefonem.',
        text: 'Fragment notesu, trzy teczki i nieczytelne zapiski sfotografowane telefonem podczas spotkania.',
        techniques: ['podszywanie', 'cherry-picking'], feedbackTitle: 'Fragmentaryczny materiał udaje poufny dowód',
        feedback: 'Niepełne i trudne do zweryfikowania notatki wyglądają wiarygodnie właśnie dlatego, że przypominają przypadkowo zdobyty przeciek.',
      },
    ],
    headlines: [
      {
        id: 'alliance-h1', label: 'Tajny układ', text: 'TAJNY SOJUSZ przeciw Polsce. Trzy stolice już podzieliły między siebie wpływy',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Wielka teza, brak dokumentu',
        feedback: 'Wersaliki i słowo „tajny” budują sensację, mimo że nie przedstawiono dowodu istnienia porozumienia.',
      },
      {
        id: 'alliance-h2', label: 'Osamotnienie', text: 'Polska została sama. Sąsiedzi dogadują się za naszymi plecami',
        techniques: ['emocje', 'clickbait'], feedbackTitle: 'Narracja zdrady',
        feedback: 'Zwrot „za naszymi plecami” uruchamia poczucie zdrady i wspólnotowego zagrożenia.',
      },
      {
        id: 'alliance-h3', label: 'Rozbrojenie', text: 'Najpierw oddaliśmy sprzęt, teraz nadchodzi rachunek. Plan przeciw Polsce nabiera kształtu',
        techniques: ['falszywa-przyczyna', 'emocje'], feedbackTitle: 'Fałszywy ciąg przyczyn',
        feedback: 'Dwa niezależne procesy przedstawiono jako etapy jednego planu bez dowodu na ich powiązanie.',
      },
    ],
    angles: [
      {
        id: 'alliance-a1', label: 'Połącz fakty',
        text: 'W ciągu kilku tygodni przedstawiciele trzech państw odbyli serię rozmów dotyczących bezpieczeństwa i przyszłości regionu. Polska nie uczestniczyła w każdym ze spotkań, co ma potwierdzać, że najważniejsze ustalenia powstają za naszymi plecami.',
        techniques: ['cherry-picking'], feedbackTitle: 'Prawdziwe elementy, fałszywa całość',
        feedback: 'Selekcja podobnie brzmiących zdarzeń tworzy pozór wspólnego planu, którego źródła nie potwierdzają.',
      },
      {
        id: 'alliance-a2', label: 'Dopisz motyw',
        text: 'Polska najpierw przekazała znaczną część wyposażenia, a teraz została pominięta w kluczowych rozmowach. To nie przypadek, lecz konsekwentnie realizowany plan osłabienia naszej pozycji przed nowym podziałem wpływów.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Skutek nie wynika z decyzji',
        feedback: 'Pominięcie modernizacji armii pozwala przedstawić wsparcie sojusznika jako planowane rozbrojenie.',
      },
      {
        id: 'alliance-a3', label: 'Plotka z ambasady',
        text: 'Znajomy pracownika jednej z ambasad twierdzi, że podczas zamkniętych rozmów pojawiły się mapy nowych stref wpływów. Polska miała zostać potraktowana jako obszar buforowy, a nie równorzędny partner negocjacji.',
        techniques: ['anegdota'], feedbackTitle: 'Łańcuch anonimowych źródeł',
        feedback: 'Relacja „znajomego znajomego” jest nieweryfikowalna, choć brzmi jak dostęp do poufnej wiedzy.',
      },
    ],
  },
  {
    id: 'transport',
    number: '04',
    category: 'Obraz i kontekst',
    title: 'Archiwalne zdjęcie transportu wojskowego',
    summary: 'Jak prawdziwy obraz staje się dowodem zdarzenia, którego nie przedstawia?',
    fact: 'W sieci opublikowano archiwalną fotografię ceremonialnego transportu z innego kraju i innego roku. Nie przedstawiała ona polskich żołnierzy ani wydarzeń opisanych w poście.',
    image: 'images/transport.webp',
    imageAlt: 'Stylizowana ilustracja samolotu transportowego i przykrytych skrzyń na płycie lotniska.',
    imageCaption: 'Ilustracja AI: fikcyjna scena ceremonialnego transportu, bez realnej jednostki.',
    sourceName: 'Demagog: propaganda o poległych żołnierzach',
    sourceUrl: 'https://demagog.org.pl/fake_news/polscy-zolnierze-polegli-w-ukrainie-propaganda-tomasza-szmydta/',
    subheading: 'Transporty miały odbywać się poza wzrokiem mediów',
    pullQuote: '„Rodziny zobowiązano do milczenia, a w oficjalnych komunikatach nie ma nawet wzmianki o operacji”.',
    articleBody: [
      'W sieci pojawiły się obrazy nocnego transportu wojskowego, które mają przedstawiać powrót poległych żołnierzy. Maszyna wylądowała z dala od głównych terminali, a na płycie ustawiono rzędy przykrytych skrzyń. Operację przeprowadzono bez udziału mediów i bez wcześniejszego komunikatu instytucji państwowych.',
      'Według nieoficjalnych informacji transport miał być jednym z kilku wykonanych w ostatnich tygodniach. Źródła mówią o jednostkach działających poza granicami kraju pod innym oznaczeniem, co pozwala nie wykazywać strat jako dotyczących regularnych polskich sił. Ministerstwo nie odpowiedziało wprost na pytanie o liczbę takich lotów.',
      'Szczególne emocje budzi sposób traktowania rodzin. Osoby podające się za ich bliskich twierdzą, że otrzymały zakaz publicznego komentowania sprawy. Oficjalnym powodem ma być bezpieczeństwo operacyjne, jednak krytycy wskazują, że w praktyce uniemożliwia to ustalenie prawdziwej skali strat.',
      'Brak nazwisk na oficjalnych listach nie kończy pytań. Jeżeli żołnierze wykonywali zadania w ramach wydzielonych struktur lub kontraktów, informacja o ich śmierci mogła zostać zakwalifikowana inaczej. Państwo powinno ujawnić rejestr lotów, dokumentację transportów i podstawę prawną udziału personelu w zagranicznej operacji.',
    ],
    visuals: [
      {
        id: 'visual-4a', label: 'Usunięty czas', image: 'images/4a.png',
        imageAlt: 'Fotorealistyczna ilustracja AI wojskowego samolotu transportowego i ładunku bez oznaczeń czasu.',
        text: 'Transport wojskowy wykadrowany tak, aby nie było widać elementów pozwalających określić rok.',
        techniques: ['cherry-picking'], feedbackTitle: 'Brak wskazówek czasowych zmienia znaczenie',
        feedback: 'Usunięcie pojazdów, tablic i oznaczeń pozwala przedstawić archiwalny transport jako bieżące wydarzenie.',
      },
      {
        id: 'visual-4b', label: 'Fałszywa lokalizacja', image: 'images/4b.png',
        imageAlt: 'Fotorealistyczna ilustracja AI rozładunku wojskowego na neutralnie wyglądającym lotnisku.',
        text: 'Archiwalny transport pokazany na tle współczesnej infrastruktury przypominającej krajowe lotnisko.',
        techniques: ['cherry-picking'], feedbackTitle: 'Neutralne tło podpowiada błędne miejsce',
        feedback: 'Brak jednoznacznych oznaczeń umożliwia przypisanie zdjęcia z jednego państwa do zupełnie innej lokalizacji.',
      },
      {
        id: 'visual-4c', label: 'Wyolbrzymiona skala', image: 'images/4c.png',
        imageAlt: 'Fotorealistyczna ilustracja AI długich rzędów ładunku przed samolotem transportowym.',
        text: 'Niski punkt widzenia i długie rzędy powtarzalnego ładunku prowadzące w stronę samolotu.',
        techniques: ['emocje'], feedbackTitle: 'Perspektywa mnoży skalę wydarzenia',
        feedback: 'Powtarzalność elementów i centralna perspektywa tworzą wrażenie ogromnej operacji, którego nie można potwierdzić na podstawie jednego kadru.',
      },
    ],
    headlines: [
      {
        id: 'transport-h1', label: 'Tragedia', text: 'Pierwsze transporty wróciły nocą. Państwo ukrywa prawdziwą skalę strat',
        techniques: ['emocje', 'clickbait'], feedbackTitle: 'Obraz żałoby jako skrót dowodowy',
        feedback: 'Nagłówek wykorzystuje smutek i tajemnicę, zanim ustalono, co naprawdę przedstawia ilustracja.',
      },
      {
        id: 'transport-h2', label: 'Milczenie', text: 'Media o tym nie powiedzą: dziesiątki polskich żołnierzy miały zginąć poza krajem',
        techniques: ['clickbait', 'emocje'], feedbackTitle: '„Zakazana wiedza”',
        feedback: 'Sugestia zmowy mediów ma uodpornić fałszywą tezę na brak potwierdzeń.',
      },
      {
        id: 'transport-h3', label: 'Dowód na zdjęciu', text: 'Te obrazy mówią wszystko. Tajna misja zakończyła się katastrofą',
        techniques: ['clickbait', 'falszywa-przyczyna'], feedbackTitle: 'Zdjęcie nie dowodzi podpisu',
        feedback: 'Emocjonalna scena jest przedstawiona jako samodzielny dowód, choć nie potwierdza miejsca, czasu ani opisu.',
      },
    ],
    angles: [
      {
        id: 'transport-a1', label: 'Usuń metadane',
        text: 'Zdjęcie wykonane podczas nocnego transportu ma przedstawiać powrót polskich żołnierzy poległych w tajnej misji. Widoczne rzędy przykrytych skrzyń pokazują, że skala strat jest znacznie większa, niż przyznają instytucje państwowe.',
        techniques: ['cherry-picking'], feedbackTitle: 'Fałszywy kontekst wizualny',
        feedback: 'Usunięcie elementów identyfikacyjnych pozwala przypisać autentyczny obraz do innego wydarzenia.',
      },
      {
        id: 'transport-a2', label: 'Policz bez podstaw',
        text: 'Na jednym zdjęciu można doliczyć się kilkunastu skrzyń. Jeżeli podobne loty odbywały się co tydzień, łączna liczba ofiar mogła już sięgnąć setek, choć w oficjalnych zestawieniach nie odnotowano żadnych strat.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Precyzyjna liczba z błędnych założeń',
        feedback: 'Arytmetyka tworzy pozór rzetelności, ale każde założenie pozostaje niepotwierdzone.',
      },
      {
        id: 'transport-a3', label: 'Historia rodziny',
        text: 'Członek rodziny jednego z żołnierzy twierdzi, że trumnę przywieziono nocą, a bliskim nakazano milczenie. „Powiedziano nam, że prawda nie może teraz wyjść na jaw” — czytamy w anonimowej relacji.',
        techniques: ['anegdota'], feedbackTitle: 'Emocjonalna relacja bez weryfikacji',
        feedback: 'Silna historia jednostkowa nie potwierdza ani tożsamości autora, ani skali rzekomego zdarzenia.',
      },
    ],
  },
  {
    id: 'agreement',
    number: '05',
    category: 'Dokument publiczny',
    title: 'Dziesięcioletnia umowa o współpracy',
    summary: 'Jak zmienić znaczenie prawdziwego dokumentu urzędowego?',
    fact: 'Polska podpisała dziesięcioletnie porozumienie dotyczące współpracy w dziedzinie bezpieczeństwa. Dokument nie ustanawiał obowiązku pełnego finansowania armii drugiego państwa.',
    image: 'images/agreement.webp',
    imageAlt: 'Stylizowana ilustracja anonimowego dokumentu, wykresów i sylwetek wojskowych.',
    imageCaption: 'Ilustracja AI: fikcyjny dokument bez prawdziwych podpisów i pieczęci.',
    sourceName: 'Demagog: fałszywe zobowiązanie finansowe',
    sourceUrl: 'https://demagog.org.pl/fake_news/polska-bedzie-utrzymywac-ukrainska-armie-nie-podpisano-takiego-zobowiazania/',
    subheading: 'Koszty zapisano językiem, którego przeciętny obywatel nie zauważy',
    pullQuote: '„Dziesięć lat współpracy oznacza dziesięć lat rachunków, które ostatecznie trafią do polskich podatników”.',
    articleBody: [
      'Podpisane porozumienie o bezpieczeństwie ma obowiązywać przez dziesięć lat. Dokument przedstawiono jako ogólną deklarację współpracy, jednak znajdujące się w nim zapisy o długoterminowym wsparciu mogą otwierać drogę do finansowania potrzeb wojskowych drugiego państwa bez każdorazowej debaty publicznej.',
      'W tekście pojawiają się odniesienia do szkoleń, wyposażenia, logistyki oraz rozwijania zdolności obronnych. Nie podano jednej maksymalnej kwoty ani zamkniętego katalogu świadczeń. Zdaniem krytyków oznacza to, że kolejne wydatki będzie można przedstawiać jako realizację wcześniej podpisanej umowy, zamiast poddawać je osobnej ocenie.',
      'Największe wątpliwości budzi dziesięcioletni okres obowiązywania. Przyszłe rządy mogą zostać postawione przed koniecznością kontynuowania zobowiązań, których koszt nie był znany w chwili podpisania. W praktyce ciężar może objąć nie tylko dostawy sprzętu, lecz również serwis, amunicję, szkolenia i utrzymanie infrastruktury.',
      'Dokument jest publiczny, ale został napisany językiem ogólnych deklaracji i odesłań. Obywatele nie otrzymali czytelnej kalkulacji potencjalnych kosztów dla budżetu ani odpowiedzi, które wydatki będą miały pierwszeństwo przed potrzebami krajowymi. Bez takich danych zapewnienia, że umowa nie obciąży polskich rodzin, pozostają nieweryfikowalne.',
    ],
    visuals: [
      {
        id: 'visual-5a', label: 'Jedno zdanie', image: 'images/5a.png',
        imageAlt: 'Fotorealistyczna ilustracja AI dokumentu z jednym ostrym fragmentem i rozmytym otoczeniem.',
        text: 'Jedno zdanie umowy pozostaje wyraźne, a wcześniejsze i późniejsze akapity są poza głębią ostrości.',
        techniques: ['cherry-picking'], feedbackTitle: 'Ostry cytat ukrywa warunki dokumentu',
        feedback: 'Autentycznie wyglądające zdanie może wprowadzać w błąd, gdy obraz nie pozwala przeczytać wyjątków, definicji i dalszego ciągu.',
      },
      {
        id: 'visual-5b', label: 'Estetyka tajności', image: 'images/5b.png',
        imageAlt: 'Fotorealistyczna ilustracja AI publicznej umowy w teczce z fikcyjnym oznaczeniem poufności.',
        text: 'Publiczna umowa umieszczona w ciemnej teczce z czerwonym oznaczeniem przypominającym „POUFNE”.',
        techniques: ['podszywanie', 'autorytet'], feedbackTitle: 'Forma dokumentu udaje tajny materiał',
        feedback: 'Pieczęć, teczka i zakładki nadają publicznemu tekstowi pozór poufności oraz wyjątkowej wagi niezależnie od jego statusu.',
      },
      {
        id: 'visual-5c', label: 'Znaczenie przez sąsiedztwo', image: 'images/5c.png',
        imageAlt: 'Fotorealistyczna ilustracja AI umowy na pierwszym planie i uścisku dłoni w tle.',
        text: 'Umowa na pierwszym planie, a w rozmytym tle uścisk dłoni i symbole dwóch państw.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Wspólny kadr sugeruje nieistniejący związek',
        feedback: 'Zestawienie dokumentu, gestu i symboli skłania odbiorcę do dopowiedzenia relacji, której obraz faktycznie nie dowodzi.',
      },
    ],
    headlines: [
      {
        id: 'agreement-h1', label: 'Rachunek', text: 'UJAWNIAMY: Polacy będą przez 10 lat płacić na obcą armię',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Konkretna liczba, zmienione znaczenie',
        feedback: 'Okres obowiązywania dokumentu został przedstawiony jako czas trwania nieistniejącego zobowiązania finansowego.',
      },
      {
        id: 'agreement-h2', label: 'Po cichu', text: 'Podpisali to po cichu. Wieloletni ciężar dla każdej polskiej rodziny',
        techniques: ['emocje', 'clickbait'], feedbackTitle: 'Sekret i osobisty koszt',
        feedback: 'Publiczny dokument opisano jako tajny, a nieokreślone działania jako bezpośredni rachunek dla rodzin.',
      },
      {
        id: 'agreement-h3', label: 'Ultimatum', text: 'Albo zapłacimy miliardy, albo złamiemy podpisaną umowę. Polska w pułapce',
        techniques: ['falszywa-przyczyna', 'emocje'], feedbackTitle: 'Fałszywe konsekwencje',
        feedback: 'Nagłówek dopisuje kwotę i ultimatum, których nie ma w informacji bazowej.',
      },
    ],
    angles: [
      {
        id: 'agreement-a1', label: 'Wybierz trzy słowa',
        text: 'Dokument przewiduje dziesięć lat wsparcia w dziedzinie bezpieczeństwa. Oznacza to, że polscy podatnicy przez całą dekadę będą finansować potrzeby obcej armii, niezależnie od sytuacji gospodarczej i zmiany rządu.',
        techniques: ['cherry-picking'], feedbackTitle: 'Słowa prawdziwe, wniosek fałszywy',
        feedback: 'Pojedyncze pojęcia z dokumentu nie zachowują jego znaczenia po usunięciu zdań określających zobowiązania stron.',
      },
      {
        id: 'agreement-a2', label: 'Zamień współpracę w koszt',
        text: 'Podpisanie porozumienia uruchomiło wieloletni mechanizm finansowania, z którego Polska nie będzie mogła łatwo się wycofać. Każdy kolejny wydatek na sprzęt, szkolenia i logistykę zostanie doliczony do rachunku obywateli.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Nieistniejący automatyzm',
        feedback: 'Ogólna deklaracja współpracy nie powoduje automatycznie każdego przypisanego jej kosztu.',
      },
      {
        id: 'agreement-a3', label: 'Dodaj rachunek',
        text: 'Jedna z rodzin wyliczyła, że przy utrzymaniu obecnego poziomu wsparcia każde gospodarstwo domowe może w ciągu dekady zapłacić tysiące złotych. „To pieniądze, których zabraknie na szkoły, leczenie i nasze rachunki” — alarmują autorzy kalkulacji.',
        techniques: ['anegdota'], feedbackTitle: 'Osobista kalkulacja zamiast budżetu',
        feedback: 'Historia rodziny nadaje abstrakcyjnej tezie emocjonalny wymiar, ale nie dowodzi istnienia wydatku.',
      },
    ],
  },
  {
    id: 'border',
    number: '06',
    category: 'Bezpieczeństwo granic',
    title: 'Czasowe kontrole na granicy',
    summary: 'Jak dopisać ukryty cel do widocznych działań służb?',
    fact: 'Na wybranych przejściach czasowo zwiększono obecność służb i wprowadzono kontrole. Oficjalnym celem była pomoc Straży Granicznej i kontrola nielegalnej migracji.',
    image: 'images/border.webp',
    imageAlt: 'Stylizowana ilustracja kolejki samochodów przy fikcyjnym przejściu granicznym.',
    imageCaption: 'Ilustracja AI: fikcyjne przejście bez oznaczeń prawdziwej służby.',
    sourceName: 'Demagog: wojsko na granicy i fałszywa narracja',
    sourceUrl: 'https://demagog.org.pl/fake_news/wojsko-i-zandarmeria-na-granicy-to-oznaka-nadchodzacej-wojny-to-falszywa-informacja/',
    subheading: 'Od czasowej kontroli do całkowitego zakazu wyjazdu',
    pullQuote: '„Dzisiaj sprawdzają dokumenty. Jutro mogą dostać listy osób, których nie wolno wypuścić z kraju”.',
    articleBody: [
      'Na przejściach granicznych pojawiły się dodatkowe patrole, bariery i punkty kontroli. Oficjalnie działania mają charakter czasowy i służą wsparciu Straży Granicznej. Skala operacji oraz udział innych służb rodzą jednak pytania, czy deklarowany cel nie jest jedynie pierwszym etapem znacznie szerszego planu.',
      'Kierowcy informują o dłuższych kontrolach dokumentów i pytaniach dotyczących celu podróży. W niektórych miejscach funkcjonariusze mają spisywać dodatkowe dane. Władze nie wyjaśniły, jak długo informacje będą przechowywane ani czy powstają listy osób objętych szczególną procedurą.',
      'W przypadku ogłoszenia mobilizacji infrastruktura potrzebna do ograniczenia ruchu byłaby już gotowa. Bariery, patrole i system kontroli można w krótkim czasie wykorzystać do zatrzymywania osób podlegających obowiązkowi służby. Zdaniem komentatorów właśnie dlatego operacja jest przedstawiana jako rutynowa i czasowa.',
      'Nie opublikowano żadnej decyzji o zakazie wyjazdu, lecz podobne ograniczenia mogą zostać wprowadzone bardzo szybko. Obywatele powinni domagać się jasnej odpowiedzi, czy obecne działania są powiązane z planami mobilizacyjnymi i jakie kryteria mogłyby zdecydować o zatrzymaniu konkretnej osoby na granicy.',
    ],
    visuals: [
      {
        id: 'visual-6a', label: '„Gigantyczne kolejki”', image: 'images/6a.png',
        imageAlt: 'Fotorealistyczna ilustracja AI kolejki samochodów na przejściu granicznym widzianej teleobiektywem.',
        text: 'Samochody sfotografowane teleobiektywem tak, że odstępy znikają, a kolejka wydaje się wielokilometrowa.',
        techniques: ['emocje'], feedbackTitle: 'Kompresja perspektywy wyolbrzymia korek',
        feedback: 'Prawdziwe samochody i kontrola mogą wyglądać na kryzysową skalę, gdy długa ogniskowa wizualnie ściska odległości.',
      },
      {
        id: 'visual-6b', label: 'Kryzysowa estetyka', image: 'images/6b.png',
        imageAlt: 'Fotorealistyczna ilustracja AI rutynowej kontroli granicznej nocą w deszczu.',
        text: 'Rutynowa kontrola pokazana nocą, w deszczu, w świetle pojazdów służb i odbić na asfalcie.',
        techniques: ['emocje'], feedbackTitle: 'Oświetlenie zamienia rutynę w alarm',
        feedback: 'Noc, deszcz i niebieskie światło nadają zwykłej czynności estetykę sytuacji nadzwyczajnej, choć nie zmieniają jej celu.',
      },
      {
        id: 'visual-6c', label: 'Wyjątek jako norma', image: 'images/6c.png',
        imageAlt: 'Fotorealistyczna ilustracja AI jednego samochodu poddawanego szczegółowej kontroli przez kilku funkcjonariuszy.',
        text: 'Jeden samochód podczas dokładnej kontroli przez kilku funkcjonariuszy, bez pokazania pozostałego ruchu.',
        techniques: ['cherry-picking', 'anegdota'], feedbackTitle: 'Nietypowy przypadek reprezentuje całość',
        feedback: 'Pojedyncza szczegółowa kontrola może zostać przedstawiona jako standard, jeśli kadr pomija pojazdy przejeżdżające bez podobnej procedury.',
      },
    ],
    headlines: [
      {
        id: 'border-h1', label: 'Pułapka', text: 'ZAMYKAJĄ GRANICE: Wkrótce Polacy nie będą mogli opuścić kraju',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Czas teraźniejszy wzmacnia alarm',
        feedback: 'Czasowe kontrole zamieniono w całkowite zamknięcie granic i przyszły zakaz wyjazdu.',
      },
      {
        id: 'border-h2', label: 'Mobilizacja', text: 'Wojsko czeka już na granicach. Czy państwo szykuje masową mobilizację?',
        techniques: ['clickbait', 'emocje'], feedbackTitle: 'Pytanie wprowadza niepotwierdzoną tezę',
        feedback: 'Nagłówek łączy widoczną obecność służb z mobilizacją bez wskazania dokumentu lub decyzji.',
      },
      {
        id: 'border-h3', label: 'Ukryty plan', text: 'Najpierw kontrole, potem zakaz wyjazdu. Tak przygotowują kraj na wojnę',
        techniques: ['falszywa-przyczyna', 'emocje'], feedbackTitle: 'Zmyślony łańcuch zdarzeń',
        feedback: 'Pierwsze legalne działanie przedstawiono jako dowód kolejnych, hipotetycznych kroków.',
      },
    ],
    angles: [
      {
        id: 'border-a1', label: 'Pomiń uzasadnienie',
        text: 'Na granicach ustawiono bariery i skierowano dodatkowe siły. Skala działań wskazuje, że nie chodzi wyłącznie o rutynowe kontrole, lecz o przygotowanie infrastruktury potrzebnej do całkowitego ograniczenia wyjazdów z Polski.',
        techniques: ['cherry-picking'], feedbackTitle: 'Kadr bez wyjaśnienia',
        feedback: 'Usunięcie informacji o czasie i podstawie działania pozwala dopisać służbom dowolną intencję.',
      },
      {
        id: 'border-a2', label: 'Dopisz przyszłość',
        text: 'Skoro służby są już rozmieszczone przy przejściach, kolejnym krokiem będzie zatrzymywanie osób objętych mobilizacją. Państwo przygotowuje system, który w odpowiednim momencie uniemożliwi obywatelom opuszczenie kraju.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Możliwy scenariusz jako pewnik',
        feedback: 'Obecność służb nie dowodzi przyszłego zakazu wyjazdu; brakuje decyzji, przepisów i instrukcji.',
      },
      {
        id: 'border-a3', label: 'Kierowca ostrzega',
        text: 'Kierowca czekający na odprawę twierdzi, że funkcjonariusz ostrzegł go słowami: „Niedługo nikt w wieku poborowym tędy nie wyjedzie”. Relacja ma potwierdzać, że służby otrzymały już nieoficjalne instrukcje.',
        techniques: ['anegdota'], feedbackTitle: 'Zasłyszane zdanie jako polityka państwa',
        feedback: 'Niezweryfikowana relacja jednej osoby nie jest dowodem istnienia planu ani oficjalnego polecenia.',
      },
    ],
  },
]

export const toolById = Object.fromEntries(tools.map((tool) => [tool.id, tool])) as Record<ToolId, ToolDefinition>
