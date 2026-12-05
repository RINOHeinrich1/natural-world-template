# Natural World — Template ONIR-CMS v1.2.0

Template visuel éditorial et conversationnel inspiré d'une maquette de conservation de la nature. L'archive `release/natural-world-1.2.0.onirtech-template` est importable telle quelle depuis **ONIR-CMS → Templates visuels → Importer**.

## Version 1.2.0 — sections standard et sources génériques

Voir [ADR NW-001](docs/adr/NW-001-sections-standard-et-sources.md).

- Le menu mobile hamburger utilise la même collection `navigation` que le desktop : libellés, destinations (section, conversation ou URL externe) et ordre modifiables.
- Dans l'éditeur V2, **Sections de la page** (`page_sections`) permet d'ajouter, retirer et ordonner les sections. Les sept emplacements d'origine restent disponibles et conservent leurs paramètres ; huit modèles standard sont répétables (couverture, présentation, cartes, chiffres clés, témoignages, galerie, bannière, texte + image). Les nouveaux éléments ont un identifiant stable généré par le studio. L'ordre se règle par Position.
- Les liens vers une section absente ne sont pas affichés ; réaffecter ou supprimer leurs entrées dans le studio. Le chat et le footer restent structurels, même si toutes les sections éditoriales sont retirées.
- L'accès flottant au chat est configurable. Les palettes, polices locales, images et contenus des sections standard sont éditables sans HTML libre. Les sections historiques utilisent leurs paramètres historiques et la palette globale ; les régions V2 ciblent les éléments principaux et les instances indépendantes.
- Le chat affiche `message.sources`, les fiches imbriquées, les médias natifs, les liens de secours et l'état `sourceEnrichment`. Les messages historiques restent compatibles. Le template ne déclenche aucune récupération supplémentaire.

Tests : `npm test`, `npm run build`, `npm run validate`, `npm run pack`. Puis avec Python Playwright et Chromium : `python tests/browser-sections-sources.py`, `python tests/browser-smoke.py`, `python tests/browser-page-scroll.py`. Vérifier également l'éditeur réel et les URL signées en préproduction. Les aperçus du catalogue n'ont pas encore été renouvelés.

## Corrections v1.0.2

- Défilement : fonctionnement dans une iframe à hauteur fixe, même quand le défilement de l'iframe est désactivé par l'hôte. Le composant propose également `actions.resize(hauteur)` à l'hôte pour les intégrations qui adaptent automatiquement la hauteur. Sans iframe, le site peut défiler avec la page.
- Paramètre `site_settings` : intitulés et libellés des informations légales et navigation de retour.
- Paramètre `legal_pages` : pages légales structurées et éditables, chacune avec un `slug`, un `title`, une `introduction`, un `published` et un tableau de `sections` (`heading` et `content`). Les liens apparaissent dans le footer et les documents s'ouvrent dans le même template, sans appel réseau ni perte de la conversation.
- Une politique de confidentialité publiée est aussi accessible depuis le formulaire de démarrage si aucun lien de consentement externe n'est fourni par l'hôte.

## Configurer les documents légaux

Dans les paramètres du template, ouvrir **Pages légales globales** et modifier les pages proposées : **Politique de confidentialité**, **Conditions générales**, **Mentions légales** et **Politique relative aux cookies**. Ajouter des sections selon les besoins. Un champ `content` accepte jusqu'à 2 000 caractères par section. Les quatre documents sont **non publiés par défaut** parce que les textes d'exemple ne sont pas des mentions légales juridiquement validées. Activer **Publier et afficher dans le pied de page** uniquement après rédaction et validation par l'éditeur du site.

Les URL externes de consentement éventuellement fournies par ONIR-CMS restent prioritaires ; les documents locaux n'altèrent pas le système de consentement de l'hôte.

## Source et build

- `src/ui.js` : design + logique de navigation locale + conversation.
- `src/styles.js` : CSS intégré au Shadow DOM, scroll de secours iframe.
- `src/index.js` : Custom Element autonome, réception du contexte ONIR-CMS et notification de hauteur.
- `src/manifest.mjs` : métadonnées et paramètres structurés.
- `tools/build-installable.mjs` : regroupe les sources en `dist/index.js` et génère l'intégrité SRI.
- `tools/pack-installable.mjs` : crée l'archive `.onirtech-template`.

Exécuter : `npm test`, `npm run build`, `npm run validate`, `npm run pack`.

Validation effectuée en local, avec tests de schéma, SRI et parcours Chrome dans une iframe à défilement externe désactivé. La validation et l'import dans l'instance de production d'ONIR-CMS restent à effectuer par le propriétaire de l'instance.


## Version 1.0.3 — correction du défilement en mode page / Web Component

Le mode `web-component` sur la page `/l/<token>` ne crée pas d’iframe. La version 1.0.2 n’activait son défilement interne que lorsque `window.parent !== window`, ce qui ne couvre pas les conteneurs Next.js `main.chat-page.template-page > div.template-host`.

Désormais, Natural World v1.0.3 détecte un conteneur parent avec `overflow-y: hidden` ou `clip`, ou un document bloqué au défilement. Un Custom Element de secours devient alors défilable, à hauteur de viewport. Si le document ou un parent possède déjà un défilement fonctionnel, le template ne l’intercepte pas. La page conserve sa configuration légale de v1.0.2.

Tests supplémentaires : `python tests/browser-page-scroll.py`, `python tests/browser-smoke.py`. Les tests ne simulent pas les styles propriétaires de preprod : si le défilement reste bloqué, vérifier les styles calculés de `.chat-page` et `.template-host` dans DevTools.


## Version 1.1.0 — zones d’inspection

Natural World déclare désormais ses zones éditables pour le curseur d’inspection
ONIR-CMS (ADR-0105) :

- En-tête, couverture, mission, initiatives, impact, témoignages ;
- conversation, galerie, bannière finale, pied de page, pages légales ;
- paramètres locaux et paramètres partagés (`appearance`).

Le mode V1 filtre l’inspecteur du studio ; il ne modifie pas directement le DOM
du template.
