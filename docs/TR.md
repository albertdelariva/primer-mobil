# Requisits tècnics · Primer smartphone

1. GitHub Pages des de main. Tots els fitxers van sota primer-mobil/ amb rutes relatives. HTML, CSS i JavaScript sense dependències d’execució. Enllaços amb fragment per evitar errors 404. Tipografies locals amb llicències OFL.

2. Prioritat d’idioma manual, regió i navegador. En mode automàtic, GeoJS té 3,5 segons. Si falla, es manté la primera llengua compatible del navegador o l’anglès. La regió IP pot ser errònia amb VPN o xarxes mòbils.

3. localStorage amb prefix mf per a idioma i passos. L’acord i les respostes sobre apps només viuen en memòria. Escapar les entrades abans d’inserir-les a la previsualització. CSS per a impressió A4 i navegació amb teclat. PDF estàtic per idioma. Les dades del contracte es queden en memòria. El progrés es desa per sistema i tipus de compte. Les imatges externes només es demanen en obrir l’exemple. El proveïdor pot rebre l’adreça IP.

4. ChatGPT Sites · Worker + D1 · POST · JSON ≤ 10 000 B · Origin · honeypot · SQL bind · 10/min · 100/24 h · HMAC(IP) 4/15 min, 10/24 h · dedup 5 min. Formulari amb correu opcional i resum privat a les 9 només amb novetats. Cap adreça del destinatari al navegador.

`POST /contact` · `application/json`

```json
{"lang":"ca","topic":"idea","message":"Exemple de proposta","website":"","email":""}
```

HTTP 201 · 400 / 403 / 405 / 413 / 415 / 422 / 429 / 503

GitHub Pages allotja la web. Per triar l’idioma, GeoJS rep la IP i n’estima la regió, sense GPS. La tria manual i els passos de configuració es desen al navegador. Sense analítica pròpia. La bústia de ChatGPT Sites desa tema, idioma, data i text per revisar propostes. En rebre nous enviaments s’eliminen els de més de 90 dies. L’Albert rep un resum privat a Outlook amb el correu opcional per poder respondre. Les còpies del correu segueixen la conservació de la bústia de destinació. Per limitar abusos, quan tenim la IP generem un identificador amb clau secreta que es desvincula en nous enviaments passades 24 hores. Pots demanar accés o supressió des d’aquest formulari. PDF estàtic per idioma. Les dades del contracte es queden en memòria. El progrés es desa per sistema i tipus de compte. Les imatges externes només es demanen en obrir l’exemple. El proveïdor pot rebre l’adreça IP.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GeoJS](https://www.geojs.io/docs/v1/endpoints/geo/)
