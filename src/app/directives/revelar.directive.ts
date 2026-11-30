import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

/**
 * Hace aparecer un elemento con una transición suave cuando entra en pantalla.
 * Reemplaza el IntersectionObserver que estaba copiado en cada componente.
 *
 * Uso:  <p appRevelar>…</p>   o con retraso en ms:  <p [appRevelar]="120">…</p>
 * Respeta «prefers-reduced-motion»: si está activo, el elemento se muestra de inmediato.
 */
@Directive({ selector: '[appRevelar]' })
export class RevelarDirective implements OnInit, OnDestroy {
  @Input('appRevelar') retraso: number | string = 0;

  private observador?: IntersectionObserver;

  constructor(private elemento: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const el = this.elemento.nativeElement;
    el.classList.add('reveal');

    const ms = Number(this.retraso) || 0;
    if (ms > 0) {
      el.style.transitionDelay = `${ms}ms`;
    }

    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sinMovimiento || !('IntersectionObserver' in window)) {
      el.classList.add('visible');
      return;
    }

    this.observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            el.classList.add('visible');
            this.observador?.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    this.observador.observe(el);
  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
  }
}
