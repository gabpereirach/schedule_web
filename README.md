# Rek

Site de démonstration de **Rek**, un agenda modulable : une démo interactive, un forum et un support, en français, anglais et portugais.

Fait avec React, TypeScript et Vite. Il n'y a **pas de serveur ni de base de données** : ce que le visiteur modifie ou écrit reste dans son navigateur (`localStorage`). Le forum et le support sont donc des démonstrations, rien n'est envoyé.

## Prérequis

- **Node.js 22.12 ou plus récent** (20.19+ convient aussi). Vérifier avec `node -v`.
- npm, fourni avec Node.js.
- Un navigateur récent : Chrome ou Edge 123+, Firefox 120+, Safari 17.5+.

Aucune variable d'environnement n'est nécessaire.

## Lancer le projet

Depuis le dossier du projet, celui qui contient `package.json` :

```bash
npm install     # la première fois, puis quand les dépendances changent
npm start
```

Ouvrir <http://localhost:5173>. La page se met à jour à chaque fichier enregistré. `Ctrl+C` arrête le serveur.

> Ouvrir `index.html` directement dans le navigateur, ou lancer `npx serve` à la racine, **ne fonctionne pas** : le code TypeScript doit passer par Vite.

### Commandes

| Commande | Effet |
| --- | --- |
| `npm start` ou `npm run dev` | serveur de développement, port 5173 |
| `npm run dev:lan` | le même, accessible depuis le réseau local (test sur téléphone) |
| `npm run typecheck` | vérifie les types et les traductions manquantes |
| `npm run build` | vérifie les types, puis crée le site dans `dist/` |
| `npm run preview` | sert `dist/` sur <http://localhost:4173> (après `npm run build`) |

### En cas de problème

- **`Missing script` ou `package.json` introuvable** : le terminal n'est pas dans le dossier du projet.
- **`vite: not found`** : lancer `npm install`.
- **Port déjà utilisé** : Vite prend le suivant et affiche l'adresse. Pour choisir : `npm start -- --port 3000`.
- **« Found another Vite dev process »** : le projet tourne déjà dans un autre terminal ; utiliser l'adresse affichée ou arrêter ce serveur.
- **WSL** : installer et lancer dans le terminal Linux, pas dans PowerShell. Ne pas partager `node_modules` entre Windows et Linux ; en cas de doute, le supprimer puis relancer `npm install`.

## Pages

| Adresse | Page |
| --- | --- |
| `/` | démo : agenda (accueil par défaut) |
| `/taches`, `/projets`, `/sport`, `/notes`, `/modules` | autres pages de la démo |
| `/forum`, `/forum/:id` | forum et discussion |
| `/support` | questions fréquentes et demandes |
| `/telechargement` | téléchargement (indisponible pour l'instant) |

Les adresses sont les mêmes dans les trois langues.

## Structure

```
index.html              point d'entrée de Vite
vite.config.ts          ports, et une page HTML par adresse au build
src/
  main.tsx, App.tsx     démarrage et routes
  routes.ts             adresses des pages
  i18n.tsx              langue, textes, format des dates et des nombres
  store.tsx             état de la démo (tâches, projets, modules)
  forum.ts              données du forum
  storage.ts            enregistrement dans localStorage
  dates.ts              calculs de dates
  style.css             styles et couleurs
  components/           menus, agenda, gabarit de page, interrupteurs
  pages/                une page par fichier
  data/
    demo.json           données communes : dates, heures, états, notes
    locales/            fr.json, en.json, pt.json
```

## Données et traductions

- `src/data/demo.json` contient ce qui ne dépend pas de la langue. Chaque élément a un `id`.
- `src/data/locales/<langue>.json` contient les textes : `ui` pour l'interface, `demo` pour les noms des données, le forum d'exemple et les questions fréquentes.

**Ajouter une tâche :** l'ajouter dans `tasks` de `demo.json`, puis mettre son nom sous le même `id` dans `demo.tasks` des trois langues.

```json
{ "id": "library", "project": "thesis", "status": "todo", "date": null, "hour": null, "length": 1 }
```

- `status` : `todo`, `doing` ou `done`.
- `date` : `AAAA-MM-JJ`. `hour` : en décimal, `14.5` pour 14 h 30. `length` : durée en heures. Avec `date` et `hour` à `null`, la tâche est à planifier.
- L'agenda va de 8 h à 21 h. « Aujourd'hui » est fixé par `today` pour que l'exemple reste cohérent.
- `npm run typecheck` signale une clé absente de `en.json` ou `pt.json` par rapport à `fr.json`. Un `id` absent des trois langues n'est pas détecté : il s'affiche tel quel.

**Ajouter une langue :** copier `fr.json`, le traduire, puis déclarer la langue dans `src/i18n.tsx` (`Lang`, `LANGS`, `LOCALES`, `TEXTS`).

Le français est la langue par défaut ; le choix du visiteur est mémorisé. Le portugais est celui du Portugal.

### Données gardées dans le navigateur

| Clé `localStorage` | Contenu |
| --- | --- |
| `rek-lang` | langue |
| `rek-demo` | tâches, reports et modules (effacé par « Réinitialiser la démo ») |
| `rek-forum` | discussions et réponses du visiteur |
| `rek-support` | demandes du visiteur |

Après une modification des valeurs de `demo.json`, cliquer sur « Réinitialiser la démo » pour les voir.

Pour passer à un vrai forum et un vrai support, brancher une API dans `src/forum.ts` et `src/pages/Support.tsx`.

## Mettre en ligne

```bash
npm ci
npm run build
```

Publier le contenu de `dist/` à la racine d'un domaine, sur un hébergement statique (Netlify, Vercel, Cloudflare Pages, Nginx, etc.). Commande de build : `npm run build` ; dossier : `dist`.

Le build crée un fichier HTML par page, donc les adresses fonctionnent sans réglage. Seules les discussions (`/forum/:id`) passent par `404.html` : l'hébergeur doit le servir pour les adresses inconnues, ou renvoyer ces adresses vers `index.html`.

Pour un sous-dossier (`exemple.fr/rek/`), il faut régler `base` dans `vite.config.ts` et `basename` sur `BrowserRouter` dans `src/main.tsx`.

Les polices viennent de Google Fonts ; sans connexion, le site utilise celles du système.
