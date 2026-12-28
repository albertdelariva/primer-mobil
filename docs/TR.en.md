# Technical requirements · First smartphone

1. GitHub Pages from main under primer-mobil/ with relative paths. HTML, CSS and JavaScript without runtime libraries. Hash navigation avoids 404s. Local OFL fonts.

2. Manual choice, region, then browser. GeoJS has 3.5 seconds. Fall back to the first supported browser language or English. VPNs and mobile networks may distort IP estimates.

3. localStorage with mf prefix for language and steps. Agreement and app answers in memory only. Escape input before preview. A4 print CSS and keyboard access. Static PDF per language. The agreement stays in memory. Progress is stored by system and account type. External images load only when opened. Providers may receive your IP address.

4. ChatGPT Sites · Worker + D1 · POST · JSON ≤ 10 000 B · Origin · honeypot · SQL bind · 10/min · 100/24 h · HMAC(IP) 4/15 min, 10/24 h · dedup 5 min. Optional reply email and private 9 am digest only for new entries. Keep the destination out of the browser.

`POST /contact` · `application/json`

```json
{"lang":"ca","topic":"idea","message":"Exemple de proposta","website":"","email":""}
```

HTTP 201 · 400 / 403 / 405 / 413 / 415 / 422 / 429 / 503

Hosted on GitHub Pages. GeoJS receives your IP to estimate your region for language selection, without GPS. Your manual choice and setup steps stay in your browser. No site analytics. The ChatGPT Sites inbox stores topic, language, date and text to review suggestions. New submissions clear entries older than 90 days. Albert receives a private Outlook digest including optional reply emails. Copies follow that mailbox’s retention policy. For abuse prevention, when an IP is available we derive a keyed identifier and unlink it on subsequent submissions after 24 hours. Use this form to request access or deletion. Static PDF per language. The agreement stays in memory. Progress is stored by system and account type. External images load only when opened. Providers may receive your IP address.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GeoJS](https://www.geojs.io/docs/v1/endpoints/geo/)
