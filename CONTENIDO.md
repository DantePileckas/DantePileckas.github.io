# Guía para completar el contenido

## Paso a paso: cargar una foto, un video o un enlace
1. **Abrir** `src/app/data/proyectos.ts` y buscar (Ctrl+F) `[INSERTAR IMAGEN`, `[INSERTAR VIDEO` o `[INSERTAR ENLACE`. Cada marcador dice qué va ahí.
2. **Foto:** copiar el archivo a `src/assets/proyectos/<nombre-del-proyecto>/` y, en la línea que sigue al marcador, completar `src` con la ruta (ej.: `'/assets/proyectos/cada-loco-con-su-puerta/ramon-portero.jpg'`). Si la foto tiene otras medidas, corregir `ancho` y `alto`.
   **Video:** pegar en `url` el enlace de inserción (`https://www.youtube-nocookie.com/embed/ID`).
   **Enlace:** agregar `{ texto: 'Leer el libro', url: 'https://…' }` dentro de `enlaces`.
3. **Probar** en tu computadora con `npm start` (Node 16) y abrir `http://localhost:4200`.
4. **Publicar** con `npm run build:docs` y subir los cambios a GitHub.

Lo que no hace falta tocar: diseño, rutas, SEO ni menús. El marco punteado de cada imagen desaparece solo cuando `src` tiene contenido.

## Foto de la home
Se cambia pisando `src/assets/img/dante_inicio.jpg` (vertical 4:5, unos 1200×1500 px). Instrucciones en el comentario `[REEMPLAZAR FOTO DE PORTADA]` de `home.component.html`. La imagen para compartir en redes (`og-dante.jpg`) usa el mismo retrato: si cambiás la foto, avisame y la regenero.

**Atajo:** en `src/app/data/proyectos.ts`, buscar (Ctrl+F) `[INSERTAR IMAGEN`, `[INSERTAR VIDEO` o `[INSERTAR ENLACE`. Cada marcador dice qué va, dónde y con qué proporción. Al completar «src» o «url», el marco punteado desaparece. Antes de publicar sin todas las fotos, se pueden ocultar los marcos con `MOSTRAR_MARCADORES = false`.

Cada obra y proyecto tiene su página en `/proyectos/<slug>`. La página muestra solo lo que existe. Se completa en `src/app/data/proyectos.ts`.

## Qué conviene reunir por obra
- **Galería**: fotos de escena (ideal 1600 px de ancho o más, en JPG o WebP). Carpeta: `src/assets/proyectos/<slug>/`.
- **Enlace al libro** que escribiste (PDF, Drive, etc.), si querés que sea público.
- **Notas de prensa** o reseñas, si las hay.
- **Descripción** propia de la obra (la que hoy se muestra está basada en Alternativa Teatral).
- **Tu participación**: en qué consistió, qué decisiones tomaste.
- **Construcción de tus personajes**: nombre, cómo lo pensaste, qué buscabas. Se muestra con el bloque `personajes`.
- **Video** (opcional): enlace de inserción de YouTube o Vimeo.
- **Año y datos de sala** de «(Té)nsión acumulada» y «Terapia Espejo».

## Qué conviene reunir para el Portal educativo
- Cómo lo usaste en el aula y con qué cursos.
- Qué problema resolvía y qué decisiones de diseño tomaste.
- Qué desafíos técnicos tuvo y cómo los resolviste.
- Resultados o devoluciones de estudiantes y docentes.
- Más capturas de pantalla (cursos, foro, materiales).

## Cómo agregar un bloque (ejemplo)
```ts
{ tipo: 'personajes', titulo: 'Mis personajes', personajes: [
    { nombre: 'Nombre del personaje', descripcion: 'Cómo lo construí…' } ] },
{ tipo: 'galeria', titulo: 'Galería', imagenes: [
    { src: '/assets/proyectos/cada-loco-con-su-puerta/escena-01.jpg',
      alt: 'Descripción de la imagen', ancho: 1600, alto: 1067, pie: 'Foto: …' } ] },
{ tipo: 'video', titulo: 'Video', video: {
    url: 'https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO', titulo: 'Título del video' } },
```
Para un enlace al libro o a una nota, sumar un elemento a `enlaces`: `{ texto: 'Leer el libro', url: 'https://…' }`.

## Imágenes y buscadores (cuando cargues las fotos)
- **Nombre del archivo descriptivo**, en minúsculas y con guiones: `cada-loco-con-su-puerta-ramon-portero.jpg` rinde mejor en Google Imágenes que `IMG_4021.jpg`.
- **Texto alternativo (`alt`)**: una frase que describa qué se ve, sin «imagen de». Es lo que leen los lectores de pantalla y Google.
- **Formato y peso**: JPG o WebP, ancho entre 1200 y 1800 px, idealmente menos de 250 kB cada una.
- **Medidas reales**: completar `ancho` y `alto` con las dimensiones verdaderas evita saltos al cargar la página.
- Si una obra tiene portada (`portada` en `data/proyectos.ts`), esa imagen se usa también como vista previa al compartir la página.
- Después de cambiar fotos o textos, volver a ejecutar `npm run build:docs`.
