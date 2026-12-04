# JM — Cartes d’état du spectateur

Base vision-live-web 14dee075530e6cf681209491e0d681de3879a647 ; branche codex/jm-viewer-states. Préparation sans push, clé __CLE_PUBLIQUE_ANON__.

## États

| Carte | Déclencheur |
| --- | --- |
| Connexion au direct… | Ouverture du direct, avant fin de connexion à la salle. |
| En attente de l’image du diffuseur | Salle rejointe sans piste vidéo attachée. |
| Connexion perdue, nouvelle tentative… | Événement Reconnecting, pendant la tentative existante du SDK. |
| Le direct est terminé | Départ du diffuseur attendu, fin de piste selon la logique existante, réponse direct_termine ou raison SDK ROOM_DELETED. |
| Ce direct n’existe pas ou n’est plus disponible | direct_introuvable, échec de connexion, expiration ou autre fermeture non identifiée comme fin de direct. Le statut existant conserve le détail. |

Une seule carte remplace le rectangle vidéo ; rôle status et aria-live polite, texte via textContent. Thèmes JJ conservés. Une piste vidéo reçue masque la carte hors reconnexion. À Reconnected, une piste encore attachée rétablit l’image ; si la piste a été retirée pendant la reconnexion, la carte attend la nouvelle subscription. Les callbacks périmés gardent leur contrôle d’époque et ne peuvent pas effacer une carte terminale.

« Retour de l’image » est ici piloté par les événements de piste/salle, pas par l’inspection de pixels décodés. Les mécanismes existants d’autoplay et « Lire la vidéo » restent en place. Aucun mécanisme réseau de relance ajouté : le texte de nouvelle tentative ne dure que pendant la reconnexion existante, puis l’échec terminal devient indisponible.

## Invariants

resetMeter, clearAudio, activateSound, request, grant et le gestionnaire de clic du son sont identiques à la base après normalisation des fins de ligne. wantSound et ses chemins de reprise restent présents, couverts par les tests JD. Ajout de gardes d’époque après subscriptions pour ne pas rendre un état d’attente après une fermeture synchrone. Les abonnements, autorisations, échéances et requêtes ne sont pas modifiés.

CSP script/style recalculée par empreintes, aucun unsafe-inline ni source externe nouvelle. SDK LiveKit 2.15.6 local vérifié contre le SRI exact de la page ; son enum ROOM_DELETED est présent. La comparaison de raison exige une valeur définie : une déconnexion sans raison n’est jamais présentée comme une fermeture de salle. index.html inchangé. Claude remet la clé publique avant publication.

## Validation

31 tests Chromium réussis, zéro échec/annulation/ignoré : les 22 tests antérieurs plus 9 tests JM. Un test par carte, disparition au retour vidéo, reconnexion avec retrait de piste, fermeture de salle vs raison inconnue, callbacks périmés et nouveau direct après retour. Toutes les requêtes sont interceptées ; valeurs de test jetables uniquement. Durée finale : environ 15 secondes.

20 captures des cartes : cinq états × 360/1280 × clair/sombre, inspectées. Quatre captures supplémentaires du lecteur avec piste simulée sont également conservées (video-*). Aucun débordement horizontal constaté par les tests. Les captures sont des états simulés ; pas un essai physique ou une preuve de transport vidéo/audio. Safari/iPhone et réseau réel restent à valider.

```text
node --test tests/jd.test.cjs
node tests/jm-invariants.cjs
node tests/jm-invariants.cjs CHEMIN_DU_SDK_UMD_LOCAL
```

Le troisième appel ajoute la vérification facultative du SDK par SRI ; sans chemin, les invariants applicatifs restent vérifiés et les champs SDK sont inconnus. Le fichier invariants.json livré correspond au passage avec le SDK local vérifié. Les tests de captures écrivent docs/jm/captures.

Aucun accès Supabase en service, migration, publication ou déploiement. Aucun APK produit.
