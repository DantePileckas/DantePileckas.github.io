import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta, Title, DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { CATEGORIAS, Categoria } from 'src/app/data/categorias';
import { Bloque, Imagen, MOSTRAR_MARCADORES, Proyecto, obtenerProyecto, siguienteDe } from 'src/app/data/proyectos';

/** Solo se incrustan videos de estos orígenes. */
const DESCRIPCION_BASE =
  'Portafolio de Dante Pileckas: diseño conversacional, chatbots y análisis de sistemas, junto con teatro, dramaturgia y escritura. Buenos Aires, Argentina.';

const ORIGENES_VIDEO = ['https://www.youtube-nocookie.com/embed/', 'https://player.vimeo.com/video/'];

@Component({
  selector: 'app-proyecto-detalle',
  templateUrl: './proyecto-detalle.component.html',
  styleUrls: ['./proyecto-detalle.component.css']
})
export class ProyectoDetalleComponent implements OnInit, OnDestroy {
  proyecto?: Proyecto;
  categoria?: Categoria;
  siguiente?: Proyecto;

  private suscripcion?: Subscription;
  private videos = new Map<string, SafeResourceUrl>();

  constructor(
    private ruta: ActivatedRoute,
    private router: Router,
    private titulo: Title,
    private meta: Meta,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.suscripcion = this.ruta.paramMap.subscribe((params) => {
      const proyecto = obtenerProyecto(params.get('slug'));
      if (!proyecto) {
        this.router.navigate(['/proyectos'], { replaceUrl: true });
        return;
      }
      this.proyecto = proyecto;
      this.categoria = CATEGORIAS.find((c) => c.id === proyecto.categoria);
      this.siguiente = siguienteDe(proyecto);

      this.titulo.setTitle(`${proyecto.titulo} — Dante Pileckas`);
      this.meta.updateTag({ name: 'description', content: proyecto.resumen });
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
    this.meta.updateTag({ name: 'description', content: DESCRIPCION_BASE });
  }

  /** Devuelve la URL del video solo si pertenece a un origen permitido (se guarda en caché para no recargar el iframe). */
  urlVideo(bloque: Bloque): SafeResourceUrl | null {
    const url = bloque.video?.url ?? '';
    if (!ORIGENES_VIDEO.some((o) => url.startsWith(o))) { return null; }
    if (!this.videos.has(url)) {
      this.videos.set(url, this.sanitizer.bypassSecurityTrustResourceUrl(url));
    }
    return this.videos.get(url) as SafeResourceUrl;
  }

  /** Imágenes a mostrar: las cargadas y, si MOSTRAR_MARCADORES es true, también los marcos pendientes. */
  imagenesVisibles(bloque: Bloque): Imagen[] {
    return (bloque.imagenes ?? []).filter((i) => !!i.src || MOSTRAR_MARCADORES);
  }

  /** El bloque de video se muestra si tiene URL o si los marcadores están activos. */
  videoVisible(bloque: Bloque): boolean {
    return !!bloque.video && (!!bloque.video.url || MOSTRAR_MARCADORES);
  }

  esExterno(url: string): boolean {
    return /^https?:\/\//.test(url);
  }

  trackPorIndice(i: number): number {
    return i;
  }
}
