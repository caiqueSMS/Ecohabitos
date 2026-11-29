import { Injectable, signal, computed } from '@angular/core';
import { Habito } from './habito';

const CHAVE_HABITOS = 'habitos-sustentaveis';
const CHAVE_META = 'meta-semanal-co2';

@Injectable({ providedIn: 'root' })
export class HabitosService {
  // A lista fica guardada aqui. ao criar o service ela já nasce com o que estava salvo.
  habitos = signal<Habito[]>(this.carregarHabitos());
  meta = signal<number>(this.carregarMeta());

  // DIFERENCIAL: soma o CO2 evitado só dos hábitos que são concluídos
  totalCo2 = computed(() =>
    this.habitos().filter(h => h.concluido).reduce((soma, h) => soma + h.co2, 0)
  );
  // DIFERENCIAL: percentual da meta semanal (que o máximo é100)
  progresso = computed(() =>
    this.meta() > 0 ? Math.min(100, Math.round((this.totalCo2() / this.meta()) * 100)) : 0
  );

  adicionar(nome: string, co2: number) {
    const novo: Habito = { id: Date.now(), nome, co2, concluido: false };
    this.habitos.update(lista => [...lista, novo]);
    this.salvar();
  }

  alternarConcluido(id: number) {
    this.habitos.update(lista =>
      lista.map(h => (h.id === id ? { ...h, concluido: !h.concluido } : h))
    );
    this.salvar();
  }

  remover(id: number) {
    this.habitos.update(lista => lista.filter(h => h.id !== id));
    this.salvar();
  }

  definirMeta(valor: number) {
    this.meta.set(Number(valor) || 0);
    localStorage.setItem(CHAVE_META, String(this.meta()));
  }

  // PERSISTÊNCIA - SALVAR: vai transformar a lista em texto (JSON) e guarda no localStorage.
  // Chamamos isso depois de todas mudança (adicionar, concluir, remover).
  private salvar() {
    localStorage.setItem(CHAVE_HABITOS, JSON.stringify(this.habitos()));
  }

  // PERSISTÊNCIA - CARREGAR: assim que abrir o app, ele lê o texto do localStorage e volta a ser lista.
  // Se não tiver nada salvo (primeiro acesso), vai começar com a lista vazia.
  private carregarHabitos(): Habito[] {
    const texto = localStorage.getItem(CHAVE_HABITOS);
    return texto ? JSON.parse(texto) : [];
  }

  private carregarMeta(): number {
    const texto = localStorage.getItem(CHAVE_META);
    return texto ? Number(texto) : 10;
  }
}
