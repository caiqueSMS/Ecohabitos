import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HabitosService } from './habitos.service';
import { ItemHabito } from './item-habito';
import { CATALOGO } from './catalogo';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ItemHabito],
  template: `
    <h1>Meus hábitos sustentáveis</h1>

    <section class="impacto">
      <p class="grande">{{ service.totalCo2().toFixed(2) }} kg de CO₂ evitados</p>
      <div class="barra"><div class="preenchida" [style.width.%]="service.progresso()"></div></div>
      <p>
        {{ service.progresso() }}% da meta semanal de
        <input type="number" min="1" class="meta"
               [ngModel]="service.meta()" (ngModelChange)="service.definirMeta($event)" /> kg
      </p>
    </section>

    <h2>Novo hábito</h2>
      <div class="form">
      <select [(ngModel)]="escolhido">
      @for (t of catalogo; track t.nome; let i = $index) {
      <option [ngValue]="i">{{ t.nome }}</option>
    }
    </select>
      <input type="number" min="1" [(ngModel)]="quantidade" />
      <span>{{ catalogo[escolhido()].unidade }}</span>
      <button (click)="adicionar()">Adicionar</button>
    </div>
<p>Esse hábito evita cerca de {{ calcular() }} kg de CO₂.</p>

    <ul>
      @for (h of service.habitos(); track h.id) {
        <app-item-habito
          [habito]="h"
          (concluir)="service.alternarConcluido($event)"
          (remover)="service.remover($event)" />
      } @empty {
        <li class="vazio">Nenhum hábito ainda. Adicione o primeiro acima.</li>
      }
    </ul>
  `,
  styles: `
    .impacto { background: #c9e4cf; padding: 1rem; border-radius: 10px; }
    .grande { font-size: 2rem; margin: 0 0 .5rem; font-weight: bold; }
    .barra { height: 14px; background: #fff; border-radius: 7px; overflow: hidden; }
    .preenchida { height: 100%; background: #2f6b4f; transition: width .3s; }
    .meta { width: 4.5rem; }
    .form { display: flex; gap: .5rem; flex-wrap: wrap; }
    .form input:first-child { flex: 1; min-width: 12rem; }
    .form input[type=number] { width: 5rem; }
    ul { list-style: none; padding: 0; }
    .vazio { padding: 1rem 0; }
    .form select { flex: 1; min-width: 12rem; font: inherit; padding: .5rem; }
  `,
})
  export class Home {
    service = inject(HabitosService);
    catalogo = CATALOGO;
    escolhido = signal(0);      // posição do hábito escolhido na lista
    quantidade = signal(1);

  // Faz a conta: quantidade x fator
  calcular(): number {
  const tipo = this.catalogo[this.escolhido()];
  const qtd = Number(this.quantidade());
  // Se o hábito tem referência, conta só o que ficou abaixo dela (nunca negativo)
  const base = tipo.referencia !== undefined
    ? Math.max(0, tipo.referencia - qtd)
    : qtd;
  return Math.round(base * tipo.fator * 1000) / 1000;
  }

  adicionar() {
    const tipo = this.catalogo[this.escolhido()];
    const qtd = Number(this.quantidade());
    if (qtd <= 0) return;
    this.service.adicionar(`${tipo.nome} (${qtd} ${tipo.unidade})`, this.calcular());
    this.quantidade.set(1);
  }
}