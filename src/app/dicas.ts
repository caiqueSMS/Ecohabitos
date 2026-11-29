import { Component } from '@angular/core';

// Segunda tela (acessada pela rota /dicas): mostra a dica do dia.
@Component({
  selector: 'app-dicas',
  template: `
    <h1>Dica do dia</h1>
    <blockquote>{{ dicaDoDia }}</blockquote>
    <h2>Todas as dicas</h2>
    <ul>
      @for (d of dicas; track d) { <li>{{ d }}</li> }
    </ul>
  `,
  styles: `blockquote { font-size: 1.4rem; border-left: 4px solid #2f6b4f; margin: 1rem 0; padding-left: 1rem; }`,
})
export class Dicas {
  dicas = [
    'Banhos de 5 minutos economizam dezenas de litros de água.',
    'Desligue aparelhos da tomada quando não estiver usando.',
    'Leve sua própria garrafa e evite copos descartáveis.',
    'Separe o lixo reciclável do orgânico.',
    'Prefira ir a pé, de bicicleta ou de carona solidária.',
    'Use os dois lados da folha ao imprimir.',
    'Compre só o que vai consumir para evitar desperdício de comida.',
  ];
  // O número do dia do mês escolhe a dica, então ela muda a cada dia
  dicaDoDia = this.dicas[new Date().getDate() % this.dicas.length];
}
