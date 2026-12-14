# NOVARO · Maqueta web del concesionario

Maqueta estática (HTML, CSS y JavaScript sin dependencias) de la web de NOVARO, concesionario de autos nuevos de marcas chinas.

## Cómo verla

Abre `index.html` en el navegador, o sírvela con cualquier servidor estático.

## Dónde cambiar cada cosa

| Qué | Dónde |
| --- | --- |
| Colores de la marca | Variables al inicio de `styles.css` (`--accent` es el naranja del logo) |
| Número de WhatsApp | `const WHATSAPP` al inicio de `app.js` |
| Modelos, precios y etiquetas | Arreglo `models` en `app.js` |
| Fotos del catálogo | `img/catalogo/` (el campo `img` de cada modelo es el nombre del archivo, sin `.webp`) |
| Fotos de portada | `img/portada/` |
| Logo | `img/logo/novaro-logo-header.svg` |

Los precios, testimonios, noticias y datos de contacto son de ejemplo.
