# Dezinformator

Pierwszy prototyp edukacyjnej aplikacji badawczej pokazującej, jak techniki dezinformacji i zasady wpływu społecznego mogą zmienić neutralną informację w manipulujący artykuł.

## Zakres prototypu

- sześć zanonimizowanych scenariuszy dotyczących bezpieczeństwa Polski,
- wybór jednego scenariusza na sesję,
- pięcioetapowy konstruktor artykułu,
- wymóg użycia minimum trzech technik dezinformacji i jednej zasady wpływu,
- zabezpieczony podgląd fikcyjnego artykułu,
- statyczna dekonstrukcja wszystkich wyborów,
- brak logowania, backendu, analityki i zapisu danych badawczych.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Testy i wersja produkcyjna:

```bash
npm test
npm run build
npm run preview
```

## GitHub Pages

Aplikacja jest skonfigurowana dla repozytorium `vizline/dezinformator` i ścieżki `/dezinformator/`. Workflow `.github/workflows/deploy.yml` buduje i publikuje stronę po wysłaniu zmian do gałęzi `main`.

W ustawieniach repozytorium wybierz `Settings → Pages → Source: GitHub Actions`.

## Ograniczenia bezpieczeństwa

Materiały są pseudonimizowane, wielokrotnie oznaczone jako symulacja, pozbawione funkcji eksportu i nie są kodowane w adresie URL. Nie można jednak technicznie wykluczyć wykonania zrzutu ekranu. GitHub Pages jest publicznym hostingiem; do zamkniętego badania potrzebna będzie później warstwa kontroli dostępu.

Ilustracje zostały wygenerowane przez AI specjalnie dla projektu jako niefotograficzne kolaże redakcyjne. Nie przedstawiają rzeczywistych osób, dokumentów ani miejsc zdarzeń.
