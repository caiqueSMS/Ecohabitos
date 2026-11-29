import { Component, input, output } from '@angular/core';
import { Habito } from './habito';

// Componente próprio: mostra UM hábito.
// Recebe o hábito do pai com input() e avisa o pai com output().
@Component({
  selector: 'app-item-habito',
  template: `
    <li [class.feito]="habito().concluido">
      <span class="texto">
        {{ habito().nome }} <small>({{ habito().co2 }} kg CO₂)</small>
      </span>
      <button class="sec" (click)="concluir.emit(habito().id)">
        {{ habito().concluido ? 'Desfazer' : 'Concluir' }}
      </button>
      <button class="perigo" (click)="remover.emit(habito().id)">Remover</button>
    </li>
  `,
  styles: `
    li { display: flex; gap: .5rem; align-items: center; padding: .6rem 0; border-bottom: 1px solid #c9e4cf; }
    .texto { flex: 1; }
    .feito .texto { text-decoration: line-through; opacity: .6; }
  `,
})
export class ItemHabito {
  habito = input.required<Habito>();   // dado que vem do pai
  concluir = output<number>();         // avisa o pai: "concluir este id"
  remover = output<number>();          // avisa o pai: "remover este id"
}
