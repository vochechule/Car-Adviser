# Car Adviser

Jednoduchá Next.js aplikace, která pomáhá uživatelům najít ideální auto na základě jejich preferencí.

## 🚗 Funkcionality

- **Interaktivní dotazník** - Série otázek ve formě slidů
- **Personalizované doporučení** - Algoritmus vybírá auta podle odpovědí
- **Databáze aut** - Seznam českého trhu s různými kategoriemi
- **Responsivní design** - Funguje na všech zařízeních

## 🛠️ Technologie

- **Next.js 14** s App Router
- **TypeScript** pro type safety
- **Tailwind CSS** pro styling
- **React Hooks** pro state management

## 🚀 Spuštění projektu

### Vývojové prostředí

```bash
npm run dev
```
Aplikace bude dostupná na [http://localhost:3000](http://localhost:3000)

### Production build
```bash
npm run build
npm start
```

## 📁 Struktura projektu

```
src/
├── app/                 # Next.js App Router stránky
│   └── page.tsx        # Hlavní stránka
├── components/         # React komponenty
│   ├── CarAdvisor.tsx  # Hlavní komponenta aplikace
│   ├── QuestionSlide.tsx # Komponenta pro otázky
│   ├── ResultsSlide.tsx  # Komponenta pro výsledky
│   └── ProgressBar.tsx   # Indikátor postupu
├── data/               # Datové soubory
│   ├── cars.ts         # Seznam dostupných aut
│   └── questions.ts    # Definice otázek
├── lib/                # Utility funkce
│   └── recommendation.ts # Algoritmus doporučování
└── types/              # TypeScript typy
    └── index.ts        # Definice typů
```

## 🎯 Jak to funguje

1. **Otázky**: Uživatel postupně odpovídá na otázky o svých preferencích
2. **Skórování**: Každé auto dostane skóre na základě shody s preferencemi
3. **Doporučení**: Top 3 auta s nejvyšším skóre a zdůvodnění

## 🚙 Kategorie otázek

- **Počet míst** - Kolik lidí potřebujete vozit
- **Typ auta** - Hatchback, SUV, sedan, atd.
- **Rozpočet** - Od budget po luxury kategorie
- **Pohon** - Benzín, diesel, hybrid, elektro
- **Použití** - Město, dálnice, rodina, business
- **Zkušenosti** - Začátečník vs. zkušený řidič

Vytvořeno pomocí [Next.js](https://nextjs.org/) a [Tailwind CSS](https://tailwindcss.com/)
