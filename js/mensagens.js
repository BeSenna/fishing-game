/* Transforma histórias em mensagens prontas.

   O id de uma mensagem é "id-da-historia:variação", como "premio-falso:7".
   O mesmo id sempre gera a mesma mensagem. */

import { VARIACOES_POR_HISTORIA } from "./config.js";
import { HISTORIAS } from "./dados/historias.js";
import { maiorDivisorComum } from "./util.js";

const historiaPorId = new Map(HISTORIAS.map((historia) => [historia.id, historia]));

export const historiaDe = (idMensagem) => historiaPorId.get(idMensagem.split(":")[0]);

export const idsDaHistoria = (historia) =>
  Array.from({ length: VARIACOES_POR_HISTORIA }, (_, n) => `${historia.id}:${n}`);

export function idValido(id) {
  if (typeof id !== "string") return false;
  const historia = historiaDe(id);
  return Boolean(historia) && idsDaHistoria(historia).includes(id);
}

export const contarCombinacoes = ({ variacoes }) =>
  Object.values(variacoes).reduce((total, opcoes) => total * opcoes.length, 1);

/* Escolhe um valor de cada lista de variações. O passo, sem divisor comum com o total de
   combinações, garante que números diferentes deem combinações diferentes e bem espalhadas. */
function escolherValores(historia, numero) {
  const total = contarCombinacoes(historia);
  let passo = Math.max(1, Math.round(total * 0.618));
  while (maiorDivisorComum(passo, total) > 1) passo++;

  let resto = (numero * passo) % total;
  const valores = {};
  for (const [chave, opcoes] of Object.entries(historia.variacoes)) {
    valores[chave] = opcoes[resto % opcoes.length];
    resto = Math.floor(resto / opcoes.length);
  }
  return valores;
}

/* Troca {x} e {x.campo} pelos valores, em textos, listas e objetos. {nome} fica para a tela. */
function preencher(modelo, valores) {
  if (typeof modelo === "string") {
    return modelo.replace(/\{(\w+)(?:\.(\w+))?\}/g, (original, chave, campo) => {
      if (!(chave in valores)) return original;
      return campo ? valores[chave][campo] : valores[chave];
    });
  }
  if (Array.isArray(modelo)) return modelo.map((item) => preencher(item, valores));
  if (modelo && typeof modelo === "object") {
    return Object.fromEntries(Object.entries(modelo).map(([chave, valor]) => [chave, preencher(valor, valores)]));
  }
  return modelo;
}

export function montarMensagem(id) {
  const historia = historiaDe(id);
  const numero = Number(id.split(":")[1]);
  // eslint-disable-next-line no-unused-vars -- as variações não vão para a mensagem pronta
  const { variacoes, ...modelo } = historia;
  return { ...preencher(modelo, escolherValores(historia, numero)), id };
}

export const idsDasPistas = (mensagem) => Object.keys(mensagem.trechos).filter((id) => mensagem.trechos[id].pista);
