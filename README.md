# MovieMate — site vitrine

Site vitrine de MovieMate en HTML statique + Tailwind CSS v4.

## Prérequis

- **Node.js 20 ou plus** (vérifier avec `node -v`)
- npm (installé avec Node)

## Lancer le projet

Une seule fois, après le clone :

```bash
npm install
```

Ensuite, ouvrir **deux terminaux** à la racine du projet :

```bash
# Terminal 1 : recompile le CSS à chaque modification
npm run dev
```

```bash
# Terminal 2 : sert le site
npm run serve
```

Puis ouvrir **http://localhost:3000** dans le navigateur.
Si le port 3000 est déjà pris, `serve` en choisit un autre et l'affiche dans le terminal.

Après une modification d'un fichier HTML ou de `src/input.css`, recharger la page (pas de rechargement automatique).

> **Ne pas ouvrir les fichiers HTML directement** (double-clic, `file://`) : passer par `npm run serve`, comme le site en ligne. Ouverts en `file://`, les liens vers l'accueil (`./`) affichent le contenu du dossier au lieu de la page.

> **Liens et chemins toujours relatifs** (`css/style.css`, `contact.html`, `./` pour l'accueil), jamais avec un `/` au début : sur GitHub Pages le site est servi dans un sous-dossier (`/tailwind/`), où `/css/style.css` pointerait hors du site.

## Pages

| Page            | Fichier                     |
| --------------- | --------------------------- |
| Accueil         | `site/index.html`           |
| Fonctionnalités | `site/fonctionnalites.html` |
| Contact         | `site/contact.html`         |
| Styleguide      | `site/styleguide.html`      |

Le styleguide (http://localhost:3000/styleguide) montre toutes les classes partagées. Il n'est pas indexé par les moteurs de recherche.

## Scripts npm

| Commande               | Rôle                                                          |
| ---------------------- | ------------------------------------------------------------- |
| `npm run dev`          | Compile le CSS et le recompile à chaque modification (watch)  |
| `npm run build`        | Compile le CSS minifié, pour la mise en ligne                 |
| `npm run serve`        | Sert le dossier `site/` sur http://localhost:3000             |
| `npm run format`       | Formate le HTML, le CSS et le JS avec Prettier                |
| `npm run format:check` | Vérifie le formatage sans rien modifier                       |

## Arborescence

```
src/
  input.css          Thème Tailwind et classes partagées : le seul CSS à modifier
site/                Ce qui est mis en ligne
  *.html             Les pages
  css/style.css      CSS généré par Tailwind : ne pas modifier à la main
  img/               Images et favicon
  js/                Scripts
```

## Où modifier quoi

- **Style d'un élément** : classes Tailwind directement dans le HTML.
- **Couleurs, polices, animations** : tokens du bloc `@theme` dans `src/input.css` (ex. `bg-accent`, `text-cream`, `font-display`, `animate-swipe`). Toute l'équipe utilise ces noms : ne pas les renommer.
- **Classes réutilisées** (`.btn`, `.eyebrow`, `.container-page`…) : bloc `@layer components` dans `src/input.css`. Elles sont toutes visibles sur le styleguide.

Tailwind ne génère que les classes qu'il trouve écrites en entier dans `site/`. Une classe construite en JS (`"bg-" + couleur`) ne sera pas générée : écrire le nom complet (`"bg-accent"`).

## Éditeur

Avec VS Code, installer l'extension **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`) : elle autocomplète les classes et les tokens du thème. Le réglage du projet (`.vscode/settings.json`) l'utilise déjà pour les fichiers `.css`.
