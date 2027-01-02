/* Confere o que volta do armazenamento do navegador. Pode estar corrompido, ter sido editado
   ou vir de uma versão antiga; sem esta conferência, um dado ruim impediria o jogo de abrir. */

import { DIAS, MENSAGENS_POR_DIA } from "./config";
import { GATILHOS } from "./dados/gatilhos";
import { idValido } from "./mensagens";
import type { DadosSalvos, Gatilho, JogoSalvo } from "./tipos";

type Objeto = Record<string, unknown>;

const NOTAS: unknown[] = ["bom", "meio", "ruim"];

const ehObjeto = (valor: unknown): valor is Objeto => typeof valor === "object" && valor !== null;

/* Um número inteiro de zero até antes do limite. */
const ehInteiro = (valor: unknown, limite = Infinity): valor is number =>
  typeof valor === "number" && Number.isInteger(valor) && valor >= 0 && valor < limite;

/* Um lugar da semana, em um dia anterior ao informado. */
const ehLugarAntesDe = (valor: unknown, dia: number) =>
  ehObjeto(valor) && ehInteiro(valor.dia, dia) && ehInteiro(valor.posicao, MENSAGENS_POR_DIA);

const ehMensagem = (valor: unknown, dia: number) =>
  ehObjeto(valor) &&
  idValido(valor.id) &&
  typeof valor.hora === "string" &&
  /^\d{1,2}h\d{2}$/.test(valor.hora) &&
  (valor.causa === undefined || ehLugarAntesDe(valor.causa, dia));

const ehSemana = (valor: unknown) =>
  Array.isArray(valor) &&
  valor.length === DIAS.length &&
  valor.every(
    (mensagens: unknown, dia) =>
      Array.isArray(mensagens) &&
      mensagens.length === MENSAGENS_POR_DIA &&
      mensagens.every((mensagem) => ehMensagem(mensagem, dia)),
  );

const ehDecisao = (valor: unknown, dia: number) =>
  ehObjeto(valor) &&
  ehLugarAntesDe(valor, dia) &&
  NOTAS.includes(valor.nota) &&
  typeof valor.mordeu === "boolean" &&
  ehInteiro(valor.achadas);

/* Diz se uma partida salva pode ser continuada. */
export function ehJogoSalvo(valor: unknown): valor is JogoSalvo {
  if (!ehObjeto(valor)) return false;
  const { dia, pontos, rodada, historico } = valor;
  return (
    ehInteiro(dia, DIAS.length) &&
    dia > 0 &&
    ehInteiro(pontos) &&
    ehSemana(rodada) &&
    Array.isArray(historico) &&
    historico.every((decisao) => ehDecisao(decisao, dia))
  );
}

const ehGatilho = (valor: unknown): valor is Gatilho => typeof valor === "string" && Object.hasOwn(GATILHOS, valor);

/* Aproveita o que estiver certo e descarta o resto. */
export function aproveitarDados(valor: unknown): DadosSalvos {
  if (!ehObjeto(valor)) return {};
  const { nome, recordePct, pontoFraco, vistos, jogo } = valor;
  return {
    nome: typeof nome === "string" ? nome : undefined,
    recordePct: ehInteiro(recordePct, 101) ? recordePct : undefined,
    pontoFraco: ehGatilho(pontoFraco) ? pontoFraco : null,
    vistos: Array.isArray(vistos) ? vistos.filter(idValido) : [],
    jogo: ehJogoSalvo(jogo) ? jogo : null,
  };
}
