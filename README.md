# EcoHábitos

Aplicação web em Angular para registrar hábitos sustentáveis e acompanhar quanto CO₂ eles
ajudam a evitar.

Aluno: Caique Silva Miranda Santos

## Problema

Resolver os problemas da emissão de CO2 no meio ambiente, incentivando as pessoas a adotarem hábitos saudáveis ao meio ambiente.

## O que o app faz

- Registra hábitos sustentáveis (ir de bicicleta, banho curto, refeição sem carne etc.)
- Permite concluir e remover hábitos
- Calcula o CO₂ evitado: [quantidade × fator de emissão de cada hábito]
- Mostra o total evitado e o progresso da meta semanal, que a pessoa pode alterar
- Tem uma segunda tela com a dica do dia
- Guarda os dados no navegador (localStorage), então a lista continua ali ao recarregar ou
fechar a página

## Tecnologias

Angular, TypeScript e localStorage.

## Como executar

Pré-requisitos: Node.js e Angular CLI instalados.

```
git clone https://github.com/caiqueSMS/Ecohabitos.git
cd ecohabitos
npm install
ng serve
```

Depois, abra `http://localhost:4200` no navegador.

Para gerar a versão final: `ng build`.

## Estrutura principal

- `src/app/home.ts`: tela principal (lista e formulário)
- `src/app/item-habito.ts`: componente de cada hábito
- `src/app/habitos.service.ts`: guarda a lista e cuida da persistência
- `src/app/dicas.ts`: segunda tela
- `src/app/app.routes.ts`: rotas

## Fontes dos fatores de emissão

Fontes utilizadas para fazer as estimativas no catálogo: 

estudo mostrando que pedalar economiza cerca de 0,12kg de CO2/km  

http://large.stanford.edu/courses/2022/ph240/schutt2/ 

  

Estudo mostrando que ônibus gasta cerca de 1,25kg de CO2/km por pessoa: https://www.cnnbrasil.com.br/nacional/brasil/uso-de-transporte-coletivo-ajuda-a-emitir-menos-poluentes-do-que-carros/#goog_rewarded 

  

Estudo mostrando o consumo de CO2 evitado ao reduzir o tempo de banho: 

https://olhardigital.com.br/curiosidades/2026/09/30/menos-3-minutos-no-banho-podem-fazer-diferenca-saiba-por-que-reduzir-o-tempo-no-chuveiro-ajuda-a-controlar-o-consumo-de-energia-em-casa/ 

  

Estudo mostrando que cada refeição sem carne economiza 14kgs de CO2: 

https://sescap-pr.org.br/noticias/sescap-pr-verde-um-dia-sem-carne-34l-de-agua-e-14kg-de-gases-a-menos/  