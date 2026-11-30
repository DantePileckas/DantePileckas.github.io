/**
 * Post-build: SEO para un sitio Angular alojado en GitHub Pages.
 *
 * Problema: el sitio es una SPA. Si alguien abre o comparte /proyectos/habia-una-vez, GitHub Pages
 * responde con 404.html (estado HTTP 404) y siempre con las mismas etiquetas de la home. Los
 * buscadores lo indexan mal y WhatsApp, LinkedIn, Facebook o X no ejecutan JavaScript, así que
 * mostrarían la misma tarjeta para todas las páginas.
 *
 * Solución: después de «ng build», este script genera un index.html por cada ruta
 * (docs/proyectos/<slug>/index.html, etc.) con su propio título, descripción, canonical, Open Graph,
 * Twitter Card, imagen y un resumen en texto. También crea sitemap.xml, robots.txt y 404.html.
 * Angular sigue funcionando igual: al cargar, reemplaza ese resumen por la aplicación.
 *
 * Uso:   npm run build:docs        (compila a /docs y ejecuta este script)
 * Sin dependencias nuevas: usa el TypeScript que ya trae Angular para leer data/proyectos.ts.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require('typescript');

const RAIZ = path.join(__dirname, '..');
const SALIDA = path.join(RAIZ, process.argv[2] || 'docs');
const SITIO = 'https://dantepileckas.github.io';
const IMAGEN_SOCIAL = { url: `${SITIO}/assets/img/og-dante.jpg`, ancho: 1200, alto: 630, alt: 'Dante Pileckas: portafolio de diseño conversacional, sistemas y teatro' };
const NOMBRE = 'Dante Pileckas';

// ── Leer los datos TypeScript del sitio (proyectos y categorías) ──
function cargarTS(rel) {
  const origen = fs.readFileSync(path.join(RAIZ, rel), 'utf8');
  const js = ts.transpileModule(origen, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  const modulo = { exports: {} };
  vm.runInNewContext(js, {
    module: modulo,
    exports: modulo.exports,
    require: (r) => cargarTS(`src/app/data/${r.replace('./', '')}.ts`)
  });
  return modulo.exports;
}
const { PROYECTOS } = cargarTS('src/app/data/proyectos.ts');

// ── Utilidades ──
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function recortar(texto, max = 158) {
  if (texto.length <= max) { return texto; }
  const corte = texto.slice(0, max - 1);
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
}
// GitHub Pages sirve /proyectos/x/ (con barra final) para estas carpetas; se usa esa forma como dirección canónica.
const urlPublica = (ruta) => (ruta === '/' ? `${SITIO}/` : `${SITIO}${ruta}/`);
const absoluta = (ruta) => (/^https?:/.test(ruta) ? ruta : `${SITIO}${ruta}`);

// ── Rutas a generar ──
const DESCRIPCION_HOME = 'Portafolio de Dante Pileckas: diseño conversacional, chatbots y análisis de sistemas, junto con teatro, dramaturgia y escritura. Buenos Aires, Argentina.';
const rutas = [
  { ruta: '/', canonica: '/', titulo: `${NOMBRE} — Portafolio`, descripcion: DESCRIPCION_HOME, h1: NOMBRE, home: true },
  { ruta: '/inicio', canonica: '/', titulo: `${NOMBRE} — Portafolio`, descripcion: DESCRIPCION_HOME, h1: NOMBRE, home: true },
  { ruta: '/proyectos', canonica: '/proyectos', titulo: `Proyectos — ${NOMBRE}`, h1: 'Proyectos',
    descripcion: 'Proyectos de tecnología, arte y escena: portal educativo, bots transaccionales, y obras de teatro como autor y actor.' },
  { ruta: '/sobre-mi', canonica: '/sobre-mi', titulo: `Sobre mí — ${NOMBRE}`, h1: 'Sobre mí',
    descripcion: 'Analista de sistemas, Chatbot Architect y docente. Experiencias digitales entre el comportamiento humano y las tecnologías emergentes, y teatro.' },
  { ruta: '/trayectoria', canonica: '/trayectoria', titulo: `Trayectoria — ${NOMBRE}`, h1: 'Formación y experiencia',
    descripcion: 'Formación, certificaciones, experiencia laboral y habilidades técnicas de Dante Pileckas.' },
  { ruta: '/contacto', canonica: '/contacto', titulo: `Contacto — ${NOMBRE}`, h1: 'Contacto',
    descripcion: 'Contactá a Dante Pileckas: correo, LinkedIn, Behance y GitHub. Abierto a nuevas oportunidades y colaboraciones.' }
];
PROYECTOS.filter((p) => p.clase === 'destacado').forEach((p) => {
  const imagen = p.portada && p.portada.src
    ? { url: absoluta(p.portada.src), ancho: p.portada.ancho, alto: p.portada.alto, alt: p.portada.alt }
    : null;
  rutas.push({
    ruta: `/proyectos/${p.slug}`,
    canonica: `/proyectos/${p.slug}`,
    titulo: `${p.titulo} — ${NOMBRE}`,
    h1: p.titulo,
    descripcion: recortar(p.resumen),
    imagen,
    proyecto: p
  });
});

// ── Plantilla: el index.html que acaba de generar «ng build» ──
const plantilla = fs.readFileSync(path.join(SALIDA, 'index.html'), 'utf8');

function reemplazarMeta(html, atributo, nombre, valor) {
  const re = new RegExp(`(<meta ${atributo}="${nombre}" content=")[^"]*(")`);
  if (!re.test(html)) { throw new Error(`Falta <meta ${atributo}="${nombre}"> en src/index.html`); }
  return html.replace(re, `$1${esc(valor)}$2`);
}

function generar(r) {
  const imagen = r.imagen || IMAGEN_SOCIAL;
  const titulo = esc(r.titulo);
  let html = plantilla;

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${titulo}</title>`);
  html = reemplazarMeta(html, 'name', 'description', r.descripcion);
  html = reemplazarMeta(html, 'property', 'og:title', r.titulo);
  html = reemplazarMeta(html, 'property', 'og:description', r.descripcion);
  html = reemplazarMeta(html, 'property', 'og:url', urlPublica(r.canonica));
  html = reemplazarMeta(html, 'property', 'og:image', imagen.url);
  html = reemplazarMeta(html, 'property', 'og:image:alt', imagen.alt);
  html = reemplazarMeta(html, 'property', 'og:image:width', String(imagen.ancho));
  html = reemplazarMeta(html, 'property', 'og:image:height', String(imagen.alto));
  html = reemplazarMeta(html, 'name', 'twitter:title', r.titulo);
  html = reemplazarMeta(html, 'name', 'twitter:description', r.descripcion);
  html = reemplazarMeta(html, 'name', 'twitter:image', imagen.url);
  html = reemplazarMeta(html, 'name', 'twitter:image:alt', imagen.alt);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${urlPublica(r.canonica)}$2`);

  // Precarga de la foto de portada solo en la home (mejora la carga de la primera pantalla)
  if (r.home) {
    html = html.replace('</head>', '<link rel="preload" as="image" href="/assets/img/dante_inicio.jpg" fetchpriority="high"></head>');
  }

  // Resumen en texto dentro de <app-root>: lo leen los buscadores y los lectores de pantalla antes de que cargue Angular.
  // Angular lo reemplaza al iniciar; queda oculto visualmente.
  const enlaces = [['Inicio', '/inicio'], ['Proyectos', '/proyectos'], ['Sobre mí', '/sobre-mi'], ['Trayectoria', '/trayectoria'], ['Contacto', '/contacto']]
    .map(([t, u]) => `<a href="${u}">${t}</a>`).join(' ');
  const detalles = r.proyecto && r.proyecto.roles.length ? `<p>${esc(r.proyecto.roles.join(' · '))}</p>` : '';
  const resumen = `<div class="solo-lectores"><h1>${esc(r.h1)}</h1><p>${esc(r.descripcion)}</p>${detalles}<nav>${enlaces}</nav></div>`;
  html = html.replace(/<app-root[^>]*>\s*<\/app-root>/, `<app-root>${resumen}</app-root>`);

  return html;
}

// ── Escribir archivos ──
rutas.forEach((r) => {
  const destino = r.ruta === '/' ? path.join(SALIDA, 'index.html') : path.join(SALIDA, r.ruta, 'index.html');
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, generar(r));
});

// 404.html: rutas inexistentes cargan la app, que redirige a /inicio
fs.writeFileSync(path.join(SALIDA, '404.html'), fs.readFileSync(path.join(SALIDA, 'index.html')));

// sitemap.xml (con las imágenes principales de cada página)
const hoy = new Date().toISOString().slice(0, 10);
const urls = rutas.filter((r) => r.ruta !== '/inicio').map((r) => {
  const loc = urlPublica(r.ruta);
  const img = r.imagen || (r.home ? { url: `${SITIO}/assets/img/dante_inicio.jpg`, alt: 'Retrato de Dante Pileckas' } : null);
  const imagen = img ? `\n    <image:image><image:loc>${esc(img.url)}</image:loc><image:title>${esc(img.alt)}</image:title></image:image>` : '';
  return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${hoy}</lastmod>${imagen}\n  </url>`;
});
fs.writeFileSync(path.join(SALIDA, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`);

fs.writeFileSync(path.join(SALIDA, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`);

console.log(`SEO: ${rutas.length} páginas generadas, sitemap.xml (${urls.length} URLs), robots.txt y 404.html en ${path.relative(RAIZ, SALIDA)}/`);
