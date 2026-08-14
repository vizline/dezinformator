import type { ToolId, ToolKind } from './data'

export type KnowledgeEntry = {
  id: ToolId
  definition: string
  example: string
}

export type MatchingExample = {
  id: string
  correctId: ToolId
  text: string
}

export const knowledgeEntries: Record<ToolKind, KnowledgeEntry[]> = {
  dezinformacja: [
    {
      id: 'clickbait',
      definition: 'Sensacyjny lub niedopowiedziany nagłówek, który wywołuje silną ciekawość i obiecuje przełomową informację. Treść zwykle nie potwierdza skali obietnicy, ale sam tytuł ma skłonić do kliknięcia i udostępnienia.',
      example: '„PILNE! Minister właśnie zdradził tajny plan. Punkt trzeci zmieni życie każdego Polaka!”',
    },
    {
      id: 'emocje',
      definition: 'Słowa i obrazy celowo uruchamiają strach, gniew, oburzenie albo poczucie zagrożenia. Silna reakcja emocjonalna ma ograniczyć spokojną ocenę dowodów i przyspieszyć decyzję odbiorcy.',
      example: '„To zdrada! Jeśli dziś nie zareagujemy, jutro nasze rodziny nie będą już bezpieczne.”',
    },
    {
      id: 'podszywanie',
      definition: 'Fałszywy autor, konto, portal lub dokument naśladuje wiarygodne źródło. Podobna nazwa, logo albo zmyślona afiliacja mają pożyczyć przekazowi zaufanie prawdziwej instytucji lub eksperta.',
      example: 'Profil „Rządowe Centrum Bezpieczeństwa 24” publikuje grafikę łudząco podobną do komunikatu RCB, ale prowadzi do nieznanej strony.',
    },
    {
      id: 'cherry-picking',
      definition: 'Autor wybiera tylko te fakty, liczby, cytaty lub kadry, które wspierają jego tezę, a pomija informacje zmieniające ich znaczenie. Pokazane elementy mogą być prawdziwe, lecz całość prowadzi do fałszywego wniosku.',
      example: 'Z długiego przemówienia o unikaniu wojny pokazano wyłącznie zdanie „musimy być gotowi na każdy scenariusz”.',
    },
    {
      id: 'falszywa-przyczyna',
      definition: 'Następstwo czasowe albo współwystępowanie dwóch zdarzeń zostaje przedstawione jako dowód, że jedno spowodowało drugie. Brakuje jednak danych pokazujących rzeczywisty mechanizm przyczynowy.',
      example: '„Po rozpoczęciu ćwiczeń wojskowych wzrosły ceny paliwa, więc manewry są prawdziwą przyczyną podwyżek.”',
    },
    {
      id: 'anegdota',
      definition: 'Pojedyncza relacja, osobiste doświadczenie lub wyjątkowy przypadek zastępują reprezentatywne dane. Historia brzmi konkretnie i wiarygodnie, ale nie pozwala ocenić skali ani typowości zjawiska.',
      example: '„Mój sąsiad widział nocą wojskowe ciężarówki, więc ewakuacja miasta na pewno już się rozpoczęła.”',
    },
  ],
  wpływ: [
    {
      id: 'wzajemnosc',
      definition: 'Po otrzymaniu przysługi, informacji lub prezentu odczuwamy presję, by się odwdzięczyć. Manipulujący nadawca może przedstawiać fake news jako ekskluzywną przysługę, za którą oczekuje reakcji lub udostępnienia.',
      example: '„Daliśmy Ci bezpłatny dostęp do dokumentu, który chcieli ukryć. Odwdzięcz się i prześlij go pięciu osobom.”',
    },
    {
      id: 'konsekwencja',
      definition: 'Ludzie chcą zachowywać się zgodnie z wcześniejszymi deklaracjami, wartościami i obrazem samych siebie. Przekaz wiąże więc oczekiwaną reakcję z tożsamością odbiorcy, zamiast przedstawiać dowody.',
      example: '„Jeśli naprawdę jesteś odpowiedzialnym patriotą, nie możesz milczeć — udostępnij ten materiał.”',
    },
    {
      id: 'dowod-spoleczny',
      definition: 'W niepewnej sytuacji obserwujemy zachowania innych i traktujemy popularność jako wskazówkę poprawności. Liczba reakcji, rzekoma większość lub masowe udostępnienia mają zastąpić sprawdzenie faktów.',
      example: '„Ponad 200 tysięcy osób już wie, że komunikat władz jest kłamstwem. Dołącz do tych, którzy przejrzeli na oczy.”',
    },
    {
      id: 'lubienie',
      definition: 'Łatwiej ulegamy osobom podobnym do nas, atrakcyjnym, znajomym albo budzącym sympatię. Fake news wykorzystuje język bliskości i wspólnoty, aby zaufanie do nadawcy przenieść na niesprawdzoną treść.',
      example: '„Piszę to jako zwykła mama, taka jak Wy. Prześlijcie ostrzeżenie każdej rodzinie z naszej okolicy.”',
    },
    {
      id: 'autorytet',
      definition: 'Tytuł, mundur, urząd, prestiż albo ekspercki język zwiększają skłonność do posłuszeństwa. Manipulacja ukrywa brak dowodów za symbolem kompetencji lub niezweryfikowaną opinią rzekomego specjalisty.',
      example: '„Były pracownik służb potwierdza: decyzja już zapadła” — bez nazwiska, pełnej wypowiedzi i źródła.',
    },
    {
      id: 'niedostepnosc',
      definition: 'Rzeczy ograniczone czasowo lub trudno dostępne wydają się cenniejsze. Groźba usunięcia informacji tworzy pośpiech, przez który odbiorca reaguje, zanim sprawdzi źródło i kontekst.',
      example: '„Udostępnij natychmiast! Za godzinę ten film zniknie z internetu i prawdy już nie zobaczysz.”',
    },
  ],
}

export const matchingExamples: Record<ToolKind, MatchingExample[]> = {
  dezinformacja: [
    { id: 'disinfo-emotion', correctId: 'emocje', text: '„Zdrajcy sprzedali nasze bezpieczeństwo! Za chwilę każda polska rodzina zapłaci za ich decyzję.”' },
    { id: 'disinfo-cherry', correctId: 'cherry-picking', text: 'Z całego raportu pokazano jedną tabelę bez tytułu, daty i akapitu wyjaśniającego ograniczenia danych.' },
    { id: 'disinfo-impersonation', correctId: 'podszywanie', text: 'Konto z nazwą i logo podobnymi do oficjalnej instytucji publikuje zmyślony „komunikat alarmowy”.' },
    { id: 'disinfo-anecdote', correctId: 'anegdota', text: '„Kuzyn znajomego pracuje w urzędzie i mówi, że granice zostaną zamknięte — to pewna informacja.”' },
    { id: 'disinfo-clickbait', correctId: 'clickbait', text: '„SZOK! Tego nagrania władza nie chce Ci pokazać. Ostatnie pięć sekund ujawnia wszystko!”' },
    { id: 'disinfo-cause', correctId: 'falszywa-przyczyna', text: '„Najpierw podpisano umowę, potem wzrosła liczba cyberataków — umowa musiała więc wywołać ataki.”' },
  ],
  wpływ: [
    { id: 'influence-authority', correctId: 'autorytet', text: '„Generał potwierdza zagrożenie” — materiał nie podaje nazwiska generała ani źródła wypowiedzi.' },
    { id: 'influence-liking', correctId: 'lubienie', text: '„Jestem zwykłym ojcem z małego miasta, tak jak wielu z Was. Zaufajcie mi i ostrzeżcie bliskich.”' },
    { id: 'influence-scarcity', correctId: 'niedostepnosc', text: '„Tylko dziś możesz zobaczyć prawdę. Jutro dokument zostanie bezpowrotnie usunięty.”' },
    { id: 'influence-reciprocity', correctId: 'wzajemnosc', text: '„Zdobyliśmy dla Ciebie tajne materiały. Odwdzięcz się i wyślij ten post wszystkim znajomym.”' },
    { id: 'influence-social-proof', correctId: 'dowod-spoleczny', text: '„Milion osób już udostępniło ten alarm — tak wielu ludzi nie może się mylić.”' },
    { id: 'influence-consistency', correctId: 'konsekwencja', text: '„Skoro uważasz się za świadomego obywatela, musisz poprzeć ten apel i przekazać go dalej.”' },
  ],
}
