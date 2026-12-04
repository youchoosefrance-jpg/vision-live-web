# JJ — Page spectateur Vision Live

Branche codex/jj-vision-live-style, base 53455cc4d9c6d157bd73656953a65a3d29166350 du dépôt vision-live-web. Préparation sans push.

## Présentation

Le logo reprend exactement le PNG logo_vision.png et les tracés JE de VisionLiveLogo.kt (Android eb9ba167), mêmes coordonnées et quatre nuances argentées. SVG en ligne avec PNG incorporé : aucune police ni image externe supplémentaire. Nom accessible « Vision Live ». Le cartouche reste sombre pour la lisibilité de l’argent, y compris en thème clair.

La préférence du navigateur sélectionne le fond clair ou sombre. Vidéo centrée et large, bouton Activer le son mis en avant sous l’image, bloc Son reçu et vumètre regroupés. À 360 pixels, boutons pleine largeur ; à 1280 pixels, commandes centrées. Mise au point clavier visible, contrôles de 48 pixels minimum, aucun défilement horizontal aux deux largeurs vérifiées.

Le calcul du niveau et ses messages n’ont pas changé. Les huit captures sont des états de test locaux : vidéo noire sans flux réel et niveau sonore simulé. Elles ne prouvent ni diffusion ni écoute physique. Les captures « avant » viennent de 53455cc avec clé remplacée et doublures réseau ; le thème sombre n’était pas géré auparavant. Toutes les captures ont été inspectées visuellement.

## Invariants et validation

- 22 tests navigateur Chromium réussis, zéro échec/ignoré, y compris connexion anonyme, direct.regarder, consentement audio, deux cycles couper/rétablir, reconnexion, remplacement de piste et frontières entre directs.
- Script vision-app strictement identique après normalisation CRLF/LF ; SHA-256 3247850492fbe8df5336ade1fc27d6c8559dbf5ebd8684071ccc379d80447209.
- CSP par empreintes conservée, empreinte du style recalculée ; scripts externes et intégrités SRI inchangés. Aucun unsafe-inline ni nouvel accès externe. tests/jj-invariants.cjs vérifie ces points sans afficher la clé de la base.
- Clé de préparation : __CLE_PUBLIQUE_ANON__. Claude remettra sa configuration publique avant publication.
- index.html inchangé. Seule spectateur-v8.html reçoit la présentation.

Commandes locales : `node tests/jj-invariants.cjs` puis `node --test tests/jd.test.cjs`.

Le test de captures écrit docs/jj/captures/apres-{light,dark}-{360,1280}.png. Pour reproduire l’avant, extraire spectateur-v8.html de la base dans un fichier local, remplacer sa clé par le marqueur puis définir JJ_HTML vers ce fichier et JJ_PHASE=avant ; exécuter le test « visual evidence » seulement. Les remplacements réseau et clés de test sont faits par le harnais ; aucune requête n’atteint les services.

Limites : Chromium local uniquement ; Safari/iPhone, codecs, réseau réel et préférence effective d’un téléphone restent à valider par Claude/Fred. Aucun déploiement, accès Supabase en service, migration, fabrication ou publication d’application.
