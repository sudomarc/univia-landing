# UNIVIA — Site de présentation

Site public de présentation d’UNIVIA, plateforme numérique destinée aux universités, instituts universitaires et écoles supérieures. Le contenu présente la vision du produit, ses domaines fonctionnels, ses utilisateurs et son niveau de maturité sans assimiler la roadmap à des fonctionnalités déjà disponibles.

## Stack

- Next.js 16.4.6 — App Router
- React 19.3
- TypeScript 5
- Tailwind CSS 4 (pipeline CSS)
- Turbopack

## Prérequis et installation

Node.js 20.9 ou version ultérieure et npm sont requis.

- Installer les dépendances : `npm ci`
- Lancer le serveur local : `npm run dev`
- Vérifier ESLint : `npm run lint`
- Vérifier TypeScript : `npx tsc --noEmit`
- Construire le site : `npm run build`

Le site de développement est accessible sur http://localhost:3000.

Le workflow GitHub Actions exécute lint, TypeScript et build à chaque push sur main et à l’ouverture d’une pull request vers main. Après validation du build, il déploie automatiquement sur InfinityFree lors d’un push sur main. Les pull requests ne déclenchent jamais de transfert FTP.

## Structure

```
src/
  app/
    globals.css
    layout.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    landing/
      PublicLanding.tsx
```

La page publique est construite en Server Component. Les interactions FAQ utilisent les éléments natifs `details` / `summary`, sans dépendance JavaScript supplémentaire.

## Principes de contenu

- Présenter UNIVIA comme une plateforme destinée à l’enseignement supérieur, pas uniquement comme un outil de pointage.
- Distinguer clairement le socle existant des domaines en cours de consolidation.
- Ne jamais présenter une route, une table, une migration ou une maquette comme une preuve qu’un parcours est opérationnel.
- Ne publier aucun chiffre d’adoption, établissement client, résultat de pilote, tarif, SLA, certification ou intégration externe sans preuve et validation.
- Les maquettes affichées sont explicitement illustratives et utilisent des données fictives.
- L’organisation académique doit rester configurable par formation ; ne pas imposer le LMD à tous les cursus.
- Respecter la séparation des établissements, les permissions par rôle et la confidentialité des données financières dans toute évolution du contenu.
- Ne pas annoncer que toutes les fonctions présentées sont disponibles dans chaque environnement.

## SEO et domaine public

Le domaine canonique de la landing page est `https://univia.page.gd/`.

- Les métadonnées globales définissent le canonical, Open Graph, Twitter et les données structurées `Organization` / `WebSite`.
- `src/app/sitemap.ts` génère le sitemap de la seule page publique existante.
- `src/app/robots.ts` autorise l’indexation de cette page et référence le sitemap.
- Ne pas ajouter au sitemap les espaces authentifiés, les API, les routes privées ou le scanner PWA.
- Toute modification du domaine doit être répercutée dans les métadonnées (`src/app/layout.tsx`), le sitemap (`src/app/sitemap.ts`), les règles robots (`src/app/robots.ts`) et les données structurées.

## Déploiement

Le projet utilise `output: "export"` dans `next.config.ts` pour produire un export statique dans `out/`. Le déploiement sert le contenu exporté sans dépendre d’un serveur Next.js à l’exécution.

Après `npm run build`, le workflow GitHub Actions publie **le contenu** de `out/` (et non le dossier `out` lui-même) dans le répertoire documentaire associé à `univia.page.gd` sur InfinityFree.

### Configuration GitHub

Créer les quatre secrets suivants dans **Settings → Secrets and variables → Actions → New repository secret** :

| Secret | Valeur |
| --- | --- |
| `FTP_SERVER` | Hôte FTP InfinityFree, par exemple `ftpupload.net` |
| `FTP_USERNAME` | Nom d’utilisateur FTP fourni par InfinityFree |
| `FTP_PASSWORD` | Mot de passe FTP (ne jamais le committer ni le publier) |
| `FTP_SERVER_DIR` | Répertoire distant du domaine, relatif à la racine FTP, avec un `/` final |

Le port est configuré à `21` et le protocole à `ftp` dans le workflow. Le secret `FTP_SERVER_DIR` doit correspondre au répertoire réellement affecté à `univia.page.gd` dans la section Domains / File Manager d’InfinityFree. Ne pas deviner ce chemin ni utiliser un chemin système absolu.

### Déclenchement et contrôles

- Un push sur `main` lance les contrôles, puis le déploiement FTP si lint, TypeScript et build réussissent.
- Une pull request vers `main` lance uniquement les contrôles ; aucun secret FTP n’est utilisé et aucun transfert n’est effectué.
- Un lancement manuel est disponible dans Actions → Validate and deploy static site, en sélectionnant la branche `main`.
- Après le transfert, le workflow affiche les URL à vérifier dans un navigateur : `/`, `/robots.txt` et `/sitemap.xml`.

**Vérification HTTP manuelle :** la protection anti-bot d’InfinityFree peut bloquer des clients HTTP automatisés. Un échec de sonde automatisée ne prouve donc pas que le transfert FTP a échoué. Vérifier les pages dans un navigateur normal après publication.

L’action FTP utilise une synchronisation incrémentale et `dangerous-clean-slate: false` : elle n’efface pas arbitrairement l’ensemble du répertoire distant. Vérifier le répertoire cible avant le premier lancement.

Aucun identifiant d’hébergement n’est stocké dans le dépôt. La pull request doit être validée avant toute publication sur le domaine public.
