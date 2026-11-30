# Bitácora de cambios — Rediseño del portafolio

## Etapa 8 · Nueva foto de la home
- Retrato de estudio con fondo oscuro, recortado a 4:5 (1200×1500 px, 153 kB), en `assets/img/dante_inicio.jpg`.
- El panel de la foto pasó al azul noche del sitio y se mostró la foto tal cual: se desactivó la mezcla con fondo blanco (queda comentada en `home.component.css`, por si se vuelve a usar una foto de fondo blanco) y se quitó el solapamiento con el nombre, que dejaba texto oscuro sobre fondo oscuro.
- Se actualizaron el texto alternativo, las medidas y la imagen para compartir en redes (`og-dante.jpg`).

## Etapa 7 · SEO, imágenes y vista previa al compartir

### El problema de fondo
El sitio es una aplicación de una sola página alojada en GitHub Pages. Cualquier ruta profunda (por ejemplo `/proyectos/habia-una-vez`) respondía con el truco de `404.html`: estado HTTP 404 y siempre las mismas etiquetas de la home. Los buscadores la indexaban mal, y WhatsApp, LinkedIn, Facebook o X, que no ejecutan JavaScript, mostraban la misma tarjeta para todas las páginas.

### Qué se agregó
- **`scripts/prerender-rutas.js`** (se ejecuta solo con `npm run build:docs`): después de compilar, genera una página HTML real para cada ruta (13 en total, estado 200) con su propio `<title>`, descripción, `canonical`, Open Graph, Twitter Card, imagen y un resumen en texto dentro de `<app-root>` (oculto visualmente; Angular lo reemplaza al iniciar). Lee los textos de `data/proyectos.ts`, así que no hay que mantenerlos dos veces.
- **`sitemap.xml`** (12 URLs, con las imágenes principales), **`robots.txt`** y **`404.html`** (antes se copiaba a mano).
- **Imagen para compartir** `assets/img/og-dante.jpg` (1200×630, 70 kB): nombre, bajada y retrato. La usan todas las páginas que no tienen portada propia; las que tienen portada (hoy el Portal Educativo) usan la suya.
- **`index.html`**: `canonical`, `robots` con `max-image-preview:large`, `twitter:card` en `summary_large_image`, dimensiones y tipo de la imagen Open Graph, y datos estructurados (schema.org `Person`) con tus redes.
- Precarga de la foto de la home (mejora la carga de la primera pantalla).

### Cómo publicar
`npm run build:docs` (con Node 16). Ya no hace falta copiar `index.html` a `404.html`.

### Después de publicar
1. Dar de alta el sitio en Google Search Console y enviar `https://dantepileckas.github.io/sitemap.xml`.
2. Las redes guardan en caché la tarjeta: para forzar la actualización, usar el Depurador de Compartir de Facebook (también sirve para WhatsApp) y el Post Inspector de LinkedIn.


## Etapa 6 · Contenido validado, nueva paleta y marcadores de contenido

### Contenido (según los 3 documentos validados)
- **Arte y escena**: las cinco obras con su ficha, «La obra», «El desafío», «Mi participación» (con construcción de personajes), cita destacada y bloque de galería/multimedia. Los roles son los del documento: en *Cada loco con su puerta*, apoyo y gestión operativa de producción (no productor general exclusivo); en *Había Una Vez…*, solo actuación; en *Terapia Espejo*, actuación y sugerencias de texto.
- **Tecnología**: *Portal Educativo — Instituto San Antonio de Padua* (solo enlace al repositorio, sin enlace a la página en vivo), *Soluciones Conversacionales y Bots Transaccionales* (con el detalle por rubro y la nota de confidencialidad) y el bloque transversal *Cómo trabajo hoy*. Los tres proyectos de práctica siguen en «Para estudiar y aprender». Los contadores del filtro se actualizaron (Tecnología 5, Arte y escena 5, Exploraciones 0).
- **Exploraciones**: texto nuevo en la home (índice) y en `/proyectos`.
- Se quitó el enlace al Instagram de *Había Una Vez…* (no figuraba en los documentos).

### Paleta y tipografía
Todo el color sale de las variables de `src/styles.css` (bloque «Paleta formal»): fondos claros pizarra, tinta azul noche, azul sobrio como acento (`--acento`) y verde salvia oscuro como segundo color (`--verde`), con versiones claras para fondos oscuros. Contrastes verificados (texto principal 15:1, gris 6,2:1, azul 8:1, verde 5,5:1). Los títulos mantienen pesos livianos (300 a 400) y no se usan negritas pesadas.

### Foto de la home
`home.component.html` / `home.component.css`: la foto va en un panel con fondo propio (`--foto-fondo`), borde fino y sombra suave. El fondo blanco de la imagen se funde con el panel (`mix-blend-mode: multiply` dentro de un contexto aislado, que no depende de lo que haya detrás). Cómo reemplazarla: comentario `[REEMPLAZAR FOTO DE PORTADA]` en el HTML.

### Marcadores de contenido (galerías, videos y enlaces)
- Se agregó el interruptor `MOSTRAR_MARCADORES` en `data/proyectos.ts`: mientras falte una imagen o un video, el sitio muestra un marco punteado con la proporción correcta y su bajada. En `false`, se ocultan.
- En `data/proyectos.ts` se puede buscar `[INSERTAR IMAGEN`, `[INSERTAR VIDEO` y `[INSERTAR ENLACE`: cada marcador indica proyecto, bloque, descripción, proporción recomendada, nombre de archivo sugerido y qué campo completar.
- Los bloques de imagen, galería y video también tienen comentarios explicativos en `proyecto-detalle.component.html`.

### Componentes tocados
`data/proyectos.ts` (contenido y modelo: bloques `puntos`, `nota`, numeración de secciones, rótulos de fotos), `data/categorias.ts`, `data/enfoque.ts` (nuevo), `proyecto-detalle` (bloques nuevos, marcadores, caché de video, orden móvil), `proyectos` (bloque «Cómo trabajo hoy», destacados sin imagen), `home` (foto), `styles.css` (paleta).


## Etapas 5 a 7 (parcial) · Proyectos, obras de teatro y contenido en español

### Qué cambió
- **Todo el contenido visible está en español**: Sobre mí, Trayectoria (formación, certificaciones, experiencia, habilidades) y Contacto, incluidos los datos de los servicios, las fechas («Junio 2021», «Actualidad») y los textos accesibles. Quedan en su idioma solo nombres propios, marcas, herramientas y títulos como «Chatbot Architect».
- **Foto de la home**: nuevo retrato (`assets/img/dante_inicio.jpg`, recortado y optimizado, 126 kB). Su fondo blanco se funde con el papel de la página (`mix-blend-mode: multiply`). La foto anterior sigue en `assets/img` sin usarse. También es la imagen para compartir en redes.
- **Proyectos (`/proyectos`)** con filtro por categoría (`?categoria=tecnologia | arte-y-escena | exploraciones`):
  - *Tecnología*: el Portal educativo como proyecto destacado y, debajo, «Para estudiar y aprender» con el portal de noticias, el consultorio veterinario y el cotizador de autos (con sus enlaces originales).
  - *Arte y escena*: «programa de mano» con las cinco obras.
  - *Exploraciones*: en construcción, a la espera de material.
- **Página propia por proyecto** (`/proyectos/<slug>`): portal-educativo, sala-de-desesperacion, tension-acumulada, terapia-espejo, cada-loco-con-su-puerta, habia-una-vez. La cabecera cambia según la categoría (clara en Tecnología, oscura en Arte y escena) y el contenido se arma con bloques opcionales: texto, lista, personajes, pasos, cita, imagen, galería y video. Si un bloque no existe, no se muestra. Se agregó «siguiente proyecto» al pie.
- **Contacto**: las tarjetas pasaron de `div` clickeables a enlaces reales (con `mailto:` y apertura en pestaña nueva avisada).
- **Sobre mí**: se muestra solo la edad (se quitó la fecha de nacimiento completa) y se eliminó el `console.log` del pipe.

### Qué se retiró (y por qué)
| Elemento | Motivo |
|---|---|
| Componente `proyects` (tarjetas en cuadrícula) | Reemplazado por `proyectos` y `proyecto-detalle`; todo su contenido y sus enlaces pasaron a `data/proyectos.ts` |
| Tema prearmado de Angular Material (`indigo-pink.css`) en `angular.json` | Ninguna plantilla usa componentes de Material; el CSS global pasó de 79 kB a 5 kB y el paquete inicial de 516 kB a 442 kB |
| Duplicado «Google Workspace» en «Otros» (Habilidades) | Ya figuraba en «Investigación» |
| SpotiApp y El Pueblito | Estaban comentados en el código original y no entran en la nueva selección; los datos siguen en el historial del proyecto original |

### Dónde se edita el contenido
Todo está en `src/app/data/proyectos.ts` (instrucciones al comienzo del archivo). Las fotos de cada proyecto van en `src/assets/proyectos/<slug>/`. Los textos de las obras se redactaron a partir de lo publicado en Alternativa Teatral, en palabras propias; conviene revisarlos.


## Etapa 4 · Base editorial y nueva página de inicio

### Qué cambió
- **Inicio (`/inicio`)**: nueva portada tipográfica, índice de las tres dimensiones (Tecnología, Arte y escena, Exploraciones), manifiesto en sección oscura y cierre con contacto.
- **Base visual** (`src/styles.css`): tokens de color, tipografías autoalojadas (Fraunces, Instrument Sans, DM Mono), grilla de 12 columnas, utilidades y movimiento sutil que respeta `prefers-reduced-motion`.
- **Menú** (`navbar`): barra editorial con índice numerado; en móvil, menú a pantalla completa con `aria-expanded`, cierre con Esc y bloqueo de scroll.
- **Rutas en español**: `/inicio`, `/proyectos`, `/sobre-mi`, `/trayectoria`, `/contacto`. Las rutas anteriores (`/home`, `/aboute`, `/experence`, `/proyects`, `/contact`) redirigen a las nuevas.
- **Títulos por página** y metadatos en español (`lang="es"`, descripción, Open Graph).
- **Accesibilidad**: enlace «Saltar al contenido», foco al cambiar de página, enlaces reales (con `target="_blank"` y aviso para lectores de pantalla en los externos), `mailto:` en el correo.
- **Piezas nuevas reutilizables**: `RevelarDirective` (reemplaza el `IntersectionObserver` copiado en 4 componentes), `FlechaComponent`, `data/categorias.ts`, `data/enlaces.ts`.

### Qué se retiró (y por qué)
| Elemento | Motivo |
|---|---|
| Fondos difusos (`bg-blobs`), menú de vidrio, gradientes, sombras | Contradicen la dirección editorial |
| Pedidos a Google Fonts (Montserrat, Krona One, Roboto, Playfair, Material Icons) | Las fuentes ahora están autoalojadas; Krona One y Roboto no se usaban, y los íconos de Material y Ionicons no aparecen en ninguna plantilla |
| `<link href="styles.css">` en `index.html` | Archivo inexistente (los estilos se inyectan en el build) |
| Script `bootstrap.min.js` duplicado | Ya se carga `bootstrap.bundle.min.js`, que lo incluye |

### Qué se conserva a propósito (se revisa en la Etapa 8)
Bootstrap (CSS y bundle JS), Angular Material, `hammerjs`, `material-design-icons` y el paquete mal escrito `boostrap` siguen en el proyecto: las plantillas ya no los usan, pero se retirarán con una verificación completa del build. Google Analytics 4 y Microsoft Clarity se mantienen igual.

### Convivencia con Bootstrap
Mientras Bootstrap siga cargándose desde el CDN, sus reglas de elemento (`ul`, `h1`, `p`, `a:hover`) pisan los reseteos globales. Por eso la home, el menú y el pie anulan márgenes y rellenos dentro de su propio componente, y `styles.css` fija `a:hover { color: inherit }`. Se verificó con Bootstrap 5.0.1 real cargado. Al retirar Bootstrap en la Etapa 8, estas líneas pueden simplificarse.

### Compatibilidad temporal
Las secciones Proyectos, Sobre mí, Trayectoria y Contacto siguen con su contenido en inglés hasta las Etapas 5 a 7. Para que no desentonen, los nombres de variables viejos (`--mint`, `--accent`, etc.) se mapearon a la paleta nueva en `styles.css` (bloque «Compatibilidad temporal»). Ese bloque se elimina al terminar la Etapa 7.

### Presupuesto de estilos por componente
`angular.json`: `anyComponentStyle` subió de 2/4 kB a 8/16 kB (aviso/error), porque la home tiene una hoja de estilos propia más rica. El límite del paquete inicial (500 kB / 1 MB) no cambió: hoy pesa 469 kB.

### Contenido pendiente de tu aprobación
- Los textos de la home son borradores: bajada, «Tres territorios.», el manifiesto y el texto de cierre.
- La foto de portada (`dante2_edicion.jpg`, 679×719 px) se usa a tamaño moderado; conviene reemplazarla por una de mayor resolución.
- Las tarjetas del índice enlazan a `/proyectos?categoria=…`; el filtro se activa en la Etapa 5.

### Cómo compilar y publicar
1. Usar **Node 16** (Angular 12 no es compatible con versiones nuevas sin ajustes).
2. `npm ci --legacy-peer-deps`
3. `npm run build:docs` (compila a `docs/` y genera las páginas por ruta, el sitemap, el robots.txt y el 404.html).
