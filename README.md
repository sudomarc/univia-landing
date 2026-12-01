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

Le workflow GitHub Actions exécute lint, TypeScript et build à chaque push sur main et à l’ouverture d’une pull request vers main. Après validation du build, il déploie automatiquement sur InfinityFree lors d’un push sur main. Le déploiement peut aussi être déclenché manuellement depuis l’onglet Actions, en sélectionnant la branche main. Les pull requests ne déclenchent jamais de transfert FTP.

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

Après `npm run build`, le workflow GitHub Actions publie **le contenu** de `out/` (et non le dossier `out` lui-même) dans le répertoire documentaire associé à `univia.page.gd` sur InfinityFree.

### Configuration GitHub

Créer les quatre secrets suivants dans **Settings → Secrets and variables → Actions → New repository secret** :

| Secret | Valeur |
| --- | --- |
| `FTP_SERVER` | Hôte FTP InfinityFree, par exemple `ftpupload.net` |
| `FTP_USERNAME` | Nom d’utilisateur FTP fourni par InfinityFree |
| `FTP_PASSWORD` | Mot de passe FTP (ne jamais le committer ni le publier) |
| `FTP_SERVER_DIR` | Répertoire distant du domaine, relatif à la racine FTP, avec un `/` final |

Le port est configuré à `21` et le protocole à `ftp` dans le workflow. Le secret `FTP_SERVER_DIR` doit correspondre au répertoire réellement affecté à `univia.page.gd` dans la section Domains / File Manager d’InfinityFree. Selon la configuration, il peut s’agir de `htdocs/` ou d’un répertoire propre au domaine, par exemple `univia.page.gd/htdocs/`. Ne pas deviner ce chemin et ne pas utiliser un chemin système absolu.

### Déclenchement et contrôles

- Un push sur `main` lance les contrôles, puis le déploiement FTP si lint, TypeScript et build réussissent.
- Une pull request vers `main` lance uniquement les contrôles ; aucun secret FTP n’est utilisé et aucun transfert n’est effectué.
- Un lancement manuel est disponible dans Actions → Validate and deploy static site ; sélectionner la branche `main`.
- Après le transfert, le workflow confirme la fin de la synchronisation FTP et affiche les URL à vérifier dans un navigateur : `/`, `/robots.txt` et `/sitemap.xml`.

**Important — vérification HTTP manuelle :** le contrôle `curl` a été retiré du workflow car la protection anti-bot d’InfinityFree peut bloquer les clients HTTP automatisés qui ne se comportent pas comme un navigateur. Le forum officiel InfinityFree documente ce cas et associe ce type de blocage à une erreur cURL 56 / SSL. Un échec de cette sonde automatisée ne signifie donc pas que le transfert FTP a échoué. Vérifier les pages dans un navigateur normal après publication.

L’action FTP utilise une synchronisation incrémentale et `dangerous-clean-slate: false` : elle n’efface pas arbitrairement l’ensemble du répertoire distant. Vérifier tout de même le répertoire cible avant le premier lancement.

Le guide InfinityFree recommande le transfert FTP et précise que le chemin doit correspondre au répertoire documentaire du domaine : [How to upload files with FTP](https://forum.infinityfree.com/t/how-to-upload-files-with-ftp/49306).

Aucun identifiant d’hébergement n’est stocké dans le dépôt. Après publication, ouvrir [https://univia.page.gd/](https://univia.page.gd/) dans un navigateur pour confirmer l’affichage du site.
