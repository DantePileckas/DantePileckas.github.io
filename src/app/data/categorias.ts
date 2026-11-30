/**
 * Las tres grandes categorías del portafolio.
 * Se usan en la home (índice) y como filtros en la sección de proyectos.
 */
export type CategoriaId = 'tecnologia' | 'arte-y-escena' | 'exploraciones';

export interface Categoria {
  id: CategoriaId;
  numero: string;
  titulo: string;
  resumen: string;
  /** Texto largo opcional (se muestra en la página de proyectos cuando la categoría no tiene piezas). */
  descripcion?: string;
  disciplinas: string[];
}

export const CATEGORIAS: Categoria[] = [
  {
    id: 'tecnologia',
    numero: '01',
    titulo: 'Tecnología',
    resumen: 'Conversaciones y sistemas pensados para las personas que los usan.',
    disciplinas: [
      'Diseño conversacional',
      'Arquitectura de chatbots',
      'UX Writing',
      'Inteligencia artificial',
      'Análisis funcional'
    ]
  },
  {
    id: 'arte-y-escena',
    numero: '02',
    titulo: 'Arte y escena',
    resumen: 'Teatro, dramaturgia y comedia musical: historias, personajes y escenas.',
    disciplinas: [
      'Teatro',
      'Dramaturgia',
      'Actuación',
      'Comedia musical',
      'Creación de personajes'
    ]
  },
  {
    id: 'exploraciones',
    numero: '03',
    titulo: 'Exploraciones',
    resumen: 'Proyectos en proceso, escritura suelta y pruebas fuera de formato.',
    descripcion:
      'Todavía no publiqué piezas acá, pero es el espacio reservado para lo que no encaja del todo en tecnología ni en escena: relatos, fotografía y experimentos que están tomando forma.',
    disciplinas: ['Relatos', 'Fotografía', 'Experimentos']
  }
];
