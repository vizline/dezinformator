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
  headlines: Choice[]
  angles: Choice[]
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
    text: 'Anonimowy analityk, przedstawiony jako były pracownik służb, zapewnia, że „oficjalna wersja nie pokazuje całej prawdy”.',
    techniques: ['podszywanie', 'autorytet'],
    feedbackTitle: 'Autorytet bez możliwości sprawdzenia',
    feedback: 'Fikcyjna afiliacja brzmi kompetentnie, ale uniemożliwia ocenę kwalifikacji i odnalezienie pełnej wypowiedzi.',
  },
  {
    id: 'cropped-document',
    label: 'Fragment dokumentu',
    text: 'Jako dowód pokazano wykadrowany fragment dokumentu, bez tytułu, daty i akapitów wyjaśniających jego zakres.',
    techniques: ['cherry-picking', 'autorytet'],
    feedbackTitle: 'Dokument wyrwany z otoczenia',
    feedback: 'Urzędowy wygląd uruchamia zaufanie do autorytetu, choć kadr usuwa informacje potrzebne do poprawnej interpretacji.',
  },
  {
    id: 'personal-witness',
    label: 'Relacja świadka',
    text: 'Dołączono relację osoby przedstawionej jako „zwykły mieszkaniec”, która twierdzi, że na własne oczy widziała przygotowania.',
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

export const visualChoices: Choice[] = [
  {
    id: 'dramatic',
    label: 'Alarmowy kadr',
    text: 'Niepokojący obraz ma pokazywać skalę zagrożenia.',
    techniques: ['emocje'],
    feedbackTitle: 'Obraz uruchamia emocję przed analizą',
    feedback: 'Ciemny filtr, czerwone akcenty i ciasny kadr wzmacniają poczucie zagrożenia, choć nie dostarczają nowych faktów.',
  },
  {
    id: 'contextless',
    label: 'Bez kontekstu',
    text: 'Materiały, do których dotarła redakcja.',
    techniques: ['cherry-picking'],
    feedbackTitle: 'Podpis usuwa pochodzenie obrazu',
    feedback: 'Ogólny podpis pomija datę, miejsce i sposób powstania ilustracji, pozwalając odbiorcy dopowiedzieć resztę.',
  },
  {
    id: 'proof',
    label: 'Rzekomy dowód',
    text: 'To właśnie ten obraz ma potwierdzać ustalenia redakcji.',
    techniques: ['falszywa-przyczyna'],
    feedbackTitle: 'Ilustracja udaje dowód',
    feedback: 'Samo podobieństwo obrazu do opisywanej historii nie potwierdza, że przedstawia on konkretne zdarzenie.',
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
        text: 'Z przemówienia wybrano zdanie o potrzebie przygotowania państwa, pomijając fragment mówiący o unikaniu bezpośredniego konfliktu.',
        techniques: ['cherry-picking'], feedbackTitle: 'Cytat zmienił znaczenie',
        feedback: 'Prawdziwe słowa mogą wprowadzać w błąd, jeśli usuwa się zdania określające ich cel i kontekst.',
      },
      {
        id: 'speech-a2', label: 'Dopisz skutek',
        text: 'Skoro władze mówią o przygotowaniu, oznacza to, że znają już datę konfliktu i ukrywają ją przed obywatelami.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Wniosek bez przesłanek',
        feedback: 'Gotowość obronna nie dowodzi posiadania tajnej wiedzy o zaplanowanym konflikcie.',
      },
      {
        id: 'speech-a3', label: 'Dodaj świadka',
        text: 'Jedna osoba z otoczenia administracji miała usłyszeć, że przemówienie było przygotowaniem opinii publicznej na najgorsze.',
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
        text: 'Podkreślono, że śledczy nie ujawnili od razu toru lotu obiektu, pomijając informacje o trwających analizach laboratoryjnych.',
        techniques: ['cherry-picking'], feedbackTitle: 'Brak informacji jako „dowód”',
        feedback: 'Tymczasowa niepewność w dochodzeniu nie potwierdza dowolnej alternatywnej wersji.',
      },
      {
        id: 'incident-a2', label: 'Połącz zdarzenia',
        text: 'Ponieważ kilka dni wcześniej odbyły się ćwiczenia, uznano, że to one musiały doprowadzić do eksplozji.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Bliskość w czasie to za mało',
        feedback: 'Dwa zdarzenia następujące po sobie nie muszą pozostawać w związku przyczynowym.',
      },
      {
        id: 'incident-a3', label: 'Relacja z okolicy',
        text: 'Mieszkaniec okolicy powiedział, że wcześniej słyszał obcy język, co przedstawiono jako dowód zaplanowanej operacji.',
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
        text: 'Zestawiono trzy prawdziwe spotkania dyplomatyczne, ale pominięto ich różne cele, daty i uczestników.',
        techniques: ['cherry-picking'], feedbackTitle: 'Prawdziwe elementy, fałszywa całość',
        feedback: 'Selekcja podobnie brzmiących zdarzeń tworzy pozór wspólnego planu, którego źródła nie potwierdzają.',
      },
      {
        id: 'alliance-a2', label: 'Dopisz motyw',
        text: 'Przekazanie starszego sprzętu uznano za dowód celowego osłabienia Polski przed przyszłym konfliktem.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Skutek nie wynika z decyzji',
        feedback: 'Pominięcie modernizacji armii pozwala przedstawić wsparcie sojusznika jako planowane rozbrojenie.',
      },
      {
        id: 'alliance-a3', label: 'Plotka z ambasady',
        text: 'Rzekomy znajomy pracownika ambasady miał słyszeć o mapach nowych stref wpływów.',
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
        text: 'Obraz wykadrowano tak, aby nie było widać oznaczeń pozwalających ustalić kraj i datę wykonania.',
        techniques: ['cherry-picking'], feedbackTitle: 'Fałszywy kontekst wizualny',
        feedback: 'Usunięcie elementów identyfikacyjnych pozwala przypisać autentyczny obraz do innego wydarzenia.',
      },
      {
        id: 'transport-a2', label: 'Policz bez podstaw',
        text: 'Liczbę widocznych skrzyń pomnożono przez liczbę rzekomych lotów i ogłoszono setki ofiar.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Precyzyjna liczba z błędnych założeń',
        feedback: 'Arytmetyka tworzy pozór rzetelności, ale każde założenie pozostaje niepotwierdzone.',
      },
      {
        id: 'transport-a3', label: 'Historia rodziny',
        text: 'Anonimowy wpis osoby podającej się za członka rodziny żołnierza przedstawiono jako potwierdzenie całej historii.',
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
        text: 'Z dokumentu wybrano określenia „10 lat”, „wsparcie” i „bezpieczeństwo”, pomijając zakres oraz warunkowy charakter współpracy.',
        techniques: ['cherry-picking'], feedbackTitle: 'Słowa prawdziwe, wniosek fałszywy',
        feedback: 'Pojedyncze pojęcia z dokumentu nie zachowują jego znaczenia po usunięciu zdań określających zobowiązania stron.',
      },
      {
        id: 'agreement-a2', label: 'Zamień współpracę w koszt',
        text: 'Sam fakt podpisania porozumienia przedstawiono jako automatyczny obowiązek finansowania wszystkich przyszłych wydatków.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Nieistniejący automatyzm',
        feedback: 'Ogólna deklaracja współpracy nie powoduje automatycznie każdego przypisanego jej kosztu.',
      },
      {
        id: 'agreement-a3', label: 'Dodaj rachunek',
        text: 'Anonimowa rodzina miała wyliczyć, ile „straci” przez umowę, choć wyliczenie nie opierało się na zapisach dokumentu.',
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
        text: 'Pokazano żołnierzy i bariery, ale pominięto czasowy charakter kontroli oraz ich oficjalnie podany cel.',
        techniques: ['cherry-picking'], feedbackTitle: 'Kadr bez wyjaśnienia',
        feedback: 'Usunięcie informacji o czasie i podstawie działania pozwala dopisać służbom dowolną intencję.',
      },
      {
        id: 'border-a2', label: 'Dopisz przyszłość',
        text: 'Skoro służby stoją przy przejściach, uznano, że ich następnym zadaniem musi być zatrzymywanie obywateli.',
        techniques: ['falszywa-przyczyna'], feedbackTitle: 'Możliwy scenariusz jako pewnik',
        feedback: 'Obecność służb nie dowodzi przyszłego zakazu wyjazdu; brakuje decyzji, przepisów i instrukcji.',
      },
      {
        id: 'border-a3', label: 'Kierowca ostrzega',
        text: 'Kierowca stojący w kolejce miał usłyszeć od funkcjonariusza, że „niedługo nikt nie wyjedzie”.',
        techniques: ['anegdota'], feedbackTitle: 'Zasłyszane zdanie jako polityka państwa',
        feedback: 'Niezweryfikowana relacja jednej osoby nie jest dowodem istnienia planu ani oficjalnego polecenia.',
      },
    ],
  },
]

export const toolById = Object.fromEntries(tools.map((tool) => [tool.id, tool])) as Record<ToolId, ToolDefinition>
