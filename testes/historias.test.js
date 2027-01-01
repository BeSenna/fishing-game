/* Confere o conteúdo: erros de digitação nas histórias aparecem aqui. */

import assert from "node:assert/strict";
import { test } from "node:test";
import { VARIACOES_POR_HISTORIA } from "../js/config.js";
import { HISTORIAS } from "../js/dados/historias.js";
import { contarCombinacoes, idsDaHistoria, idsDasPistas, montarMensagem } from "../js/mensagens.js";

const mensagens = HISTORIAS.flatMap(idsDaHistoria).map(montarMensagem);

test("cada história tem um id próprio, em minúsculas e com hífens", () => {
  const ids = HISTORIAS.map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
});

test("toda história tem variações suficientes", () => {
  for (const historia of HISTORIAS) assert.ok(contarCombinacoes(historia) >= VARIACOES_POR_HISTORIA, historia.id);
});

test("não há duas mensagens iguais", () => {
  const textos = mensagens.map(({ quem, assunto, situacao, de, corpo }) =>
    JSON.stringify([quem, assunto, situacao, de, corpo]),
  );
  assert.equal(new Set(textos).size, mensagens.length);
});

test("nenhum espaço de variação fica sem preencher", () => {
  for (const mensagem of mensagens) {
    const texto = JSON.stringify(mensagem).replaceAll("{nome}", "");
    assert.doesNotMatch(texto, /\{\w+(\.\w+)?\}|undefined/, mensagem.id);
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
    assert.equal(idsDasPistas(mensagem).length === 0, legitima, mensagem.id);
    if (!legitima) assert.ok(mensagem.golpe && mensagem.caiu, mensagem.id);
  }
});
