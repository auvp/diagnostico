/*
 * Mudanças de texto que a versão A fez de propósito sobre a v6, nos textos que
 * o teste de paridade compara (resultado). Cada par é [como a v6 escreve, como
 * a A escreve]. Fonte: PDF "23.11 - Últimas alterações do Diagnóstico
 * Financeiro" (tirar travessões e ajustes do número). Qualquer diferença fora
 * desta lista continua quebrando o teste.
 */
export const CORRECOES_A: [string, string][] = [
  // quadro do número
  [
    "sem encostar no principal — a liberdade de decidir se ainda <i>quer</i> trabalhar.",
    "sem encostar no principal. É <b>a liberdade de decidir se ainda quer trabalhar</b>.",
  ],
  [" — um salário que cai", ", é um salário que cai"],
  ["construiu — e crescer", "construiu, e crescer"],
  ["</b> do seu resultado final. O melhor dia para começar já passou — o segundo", "</b> do seu resultado final. O melhor dia para começar já passou. O segundo"],
  // plano
  ["<em>método</em> — e método se aprende.", "<em>método</em>. E método se aprende."],
  ["de ninguém — nem de nós.", "de ninguém, nem de nós."],
  ["estude primeiro — é proposital.", "estude primeiro. É proposital."],
  ["receber — inclusive as nossas", "receber, inclusive as nossas"],
  [
    "carteira de renda</b> — escolher pagadores, reinvestir e declarar — para que a renda dependa de você",
    "carteira de renda</b>: escolher pagadores, reinvestir e declarar. Assim a renda depende de você",
  ],
  ["como investe — e é aqui", "como investe, e é aqui"],
  ["clareza</b> — e isso quase nunca", "clareza</b>. Isso quase nunca"],
  ["no caminho — é o ponto mais comum", "no caminho. É o ponto mais comum"],
  ["dívidas — e o primeiro passo", "dívidas, e o primeiro passo"],
  ["de verdade — e renda fixa", "de verdade e renda fixa"],
  ["ações</b> — e nos bancos digitais elas mal são alugadas.", "ações</b>. Nos bancos digitais, elas mal são alugadas."],
  ["o que você vê — sem taxa escondida.", "o que você vê, sem taxa escondida."],
  ["escondidos — respondendo a você", "escondidos. E responde a você"],
  ["poderia — e provavelmente", "poderia, e provavelmente"],
  ["geografias — e você, educado", "geografias. E você, educado"],
  ["para a sua vida — e você, sabendo avaliar", "para a sua vida. E você, sabendo avaliar"],
  ["financiamento — assim seu capital", "financiamento. Assim, seu capital"],
  ["seguro certo</b> — cobertura", "seguro certo</b>: cobertura"],
  ["em vida — sem inventário", "em vida, sem inventário"],
  // números
  ["por mês — com liquidez", "por mês, com liquidez"],
];

/** Aplica as mudanças da A a um texto da v6. */
export function corrigeA<T>(v: T): T {
  if (typeof v === "string") return CORRECOES_A.reduce((s, [de, para]) => s.split(de).join(para), v as string) as T;
  if (Array.isArray(v)) return v.map(corrigeA) as T;
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, corrigeA(x)])) as T;
  return v;
}
