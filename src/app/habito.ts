// Modelo: o "formato" de cada hábito sustentável da lista.
export interface Habito {
  id: number;
  nome: string;
  co2: number;        // kg de CO2 que este hábito evita (estimativa)
  concluido: boolean;
}
