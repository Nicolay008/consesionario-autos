# NOVARO · Maqueta web del concesionario

Maqueta estática (HTML, CSS y JavaScript sin dependencias) de la web de NOVARO, concesionario de autos nuevos de marcas chinas.

## Cómo verla

Abre `index.html` en el navegador, o sírvela con cualquier servidor estático.

## Dónde cambiar cada cosa

| Qué | Dónde |
| --- | --- |
| Colores de la marca | Variables al inicio de `styles.css` (`--accent` es el naranja del logo) |
| Número de WhatsApp | `const WHATSAPP` al inicio de `app.js` (vacío = modo demostración: los botones muestran el mensaje en vez de abrir un chat) |
| Modelos, precios y etiquetas | Arreglo `models` en `app.js` |
| Fotos del catálogo | `img/catalogo/` (el campo `img` de cada modelo es el nombre del archivo, sin `.webp`) |
| Colores y ficha técnica de cada modelo | Objeto `DETAILS` en `app.js` (la clave es el `img` del modelo) |
| Tasas del simulador de cuotas | `TASA` (estándar) y `PROMO` (tasas preferenciales por modelo) en `app.js` |
| Hero (modelos, textos de fondo y datos) | Arreglo `HERO` en `app.js`; autos recortados y fondo de estudio en `img/hero/` |
| Fotos de los servicios | `img/portada/` y `img/fotos/` (sección "Servicios NOVARO" en `index.html`) |
| Favicon e íconos | `favicon.*`, `favicon-*.png`, `apple-touch-icon.png` y `site.webmanifest` en la raíz (también es el avatar del chat de WhatsApp) |
| Favoritos | Se guardan en el navegador (`localStorage`, clave `novaro:favoritos`) |
| Comparador | Hasta 3 modelos; link directo `#comparar/<img>,<img>` |
| Fotos de testimonios, noticias y asesoría | `img/fotos/` |
| Logo | `img/logo/novaro-logo-header.svg` |

Los precios, testimonios, noticias y datos de contacto son de ejemplo.

Cada modelo tiene su ficha en una ventana que se abre con `#modelo/<img>`, por ejemplo `index.html#modelo/byd-seal`, así se puede compartir el enlace directo.
