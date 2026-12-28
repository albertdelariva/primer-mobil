# Requisitos técnicos · Primer smartphone

1. GitHub Pages desde main bajo primer-mobil/ con rutas relativas. HTML, CSS y JavaScript sin dependencias. Fragmentos para evitar errores 404 y fuentes locales OFL.

2. Prioridad manual, región y navegador. GeoJS dispone de 3,5 segundos. Si falla, primer idioma compatible del navegador o inglés. La IP puede fallar con VPN o redes móviles.

3. localStorage con prefijo mf para idioma y pasos. Acuerdo y respuestas solo en memoria. Escapar entradas antes de mostrarlas. CSS para A4 y acceso por teclado. PDF estático por idioma. El contrato se queda en memoria. Progreso por sistema y tipo de cuenta. Las imágenes externas solo se cargan al abrir el ejemplo. El proveedor puede recibir la IP.

4. ChatGPT Sites · Worker + D1 · POST · JSON ≤ 10 000 B · Origin · honeypot · SQL bind · 10/min · 100/24 h · HMAC(IP) 4/15 min, 10/24 h · dedup 5 min. Formulario con correo opcional y resumen privado a las 9 solo con novedades. Sin dirección de destino en el navegador.

`POST /contact` · `application/json`

```json
{"lang":"ca","topic":"idea","message":"Exemple de proposta","website":"","email":""}
```

HTTP 201 · 400 / 403 / 405 / 413 / 415 / 422 / 429 / 503

GitHub Pages aloja la web. Para elegir idioma, GeoJS recibe la IP y estima la región sin GPS. La selección manual y los pasos se guardan en el navegador. Sin analítica propia. El buzón de ChatGPT Sites guarda tema, idioma, fecha y texto para revisar propuestas. Al recibir envíos se eliminan los de más de 90 días. Albert recibe un resumen privado en Outlook con el correo opcional para responder. Las copias siguen la retención de esa cuenta. Para limitar abusos, si hay IP generamos un identificador con clave secreta que desvinculamos en nuevos envíos tras 24 horas. Puedes pedir acceso o supresión por este formulario. PDF estático por idioma. El contrato se queda en memoria. Progreso por sistema y tipo de cuenta. Las imágenes externas solo se cargan al abrir el ejemplo. El proveedor puede recibir la IP.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [GeoJS](https://www.geojs.io/docs/v1/endpoints/geo/)
