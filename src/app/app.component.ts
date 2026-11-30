import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { filter } from 'rxjs/operators';

declare let gtag: Function;

const TITULO_BASE = 'Dante Pileckas';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'dantePileckas';
  anio = new Date().getFullYear();

  private primeraNavegacion = true;

  constructor(private router: Router, private ruta: ActivatedRoute, private titulo: Title) {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        // Analítica (se mantiene el comportamiento original)
        if (typeof gtag === 'function') {
          gtag('config', 'G-N0F9J3CZ50', { page_path: event.urlAfterRedirects });
        }

        this.actualizarTitulo();

        // Accesibilidad: al cambiar de página, el foco pasa al contenido (salvo en la carga inicial)
        if (!this.primeraNavegacion) {
          document.getElementById('contenido')?.focus({ preventScroll: true });
        }
        this.primeraNavegacion = false;
      });
  }

  /** Enlace «Saltar al contenido»: mueve el foco sin recargar la ruta. */
  irAlContenido(evento: Event): void {
    evento.preventDefault();
    document.getElementById('contenido')?.focus();
  }

  private actualizarTitulo(): void {
    let actual = this.ruta;
    while (actual.firstChild) { actual = actual.firstChild; }
    // Las páginas con título propio (detalle de proyecto) lo definen ellas mismas
    if (actual.snapshot.data['tituloDinamico']) { return; }
    const seccion = actual.snapshot.data['titulo'] as string | undefined;
    this.titulo.setTitle(seccion ? `${seccion} — ${TITULO_BASE}` : `${TITULO_BASE} — Portafolio`);
  }
}
