import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { CATEGORIAS, Categoria, CategoriaId } from 'src/app/data/categorias';
import { Proyecto, destacadosDe, proyectosDeEstudio } from 'src/app/data/proyectos';
import { ENFOQUE_ACTUAL, Enfoque } from 'src/app/data/enfoque';

@Component({
  selector: 'app-proyectos',
  templateUrl: './proyectos.component.html',
  styleUrls: ['./proyectos.component.css']
})
export class ProyectosComponent implements OnInit, OnDestroy {
  readonly categorias: Categoria[] = CATEGORIAS;
  readonly estudio: Proyecto[] = proyectosDeEstudio();
  readonly enfoque: Enfoque = ENFOQUE_ACTUAL;

  /** Categoría elegida en el filtro (null = todas). Se lee del parámetro ?categoria= */
  activa: CategoriaId | null = null;

  private suscripcion?: Subscription;

  constructor(private ruta: ActivatedRoute) {}

  ngOnInit(): void {
    this.suscripcion = this.ruta.queryParamMap.subscribe((params) => {
      const valor = params.get('categoria');
      const valida = this.categorias.find((c) => c.id === valor);
      this.activa = valida ? valida.id : null;
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
  }

  destacados(id: CategoriaId): Proyecto[] {
    return destacadosDe(id);
  }

  /** Cantidad de proyectos que muestra cada categoría (incluye los de estudio en Tecnología). */
  cantidad(id: CategoriaId): number {
    return this.destacados(id).length + (id === 'tecnologia' ? this.estudio.length : 0);
  }

  /** Categorías visibles: la elegida, o todas las que tienen contenido. */
  get visibles(): Categoria[] {
    if (this.activa) {
      return this.categorias.filter((c) => c.id === this.activa);
    }
    return this.categorias.filter((c) => this.cantidad(c.id) > 0);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trackPorId(_: number, item: any): string {
    return item.id || item.slug;
  }
}
