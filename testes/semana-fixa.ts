import type { Semana } from "../src/tipos";

/* Uma semana sem sorteio, para testes que precisam saber o que vai aparecer.
   A segunda e a terça começam com dois golpes; a segunda termina com uma mensagem legítima. */
const HISTORIAS_POR_DIA = [
  ["dominio-parecido", "premio-falso", "aviso-do-rh"],
  ["banco-falso", "falso-gerente", "aviso-do-banco"],
  ["sms-taxa-entrega", "fornecedor-conta-nova", "troca-de-senha"],
  ["rh-falso", "voz-clonada", "viagem-confirmada"],
  ["qr-code-falso", "diretoria-invadida", "assinatura-esperada"],
];

export const semanaFixa = (): Semana =>
  HISTORIAS_POR_DIA.map((dia) => dia.map((historia, i) => ({ id: `${historia}:0`, hora: `${9 + i * 3}h00` })));
