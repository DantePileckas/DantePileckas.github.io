import{Injectable} from '@angular/core';

@Injectable()

export class ExperenceService{

private experence:Experence[]=
[

    //Analista de Modernización
   {name:"Analista de Modernización", 
    institute:"Prosumia",
    description:"Diseño, implementación y optimización de soluciones conversacionales con IA, gestionando el ciclo de vida completo del producto y articulando a los equipos técnicos y de negocio.",
    img: "assets/img/prosumia_logo.jfif",
    date:"Abril 2026 – Actualidad",
    },

    //Implementador
   {name:"Implementador de chatbots", 
    institute:"Bleett",
    description:"Arquitectura y despliegue de flujos conversacionales, con liderazgo de proyectos de ciclo completo, documentación técnica y alineación entre equipos para impulsar soluciones de IA escalables.",
    img: "assets/img/bleett.jfif",
    date:"Marzo 2023 – Abril 2026",
    },

    //Profesor de Computación
    {
        name:"Docente de Computación", 
        institute:"Instituto San Antonio de Padua",
        description:"Planificación y dictado de clases en cursos de los últimos años del secundario.",
        img: "assets/img/isap.jpg",
        date:"Julio 2022 – Marzo 2023", 
        },
    
    //Produ
    {
        name:"Soporte y analítica de desarrollo", 
        institute:"Producteca",
        description:"Soporte a usuarios sobre el uso y el funcionamiento de la plataforma Producteca.",
        img: "assets/img/producteca.png",
        date:"Diciembre 2021 – Mayo 2022", 
        },

    //El Pueblito 
    {
        name:"Diseño web freelance", 
        institute:"El Pueblito, tu Tienda Saludable",
        description:"Diseño y ejecución de un e-commerce con una interacción intuitiva y amigable, desarrollado con técnicas de UX.",
        img: "assets/img/el pueblito.png",
        date:"Febrero 2021 – Abril 2021", 
    },
    
];


getExperence():Experence[]{
    return this.experence;
}

}

export interface Experence{
    name: string;
    institute: string;
    description: string;
    img:string;
    date: string;
}
