/** Enlaces de contacto y redes (única fuente de verdad). */
export interface EnlaceContacto {
  etiqueta: string;
  valor: string;
  url: string;
  externo: boolean;
}

export const CORREO = 'pileckas33@gmail.com';

export const ENLACES_CONTACTO: EnlaceContacto[] = [
  { etiqueta: 'Correo',   valor: CORREO,           url: `mailto:${CORREO}`,                                    externo: false },
  { etiqueta: 'LinkedIn', valor: 'Dante Pileckas', url: 'https://www.linkedin.com/in/dante-pileckas-4b503b210/', externo: true },
  { etiqueta: 'Behance',  valor: 'Dante Pileckas', url: 'https://www.behance.net/dantepileckas',                externo: true },
  { etiqueta: 'GitHub',   valor: 'DantePileckas',  url: 'https://github.com/DantePileckas',                     externo: true }
];
