import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ExperenceComponent } from './components/experence/experence.component';
import { ProyectosComponent } from './components/proyectos/proyectos.component';
import { ProyectoDetalleComponent } from './components/proyecto-detalle/proyecto-detalle.component';
import { ContactComponent } from './components/contact/contact.component';

/**
 * Rutas en español. Las rutas anteriores (/home, /aboute, /experence, /proyects, /contact)
 * se conservan como redirecciones para no romper enlaces ya compartidos.
 * «data.titulo» se usa para el título de la pestaña.
 */
const APP_ROUTES: Routes = [
  { path: 'inicio',       component: HomeComponent,       data: { titulo: '' } },
  { path: 'proyectos',         component: ProyectosComponent,       data: { titulo: 'Proyectos' } },
  { path: 'proyectos/:slug',   component: ProyectoDetalleComponent, data: { tituloDinamico: true } },
  { path: 'sobre-mi',     component: AboutComponent,      data: { titulo: 'Sobre mí' } },
  { path: 'trayectoria',  component: ExperenceComponent,  data: { titulo: 'Trayectoria' } },
  { path: 'contacto',     component: ContactComponent,    data: { titulo: 'Contacto' } },

  // Rutas anteriores
  { path: 'home',      pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'proyects',  pathMatch: 'full', redirectTo: 'proyectos' },
  { path: 'aboute',    pathMatch: 'full', redirectTo: 'sobre-mi' },
  { path: 'experence', pathMatch: 'full', redirectTo: 'trayectoria' },
  { path: 'contact',   pathMatch: 'full', redirectTo: 'contacto' },

  { path: '',   pathMatch: 'full', redirectTo: 'inicio' },
  { path: '**', pathMatch: 'full', redirectTo: 'inicio' }
];

export const APP_ROUTING = RouterModule.forRoot(APP_ROUTES, {
  useHash: true,
  scrollPositionRestoration: 'top',
  anchorScrolling: 'enabled'
});
