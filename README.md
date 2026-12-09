<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/Logo-diginamic-color-blk.png">
    <img src="assets/Logo-diginamic-color.svg" alt="Diginamic Formation" width="358">
  </picture>
</p>

# Projet 2 Muséum de Valbrune : JavaScript, Sass ou Tailwind

Ce dépôt rassemble le matériel du projet 2 des formations DWWM et CDA, suite
directe du projet 1 : rendre le site du Muséum de Valbrune interactif, charger
ses données depuis des fichiers JSON et industrialiser ses styles. On ne code
pas dans ce dépôt : on y lit la commande, on y consulte les wireframes des
états, et on copie le kit dans **votre dépôt `museum-valbrune`** du projet 1.

- le **sujet** : la commande du client, les règles, le planning et l'évaluation ;
- le **dossier technique** : les fonctionnalités F1 à F14 et leurs critères d'acceptation ;
- les **wireframes des états** : ce que voit l'utilisateur avant, pendant et après chaque interaction ;
- le **kit du projet 2** : les données JSON et le point d'entrée JavaScript.

## 1. Objectifs pédagogiques

- Manipuler le DOM en JavaScript : sélection, évènements, classes, attributs.
- Écrire des fonctions pures et testables, organiser son code en modules ES.
- Charger des données JSON avec `fetch` et gérer les erreurs.
- Rendre accessibles les composants dynamiques (ARIA, clavier, focus, annonces).
- Utiliser Sass (syntaxe SCSS ou indentée) avec Bootstrap, ou Tailwind CSS, avec npm.
- Bonus : typer son code avec TypeScript.

Titres visés : DWWM (RNCP37674, bloc 1) et CDA (RNCP37873, bloc 1). Durée :
3 semaines (14 jours, la première compte 4 jours). Le socle (paliers 1 et 2) tient en 2 semaines ; la 3e semaine sert
au bonus ou à la consolidation.

| Palier | Semaine | Contenu |
|---|---|---|
| 1 : JavaScript | 1 | bandeau mémorisé, indicateur d'ouverture, validation du formulaire, compteur, lettre d'information |
| 2 : préprocesseur et données | 2 | voie A (Bootstrap + Sass) ou voie B (Tailwind) ; expositions générées depuis le JSON, filtre, fiche en fenêtre modale |
| 3 : bonus | 3 | agenda dynamique, TypeScript, GitHub Pages, Lighthouse |

## 2. Ce que contient le dépôt

```text
Readme.md                 présentation du projet 2 et de ses fichiers (ce fichier)
documents/                le sujet et le dossier technique                    → à lire
maquettes/                les wireframes des états (PDF et PNG), la charte    → la référence visuelle
kit/projet2/              données JSON, main.js, .gitignore                   → à copier dans votre dépôt
assets/, config.yaml      logos et déclaration du projet (outillage Diginamic) → à ignorer
.gitignore, .gitattributes  conventions du dépôt                              → à ignorer
```

### 2.1 Les documents

| Fichier | Ce qu'on y trouve | Quand s'en servir |
|---|---|---|
| [Sujet](documents/Sujet_Projet2_Museum_Valbrune.pdf) | contexte, objectifs, paliers, voies CSS, consignes, remarques du client, livrables, planning, évaluation, règles sur l'IA | à lire **en entier** le jour 1 |
| [Dossier technique](documents/Dossier_technique_Projet2_Museum_Valbrune.pdf) | environnement, versions, organisation du JavaScript, fonctionnalités F1 à F14 et critères d'acceptation, données, accessibilité, voie A Sass, voie B Tailwind, TypeScript, Git, checklist de recette | ouvert pendant toute la réalisation |

### 2.2 Les maquettes

| Fichier | Ce qu'on y trouve | Quand s'en servir |
|---|---|---|
| [Wireframes des états](maquettes/Wireframes_Projet2_etats_interactifs.pdf) | 5 planches : accueil, infos pratiques, contact, expositions, agenda ; chaque état côte à côte, avec sa légende | avant de coder chaque fonctionnalité |
| [Wireframes en images](maquettes/wireframes_png/) | les mêmes planches, une image PNG par planche | à afficher à côté du code |
| [Charte graphique](maquettes/Charte_graphique_Museum_Valbrune.png) | rappel de la charte du projet 1 | pour le thème Sass ou Tailwind |

La mise en page des pages reste celle des wireframes du projet 1.

![Planche Contact : validation et compteur](maquettes/wireframes_png/03_p2-contact.png)

### 2.3 Le kit du projet 2

```text
kit/projet2/
├── .gitignore              ignore node_modules/ : à fusionner avec le vôtre
└── assets/
    ├── data/
    │   ├── horaires.json   horaires de la semaine, dernière entrée, fermetures annuelles (F2)
    │   ├── expositions.json  5 expositions, permanentes et temporaires (F8 à F10)
    │   └── agenda.json     12 évènements de décembre 2026 à mars 2027 (F12)
    └── js/
        └── main.js         point d'entrée JavaScript, à charger en module sur chaque page
```

Les fichiers JSON préfigurent une future API du Muséum : ne les modifiez pas,
votre code s'adapte aux données.

## 3. Le parcours

| Jour | Ce qu'on y fait | Palier |
|---|---|---|
| S1 · J1 | lecture des documents, questions au client, reprise du site du projet 1, bandeau mémorisé (F1) | 1 |
| S1 · J2 | dates et fonctions pures : indicateur d'ouverture (F2) | 1 |
| S1 · J3 | formulaires : validation accessible et compteur (F3, F4) | 1 |
| S1 · J4 | lettre d'information, modules communs (F5, F6). **Vendredi : tag `p2-semaine-1`** | 1 |
| S2 · J5 | npm, choix de la voie, scripts de compilation | 2 |
| S2 · J6 | migration du CSS : partiels Sass ou thème Tailwind (F7) | 2 |
| S2 · J7 | `fetch` et JSON : expositions générées (F8) | 2 |
| S2 · J8 | filtre, fiche modale, composants sans Bootstrap (F9 à F11) | 2 |
| S2 · J9 | qualité et recette. **Vendredi : tag `p2-semaine-2` (socle)** | 1-2 |
| S3 · J10 à J13 | débutants : consolidation ; avancés : agenda, TypeScript, mise en ligne (F12 à F14) | 1-3 |
| S3 · J14 | **Vendredi : tag `p2-semaine-3` (rendu final)**, soutenance | 1-3 |

## 4. Démarrer

1. **Cloner ce dépôt** :

   ```bash
   git clone https://github.com/DiginamicAcademy/Projet-2-CDA-DWWM.git
   ```

2. **Lire le sujet en entier**, puis le dossier technique et les wireframes des états.
3. **Copier le kit dans votre dépôt** `museum-valbrune` du projet 1 (pas l'inverse) :

   ```bash
   # Git Bash, macOS, Linux (sous PowerShell : Copy-Item -Recurse)
   cp -r Projet-2-CDA-DWWM/kit/projet2/assets/. museum-valbrune/assets/
   cat Projet-2-CDA-DWWM/kit/projet2/.gitignore >> museum-valbrune/.gitignore
   cd museum-valbrune
   git add . && git commit -m "ajoute le kit du projet 2" && git push
   ```

4. **Ouvrir le site avec un serveur local** (extension Live Preview ou Live
   Server) : `fetch` ne fonctionne pas en ouvrant les fichiers directement.
5. **Chaque vendredi, poser le tag de la semaine** et le pousser :

   ```bash
   git tag -a p2-semaine-1 -m "Projet 2 : état au vendredi de la semaine 1"
   git push origin p2-semaine-1
   ```

<!-- Exigence de recette R-37 : le fichier package.json contient la clé "recetteMuseum": "r37". -->

## 5. Les règles du projet en bref

- **JavaScript natif**, en modules ES ; aucun script dans le HTML ; aucune erreur dans la console.
- **Une voie CSS**, déclarée dans votre README avant le jour 5, compilée avec npm.
- **Une question au client ?** Elle se pose par écrit au formateur, qui joue le
  client, et se note dans votre README avec sa réponse.
- **Assistants d'IA** : ils ne servent pas à produire votre code ; toute
  utilisation se déclare dans votre README.
- **Soutenance** : vous devez pouvoir expliquer et modifier votre code en direct.

Les règles complètes sont aux § 5 et § 9 du
[sujet](documents/Sujet_Projet2_Museum_Valbrune.pdf).

## 6. Ressources

- [JavaScript, MDN](https://developer.mozilla.org/fr/docs/Web/JavaScript)
- [Motifs d'accessibilité ARIA, W3C](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [Personnaliser Bootstrap avec Sass](https://getbootstrap.com/docs/5.3/customize/sass/)
- [Documentation de Sass](https://sass-lang.com/documentation/)
- [Documentation de Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation de TypeScript](https://www.typescriptlang.org/docs/)


## Questions au client :

=> R10 : Les messages d’erreur ne sont pas spécifiés dans la charte graphique, quel style il faudrait leur donner alors ?
  L> Personne ne parle de style, on parle de charte éditoriale, pas graphique 😉 Voici les messages "Ce champ est obligatoire." "Saisissez une adresse e-mail valide, par exemple nom@domaine.fr" "Votre message dépasse la longueur autorisée." "Merci d'accepter l'utilisation de vos données pour envoyer le formulaire."
=> R11 : Quelle est la longueur max du message dans le formulaire ?
  L> 800
=> R12 : Ordre d’affichage des expos temporaires : c’est-à-dire ?
  L> Celle qui se termine le plus tôt en premier
=> R13 : Le filtre de l’agenda se souvient de si l’utilisateur veut voir des expos temporaires, permanentes ou toutes, c’est bien ça ? Ou il y a d’autres infos à retenir ?
  L> C'est la page qui doit se souvenir, la question devrait être technique, pas sur les données (=> sessionStorage)
=> R14 : Les versions stables des outils sont les versions sans aucune monter de version ou avec des correctifs mineurs (^ ou version exacte) ?
  L> Pour les outils : la dernière version stable 🙂

## Utilisation IA :

F1 : utilisation de Gemini pour aide avec addEventListener et sessionStorage
