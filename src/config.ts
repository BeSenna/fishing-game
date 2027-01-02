/* Regras e constantes do jogo. */

export const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
export const MENSAGENS_POR_DIA = 3;
export const TOTAL_MENSAGENS = DIAS.length * MENSAGENS_POR_DIA;
export const CHANCES_POR_DIA = 2;

/* Quantos dias o golpista leva para usar o que conseguiu. */
export const DIAS_ATE_A_CONSEQUENCIA = 2;

/* Quantas mensagens cada história gera. */
export const VARIACOES_POR_HISTORIA = 20;

export const PONTOS = {
  certa: 100,
  seguraMasNaoIdeal: 60,
  confirmouLegitima: 50,
  confirmouPeloContatoErrado: 30,
  denunciouLegitima: 20,
  pistaMarcada: 25,
  trechoNormalMarcado: -10,
};
