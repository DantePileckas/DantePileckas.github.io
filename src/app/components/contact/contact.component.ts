import { Component } from '@angular/core';
import { ENLACES_CONTACTO, EnlaceContacto } from 'src/app/data/enlaces';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  correo: EnlaceContacto = this.buscar('Correo');
  linkedin: EnlaceContacto = this.buscar('LinkedIn');
  behance: EnlaceContacto = this.buscar('Behance');
  github: EnlaceContacto = this.buscar('GitHub');

  private buscar(etiqueta: string): EnlaceContacto {
    return ENLACES_CONTACTO.find((e) => e.etiqueta === etiqueta) as EnlaceContacto;
  }
}
