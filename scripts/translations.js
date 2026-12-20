// Wszystkie teksty strony. Te same klucze w `pl` i `en`; polski tekst stoi też w index.html
// (strona działa bez JS), a scripts/check.sh pilnuje, żeby oba miejsca się zgadzały.
window.PortfolioTranslations = {
  pl: {
    pageTitle: "Mateusz Zmuda | Narzędzia i aplikacje webowe",
    pageDescription:
      "Portfolio Mateusza Zmudy: trzy aplikacje PWA działające offline (kalkulator, edytor Worda, arkusze), Rust/WASM i lokalne modele AI w przeglądarce.",
    imageAlt: "Zrzut ekranu strony głównej portfolio Mateusza Zmudy z prezentacją trzech aplikacji PWA",
    skipLink: "Przejdź do treści",
    brandAria: "Mateusz Zmuda, początek strony",
    navAria: "Główna nawigacja",
    navProjects: "Projekty",
    navApproach: "Jak pracuję",
    navEarlier: "Wcześniejsze",
    navContact: "Kontakt",
    langSwitchAria: "Język strony",

    heroEyebrow: "Twórca narzędzi i aplikacji webowych",
    heroTitle: "Buduję narzędzia, których sam potrzebowałem.",
    heroLead:
      "Kalkulator, edytor dokumentów Word i warsztat arkuszy: trzy duże aplikacje, które działają w przeglądarce, także offline. Łączę programowanie, własne pomysły i AI, a za architekturę, decyzje i testy odpowiadam sam.",
    heroPrimaryCta: "Zobacz projekty",
    heroSecondaryCta: "Profil na GitHubie",
    heroSwitchAria: "Wybierz aplikację do podglądu",
    metric1: "produkcyjne aplikacje PWA, offline-first",
    metric2: "działają lokalnie, w przeglądarce",
    metric3: "testów i skryptów testowych w trzech repozytoriach",

    projectsTitle: "Trzy aplikacje, trzy konkretne problemy",
    viewSwitchAria: "Widok aplikacji",
    viewPhone: "Telefon",
    viewWheel: "Koło poleceń",
    tagsAria: "Technologie",
    buttonLive: "Otwórz aplikację",
    buttonRepo: "Kod na GitHubie",

    calcProblem: "Kalkulator, który rozumie zwykłe zdania i pokazuje, skąd wziął się wynik.",
    calcPoint1Title: "Liczy krok po kroku.",
    calcPoint1Text:
      "Równania, granice, pochodne, całki, macierze, równania różniczkowe i chemia redoks. Własny silnik algebry w przeglądarce, bez modelu językowego w chmurze.",
    calcPoint2Title: "Czyta, pisze i rysuje wzory.",
    calcPoint2Text:
      "Edytor wzorów 2D, lokalny skaner zdjęć i PDF (Rust/WASM i modele ONNX) oraz wykresy jawne, uwikłane, parametryczne i biegunowe.",
    calcPoint3Title: "Matematykę sprawdza drugi program.",
    calcPoint3Text:
      "W CI wyniki weryfikuje Python/SymPy, a obok działają 74 zestawy testów Node i 486 testów E2E (Playwright, w tym WebKit na macOS).",
    calcNote: "Offline-first, bez telemetrii. Kursy walut, pogoda i trasy to opcjonalne zapytania na żywo.",
    calcViewPlots: "Wykresy",
    calcViewSteps: "Całka krok po kroku",
    calcAltPlots: "Smart Kalkulator: trzy wykresy 2D na jednym układzie, w tym okrąg zapisany równaniem uwikłanym",
    calcAltSteps: "Smart Kalkulator: całka z x razy e do x rozwiązana przez części, krok po kroku",
    calcAltPhone: "Smart Kalkulator na telefonie: równanie kwadratowe z dwoma rozwiązaniami i klawiatura",

    docsProblem: "Warsztat do plików Word w przeglądarce: tworzysz, czytasz i edytujesz .docx bez wysyłania ich na serwer.",
    docsPoint1Title: "Pełna edycja.",
    docsPoint1Text:
      "Wstążka, śledzenie zmian i komentarze, a do tego koło poleceń 2.0, które zależy od miejsca kliknięcia. Na iPadzie otwierają je dwa palce.",
    docsPoint2Title: "Z PDF i zdjęcia do dokumentu.",
    docsPoint2Text:
      "Import PDF zamienia wzory LaTeX na edytowalne równania Worda. OCR i skaner zdjęć działają na urządzeniu.",
    docsPoint3Title: "Cięższa praca w Ruście.",
    docsPoint3Text:
      "Moduł Rust/WASM (ok. 4,4 tys. linii) obsługuje XML, porównywanie tekstu, ZIP i obraz. Zmian pilnują 173 skrypty testowe, walidacja OOXML oraz Playwright i WebKit w CI.",
    docsNote: "Opcjonalne wyszukiwanie po znaczeniu (EmbeddingGemma 2 na WebGPU) też działa lokalnie: tekst nie opuszcza urządzenia.",
    docsViewEditor: "Edytor",
    docsAltWheel: "Documents Workbench: otwarty dokument, wstążka i koło poleceń z wybranymi punktorami",
    docsAltEditor: "Documents Workbench: dokument ze spisem treści w trybie edycji",
    docsAltPhone: "Documents Workbench na telefonie: ten sam dokument w trybie czytania",

    sheetProblem: "Arkusze .xlsx z możliwościami Excela i szybkim filtrowaniem, bez wysyłania plików na serwer.",
    sheetPoint1Title: "Własny silnik plików.",
    sheetPoint1Text:
      "Moduł sheet-core w Ruście/WASM (ok. 398 KB, zero zewnętrznych zależności) czyta i zapisuje .xlsx z zachowaniem formatowania.",
    sheetPoint2Title: "Szybka praca na danych.",
    sheetPoint2Text:
      "Ok. 140 funkcji z nazwami po polsku i angielsku, wirtualizacja dużych tabel, koło poleceń 2.0 oraz raporty A4 i PDF.",
    sheetPoint3Title: "Tryb „Wpisywanie”.",
    sheetPoint3Text:
      "Do przepisywania papierowych kartek: wykrywa literówki i dopasowuje wpis do właściwego klucza.",
    sheetNote: "86 modułów JS sprawdzają tsc i Biome, a każda zmiana przechodzi 50-krokową bramkę CI.",
    sheetViewEditor: "Arkusz",
    sheetAltWheel: "Sheet Workbench: arkusz z polską formułą JEŻELI i otwarte koło poleceń",
    sheetAltEditor: "Sheet Workbench: arkusz z obiegiem 120 zadań, statusami i podsumowaniem",
    sheetAltPhone: "Sheet Workbench na telefonie: ten sam arkusz z wyszukiwarką i filtrem",

    approachTitle: "Jak pracuję",
    approach1Title: "Od realnego problemu do gotowego narzędzia",
    approach1Text:
      "Każda z tych aplikacji zaczęła się od mojej własnej potrzeby. Dlatego działają lokalnie, offline i na tym urządzeniu, które akurat mam pod ręką.",
    approach2Title: "Programowanie i świadome użycie AI",
    approach2Text:
      "AI pozwala mi szybciej sprawdzać pomysły i robić więcej iteracji. Architektura, kompromisy i decyzje o produkcie zostają po mojej stronie.",
    approach3Title: "Jakość sprawdzana automatycznie, nie na oko",
    approach3Text:
      "Testy E2E w Chrome i WebKit, SymPy jako niezależny sprawdzian matematyki, statyczna kontrola typów i przegląd wyglądu przed każdym wdrożeniem.",

    earlierTitle: "Wcześniejsze projekty",
    earlierPortalText: "Portal z ogłoszeniami: panel administratora, zdjęcia w chmurze i filtrowanie po kategoriach.",
    earlierCollectorText: "Formularz w animowanym interfejsie, który zapisuje zebrane dane do pliku Excel (.xlsx).",
    earlierAnalyzerText: "Analizator jakości kodu w Pythonie dla osób uczących się programowania, z raportami PDF, Excel i HTML.",
    linkLive: "Demo",
    linkRepo: "Repozytorium",

    contactTitle: "Masz projekt, ofertę albo pytanie? Napisz.",
    copyEmail: "Kopiuj adres",
    copyEmailDone: "Skopiowano adres e-mail",
    copyEmailFailed: "Nie udało się skopiować. Zaznacz adres ręcznie.",
    footerTop: "Wróć na górę",
    lightboxClose: "Zamknij podgląd",
  },
  en: {
    pageTitle: "Mateusz Zmuda | Web tools and apps",
    pageDescription:
      "Mateusz Zmuda’s portfolio: three PWAs that work offline (calculator, Word editor, spreadsheets), with Rust/WASM and local AI models in the browser.",
    imageAlt: "Screenshot of Mateusz Zmuda’s portfolio homepage showcasing three web apps",
    skipLink: "Skip to content",
    brandAria: "Mateusz Zmuda, top of the page",
    navAria: "Main navigation",
    navProjects: "Projects",
    navApproach: "How I work",
    navEarlier: "Earlier",
    navContact: "Contact",
    langSwitchAria: "Page language",

    heroEyebrow: "Maker of web tools and apps",
    heroTitle: "I build the tools I needed myself.",
    heroLead:
      "A calculator, a Word editor and a spreadsheet workbench: three substantial apps that run in the browser, offline included. I combine programming, my own ideas and AI, and I own the architecture, the decisions and the testing.",
    heroPrimaryCta: "See the projects",
    heroSecondaryCta: "GitHub profile",
    heroSwitchAria: "Choose an app to preview",
    metric1: "production PWAs, offline-first",
    metric2: "running locally, in the browser",
    metric3: "tests and test scripts across three repositories",

    projectsTitle: "Three apps, three concrete problems",
    viewSwitchAria: "App view",
    viewPhone: "Phone",
    viewWheel: "Command wheel",
    tagsAria: "Technologies",
    buttonLive: "Open the app",
    buttonRepo: "Code on GitHub",

    calcProblem: "A calculator that understands plain sentences and shows where the result came from.",
    calcPoint1Title: "Works step by step.",
    calcPoint1Text:
      "Equations, limits, derivatives, integrals, matrices, differential equations and redox chemistry. Its own algebra engine runs in the browser, with no cloud language model.",
    calcPoint2Title: "Reads, writes and plots formulas.",
    calcPoint2Text:
      "A 2D formula editor, a local photo and PDF scanner (Rust/WASM and ONNX models), and explicit, implicit, parametric and polar plots.",
    calcPoint3Title: "A second program checks the maths.",
    calcPoint3Text:
      "In CI, Python/SymPy verifies the results, alongside 74 Node test suites and 486 E2E tests (Playwright, including WebKit on macOS).",
    calcNote: "Offline-first, no telemetry. Exchange rates, weather and routes are optional live requests.",
    calcViewPlots: "Plots",
    calcViewSteps: "Integral, step by step",
    calcAltPlots: "Smart Kalkulator: three 2D plots on one set of axes, including a circle given by an implicit equation",
    calcAltSteps: "Smart Kalkulator: the integral of x times e to the x solved by parts, step by step",
    calcAltPhone: "Smart Kalkulator on a phone: a quadratic equation with two solutions and the keypad",

    docsProblem: "A workbench for Word files in the browser: create, read and edit .docx without uploading it to a server.",
    docsPoint1Title: "Full editing.",
    docsPoint1Text:
      "A ribbon, tracked changes and comments, plus a command wheel 2.0 that adapts to where you click. On an iPad, two fingers open it.",
    docsPoint2Title: "From PDF or photo to a document.",
    docsPoint2Text:
      "PDF import turns LaTeX formulas into editable Word equations. OCR and the photo scanner run on the device.",
    docsPoint3Title: "Heavy lifting in Rust.",
    docsPoint3Text:
      "A Rust/WASM module (about 4,400 lines) handles XML, text diffing, ZIP and images. Changes are guarded by 173 test scripts, OOXML validation, and Playwright and WebKit in CI.",
    docsNote: "Optional search by meaning (EmbeddingGemma 2 on WebGPU) is local too: the text never leaves the device.",
    docsViewEditor: "Editor",
    docsAltWheel: "Documents Workbench: an open document, the ribbon and the command wheel with bullets selected",
    docsAltEditor: "Documents Workbench: a document with a table of contents in edit mode",
    docsAltPhone: "Documents Workbench on a phone: the same document in reading mode",

    sheetProblem: "Excel-style .xlsx spreadsheets with fast filtering, without uploading files to a server.",
    sheetPoint1Title: "Its own file engine.",
    sheetPoint1Text:
      "The sheet-core Rust/WASM module (about 398 KB, zero external dependencies) reads and writes .xlsx with formatting preserved.",
    sheetPoint2Title: "Fast work with data.",
    sheetPoint2Text:
      "About 140 functions with Polish and English names, virtualised large tables, the command wheel 2.0, and A4 and PDF reports.",
    sheetPoint3Title: "A “Data entry” mode.",
    sheetPoint3Text: "For retyping paper forms: it catches typos and matches each entry to the right key.",
    sheetNote: "86 JS modules are checked by tsc and Biome, and every change goes through a 50-step CI gate.",
    sheetViewEditor: "Sheet",
    sheetAltWheel: "Sheet Workbench: a spreadsheet with a Polish IF formula and the command wheel open",
    sheetAltEditor: "Sheet Workbench: a 120-task workflow sheet with statuses and a summary",
    sheetAltPhone: "Sheet Workbench on a phone: the same sheet with search and a filter",

    approachTitle: "How I work",
    approach1Title: "From a real problem to a finished tool",
    approach1Text:
      "Each of these apps started with a need of my own. That is why they run locally, offline, and on whichever device I have at hand.",
    approach2Title: "Programming and deliberate use of AI",
    approach2Text:
      "AI lets me test ideas faster and iterate more. Architecture, trade-offs and product decisions stay with me.",
    approach3Title: "Quality checked automatically, not by eye",
    approach3Text:
      "E2E tests in Chrome and WebKit, SymPy as an independent check on the maths, static type checking and a visual review before every deployment.",

    earlierTitle: "Earlier projects",
    earlierPortalText: "A classifieds site with an admin panel, cloud-hosted photos and category filters.",
    earlierCollectorText: "A form in an animated interface that saves the collected data to an Excel file (.xlsx).",
    earlierAnalyzerText: "A Python code-quality analyser for people learning to program, with PDF, Excel and HTML reports.",
    linkLive: "Demo",
    linkRepo: "Repository",

    contactTitle: "Have a project, an offer or a question? Write to me.",
    copyEmail: "Copy address",
    copyEmailDone: "Email address copied",
    copyEmailFailed: "Couldn’t copy. Select the address manually.",
    footerTop: "Back to top",
    lightboxClose: "Close preview",
  },
};
