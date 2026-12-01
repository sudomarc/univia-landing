# UNIVIA — Landing page

Site de présentation d’UNIVIA, solution de pointage scolaire par carte QR et de suivi des présences.

## Stack

- Next.js 16.4.6 — App Router
- React 19.3
- TypeScript 5
- Tailwind CSS 4
- Turbopack

## Prérequis et installation

Node.js 20.9 ou version ultérieure et npm sont requis.

- Installer les dépendances : npm ci
- Lancer le serveur local : npm run dev
- Vérifier ESLint : npm run lint
- Vérifier TypeScript : npx tsc --noEmit
- Construire le site : npm run build

Le site de développement est accessible sur http://localhost:3000.

Le workflow GitHub Actions exécute lint, TypeScript et build à chaque push sur main et à l’ouverture d’une pull request vers main.

## Organisation

```
src/
  app/
    globals.css
    icon.svg
    layout.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    landing/
      Applications.tsx
      CTA.tsx
      Connectivity.tsx
      DynamicExplorerButton.tsx
      FAQ.tsx
      Features.tsx
      Footer.tsx
      Header.tsx
      Hero.tsx
      HowItWorks.tsx
      Security.tsx
      TargetAudience.tsx
```

## Principes de contenu

- Les maquettes de la page sont des illustrations et ne doivent pas être confondues avec des captures d’écran de données réelles.
- Les outils de pointage et de suivi sont décrits séparément des modules de scolarité et de comptabilité, qui ne sont pas disponibles dans la version actuelle.
- Ne pas annoncer de statistiques, d’établissements clients, de certifications ou de fonctionnalités qui n’ont pas été vérifiés.
- Les démonstrations vidéo ne sont ajoutées que lorsqu’un média réel est disponible.

## SEO et domaine public

Le domaine canonique de la landing page est `https://univia.page.gd/`.

- Les métadonnées globales définissent le canonical, Open Graph, Twitter et les données structurées `Organization` / `WebSite`.
- `src/app/sitemap.ts` génère le sitemap de la seule page publique existante.
- `src/app/robots.ts` autorise l’indexation de cette page et référence le sitemap.
- Ne pas ajouter au sitemap les espaces authentifiés, les API, les routes privées ou le scanner PWA.
- Toute modification du domaine doit être répercutée dans les métadonnées (`src/app/layout.tsx`), le sitemap (`src/app/sitemap.ts`), les règles robots (`src/app/robots.ts`) et les données structurées.

## Déploiement

Le projet utilise `output: "export"` dans `next.config.ts` pour produire un export statique dans `out/`. Le déploiement doit servir le contenu exporté sans dépendre d’un serveur Next.js à l’exécution.

Après `npm run build`, publier **le contenu** de `out/` (et non le dossier `out` lui-même) dans le répertoire documentaire associé à `univia.page.gd` sur InfinityFree.

- Utiliser les paramètres FTP indiqués dans le compte InfinityFree ; ne pas stocker les identifiants dans le dépôt.
- Dans le gestionnaire de fichiers / la section Domains d'InfinityFree, vérifier le répertoire réellement associé à `univia.page.gd` avant le transfert. Pour le domaine principal, il s'agit généralement de `htdocs/` ; un sous-domaine ou domaine additionnel peut avoir son propre répertoire, par exemple `univia.page.gd/htdocs/`.
- Transférer les fichiers et dossiers générés à la racine de ce répertoire, en conservant notamment `_next/`, `robots.txt` et `sitemap.xml`. Ne pas créer un niveau supplémentaire `out/`.

Le guide InfinityFree recommande le transfert FTP et précise que le chemin doit correspondre au répertoire documentaire du domaine : [How to upload files with FTP](https://forum.infinityfree.com/t/how-to-upload-files-with-ftp/49306).

Après publication, vérifier au minimum :

- `https://univia.page.gd/`
- `https://univia.page.gd/robots.txt`
- `https://univia.page.gd/sitemap.xml`

Le déploiement du domaine et la validation des réponses HTTP doivent être réalisés depuis le compte d’hébergement qui gère `univia.page.gd`. Aucun identifiant d’hébergement n’est stocké dans le dépôt.
