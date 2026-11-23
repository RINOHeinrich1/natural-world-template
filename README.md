# Natural World — Template ONIR-CMS v1.1.0

Template visuel éditorial et conversationnel inspiré d'une maquette de conservation de la nature. L'archive `release/natural-world-1.1.0.onirtech-template` est importable telle quelle depuis **ONIR-CMS → Templates visuels → Importer**.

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
