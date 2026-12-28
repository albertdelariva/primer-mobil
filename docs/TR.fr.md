# Exigences techniques · Premier smartphone

1. GitHub Pages depuis main sous primer-mobil/ avec chemins relatifs. HTML, CSS et JavaScript sans dépendances. Fragments pour éviter les 404. Polices locales OFL.

2. Choix manuel, région puis navigateur. GeoJS dispose de 3,5 secondes. Repli sur la première langue compatible ou l’anglais. VPN et réseaux mobiles peuvent fausser la région.

3. localStorage avec préfixe mf pour langue et étapes. Accord et réponses en mémoire uniquement. Échapper les entrées avant affichage. CSS A4 et accès clavier. PDF statique par langue. Le contrat reste en mémoire. Progression par système et type de compte. Les images externes sont chargées à la demande. Le fournisseur peut recevoir l’adresse IP.

4. ChatGPT Sites · Worker + D1 · POST · JSON ≤ 10 000 B · Origin · honeypot · SQL bind · 10/min · 100/24 h · HMAC(IP) 4/15 min, 10/24 h · dedup 5 min. Courriel facultatif et résumé privé à 9 h uniquement si nouveautés. Garder le destinataire hors du navigateur.

`POST /contact` · `application/json`

```json
{"lang":"ca","topic":"idea","message":"Exemple de proposta","website":"","email":""}
```

HTTP 201 · 400 / 403 / 405 / 413 / 415 / 422 / 429 / 503

GitHub Pages héberge le site. GeoJS reçoit l’IP pour estimer la région et choisir la langue sans GPS. Le choix manuel et les étapes restent dans le navigateur. Sans suivi d’audience propre. La boîte ChatGPT Sites conserve sujet, langue, date et texte pour examiner les idées. Un nouvel envoi efface les entrées de plus de 90 jours. Albert reçoit une synthèse privée sur Outlook avec l’adresse facultative pour répondre. Les copies suivent la conservation de cette boîte. Pour limiter les abus, un identifiant à clé secrète dérivé de l’IP disponible est dissocié après 24 h lors des envois suivants. Demandez l’accès ou l’effacement via ce formulaire. PDF statique par langue. Le contrat reste en mémoire. Progression par système et type de compte. Les images externes sont chargées à la demande. Le fournisseur peut recevoir l’adresse IP.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GeoJS](https://www.geojs.io/docs/v1/endpoints/geo/)
