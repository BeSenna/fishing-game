/* O que cada golpe explora. Usado no relatório para mostrar o ponto fraco do jogador. */

import type { Gatilho } from "../tipos";

interface DescricaoDoGatilho {
  nome: string;
  efeito: string;
  treino: string;
}

export const GATILHOS: Record<Gatilho, DescricaoDoGatilho> = {
  pressa: {
    nome: "a pressa",
    efeito: "Prazos curtos tiram sua atenção dos detalhes.",
    treino: "Quando houver prazo, pare antes de clicar. Prazo de verdade aguenta uma ligação.",
  },
  medo: {
    nome: "o medo",
    efeito: "Ameaças de bloqueio, multa ou invasão fazem você agir só para se livrar do problema.",
    treino: "Abra o site ou o aplicativo oficial por conta própria. Se o problema existir, ele estará lá.",
  },
  autoridade: {
    nome: "a autoridade",
    efeito: "Pedidos da chefia ou do RH passam sem conferência.",
    treino: "Ligue de volta para o número que você já tem. Uma boa chefia agradece.",
  },
  curiosidade: {
    nome: "a curiosidade",
    efeito: "Mensagens incompletas ou intrigantes fazem você clicar só para saber o que é.",
    treino: "Se você não esperava a mensagem, pergunte a quem teria enviado antes de abrir.",
  },
  ganho: {
    nome: "o dinheiro fácil",
    efeito: "Prêmios e valores a receber baixam a sua guarda.",
    treino: "Quem vai dar dinheiro não pede cartão, senha nem taxa. Se pedir, é golpe.",
  },
  confianca: {
    nome: "a confiança",
    efeito: "O nome de um colega ou parceiro conhecido basta para você seguir em frente.",
    treino: "Confira se o pedido é do feitio da pessoa, e não só se o nome está certo.",
  },
};
