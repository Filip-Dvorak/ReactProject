# Gym Tracker (React + TypeScript + Vite)

Webová aplikace pro sledování silových tréninků. Umožňuje logovat tréninkové session, spravovat vlastní knihovnu cviků a prohlížet historii tréninků. Projekt je vytvořen jako semestrální práce pro předmět 4IT427.

## Obsah

- [Popis projektu](#popis-projektu)
- [Funkce](#funkce)
- [Použité technologie](#použité-technologie)
- [Nastavení API klíče](#nastavení-api-klíče)
- [Spuštění projektu](#spuštění-projektu)
- [Použití](#použití)
- [Struktura projektu](#struktura-projektu)
- [Testy](#testy)
- [Poznámky ke kontextu](#poznámky-ke-kontextu)

## Popis projektu

Aplikace umožňuje uživateli spustit tréninkovou session, přidávat cviky z vlastní knihovny, zaznamenávat série (počet opakování a váhu) a po dokončení session uložit výsledky. Na dashboardu jsou zobrazeny všechny minulé tréninky včetně celkového objemu (kg). V knihovně cviků lze vyhledávat cviky přes externí API, zobrazit jejich detail (instrukce, video) a ukládat je do osobní knihovny.

Data (session i knihovna cviků) jsou persistována v `localStorage`, takže přežijí obnovení stránky.

## Funkce

- spuštění a ukončení tréninkové session
- přidávání cviků ze své knihovny do aktivní session
- logování sérií (opakování × váha) pro každý cvik
- výpočet celkového objemu tréninku
- přehled minulých tréninků na dashboardu s možností smazání
- vyhledávání cviků přes externí API (ExerciseDB)
- detail cviku s instrukcemi a video ukázkou
- ukládání cviků do osobní knihovny
- perzistence dat v `localStorage`

## Použité technologie

- React 19 + TypeScript
- Vite
- React Router v7
- TanStack Query (React Query) v5
- Vitest + Testing Library
- CSS Modules

## Nastavení API klíče

Aplikace využívá [ExerciseDB API](https://rapidapi.com/ascendapi/api/edb-with-videos-and-images-by-ascendapi) přes RapidAPI pro vyhledávání cviků.

1. Vytvoř soubor `.env` v kořeni projektu:

   ```
   VITE_RAPID_API_KEY=tvůj_rapidapi_klíč
   ```

2. API klíč získáš registrací na [RapidAPI](https://rapidapi.com) a přihlášením k odběru výše uvedeného API.

> **Poznámka:** Bez platného API klíče nebude fungovat vyhledávání v knihovně cviků.

## Spuštění projektu

1. Instalace závislostí:

   ```bash
   npm install
   ```

2. Nastavení API klíče (viz [Nastavení API klíče](#nastavení-api-klíče))

3. Lokální vývoj:

   ```bash
   npm run dev
   ```

4. Produkční build:

   ```bash
   npm run build
   ```

5. Náhled buildu:

   ```bash
   npm run preview
   ```

## Použití

### Dashboard

- Zobrazuje historii všech dokončených tréninků.
- Každá karta ukazuje datum, seznam cviků se sériemi a celkový objem.
- Trénink lze smazat tlačítkem **X**.

### Log Workout (přidání tréninku)

1. Klikni na **Start New Workout** pro zahájení session.
2. Z rozbalovacího seznamu vyber cvik ze své knihovny a přidej ho do session.
3. Pro každý cvik zadej počet opakování a váhu a přidej sérii.
4. Po dokončení klikni na **Finish** – session se uloží na dashboard.
5. Tlačítkem **Cancel** session zrušíš bez uložení.

### Library (knihovna cviků)

1. Do vyhledávacího pole zadej název cviku (např. `squat`) a klikni na **Search**.
2. Ze seznamu výsledků si zobraz detail cviku tlačítkem **Info** (instrukce, video).
3. Cvik ulož do své knihovny tlačítkem **Save**.
4. Uložené cviky jsou zobrazeny v sekci níže a lze je odebrat.

## Struktura projektu

```
src/
  api/               # Volání externího API (ExerciseDB)
  components/        # Znovupoužitelné UI komponenty (WorkoutCard, WorkoutForm, SavedExercises)
  context/           # WorkoutContext – globální stav aplikace
  hooks/             # Vlastní React hooky (useExercises)
  pages/             # Stránky aplikace (Dashboard, AddWorkout, ExerciseLibrary)
  types/             # TypeScript typy a rozhraní
  utils/             # Pomocné funkce (výpočet objemu, formátování data)
```

## Testy

Spuštění testů:

```bash
npm run test
```

Testy pokrývají:

- **`WorkoutCard`** – správné zobrazení cviku, výpočet celkového objemu, volání callbacku při smazání
- **`calculateSessionVolume`** – výpočet celkového objemu tréninku, prázdná session

## Poznámky ke kontextu

Globální stav aplikace je spravován přes `WorkoutContext`. Kontext uchovává:

- `sessions` – seznam dokončených tréninkových session
- `library` – osobní knihovna uložených cviků
- `currentSession` – aktuálně probíhající session (nebo `null`)

Veškerá data jsou automaticky synchronizována s `localStorage` pomocí `useEffect`, takže přežijí obnovení stránky.
