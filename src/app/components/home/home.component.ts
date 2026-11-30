import { Component } from '@angular/core';
import { CATEGORIAS, Categoria } from 'src/app/data/categorias';
import { ENLACES_CONTACTO, EnlaceContacto } from 'src/app/data/enlaces';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  readonly anio = new Date().getFullYear();
  readonly categorias: Categoria[] = CATEGORIAS;
  readonly contactos: EnlaceContacto[] = ENLACES_CONTACTO;

  trackPorId(_: number, categoria: Categoria): string {
    return categoria.id;
  }
}
