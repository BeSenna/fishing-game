import { assert, test } from "vitest";
import { aproveitarDados, ehJogoSalvo } from "../src/validacao";
import { semanaFixa } from "./semana-fixa";

const decisao = { nota: "bom", mordeu: false, achadas: 2, dia: 0, posicao: 0 };
const jogo = () => ({ rodada: semanaFixa(), dia: 1, pontos: 100, historico: [decisao] });

/* A semana fixa com a primeira mensagem de terça alterada. */
function comMensagem(mudanca: object) {
  const rodada = semanaFixa();
  Object.assign(rodada[1][0], mudanca);
  return { ...jogo(), rodada };
}

test("uma partida salva inteira é aceita", () => {
  assert.isTrue(ehJogoSalvo(jogo()));
  assert.isTrue(ehJogoSalvo(comMensagem({ causa: { dia: 0, posicao: 2 } })));
});

test.each([
  ["nada", undefined],
  ["formato antigo", { dia: 2, pontos: 5 }],
  ["dia fora da semana", { ...jogo(), dia: 5 }],
  ["dia quebrado", { ...jogo(), dia: 1.5 }],
  ["pontos em texto", { ...jogo(), pontos: "<b>100</b>" }],
  ["semana curta", { ...jogo(), rodada: semanaFixa().slice(0, 2) }],
  ["semana vazia", { ...jogo(), rodada: [null, null, null, null, null] }],
  ["mensagem que não existe", comMensagem({ id: "nao-existe:0" })],
  ["horário com HTML", comMensagem({ hora: "<img src=x>" })],
  ["consequência causada por ela mesma", comMensagem({ causa: { dia: 1, posicao: 0 } })],
  ["decisão antiga, sem as pistas", { ...jogo(), historico: [{ ...decisao, achadas: undefined }] }],
  ["decisão de um dia que não passou", { ...jogo(), historico: [{ ...decisao, dia: 3 }] }],
])("uma partida salva com problema é recusada: %s", (_, salva) => {
  assert.isFalse(ehJogoSalvo(salva));
});

test("um dado corrompido não leva os outros junto", () => {
  const dados = aproveitarDados({ nome: "Marina", recordePct: "<b>", pontoFraco: "x", vistos: "abc", jogo: [] });
  assert.deepEqual(dados, { nome: "Marina", recordePct: undefined, pontoFraco: null, vistos: [], jogo: null });
  assert.deepEqual(aproveitarDados("texto"), {});
});
