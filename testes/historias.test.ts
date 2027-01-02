/* Confere o conteúdo: erros de digitação nas histórias aparecem aqui. */

import { assert, test } from "vitest";
import { VARIACOES_POR_HISTORIA } from "../src/config";
import { CONSEQUENCIAS } from "../src/dados/consequencias";
import { GATILHOS } from "../src/dados/gatilhos";
import { HISTORIAS } from "../src/dados/historias";
import { contarCombinacoes, idsDaHistoria, idsDasPistas, montarMensagem } from "../src/mensagens";

const TODAS = [...HISTORIAS, ...Object.values(CONSEQUENCIAS)];
const ORIGEM = { dia: "segunda", assunto: "Sua senha expirou" };
const mensagens = TODAS.flatMap(idsDaHistoria).map((id) => montarMensagem({ id, hora: "9h00" }, ORIGEM));

test("cada história tem um id próprio, em minúsculas e com hífens", () => {
  const ids = TODAS.map(({ id }) => id);
  assert.strictEqual(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});

test("toda história tem variações suficientes", () => {
  for (const historia of TODAS) assert.ok(contarCombinacoes(historia) >= VARIACOES_POR_HISTORIA, historia.id);
});

test("não há duas mensagens iguais", () => {
  const textos = mensagens.map(({ quem, assunto, situacao, de, corpo }) =>
    JSON.stringify([quem, assunto, situacao, de, corpo]),
  );
  assert.strictEqual(new Set(textos).size, mensagens.length);
});

test("nenhum espaço de variação fica sem preencher", () => {
  for (const mensagem of mensagens) {
    const texto = JSON.stringify(mensagem).replaceAll("{nome}", "");
    assert.notMatch(texto, /\{\w+(\.\w+)?\}|undefined/, mensagem.id);
  }
});

test("os trechos do texto são os mesmos que foram descritos", () => {
  for (const { id, de, corpo, trechos } of mensagens) {
    const noTexto = [...[de, ...corpo].join("\n").matchAll(/\[\[(\w+)\|/g)].map(([, trecho]) => trecho);
    assert.deepEqual(noTexto.sort(), Object.keys(trechos).sort(), id);
  }
});

test("golpes têm pistas e explicações; mensagens legítimas não têm pistas", () => {
  for (const mensagem of mensagens) {
    assert.ok(["denunciar", "confirmar", "confiar"].includes(mensagem.certa), mensagem.id);
    assert.ok(mensagem.licao && mensagem.confiar, mensagem.id);
    const legitima = mensagem.certa === "confiar";
    assert.strictEqual(idsDasPistas(mensagem).length === 0, legitima, mensagem.id);
    if (!legitima) assert.ok(mensagem.golpe && mensagem.caiu, mensagem.id);
  }
});

test("quem atende pela agenda nunca é quem mandou o golpe", () => {
  for (const { id, ligacao, certa } of mensagens) {
    assert.ok(ligacao.agenda && ligacao.atende, id);
    if (certa !== "confiar") assert.ok("golpista" in ligacao && ligacao.golpista !== ligacao.atende, id);
  }
});

test("cada consequência explica de onde veio", () => {
  for (const historia of Object.values(CONSEQUENCIAS)) {
    const { volta } = montarMensagem({ id: `${historia.id}:0`, hora: "9h00" }, ORIGEM);
    assert.include(volta, ORIGEM.dia);
    assert.include(volta, ORIGEM.assunto);
  }
});

test("todo gatilho aparece em mais de uma história", () => {
  for (const gatilho of Object.keys(GATILHOS)) {
    assert.isAbove(HISTORIAS.filter((historia) => historia.gatilho === gatilho).length, 1, gatilho);
  }
});
