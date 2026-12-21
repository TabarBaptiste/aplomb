# Dos solide

Application mobile de séances guidées du soir pour le dos et les jambes, pensée pour la lombalgie et la sciatique. Elle se lance depuis un navigateur, s'installe sur l'écran d'accueil du téléphone et marche hors ligne.

HTML, CSS et JavaScript. Aucune dépendance, aucune étape de compilation.

Démo : https://dos-et-jambes-app.vercel.app

## Fonctionnement

- Un planning de la semaine : trois séances de force, deux séances marche et nerf sciatique, une longue marche, une séance douce.
- Trois phases (semaines 1 et 2, 3 à 6, 7 et après). Chaque phase augmente les séries et les tenues.
- Une séance se déroule étape par étape : personnage animé, minuteur, bips, consignes vocales, vibrations, écran maintenu allumé.
- Après chaque séance, tu notes la douleur en vert, orange ou rouge. Une séance rouge réduit la suivante de moitié. Deux semaines au vert débloquent la phase suivante.
- L'onglet Plus donne les signes d'urgence, les gestes à éviter, les limites du programme et les sources (Harvard Health, ACE, NICE, Cochrane, The Lancet).

Les données restent dans le navigateur du téléphone (`localStorage`). Effacer les données du site efface le suivi.

Ce programme ne remplace pas l'avis d'un médecin ou d'un kinésithérapeute.

## Lancer en local

Il faut Node.js 20.11 ou plus.

```
node serve.mjs
```

Le serveur écoute sur http://localhost:4173 (change le port avec la variable `PORT`). Le terminal affiche aussi l'adresse à ouvrir depuis un téléphone sur le même Wi-Fi.

L'installation sur l'écran d'accueil, l'usage hors ligne et l'écran maintenu allumé demandent du HTTPS. En local, seul `localhost` en bénéficie.

## Structure

| Fichier | Rôle |
|---|---|
| `js/data.js` | Exercices, doses par phase, planning de la semaine |
| `js/figure.js` | Poses du personnage animé |
| `js/session.js` | Déroulé de la séance, bips, voix |
| `js/store.js` | Données enregistrées, règles de phase et de réduction |
| `js/infos.js` | Textes de l'onglet Plus |
| `js/app.js` | Interface |
| `sw.js` | Service worker, cache hors ligne |
| `serve.mjs` | Serveur local |

Après chaque modification, change `VERSION` dans `sw.js`. Sinon les téléphones gardent l'ancienne version en cache.

## Déployer

Le site est statique. Sur Vercel :

```
npx vercel deploy --prod
```

`vercel.json` ajoute l'en-tête `X-Robots-Tag: noindex` et désactive le cache de `sw.js`.

## Licence

La police Barlow est sous licence OFL (`fonts/OFL.txt`).
