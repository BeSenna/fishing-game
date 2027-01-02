/* Como falar do que o golpista conseguiu. */

import type { Vazamento } from "../tipos";

interface DescricaoDoVazamento {
  conseguiu: string;
  /* O que fazer na vida real. */
  providencia: string;
}

export const VAZAMENTOS: Record<Vazamento, DescricaoDoVazamento> = {
  senha: {
    conseguiu: "a sua senha",
    providencia: "troque a senha na hora, em todos os lugares em que ela é usada, e avise a TI",
  },
  cartao: {
    conseguiu: "os dados do cartão",
    providencia: "bloqueie o cartão no aplicativo do banco e avise o financeiro",
  },
  dados: {
    conseguiu: "dados pessoais",
    providencia: "avise a empresa e acompanhe se alguém usa esses dados para abrir contas ou pedir crédito",
  },
  computador: {
    conseguiu: "acesso ao seu computador",
    providencia: "tire o computador da rede, não desligue e chame a TI",
  },
  dinheiro: {
    conseguiu: "o dinheiro e o seu contato",
    providencia: "ligue para o banco na hora e peça a devolução pelo MED, se foi Pix",
  },
};
