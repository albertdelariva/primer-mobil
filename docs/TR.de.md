# Technische Anforderungen · Erstes Smartphone

1. GitHub Pages ab main unter primer-mobil/ mit relativen Pfaden. HTML, CSS und JavaScript ohne Laufzeitbibliotheken. Fragmentnavigation verhindert 404. Lokale OFL-Schriften.

2. Manuelle Wahl vor Region vor Browser. GeoJS hat 3,5 Sekunden. Rückfall auf erste unterstützte Browsersprache oder Englisch. VPN und Mobilfunk können die Region verfälschen.

3. localStorage mit Präfix mf für Sprache und Schritte. Vertrag und App-Antworten nur im Arbeitsspeicher. Eingaben vor Vorschau maskieren. A4-Druck und Tastaturbedienung. Statische PDF pro Sprache. Der Vertrag bleibt im Arbeitsspeicher. Fortschritt pro System und Kontoart. Externe Bilder laden erst beim Öffnen. Anbieter können die IP-Adresse erhalten.

4. ChatGPT Sites · Worker + D1 · POST · JSON ≤ 10 000 B · Origin · honeypot · SQL bind · 10/min · 100/24 h · HMAC(IP) 4/15 min, 10/24 h · dedup 5 min. Freiwillige Antwortadresse und private Zusammenfassung um 9 Uhr nur bei neuen Nachrichten. Empfängeradresse nicht im Browser speichern.

`POST /contact` · `application/json`

```json
{"lang":"ca","topic":"idea","message":"Exemple de proposta","website":"","email":""}
```

HTTP 201 · 400 / 403 / 405 / 413 / 415 / 422 / 429 / 503

Hosting bei GitHub Pages. GeoJS erhält die IP zur regionalen Sprachwahl ohne GPS. Manuelle Auswahl und Einrichtungsschritte bleiben im Browser. Keine eigene Analyse. Das Postfach bei ChatGPT Sites speichert Thema, Sprache, Datum und Text für die Auswertung. Neue Eingänge löschen Einträge über 90 Tage. Albert erhält eine private Outlook-Zusammenfassung mit freiwilliger Antwortadresse. Kopien unterliegen der Aufbewahrung des Postfachs. Zum Schutz vor Missbrauch wird bei verfügbarer IP eine Kennung mit geheimem Schlüssel gebildet und bei neuen Einsendungen nach 24 Stunden entfernt. Zugang oder Löschung über dieses Formular anfragen. Statische PDF pro Sprache. Der Vertrag bleibt im Arbeitsspeicher. Fortschritt pro System und Kontoart. Externe Bilder laden erst beim Öffnen. Anbieter können die IP-Adresse erhalten.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GeoJS](https://www.geojs.io/docs/v1/endpoints/geo/)
