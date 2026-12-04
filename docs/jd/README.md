# JD — complément au-dessus de la page Claude

Base exacte : `94d3540212218139db86f2b7603e9a62d19d9179`, récupérée depuis GitHub en lecture seule. Branche `codex/jd-web-followup`. Aucun accès au serveur Supabase ni à la page en service.

La correction Claude résout déjà le simple TrackMuted → TrackUnmuted. Le supplément conserve son drapeau wantSound et sa logique de consentement au clic. Deux cas supplémentaires sont reproduits par les tests avant correction :

1. Reconnecting suspend le lecteur ; Reconnected n'appelait pas activateSound.
2. TrackUnsubscribed nettoie le lecteur ; une nouvelle piste micro du même diffuseur, dans le même direct, n'appelait pas activateSound après abonnement.

Les deux événements relancent maintenant la lecture seulement si wantSound est vrai, la piste disponible et le diffuseur non muet. Les protections d'identité/génération restent présentes. Pas de nouvelle activation au premier affichage ou dans un nouveau direct ; refus autoplay toujours signalé avec bouton manuel. Le changement de diffuseur/direct n'hérite pas du choix précédent.

22 tests navigateur passent, sans requête extérieure non interceptée : 15 régressions IW, quatre cas JD initiaux, trois nouveaux cas (reconnexion, remplacement, absence d'activation ou diffuseur toujours muet). Les deux nouveaux scénarios positifs étaient rouges sur 94d3540, avec audio.muted toujours true. Les tests utilisent des doubles SDK, auth, lecteur et analyseur ; pas d'écoute physique ni d'affirmation sur l'état natif du Redmi.

`npm ci` puis `npm test` pour un poste de revue disposant de Node et du navigateur Playwright correspondant. Richard a utilisé Playwright déjà installé, sans installation réseau. Les captures dans `captures/` sont des fixtures locales de démonstration, pas l'état du service.

**Avant publication par Claude :** l'emplacement meta vision-anon-key est volontairement ramené à `__CLE_PUBLIQUE_ANON__`, conformément au mandat de préparation sans clé réelle. Renseigner la même clé publique de déploiement que précédemment. Aucun secret serveur. Ce remplacement ne change pas la CSP ; l'empreinte du script a été recalculée et testée. `index.html` reste inchangé. Le bundle ajoute aussi les tests et leurs fichiers npm, absents de cette branche publiée.

La préparation initiale `196bc264` n'est pas à empiler : ce commit repart directement de 94d3540. La version Android 437 `eb9ba167` est indépendante de cette mise à jour web.
