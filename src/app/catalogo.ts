// Cada tipo de hábito tem uma unidade (km, minutos, etc) e um fator:
// quantos kg de CO2 são evitados por unidade.
export interface TipoHabito {
  nome: string;
  unidade: string;
  fator: number;   // kg de CO2 evitados por unidade
  referencia?: number;   // se existir, a conta é (referência - quantidade) x fator
}

export const CATALOGO: TipoHabito[] = [
  { nome: 'Ir de bicicleta ou a pé em vez de carro', unidade: 'km', fator: 0.12 },
  { nome: 'Usar ônibus em vez de carro', unidade: 'km', fator: 1.25 },
  { nome: 'Banho mais curto', unidade: 'minutos', fator: 0.004, referencia: 15 },
  { nome: 'Refeição sem carne', unidade: 'refeições', fator: 14 },
];
