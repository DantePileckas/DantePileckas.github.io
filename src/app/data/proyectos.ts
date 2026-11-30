import { CategoriaId } from './categorias';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PROYECTOS DEL PORTAFOLIO — única fuente de contenido
 * ─────────────────────────────────────────────────────────────────────────────
 *  Cada proyecto «destacado» tiene su página en  /proyectos/<slug>.
 *  La página muestra solo los bloques que existen en «bloques».
 *
 *  CÓMO ENCONTRAR LO QUE FALTA COMPLETAR (buscar en este archivo, Ctrl+F):
 *     [INSERTAR IMAGEN   → fotos de galerías         (completar «src»)
 *     [INSERTAR VIDEO    → videos                    (completar «url»)
 *     [INSERTAR ENLACE   → libro, notas de prensa    (agregar a «enlaces»)
 *
 *  FOTOS:  copiarlas a  src/assets/proyectos/<slug>/  y completar «src» con la ruta
 *          (ej.: '/assets/proyectos/sala-de-desesperacion/escena-01.jpg').
 *          «ancho» y «alto» definen la PROPORCIÓN del marco: usar las medidas reales de la foto.
 *  VIDEO:  URL de inserción de YouTube (https://www.youtube-nocookie.com/embed/ID)
 *          o de Vimeo (https://player.vimeo.com/video/ID). Proporción 16:9.
 *  MARCADORES VISIBLES: mientras un «src» o una «url» estén vacíos, el sitio muestra un marco
 *          punteado con su bajada. Para ocultar todos los marcadores (por ejemplo, antes de
 *          publicar), poner MOSTRAR_MARCADORES = false.
 */

/** true: se muestran marcos punteados donde falta una imagen o un video. false: se ocultan. */
export const MOSTRAR_MARCADORES = false;

/** Valor de «src» (o de «url») que indica «todavía no cargado». */
const PENDIENTE = '';

export interface Imagen {
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  rotulo?: string;
  pie?: string;
}

export interface Punto {
  titulo: string;
  texto: string;
  subpuntos?: { titulo: string; texto: string }[];
}

export interface Dato {
  rotulo: string;
  valor: string;
}

export interface Enlace {
  texto: string;
  url: string;
}

export interface Bloque {
  tipo: 'texto' | 'puntos' | 'lista' | 'personajes' | 'pasos' | 'imagen' | 'galeria' | 'video' | 'cita' | 'nota';
  /** Número de sección que se muestra antes del título (ej.: '01'). Opcional. */
  numero?: string;
  titulo?: string;
  parrafos?: string[];
  items?: string[];
  puntos?: Punto[];
  personajes?: { nombre: string; descripcion: string }[];
  pasos?: { titulo: string; texto: string }[];
  imagenes?: Imagen[];
  video?: { url: string; titulo: string; rotulo?: string; pie?: string };
  cita?: { texto: string; autor?: string };
}

export interface Proyecto {
  slug: string;
  titulo: string;
  subtitulo?: string;
  categoria: CategoriaId;
  /** «destacado»: tiene página propia. «estudio»: proyecto de práctica, se lista con sus enlaces. */
  clase: 'destacado' | 'estudio';
  periodo?: string;
  resumen: string;
  portada?: Imagen;
  roles: string[];
  herramientas: string[];
  ficha: Dato[];
  enlaces: Enlace[];
  bloques: Bloque[];
}

const ALTERNATIVA = 'https://www.alternativateatral.com';

export const PROYECTOS: Proyecto[] = [
  // ═════════════════════════════ TECNOLOGÍA ═════════════════════════════
  {
    slug: 'portal-educativo',
    titulo: 'Portal Educativo',
    subtitulo: 'Instituto San Antonio de Padua',
    categoria: 'tecnologia',
    clase: 'destacado',
    periodo: 'Ciclo lectivo 2022',
    resumen:
      'Una plataforma web pensada y desarrollada para centralizar materiales del cuatrimestre, habilitar el intercambio en el aula y acompañar el cursado de 2° a 5° año durante el ciclo lectivo 2022.',
    portada: {
      src: '/assets/img/foroIsap.jpg',
      alt: 'Pantalla de bienvenida del portal educativo del Instituto San Antonio de Padua, con el botón «Ver Cursos» y una ilustración de un estudiante con una notebook',
      ancho: 1351,
      alto: 551,
      pie: 'Pantalla de bienvenida del portal.'
    },
    roles: ['Diseño', 'Arquitectura', 'Desarrollo'],
    herramientas: ['TypeScript', 'Angular', 'Bootstrap', 'Google Drive', 'Firebase'],
    ficha: [
      { rotulo: 'Tipo', valor: 'Plataforma educativa web' },
      { rotulo: 'Contexto', valor: 'Aula de nivel secundario · Instituto San Antonio de Padua (ciclo lectivo 2022)' },
      { rotulo: 'Alcance', valor: 'Cursos de 2° a 5° año (distintas orientaciones)' },
      { rotulo: 'Mi participación', valor: 'Diseño, arquitectura y desarrollo de punta a punta' },
      { rotulo: 'Herramientas', valor: 'TypeScript, Angular, Bootstrap, Google Drive, Firebase' }
    ],
    enlaces: [
      // Solo repositorio: este proyecto no lleva enlace a la página en vivo.
      { texto: 'Repositorio en GitHub', url: 'https://github.com/DantePileckas/isapInformatica' }
    ],
    bloques: [
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'El contexto y el problema',
        parrafos: [
          'En el aula no existía un espacio digital centralizado donde los estudiantes pudieran consultar contenidos y materiales del curso: los temas quedaban dispersos y sin un punto único de referencia.',
          'Ante la necesidad de que contaran con material puntual en clase, depender de copias impresas o mandar a comprar apuntes no tenía sentido cuando existía la posibilidad y el conocimiento técnico para resolverlo de forma directa y accesible desde el aula.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '02',
        titulo: 'Enfoque de experiencia y estructura',
        parrafos: ['Pensé el portal para que navegarlo fuera simple, directo y sin vueltas para chicos y chicas de secundaria:'],
        puntos: [
          {
            titulo: 'Acceso por curso con contraseña',
            texto: 'Cada división contaba con su propia clave de ingreso, evitando que entraran a aulas que no correspondían y ordenando el espacio de trabajo por curso.'
          },
          {
            titulo: 'Navegación clara con botoneras',
            texto: 'Una vez dentro, cada estudiante elegía su curso y se movía mediante botoneras directas hacia lo que necesitaba en ese momento, sin perderse en menús complejos.'
          },
          {
            titulo: 'Materiales y foro',
            texto: 'El portal reunía los contenidos del cuatrimestre en un solo lugar y sumaba un espacio de foro para crear, compartir y debatir temas de clase.'
          }
        ]
      },
      {
        tipo: 'texto',
        numero: '03',
        titulo: 'Desarrollo y evolución técnica',
        parrafos: [
          'Diseñé y desarrollé la aplicación completa con Angular, TypeScript y Bootstrap para la interfaz y los estilos.',
          'En su evolución técnica, el proyecto arrancó apoyándose en conexiones hacia Google Drive para disponibilizar recursos y luego migró a Firebase, ganando mayor solidez y centralización para el funcionamiento de la plataforma.'
        ]
      },
      {
        tipo: 'texto',
        numero: '04',
        titulo: 'Uso en el aula y aprendizajes',
        parrafos: [
          'Utilicé el portal durante todo el ciclo lectivo 2022 con cursos de 2° a 5° año de distintas orientaciones. La recepción fue muy positiva: les resultó práctico tener todo ordenado en un mismo lugar.',
          'Más allá del lanzamiento inicial, mantuve el portal abierto a iteraciones a partir de lo que pedían en clase —como incorporar la posibilidad de consultar notas a través del foro—, reforzando una forma de trabajar donde el diseño no se cierra en la primera versión, sino que se ajusta según el uso real.'
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'Construir una herramienta para mis propios alumnos me obligó a pensar en la fricción real: si el acceso es engorroso o no responde a lo que el curso necesita en el día a día, la tecnología estorba en vez de acompañar.'
        }
      }
    ]
  },

  {
    slug: 'bots-transaccionales',
    titulo: 'Soluciones Conversacionales y Bots Transaccionales',
    categoria: 'tecnologia',
    clase: 'destacado',
    resumen:
      'Diseño de flujos conversacionales, análisis funcional y puesta en marcha de soluciones transaccionales para retail, agro, seguros y banca.',
    roles: ['Análisis funcional', 'Flujogramas', 'Implementación', 'QA'],
    herramientas: ['Botmaker', 'LivePerson', 'Blip', 'Figma', 'Miro', 'Jira', 'ClickUp', 'Asana'],
    ficha: [
      { rotulo: 'Categoría', valor: 'Diseño conversacional, análisis funcional e implementación' },
      { rotulo: 'Industrias', valor: 'Retail, agrícola, aseguradoras y banca' },
      { rotulo: 'Mi participación', valor: 'Definición funcional, flujogramas, viabilidad de integración, configuración y soporte en QA' },
      { rotulo: 'Ecosistema y herramientas', valor: 'Botmaker, LivePerson, Blip, Figma, Miro, Jira, ClickUp, Asana' }
    ],
    enlaces: [],
    bloques: [
      {
        tipo: 'nota',
        parrafos: [
          'Por confidencialidad con clientes, los proyectos se presentan desde su arquitectura funcional y criterio de diseño, sin capturas ni datos sensibles.'
        ]
      },
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'El contexto',
        parrafos: [
          'Las operaciones de atención y autogestión en industrias de alto volumen requieren canales conversacionales capaces de resolver gestiones concretas de punta a punta y derivar a atención humana solo cuando corresponda.'
        ]
      },
      {
        tipo: 'texto',
        numero: '02',
        titulo: 'El desafío',
        parrafos: [
          'El reto en estos proyectos no pasa únicamente por redactar respuestas claras, sino por traducir procesos de negocio y reglas técnicas en flujos conversacionales confiables: evaluar qué integraciones son viables, resolver entradas multimodales o ambiguas, manejar errores y asegurar que cada gestión llegue a buen puerto.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '03',
        titulo: 'Mi participación',
        parrafos: [
          'Participé en mesas de producto junto a perfiles de producto y QA, asumiendo responsabilidades que atravesaban todo el ciclo de construcción del bot:'
        ],
        puntos: [
          {
            titulo: 'Análisis funcional y viabilidad',
            texto: 'Definición de funcionalidades y evaluación de viabilidad de integración junto a equipos técnicos para cada caso de uso.'
          },
          {
            titulo: 'Arquitectura y flujogramas',
            texto: 'Diseño de flujos, validaciones, manejo de excepciones y reglas de derivación.'
          },
          {
            titulo: 'Implementación transaccional',
            texto: 'Configuración y despliegue de flujos conectados a gestiones reales de cada rubro:',
            subpuntos: [
              {
                titulo: 'Retail',
                texto: 'consulta de estado de envío, plan canje, consulta de IMEI, carrito de compra, inscripciones a eventos y colas de derivación configuradas según el motivo de consulta.'
              },
              { titulo: 'Agrícola', texto: 'consulta de manejo y productos, e identificación de malezas.' },
              {
                titulo: 'Aseguradoras',
                texto: 'descarga de copia de póliza en PDF, auxilio mecánico, denuncia de siniestro y cotización.'
              },
              {
                titulo: 'Banca',
                texto: 'consulta de saldos y movimientos; transferencias (incluyendo el envío de fotos o audios con alias, CBU o datos de cuenta); tarjetas de crédito (límites y disponible, saldo y fecha de vencimiento, últimos consumos y acceso a los últimos tres resúmenes); y pagos de servicios y recargas.'
              }
            ]
          },
          {
            titulo: 'Acompañamiento en QA',
            texto: 'Seguimiento de pruebas, detección de desvíos y resolución de issues durante las etapas de validación y puesta a punto.'
          }
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'Diseñar un bot transaccional no es solo encadenar mensajes: es pensar qué pasa cuando un dato viene en una foto o un audio, cuando falta información o cuando el usuario necesita hablar con una persona sin perder el contexto.'
        }
      }
    ]
  },

  // Proyectos para estudiar y aprender (se listan con sus enlaces, sin página propia)
  {
    slug: 'portal-de-noticias',
    titulo: 'Portal de noticias',
    categoria: 'tecnologia',
    clase: 'estudio',
    resumen: 'Aplicación que consume la News API para mostrar las noticias del día, organizadas por categoría.',
    portada: { src: '/assets/img/PortalDeNoticias.jpg', alt: 'Captura del portal de noticias organizado por categoría', ancho: 1349, alto: 624 },
    roles: [],
    herramientas: ['JavaScript', 'React', 'News API'],
    ficha: [],
    enlaces: [
      { texto: 'Repositorio', url: 'https://github.com/DantePileckas/portalDeNoticias' },
      { texto: 'Proceso en Behance', url: 'https://www.behance.net/gallery/143701117/React-NotiApp-Portal-de-Noticias' }
    ],
    bloques: []
  },
  {
    slug: 'consultorio-veterinario',
    titulo: 'Consultorio veterinario',
    categoria: 'tecnologia',
    clase: 'estudio',
    resumen: 'Administrador de pacientes para un consultorio veterinario, para registrar turnos y gestionar citas.',
    portada: { src: '/assets/img/ConsultorioVeterinaria.jpg', alt: 'Captura del administrador de pacientes del consultorio veterinario', ancho: 1365, alto: 625 },
    roles: [],
    herramientas: ['JavaScript', 'React', 'Bootstrap'],
    ficha: [],
    enlaces: [{ texto: 'Ver la página', url: 'https://dantepileckas.github.io/citasReact/' }],
    bloques: []
  },
  {
    slug: 'cotizador-de-autos',
    titulo: 'Cotizador de autos',
    categoria: 'tecnologia',
    clase: 'estudio',
    resumen: 'Mi primer proyecto en React: un cotizador de autos según marca, modelo y año, con una interfaz dinámica.',
    portada: { src: '/assets/img/cotizador.jpg', alt: 'Captura del cotizador de autos', ancho: 1365, alto: 626 },
    roles: [],
    herramientas: ['JavaScript', 'React', 'Bootstrap'],
    ficha: [],
    enlaces: [{ texto: 'Ver la página', url: 'https://dantepileckas.github.io/Cotizador/' }],
    bloques: []
  },

  // ═════════════════════════════ ARTE Y ESCENA ═════════════════════════════
  // ───────────── Sala de (Des)espera(ción) ─────────────
  {
    slug: 'sala-de-desesperacion',
    titulo: 'Sala de (Des)espera(ción)',
    categoria: 'arte-y-escena',
    clase: 'destacado',
    periodo: 'Mayo de 2026',
    resumen:
      'Una comedia breve sobre cómo nuestra cabeza agranda el miedo a ir al dentista, contada desde tres formas opuestas de atravesar la espera.',
    roles: ['Coautoría del libro', 'Actuación'],
    herramientas: [],
    ficha: [
      { rotulo: 'Categoría', valor: 'Dramaturgia y actuación' },
      { rotulo: 'Año', valor: 'Mayo de 2026' },
      { rotulo: 'Formato', valor: 'Obra corta · 15 minutos' },
      { rotulo: 'Sala', valor: 'Espacio de Teatro Boedo XXI (Ciclo Obras Cortas en Boedo XXI)' },
      { rotulo: 'Dirección general', valor: 'Mora Santagada' },
      { rotulo: 'Mi rol', valor: 'Coautoría del libro y actuación' }
    ],
    enlaces: [
      { texto: 'Ficha en Alternativa Teatral', url: `${ALTERNATIVA}/obra100932-sala-de-desesperacion` },
      { texto: 'Ciclo Obras Cortas en Boedo XXI', url: `${ALTERNATIVA}/evento2892-obras-cortas-en-boedo-xxi` }
      // [INSERTAR ENLACE — PROYECTO: Sala de (Des)espera(ción) — TIPO: libro (coautoría) — AGREGAR: { texto: 'Leer el libro', url: 'https://…' }]
      // [INSERTAR ENLACE — PROYECTO: Sala de (Des)espera(ción) — TIPO: notas de prensa (si las hay) — AGREGAR: { texto: 'Nota en …', url: 'https://…' }]
    ],
    bloques: [
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'La obra',
        parrafos: [
          'Un hipocondríaco, una señora chismosa y una influencer coinciden en la sala de espera de un consultorio odontológico. Cada uno llega con su propio código, sus obsesiones y una manera distinta de lidiar con los nervios previos a entrar.',
          'El humor surge de esa convivencia forzada y de una pregunta simple que sostiene toda la escena: ¿ir al dentista es realmente tan terrible como lo imagina la cabeza o es apenas un trámite cotidiano?'
        ]
      },
      {
        tipo: 'texto',
        numero: '02',
        titulo: 'El desafío',
        parrafos: [
          'El formato de quince minutos exige precisión: presentar rápido a tres personajes muy distintos, hacer que sus personalidades choquen de forma orgánica y resolver la historia sin depender de grandes recursos escénicos. Todo sucede en un mismo espacio y se apoya en el diálogo, el ritmo y la reacción de cada uno frente al otro.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '03',
        titulo: 'Mi participación',
        parrafos: ['Trabajé tanto en la escritura como en la interpretación en escena:'],
        puntos: [
          {
            titulo: 'Escritura y estructura',
            texto: 'En coautoría con parte del equipo, desarrollé el arco dramático completo —inicio, conflicto y desenlace—, buscando el punto exacto donde tres perfiles opuestos pudieran cruzarse, incomodarse y sostener la tensión cómica en tiempo real.'
          },
          {
            titulo: 'Construcción de personaje',
            texto: 'Interpreté al hipocondríaco. El foco estuvo puesto en construir su personalidad desde lo físico y lo gestual: tics, inquietud constante y una forma visible de somatizar el miedo antes siquiera de abrir la puerta del consultorio.'
          }
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'Escribir para escena y actuarlo obliga a probar cada línea en el cuerpo: si un diálogo no tiene ritmo o no se sostiene desde la mirada y el gesto, en quince minutos se nota enseguida.'
        }
      },
      {
        tipo: 'galeria',
        numero: '04',
        titulo: 'Galería',
        imagenes: [
          // [INSERTAR IMAGEN — PROYECTO: Sala de (Des)espera(ción) — BLOQUE: Galería #1 (ancha) — DESC: escena en la sala de espera, los tres personajes — PROPORCIÓN: 3/2 (ej. 1800×1200 px) — ARCHIVO SUGERIDO: /assets/proyectos/sala-de-desesperacion/escena-01.jpg — QUÉ HACER: completar «src» y, si cambia la proporción, «ancho» y «alto»]
          { src: PENDIENTE, alt: 'Escena en la sala de espera con los tres personajes', ancho: 1800, alto: 1200, rotulo: 'Escena', pie: 'La convivencia en la sala de espera: tres temperamentos distintos compartiendo la misma ansiedad.' },
          // [INSERTAR IMAGEN — PROYECTO: Sala de (Des)espera(ción) — BLOQUE: Galería #2 (media) — DESC: el hipocondríaco, trabajo gestual — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/sala-de-desesperacion/personaje-01.jpg]
          { src: PENDIENTE, alt: 'El hipocondríaco en escena', ancho: 1200, alto: 1500, rotulo: 'Personaje', pie: 'El trabajo gestual y los tics como motor para transmitir el miedo del hipocondríaco sin subrayar el texto.' },
          // [INSERTAR IMAGEN — PROYECTO: Sala de (Des)espera(ción) — BLOQUE: Galería #3 (media) — DESC: detrás de escena, previa en el Espacio de Teatro Boedo XXI — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/sala-de-desesperacion/detras-de-escena-01.jpg]
          { src: PENDIENTE, alt: 'Detrás de escena antes de salir a sala', ancho: 1200, alto: 1500, rotulo: 'Detrás de escena', pie: 'Proceso de armado y previa antes de salir a sala en Espacio de Teatro Boedo XXI.' }
        ]
      }
    ]
  },

  // ───────────── (Té)nsión acumulada ─────────────
  {
    slug: 'tension-acumulada',
    titulo: '(Té)nsión acumulada',
    categoria: 'arte-y-escena',
    clase: 'destacado',
    periodo: '2026',
    resumen:
      'Una comedia negra sobre el desgaste silencioso, los vínculos desiguales y el límite exacto donde la paciencia se rompe.',
    roles: ['Guion integral', 'Actuación'],
    herramientas: [],
    ficha: [
      { rotulo: 'Categoría', valor: 'Dramaturgia y actuación' },
      { rotulo: 'Año', valor: '2026' },
      { rotulo: 'Formato', valor: 'Obra corta · Ciclo Obras Cortas en Boedo XXI' },
      { rotulo: 'Sala', valor: 'Espacio de Teatro Boedo XXI' },
      { rotulo: 'Mi rol', valor: 'Guión integral y actuación' },
      { rotulo: 'Multimedia', valor: 'Fotos y video' }
    ],
    enlaces: [
      { texto: 'Ficha en Alternativa Teatral', url: `${ALTERNATIVA}/obra100933-tension-acumulada` }
      // [INSERTAR ENLACE — PROYECTO: (Té)nsión acumulada — TIPO: libro (guion integral) — AGREGAR: { texto: 'Leer el libro', url: 'https://…' }]
      // [INSERTAR ENLACE — PROYECTO: (Té)nsión acumulada — TIPO: notas de prensa (si las hay) — AGREGAR: { texto: 'Nota en …', url: 'https://…' }]
    ],
    bloques: [
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'La obra',
        parrafos: [
          'Florencia es una enfermera dulce y amable a la que le toca cuidar a dos señoras mayores de Recoleta que le hacen la vida imposible. Entre pedidos absurdos, comentarios filosos y una aparente cordialidad de sobremesa, el vínculo se vuelve una olla a presión.',
          'La historia gira alrededor de una pregunta incómoda: ¿qué pasa con el enojo que nos tragamos todos los días y hasta dónde puede llevarnos cuando encuentra una salida?'
        ]
      },
      {
        tipo: 'texto',
        numero: '02',
        titulo: 'El desafío',
        parrafos: [
          'Escribir y sostener una comedia apoyada en el maltrato cotidiano exige encontrar un tono muy fino: que la crueldad de los personajes resulte graciosa y reconocible sin volverse pesada ni perder ritmo. Además, al tratarse de una obra corta, la tensión tenía que escalar paso a paso en pocos minutos hasta justificar el quiebre final.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '03',
        titulo: 'Mi participación',
        parrafos: ['Asumí tanto la escritura completa de la pieza como uno de los roles protagónicos:'],
        puntos: [
          {
            titulo: 'Guion integral',
            texto: 'Escribí el libro en su totalidad. Trabajé el diálogo, el subtexto y el ritmo cómico tomando como referencia la tradición del humor rioplatense de personajes —como Antonio Gasalla o China Zorrilla—, donde el absurdo, la hipocresía social y los modales impecables esconden una ferocidad constante.'
          },
          {
            titulo: 'Construcción de personaje',
            texto: 'Interpreté a Elvira, una de las ancianas de Recoleta. El trabajo pasó por construir ese contraste entre lo grotesco y lo «fino»: una mujer que maltrata a su enfermera sin levantar la voz, sosteniendo la compostura, la afectación y el detalle en cada gesto.'
          }
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'En este tipo de comedia el humor no está en gritar el chiste, sino en decir una barbaridad con total naturalidad, como si fuera un gesto de buena educación.'
        }
      },
      {
        tipo: 'video',
        numero: '04',
        titulo: 'Fotos y video',
        // [INSERTAR VIDEO — PROYECTO: (Té)nsión acumulada — DESC: clip o registro en escena — PROPORCIÓN: 16/9 — QUÉ HACER: completar «url» con https://www.youtube-nocookie.com/embed/ID_DEL_VIDEO (o https://player.vimeo.com/video/ID) y, si querés, ajustar «titulo»]
        video: {
          url: PENDIENTE,
          titulo: 'Registro en escena de (Té)nsión acumulada',
          rotulo: 'Video',
          pie: 'El pulso y el remate en vivo: cómo funciona el contraste entre la cortesía de Elvira y la escalada de tensión con Florencia.'
        }
      },
      {
        tipo: 'galeria',
        imagenes: [
          // [INSERTAR IMAGEN — PROYECTO: (Té)nsión acumulada — BLOQUE: Fotos #1 (media) — DESC: Elvira en situación, compostura y gesto de «señora bien» — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/tension-acumulada/escena-01.jpg]
          { src: PENDIENTE, alt: 'Elvira en escena frente a su enfermera', ancho: 1200, alto: 1500, rotulo: 'Foto de escena', pie: 'Elvira en situación: compostura, gesto y actitud de «señora bien» en pleno cruce con su enfermera.' },
          // [INSERTAR IMAGEN — PROYECTO: (Té)nsión acumulada — BLOQUE: Fotos #2 (media) — DESC: dinámica grupal, la enfermera y las dos ancianas — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/tension-acumulada/escena-02.jpg]
          { src: PENDIENTE, alt: 'La enfermera y las dos ancianas de Recoleta en el espacio escénico', ancho: 1200, alto: 1500, rotulo: 'Foto de dinámica grupal', pie: 'El choque de caracteres entre la enfermera y las dos ancianas de Recoleta en el espacio escénico.' }
        ]
      }
    ]
  },

  // ───────────── Terapia Espejo ─────────────
  {
    slug: 'terapia-espejo',
    titulo: 'Terapia Espejo',
    categoria: 'arte-y-escena',
    clase: 'destacado',
    resumen:
      'Una comedia sobre vínculos trabados, puntos ciegos emocionales y una última sesión del día donde intentar ponerse en el lugar del otro resulta más difícil de lo que parece.',
    roles: ['Actuación', 'Sugerencias de texto'],
    herramientas: [],
    ficha: [
      { rotulo: 'Categoría', valor: 'Actuación e intervención de guion' },
      { rotulo: 'Mi rol', valor: 'Actuación (Pablo), sugerencias de texto y organización de ideas' },
      { rotulo: 'Multimedia', valor: 'Fotos' }
    ],
    enlaces: [
      { texto: 'Ficha en Alternativa Teatral', url: `${ALTERNATIVA}/obra100934-terapia-espejo` }
      // [INSERTAR ENLACE — PROYECTO: Terapia Espejo — TIPO: notas de prensa (si las hay) — AGREGAR: { texto: 'Nota en …', url: 'https://…' }]
    ],
    bloques: [
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'La obra',
        parrafos: [
          'Al final de su jornada —cansada de la rutina y con ganas de romper un poco la monotonía sin soltar del todo el encuadre profesional—, una psicóloga recibe a Laura y Pablo. A través de distintos ejercicios, busca que la pareja logre un poco de empatía y descubra si su vínculo todavía tiene margen para funcionar.'
        ]
      },
      {
        tipo: 'texto',
        numero: '02',
        titulo: 'El desafío',
        parrafos: [
          'Cuando una pareja lleva tiempo discutiendo desde lugares distintos, el problema suele no ser solo lo que se dice, sino lo que no se registra del otro. En escena, el reto está en sostener una discusión reconocible y con humor sin que el conflicto se vuelva repetitivo, y en encontrar el punto exacto donde la dinámica terapéutica expone lo que cada uno evita ver.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '03',
        titulo: 'Mi participación',
        parrafos: ['Mi aporte se dio tanto desde la actuación como en el trabajo sobre el material:'],
        puntos: [
          {
            titulo: 'Personaje (Pablo)',
            texto: 'Interpreté a Pablo, la pareja de Laura en crisis. Lo construí desde un perfil de hombre concentrado en su propio universo como productor frustrado, con una desconexión marcada respecto a las emociones de su pareja: no es necesariamente maldad, sino una falta de registro y de escucha que traba el encuentro.'
          },
          {
            titulo: 'Ajuste de texto e ideas',
            texto: 'Intervine sobre el guion aportando sugerencias y ayudando a acomodar ideas para afinar el desarrollo de las situaciones y la claridad de los intercambios.'
          }
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'A veces el mayor obstáculo en una escena —y en un vínculo— no es lo que se pelea a los gritos, sino estar tan metido en la propia cabeza que ni siquiera notás lo que está pasando al lado.'
        }
      },
      {
        tipo: 'galeria',
        numero: '04',
        titulo: 'Galería',
        imagenes: [
          // [INSERTAR IMAGEN — PROYECTO: Terapia Espejo — BLOQUE: Galería #1 (ancha) — DESC: la psicóloga, Laura y Pablo en plena sesión — PROPORCIÓN: 3/2 (ej. 1800×1200 px) — ARCHIVO SUGERIDO: /assets/proyectos/terapia-espejo/consulta-01.jpg]
          { src: PENDIENTE, alt: 'La psicóloga, Laura y Pablo durante la sesión', ancho: 1800, alto: 1200, rotulo: 'Escena en consulta', pie: 'La dinámica entre la psicóloga, Laura y Pablo frente a las consignas de la sesión.' },
          // [INSERTAR IMAGEN — PROYECTO: Terapia Espejo — BLOQUE: Galería #2 (media) — DESC: Pablo, «pibardo» y productor frustrado — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/terapia-espejo/pablo-01.jpg]
          { src: PENDIENTE, alt: 'Pablo en escena', ancho: 1200, alto: 1500, rotulo: 'Personaje', pie: 'Pablo en su postura de «pibardo» y productor frustrado, atrapado en su propio foco.' },
          // [INSERTAR IMAGEN — PROYECTO: Terapia Espejo — BLOQUE: Galería #3 (media) — DESC: Laura y Pablo, falta de sintonía durante los ejercicios — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/terapia-espejo/pareja-01.jpg]
          { src: PENDIENTE, alt: 'Laura y Pablo durante los ejercicios de la sesión', ancho: 1200, alto: 1500, rotulo: 'Tensión de pareja', pie: 'Momentos de cruce y falta de sintonía entre Laura y Pablo durante los ejercicios.' }
        ]
      }
    ]
  },

  // ───────────── Cada loco con su puerta ─────────────
  {
    slug: 'cada-loco-con-su-puerta',
    titulo: 'Cada loco con su puerta',
    categoria: 'arte-y-escena',
    clase: 'destacado',
    periodo: 'Temporadas 2024 y 2025',
    resumen:
      'Una comedia coral de 70 minutos sobre la convivencia en un edificio donde cada puerta esconde un secreto, cada vecino tiene un asunto pendiente y la escena dialoga en vivo con una pantalla interactiva.',
    roles: ['Coautoría del libro', 'Actuación protagónica', 'Edición multimedia', 'Gestión de producción'],
    herramientas: [],
    ficha: [
      { rotulo: 'Categoría', valor: 'Dramaturgia, actuación, multimedia y apoyo a la producción' },
      { rotulo: 'Período', valor: 'Temporadas 2024 y 2025' },
      { rotulo: 'Formato', valor: 'Comedia para adultos · 70 minutos · Elenco de 12 actores' },
      { rotulo: 'Sala', valor: 'Espacio de Teatro Boedo XXI' },
      { rotulo: 'Dirección general', valor: 'Adrián Martín Juan y Coppelia Pagliaricci' },
      { rotulo: 'Mi rol', valor: 'Coautoría y estructura del libro, actuación protagónica, edición multimedia y gestión operativa de producción' }
    ],
    enlaces: [
      { texto: 'Ficha en Alternativa Teatral', url: `${ALTERNATIVA}/obra92353-cada-loco-con-su-puerta` }
      // [INSERTAR ENLACE — PROYECTO: Cada loco con su puerta — TIPO: libro (coautoría) — AGREGAR: { texto: 'Leer el libro', url: 'https://…' }]
      // [INSERTAR ENLACE — PROYECTO: Cada loco con su puerta — TIPO: notas de prensa (si las hay) — AGREGAR: { texto: 'Nota en …', url: 'https://…' }]
    ],
    bloques: [
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'La obra',
        parrafos: [
          'En un edificio donde los ruidos molestos son moneda corriente, un grupo excéntrico de doce vecinos enfrenta el desafío de convivir. Detrás de cada puerta hay un secreto y cada personaje arrastra un asunto pendiente. Lo que arranca como un conflicto cotidiano de consorcio toma un giro inesperado que se mueve entre la risa y el escalofrío.'
        ]
      },
      {
        tipo: 'texto',
        numero: '02',
        titulo: 'El desafío',
        parrafos: [
          'Sostener una comedia larga con doce actores en escena exige equilibrio: que cada personaje tenga identidad sin dispersar la historia, coordinar entradas, salidas y ritmos cruzados, y articular la puesta con recursos audiovisuales que funcionen con precisión en vivo. A eso se sumó el desafío de gestionar la convocatoria y sostener el proyecto a lo largo de dos temporadas.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '03',
        titulo: 'Mi participación',
        parrafos: ['Participé en cuatro frentes distintos del proyecto, conectando la escritura, lo técnico, la escena y la gestión:'],
        puntos: [
          {
            titulo: 'Idea, estructura y libro',
            texto: 'Propuse la premisa original pensada para un elenco de 12 intérpretes. Aunque la escritura del libro fue colaborativa, tuve un rol central en la estructura narrativa y la composición de las escenas para articular las distintas historias del edificio y su giro hacia el suspenso.'
          },
          {
            titulo: 'Edición multimedia e integración escénica',
            texto: 'La puesta contaba con una pantalla interactiva que mostraba el ascensor del edificio y permitía jugar con el límite entre lo audiovisual y lo presencial: un vecino aparecía proyectado subiendo o bajando y, al salir de la pantalla, ingresaba físicamente a escena (y viceversa). Edité las interacciones y los momentos grabados para que ese cruce entre ficción en video y acción en vivo funcionara con exactitud.'
          },
          {
            titulo: 'Actuación protagónica',
            texto: 'Interpreté a Ramón, el portero del edificio, un personaje atravesado por un sueño claro: convertirse en artista musical.'
          },
          {
            titulo: 'Gestión operativa y apoyo a la producción',
            texto: 'Sin ocupar el rol de productor general exclusivo, estuve involucrado de lleno en el sostén operativo de la obra: gestión de fechas, acciones de difusión, seguimiento de venta de entradas y control de métricas de convocatoria.'
          }
        ]
      },
      {
        tipo: 'texto',
        numero: '04',
        titulo: 'Evolución y resultado',
        parrafos: [
          'La obra se presentó durante dos temporadas consecutivas (2024 y 2025) a sala llena.',
          'Más allá de la respuesta del público, el recorrido entre ambos años dejó un aprendizaje clave: en la primera temporada el elenco trabajó con una estructura más rígida, mientras que para la segunda incorporamos ese aprendizaje para soltarnos y permitirnos jugar más en escena, haciendo que el ritmo y la comedia ganaran frescura sin perder precisión técnica.'
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'Coordinar una pantalla donde un personaje sale del video para entrar al escenario —mientras seguís métricas de entradas, cuidás la estructura de doce actores y defendés un protagónico— resume bastante bien cómo me gusta trabajar: mirando tanto la historia como el engranaje que la hace posible.'
        }
      },
      {
        tipo: 'galeria',
        titulo: 'Galería',
        imagenes: [
          // [INSERTAR IMAGEN — PROYECTO: Cada loco con su puerta — BLOQUE: Galería #1 (ancha) — DESC: escena con el elenco completo — PROPORCIÓN: 3/2 (ej. 1800×1200 px) — ARCHIVO SUGERIDO: /assets/proyectos/cada-loco-con-su-puerta/elenco-01.jpg]
          { src: PENDIENTE, alt: 'Escena con el elenco completo de Cada loco con su puerta', ancho: 1800, alto: 1200 },
          // [INSERTAR IMAGEN — PROYECTO: Cada loco con su puerta — BLOQUE: Galería #2 (media) — DESC: la pantalla interactiva con el ascensor del edificio — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/cada-loco-con-su-puerta/pantalla-01.jpg]
          { src: PENDIENTE, alt: 'La pantalla interactiva con el ascensor del edificio', ancho: 1200, alto: 1500 },
          // [INSERTAR IMAGEN — PROYECTO: Cada loco con su puerta — BLOQUE: Galería #3 (media) — DESC: Ramón, el portero — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/cada-loco-con-su-puerta/ramon-01.jpg]
          { src: PENDIENTE, alt: 'Ramón, el portero del edificio', ancho: 1200, alto: 1500 }
        ]
      }
    ]
  },

  // ───────────── Había Una Vez… ─────────────
  {
    slug: 'habia-una-vez',
    titulo: 'Había Una Vez…',
    categoria: 'arte-y-escena',
    clase: 'destacado',
    periodo: 'Temporadas 2019 y 2023',
    resumen:
      'Mi primera experiencia en teatro independiente con venta de entradas: un espectáculo infantil donde los cuentos clásicos se cruzan y el desafío pasó por interpretar múltiples personajes con registros opuestos en una misma función.',
    roles: ['Actuación'],
    herramientas: [],
    ficha: [
      { rotulo: 'Categoría', valor: 'Actuación' },
      { rotulo: 'Período', valor: 'Temporadas 2019 y 2023' },
      { rotulo: 'Formato', valor: 'Teatro infantil · 50 minutos' },
      { rotulo: 'Sala', valor: 'Espacio de Teatro Boedo XXI' },
      { rotulo: 'Libro y puesta en escena', valor: 'Coppelia Pagliaricci' },
      { rotulo: 'Dirección y coreografía', valor: 'Adrián Martín Juan' },
      { rotulo: 'Mi rol', valor: 'Actuación (elenco cooperativo)' },
      { rotulo: 'Material', valor: 'Fotos y prensa' }
    ],
    enlaces: [
      {
        texto: 'Ficha en Alternativa Teatral',
        url: `${ALTERNATIVA}/obra65666-habia-una-vez-los-cuentos-que-ya-conoces-como-nunca-los-viste`
      },
      {
        texto: 'Nota de Cultura del Ser Producciones (2019)',
        url: 'http://culturadelserproducciones.jimdo.com/2019/07/24/hab%C3%ADa-una-vez-los-cuentos-que-ya-conoces-como-nunca-los-viste/'
      }
    ],
    bloques: [
      {
        tipo: 'texto',
        numero: '01',
        titulo: 'La obra',
        parrafos: [
          'Caperucita Roja pasea por el bosque hasta que cae en un pozo muy profundo y aparece en el País de las Maravillas. A partir de ese cruce inesperado, los cuentos clásicos se mezclan y se cuentan de una forma distinta, con humor, música y coreografías pensadas tanto para chicos como para grandes.'
        ]
      },
      {
        tipo: 'texto',
        numero: '02',
        titulo: 'El desafío',
        parrafos: [
          'El teatro infantil exige una energía alta, claridad física y ritmo constante para sostener la atención del público durante cincuenta minutos. En mi caso, el reto estuvo duplicado: debutar en un circuito con venta de entradas dentro de una cooperativa teatral y cambiar de piel varias veces dentro de la misma función, pasando de un registro a otro totalmente distinto sin perder precisión.'
        ]
      },
      {
        tipo: 'puntos',
        numero: '03',
        titulo: 'Mi participación',
        parrafos: ['Participé exclusivamente como actor a lo largo de dos etapas muy diferentes de mi recorrido:'],
        puntos: [
          {
            titulo: 'Temporada 2019 (el debut y el cambio de registro)',
            texto: 'Siendo todavía adolescente, me sumé por primera vez a una cooperativa de teatro independiente. En esa versión interpreté cuatro personajes con tonos y energías completamente opuestas: un escritor medio loco, el Sombrerero Loco de Alicia en el País de las Maravillas, la Madrastra de Cenicienta y Carlos Pérez, un productor exitoso y glamuroso.'
          },
          {
            titulo: 'Temporada 2023 (el regreso con oficio)',
            texto: 'Cuatro años después volví al espectáculo ya mucho más aceitado en el escenario, retomando dos de los personajes en cuyos zapatos ya había estado: la Madrastra y Carlos Pérez, con otro dominio del ritmo cómico y la puesta coreográfica.'
          }
        ]
      },
      {
        tipo: 'texto',
        numero: '04',
        titulo: 'Reconocimiento y aprendizaje',
        parrafos: [
          'Además de marcar mi entrada al circuito independiente junto al equipo creativo con el que luego desarrollaría proyectos más grandes, la temporada 2019 incluyó una reseña de Cultura del Ser Producciones en la que destacaron mi trabajo actoral en escena.'
        ]
      },
      {
        tipo: 'cita',
        cita: {
          texto:
            'Arrancar en una cooperativa haciendo cuatro personajes completamente distintos en la misma obra fue la mejor escuela de oficio: aprender a entrar, cambiar el cuerpo y la voz en segundos y sostener el juego frente a una platea de chicos y adultos.'
        }
      },
      {
        tipo: 'galeria',
        titulo: 'Galería',
        imagenes: [
          // [INSERTAR IMAGEN — PROYECTO: Había Una Vez… — BLOQUE: Galería #1 (ancha) — DESC: escena de la temporada 2019 (el Sombrerero Loco o la Madrastra) — PROPORCIÓN: 3/2 (ej. 1800×1200 px) — ARCHIVO SUGERIDO: /assets/proyectos/habia-una-vez/temporada-2019-01.jpg]
          { src: PENDIENTE, alt: 'Escena de la temporada 2019 de Había Una Vez…', ancho: 1800, alto: 1200, rotulo: 'Temporada 2019' },
          // [INSERTAR IMAGEN — PROYECTO: Había Una Vez… — BLOQUE: Galería #2 (media) — DESC: personaje (Madrastra o Carlos Pérez) — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/habia-una-vez/personaje-01.jpg]
          { src: PENDIENTE, alt: 'Personaje de Había Una Vez…', ancho: 1200, alto: 1500, rotulo: 'Personaje' },
          // [INSERTAR IMAGEN — PROYECTO: Había Una Vez… — BLOQUE: Galería #3 (media) — DESC: escena de la temporada 2023 — PROPORCIÓN: 4/5 vertical (ej. 1200×1500 px) — ARCHIVO SUGERIDO: /assets/proyectos/habia-una-vez/temporada-2023-01.jpg]
          { src: PENDIENTE, alt: 'Escena de la temporada 2023 de Había Una Vez…', ancho: 1200, alto: 1500, rotulo: 'Temporada 2023' }
        ]
      }
    ]
  }
];

// ─────────────────────────── utilidades ───────────────────────────

export function obtenerProyecto(slug: string | null): Proyecto | undefined {
  return PROYECTOS.find((p) => p.slug === slug && p.clase === 'destacado');
}

export function destacadosDe(categoria: CategoriaId): Proyecto[] {
  return PROYECTOS.filter((p) => p.categoria === categoria && p.clase === 'destacado');
}

export function proyectosDeEstudio(): Proyecto[] {
  return PROYECTOS.filter((p) => p.clase === 'estudio');
}

/** Siguiente proyecto destacado de la misma categoría (circular). */
export function siguienteDe(proyecto: Proyecto): Proyecto | undefined {
  const lista = destacadosDe(proyecto.categoria);
  if (lista.length < 2) { return undefined; }
  const i = lista.findIndex((p) => p.slug === proyecto.slug);
  return lista[(i + 1) % lista.length];
}
