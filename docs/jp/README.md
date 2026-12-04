# JP — aperçu statique des liens Vision Live

Base : `ea5767fc5dc5ffbaf39dbe2591e68ae29889d7f0`.
Branche : `codex/jp-link-preview`. Préparation locale, sans push.

## Livrable

Dans le head de spectateur-v8.html : og:title « Vision Live — direct en cours », description française, image absolue HTTPS sur youchoosefrance-jpg.github.io, type website, URL canonique de la page, dimensions/type/texte alternatif de l'image ; twitter:card summary_large_image et titre/description/image cohérents. Favicon PNG 64×64, V argenté sur carré sombre arrondi ; source SVG incluse.

`assets/vision-live-preview.jpg` : **1200×630, 57 089 octets**, sous 300 000 octets. Le logo reprend exactement le SVG JJ existant (PNG Vision et tracés Live intégrés) ; fond sombre, texte « Regardez le direct » et signature « Les yeux ailleurs. Le moment, ensemble. ». Composition rendue localement avec Chromium en JPEG qualité 90, sans ressource externe. Le premier rendu PNG dépassait 300 Ko ; le JPEG demandé comme alternative reste net et respecte la limite. `docs/jp/render-assets.cjs` permet de reproduire les fichiers, sans modifier la page ou contacter le service.

Le script, le corps de page, les styles et **la CSP entière sont identiques à la base**, notamment les empreintes script/style. img-src autorisait déjà 'self'. Seule la clé publique redevient le placeholder __CLE_PUBLIQUE_ANON__ pour la livraison. index.html inchangé. Aucun changement de routage ?direct=, audio, admission, renouvellement ou serveur.

## Vérification

`node --test tests/jd.test.cjs` : **40 tests Chromium réussis**, les 39 tests précédents conservés et un test JP. Celui-ci vérifie unicité/valeurs des métadonnées, URL absolue, type et taille de la favicon, décodage réel des fichiers image (1200×630 et 64×64), poids sous 300 Ko, absence d'appel API avec clé de préparation, script et CSP identiques. Toutes les requêtes du banc sont interceptées localement. Les captures historiques restent identiques.

`node tests/jp-invariants.cjs` : preuves supplémentaires d'identité script/style/corps/CSP/index et empreinte de l'image, conservées dans invariants.json. L'image JPEG, la favicon et la capture PNG de l'aperçu complet ont été inspectées visuellement. La capture n'est pas un écran WhatsApp réel. Les 300 Ko concernent l'image JPEG publiée, pas la capture de preuve PNG.

## Limites

Aperçu **statique et générique**, commun à tous les UUID. Le titre demandé « direct en cours » ne reflète pas l'état réel du direct : il reste identique après un arrêt. og:url pointe sur la page spectateur sans paramètres ; le routage existant lit toujours ?direct= sur le lien ouvert. Aucun nom/titre de diffuseur, identifiant, jeton, secret ou donnée de session n'est intégré aux métadonnées.

Les tests ne prouvent pas le rendu ni le cache des applications WhatsApp/SMS/mail, qui peuvent afficher des aperçus différents ou aucun aperçu. Après publication par Claude, vérifier sur téléphone l'image et le lien effectivement ouvert, notamment la conservation du paramètre direct par l'application cible. Les fichiers doivent être publiés avec la page ; leurs URL publiques ne sont pas vérifiées en service ici.

Aucun push, déploiement, accès Supabase en service, migration, fabrication d'application ou modification des protections Windows. Claude remet la clé et décide seul de la publication.
