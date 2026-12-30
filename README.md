# Flor de Cerca · Sitio web

Florería boutique — *Un detalle que florece.*

Sitio estático (HTML, CSS y JavaScript sin dependencias). No necesita instalación ni compilación: se puede abrir con doble clic en `index.html` o publicarse tal cual en cualquier hosting estático (Netlify, Vercel, GitHub Pages, Cloudflare Pages, un hosting tradicional…).

---

## 1. Antes de publicar (lo único obligatorio)

Abre **`js/config.js`** y completa:

| Campo | Qué poner | Ejemplo de formato |
|---|---|---|
| `contact.whatsapp` | Número con código de país, **solo dígitos** | `"521"` + 10 dígitos |
| `contact.instagram` | Usuario **sin @** | `"flordecerca"` |
| `contact.hours` | Horario (opcional) | texto libre |
| `contact.area` | Zona o ciudad que atienden (opcional) | texto libre |
| `contact.note` | Nota sobre pedidos (opcional) | texto libre |
| `contact.email` | Correo (opcional) | texto libre |

- Mientras `whatsapp` esté vacío, los botones de pedido muestran un aviso elegante con el mensaje preparado y un botón para copiarlo. En cuanto pongas el número, todos los botones abren WhatsApp directamente.
- Los campos vacíos se ocultan solos: no aparece ningún dato inventado.

## 2. Mensajes de WhatsApp

En `js/config.js` → `messages` puedes reescribir los mensajes que se envían:
`general` (botones generales), `category` (tarjetas del catálogo, usa `{categoria}`), `product` (productos, usa `{producto}`), y la introducción y cierre del formulario «Diseña tu detalle».

## 3. Catálogo y productos

Todo está en **`js/catalog.js`**.

- **Categorías**: nombre, descripción, foto (`image`) y la ilustración que se muestra mientras no haya foto.
- **Productos**: la lista empieza vacía. Al agregar el primero, la página muestra automáticamente una galería con filtros por categoría y retira el aviso de «catálogo próximamente». Cada producto tiene su botón «Pedir este diseño» con un mensaje de WhatsApp propio.

```js
{
  name: "Nombre del diseño",
  category: "romanticos",        // id de la categoría
  description: "Descripción breve.",
  price: "",                     // texto libre; vacío = «Cotizar»
  image: "assets/img/productos/nombre.webp",
  imageAlt: "Descripción de la foto",
  featured: false,               // true = etiqueta «Favorito»
},
```

Coloca las fotografías en `assets/img/` (recomendado: `.webp`, vertical 4:5, unos 1200 px de alto).

## 4. Opciones de «Diseña tu detalle»

En `js/config.js` → `builder`: ocasiones, tipos de arreglo, colores (con su muestra) y rangos de presupuesto. Si `budgetRanges` está vacío se muestra un campo de texto libre.

El formulario no guarda datos: solo arma el mensaje y abre WhatsApp.

## 5. Fotografías ambientales (opcional)

`js/config.js` → `images.hero` y `images.essence`. Si están vacías se usan las ilustraciones de la marca; si pones una ruta, la foto sustituye a la ilustración en ese espacio.

## 6. Colores y tipografías

Al inicio de **`css/styles.css`** (`:root`) están todas las variables:
`--cream` (#F4E6DD) y `--wine` (#5E1C1C) son los colores del logotipo; el resto de la paleta deriva de ellos.
Tipografías: Cormorant Garamond (títulos) y Montserrat (textos), alojadas localmente en `assets/fonts/`.

## 7. Identidad visual

- `assets/brand/` — logotipo vectorizado desde el original: completo, flor, logotipo en texto, ornamento, versiones claras, favicon e iconos.
- `assets/illustrations/` — ilustraciones botánicas construidas con la flor del logotipo: rama del inicio, rama del contacto y un arreglo por categoría (ramo envuelto, caja sombrerera, florero, mini ramo y ramo con tarjeta). Son SVG: se pueden reemplazar por otros dibujos o fotos manteniendo el mismo nombre de archivo.

## 8. Dirección del sitio

El sitio se publica con GitHub Pages en **https://joss54wh.github.io/flor-de-cerca/**. Cada cambio que se sube a la rama `main` se publica solo en uno o dos minutos.

### Cuando tengas dominio propio

1. En GitHub: Settings → Pages → Custom domain, escribe tu dominio y sigue las instrucciones de DNS.
2. En `js/config.js` → `site.url` y en `index.html` (`og:url`, `og:image`, `canonical` y los datos estructurados) cambia `https://joss54wh.github.io/flor-de-cerca/` por tu dominio.

## 9. Estructura

```
index.html               Página (textos de las secciones)
css/styles.css           Estilos y variables de marca
js/config.js             Contacto, WhatsApp, Instagram, fotos y opciones   ← editar
js/catalog.js            Categorías y productos                            ← editar
js/main.js               Funcionamiento (no requiere cambios)
assets/brand/            Logotipo, favicon, imagen para redes
assets/illustrations/    Ilustraciones de la marca
assets/fonts/            Tipografías
assets/img/              Tus fotografías
site.webmanifest, robots.txt
```

## Siguiente etapa (tienda en línea)

La estructura de productos ya está separada de la página, así que el carrito y los pagos pueden agregarse después leyendo la misma lista de `js/catalog.js`, sin rediseñar el sitio.
