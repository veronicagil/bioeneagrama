# Web de Bioeneagrama · cómo usarla

La web está en la carpeta **`sitio/`**. Es HTML, CSS y JavaScript simples: no hay que instalar nada.

```
sitio/
├── index.html                 ← la página principal
├── blog/index.html            ← la lista de reflexiones
├── blog/dar-el-paso/index.html← la primera nota completa
├── 404.html                   ← página de "no encontrado"
├── assets/css/site.css        ← colores, tipografías y diseño
├── assets/js/site.js          ← menú, eneatipos, formulario
├── assets/img/                ← todas las fotos y logos
├── robots.txt, sitemap.xml    ← para Google
└── vercel.json
```

## Cómo verla en tu compu

Abrí una terminal de PowerShell en la carpeta `bioeneagrama-web` y pegá:

```powershell
cd sitio; npx serve .
```

(si no tenés Node, pedímelo y la levanto yo). Después abrí la dirección que aparece, por ejemplo `http://localhost:3000`.

## Cómo cambiar un texto

1. Abrí `sitio/index.html` en VS Code.
2. Buscá el texto con **Ctrl + F**, cambialo y guardá.
3. No borres lo que está entre `<` y `>`: eso es el "esqueleto".

## Cómo cambiar una foto

Reemplazá el archivo en `sitio/assets/img/` por otro **con el mismo nombre** (por ejemplo `hero.jpg`). Que sea JPG y de unos 900 px de ancho.

## Cómo cambiar el mensaje de un botón de WhatsApp

Cada botón tiene `data-wa="Hola Verónica, ..."`. Cambiá ese texto entre comillas.

## Cómo agregar una nota al blog

1. Copiá la carpeta `sitio/blog/dar-el-paso` y ponele un nombre nuevo, corto y sin tildes ni espacios (por ejemplo `sitio/blog/el-cuerpo-habla`).
2. Abrí el `index.html` de la carpeta nueva y cambiá lo marcado con ✏️: título, descripción, y el texto entre "desde acá" y "hasta acá". Cada párrafo va entre `<p>` y `</p>`.
3. En `sitio/blog/index.html`, copiá el bloque `<a class="entrada" ...> ... </a>` y pegalo arriba del que ya está. Cambiá el enlace (`/blog/el-cuerpo-habla/`), la foto, el título y el resumen.
4. (Opcional) Sumá la dirección nueva a `sitio/sitemap.xml`.

## Cómo se publica

La idea es sumar la carpeta `sitio/` al mismo proyecto de Vercel donde vive el test (`bioeneagrama`), así todo queda en una sola dirección y el test sigue funcionando igual en `/test.html`. Una vez conectado a GitHub, cada cambio que se guarda y se sube se publica solo, en uno o dos minutos.

## Suscripciones

El formulario "Recibí las próximas reflexiones" manda cada suscripción a tu **Formspree** (formulario `xnjwgnle`): te llega un mail y queda guardada en el panel de Formspree. Desde ahí copiás los correos a tu servicio de envío de mails.
