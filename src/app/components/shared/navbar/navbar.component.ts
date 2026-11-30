import { Component, ElementRef, HostListener, Inject, OnDestroy, ViewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';

interface EnlaceMenu {
  texto: string;
  ruta: string;
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnDestroy {
  abierto = false;

  readonly enlaces: EnlaceMenu[] = [
    { texto: 'Inicio',      ruta: '/inicio' },
    { texto: 'Proyectos',   ruta: '/proyectos' },
    { texto: 'Sobre mí',    ruta: '/sobre-mi' },
    { texto: 'Trayectoria', ruta: '/trayectoria' },
    { texto: 'Contacto',    ruta: '/contacto' }
  ];

  @ViewChild('boton') boton?: ElementRef<HTMLButtonElement>;

  constructor(@Inject(DOCUMENT) private documento: Document) {}

  alternar(): void {
    this.abierto ? this.cerrar() : this.abrir();
  }

  abrir(): void {
    this.abierto = true;
    this.documento.body.classList.add('sin-scroll');
  }

  cerrar(devolverFoco = false): void {
    if (!this.abierto) { return; }
    this.abierto = false;
    this.documento.body.classList.remove('sin-scroll');
    if (devolverFoco) { this.boton?.nativeElement.focus(); }
  }

  @HostListener('document:keydown.escape')
  alEscape(): void {
    this.cerrar(true);
  }

  @HostListener('window:resize')
  alRedimensionar(): void {
    if (window.innerWidth > 820) { this.cerrar(); }
  }

  ngOnDestroy(): void {
    this.documento.body.classList.remove('sin-scroll');
  }
}
