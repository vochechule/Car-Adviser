# Car Adviser - Next.js Application

Tato aplikace pomáhá uživatelům najít ideální auto na základě jejich preferencí pomocí série otázek ve formě slidů.

## Struktura projektu
- **src/app/**: Next.js stránky (App Router)
- **src/components/**: React komponenty pro slidy a UI
- **src/data/**: Data o autech a otázky
- **src/lib/**: Logika doporučování
- **src/types/**: TypeScript typy

## Funkcionality
- Série otázek ve formě slidů (počet míst, typ auta, cena, atd.)
- Algoritmus doporučování na základě odpovědí
- Zobrazení výsledků s konkrétními doporučeními aut

## Technologie
- Next.js 14 s TypeScript
- Tailwind CSS pro styling
- React hooks pro state management

## Development
```bash
npm run dev
```
Aplikace běží na http://localhost:3000