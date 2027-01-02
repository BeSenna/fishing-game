/* Transforma histórias em mensagens prontas.

   O id de uma mensagem é "id-da-historia:variação", como "premio-falso:7".
   O mesmo id sempre gera a mesma mensagem. */

import { VARIACOES_POR_HISTORIA } from "./config";
import { CONSEQUENCIAS } from "./dados/consequencias";
import { HISTORIAS } from "./dados/historias";
import type { Historia, Mensagem, MensagemSorteada, Valor } from "./tipos";
import { maiorDivisorComum } from "./util";

const historiaPorId = new Map<string, Historia>(
  [...HISTORIAS, ...Object.values(CONSEQUENCIAS)].map((historia) => [historia.id, historia]),
);

const buscarHistoria = (idMensagem: string) => historiaPorId.get(idMensagem.slice(0, idMensagem.lastIndexOf(":")));

export function historiaDe(idMensagem: string): Historia {
  const historia = buscarHistoria(idMensagem);
  if (!historia) throw new Error(`História não encontrada: ${idMensagem}`);
  return historia;
}

export const idsDaHistoria = (historia: Historia) =>
  Array.from({ length: VARIACOES_POR_HISTORIA }, (_, n) => `${historia.id}:${n}`);

/* Dados salvos podem vir de uma versão antiga, então o tipo não é garantido. */
export function idValido(id: unknown): id is string {
  if (typeof id !== "string") return false;
  const historia = buscarHistoria(id);
  return historia !== undefined && idsDaHistoria(historia).includes(id);
}

export const contarCombinacoes = ({ variacoes }: Historia) =>
  Object.values(variacoes).reduce((total, opcoes) => total * opcoes.length, 1);

/* Escolhe um valor de cada lista de variações. O passo, sem divisor comum com o total de
   combinações, garante que números diferentes deem combinações diferentes e bem espalhadas. */
function escolherValores(historia: Historia, numero: number): Record<string, Valor> {
  const total = contarCombinacoes(historia);
  let passo = Math.max(1, Math.round(total * 0.618));
  while (maiorDivisorComum(passo, total) > 1) passo++;

  let resto = (numero * passo) % total;
  const valores: Record<string, Valor> = {};
  for (const [chave, opcoes] of Object.entries(historia.variacoes)) {
    valores[chave] = opcoes[resto % opcoes.length];
    resto = Math.floor(resto / opcoes.length);
  }
  return valores;
}

/* Troca {x} e {x.campo} pelos valores. {nome}, que nenhuma história define, fica para a tela. */
const preencherTexto = (texto: string, valores: Record<string, Valor>) =>
  texto.replace(/\{(\w+)(?:\.(\w+))?\}/g, (original, chave: string, campo?: string) => {
    const valor = valores[chave];
    const trocado = campo === undefined || typeof valor === "string" ? valor : valor?.[campo];
    return typeof trocado === "string" ? trocado : original;
  });

/* Preenche todos os textos de um modelo, sem mudar o formato dele. */
function preencher<T>(modelo: T, valores: Record<string, Valor>): T {
  if (typeof modelo === "string") return preencherTexto(modelo, valores) as T;
  if (Array.isArray(modelo)) return modelo.map((item) => preencher(item, valores)) as T;
  if (modelo && typeof modelo === "object") {
    return Object.fromEntries(Object.entries(modelo).map(([chave, valor]) => [chave, preencher(valor, valores)])) as T;
  }
  return modelo;
}

/* Para as consequências, "origem" descreve o golpe que deu certo antes. */
export interface Origem extends Record<string, string> {
  dia: string;
  assunto: string;
}

export function montarMensagem({ id, hora }: MensagemSorteada, origem?: Origem): Mensagem {
  const historia = historiaDe(id);
  const numero = Number(id.slice(id.lastIndexOf(":") + 1));
  const { variacoes, ...modelo } = historia;
  const valores = escolherValores(historia, numero);
  if (origem) valores.origem = origem;
  return { ...preencher(modelo, valores), id, hora };
}

export const idsDasPistas = ({ trechos }: Mensagem) => Object.keys(trechos).filter((id) => trechos[id]?.pista);
