import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/** Flecha decorativa (SVG). «derecha» para enlaces internos, «diagonal» para enlaces externos. */
@Component({
  selector: 'app-flecha',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor"
         stroke-width="1.25" stroke-linecap="square" aria-hidden="true" focusable="false">
      <ng-container *ngIf="tipo === 'diagonal'; else derecha">
        <path d="M4 12 12 4M5.5 4H12v6.5"/>
      </ng-container>
      <ng-template #derecha>
        <path d="M2 8h12M9 3l5 5-5 5"/>
      </ng-template>
    </svg>
  `,
  styles: [`:host { display: inline-flex; width: 1em; height: 1em; flex: none; }`]
})
export class FlechaComponent {
  @Input() tipo: 'derecha' | 'diagonal' = 'derecha';
}
