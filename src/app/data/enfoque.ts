/**
 * Bloque transversal de Tecnología: «Cómo trabajo hoy».
 * Se muestra en /proyectos, dentro de la categoría Tecnología.
 */
export interface Eje {
  titulo: string;
  texto: string;
}

export interface Enfoque {
  titulo: string;
  bajada: string;
  presentacion: string[];
  tituloEjes: string;
  ejes: Eje[];
}

export const ENFOQUE_ACTUAL: Enfoque = {
  titulo: 'Cómo trabajo hoy',
  bajada:
    'Un rol puente entre negocio, usuarios y tecnología para diseñar, ordenar y llevar a producción soluciones digitales.',
  presentacion: [
    'Hoy mi trabajo va más allá de los canales conversacionales: participo en el diseño y evolución de distintos productos digitales —como aplicaciones, portales y bots— actuando como nexo entre el cliente, el negocio y los equipos técnicos.',
    'Mi foco está puesto en traducir necesidades reales en definiciones claras, diagramar cómo debe funcionar cada experiencia y acompañar su implementación hasta que sale a producción.'
  ],
  tituloEjes: 'Los 4 ejes de mi intervención',
  ejes: [
    {
      titulo: 'Puente entre cliente y equipos técnicos',
      texto:
        'Relevamiento de necesidades, traducción a requerimientos funcionales y técnicos claros, revisión de lógica de negocio y validación de entregables con desarrolladores y proveedores.'
    },
    {
      titulo: 'Diseño de experiencia y flujos',
      texto:
        'Diagramación de recorridos, funcionalidades y flujos conversacionales o de producto, cuidando que cada pantalla o interacción sea clara, coherente y fácil de usar.'
    },
    {
      titulo: 'IA generativa aplicada',
      texto:
        'Diseño, prueba y optimización de prompts y soluciones basadas en modelos de IA, buscando respuestas útiles, controladas y alineadas con el objetivo del producto.'
    },
    {
      titulo: 'Seguimiento, calidad y mejora continua',
      texto:
        'Coordinación de tareas, control de plazos, pruebas funcionales y detección de oportunidades de mejora sobre productos ya implementados.'
    }
  ]
};
