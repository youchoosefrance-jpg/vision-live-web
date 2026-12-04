# JO — ouverture du direct par lien public

Base : `a96ac3e43bb9f0f189e3002359fbf9faa25cafe4`.
Branche : `codex/jo-direct-link`. Aucun push ; clé `__CLE_PUBLIQUE_ANON__`.

## Comportement

`spectateur-v8.html?direct=<UUID>` lit uniquement le paramètre `direct`, une seule fois à l'ouverture. Il doit être unique, comporter exactement 36 caractères et respecter le format UUID hexadécimal avec tirets. Majuscules acceptées et normalisées ; valeurs vides, répétées, avec suffixe ou saut de ligne refusées. Aucun autre paramètre ni fragment utilisé.

La requête `accueil` existante fournit la même liste publique filtrée et limitée aux 100 éléments déjà affichables. Si le direct demandé est présent, `watch(d, true)` suit exactement le chemin du clic : `direct.regarder`, validation de l'admission et connexion LiveKit. L'identifiant du diffuseur vient de la liste, jamais de l'adresse. L'absence du direct, un lien malformé ou un refus `direct_termine`/`direct_introuvable` lors de l'admission donnent la carte JM indisponible et « Voir les directs en cours ». Le bouton revient au fonctionnement ordinaire de la liste sans relancer automatiquement le lien. Une erreur réseau conserve le message d'erreur existant, sans inventer la disponibilité d'un direct.

Aucune requête, route serveur, minuterie ou donnée d'authentification ajoutée. Un lien valide produit les mêmes deux appels que liste puis clic ; un lien absent/invalide ne produit que `accueil` et ne lance pas `direct.regarder`. Le son reste désactivé jusqu'au geste du visiteur et l'autorisation ne traverse pas un changement de direct. Le lien est un accès de navigation, jamais une autorisation ; un direct privé/absent de la liste ne peut pas être ouvert ainsi.

## Preuves

- **39 tests Chromium réussis**, zéro échec/annulation/ignoré : 31 conservés et 8 nouveaux cas JO. Réseau intégralement intercepté, SDK et médias simulés ; aucun accès au service.
- Cas JO : valide, inconnu, terminé entre liste/admission, terminé absent de la liste, formats invalides et doublons, paramètres étrangers/fragment ignorés, fragment seul, renouvellement et retour sans transfert du consentement audio.
- `node --test tests/jd.test.cjs` ; journal final local JO-web-all-tests.log (39,648 s).
- `node tests/jo-invariants.cjs` compare la base : audio/nettoyage, requête/admission/renouvellement, souscriptions/connexion, clic audio et styles identiques. CSP recalculée et vérifiée ; aucune source ou unsafe-inline ajoutée. `index.html` inchangé.
- Deux captures locales de la carte indisponible claire/sombre, largeur 360 px, inspectées. Les captures historiques JM régénérées restent identiques.

La limite existante de 100 directs est conservée : un direct hors de cette liste visible est traité comme indisponible. Pas de preuve de lecture Safari/iPhone réelle, de réseau mobile ou de son distant. Android JO peut partager ces liens ; tant que Claude n'a pas publié le web JO, la page antérieure ouvre simplement la liste. Claude remet la clé et décide seul du déploiement. Aucun déploiement, accès Supabase en service, migration ou secret réel dans cette préparation.
