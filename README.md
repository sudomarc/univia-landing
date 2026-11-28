# UNIVIA — Landing page

Site de présentation d’UNIVIA, une solution de pointage scolaire par carte QR et de suivi des présences.

## Stack

- Next.js 16.4.6 — App Router
- React 19.3
- TypeScript 5
- Tailwind CSS 4
- Turbopack

## Prérequis

- Node.js 20.9 ou version ultérieure
- npm

## Installation

```bash
npm ci
```

## Développement

```bash
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

## Vérifications

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Organisation

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    landing/
      Applications.tsx
      CTA.tsx
      Connectivity.tsx
      FAQ.tsx
      Features.tsx
      Footer.tsx
      Header.tsx
      Hero.tsx
      HowItWorks.tsx
      Security.tsx
      TargetAudience.tsx
      VideoSection.tsx
public/
```

## Contenu

La page est composée de sections consacrées au fonctionnement, aux fonctionnalités, aux applications, à la connectivité, à la sécurité et aux questions fréquentes.

Les éléments présentés comme illustrations d’interface ne représentent pas des données réelles. Les vidéos de démonstration ne sont pas encore présentes dans le dossier `public/`.
