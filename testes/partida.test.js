import assert from "node:assert/strict";
import { test } from "node:test";
import { CHANCES_POR_DIA, PONTOS } from "../js/config.js";
import { idsDasPistas } from "../js/mensagens.js";
import { avaliar, Partida } from "../js/partida.js";

const novaPartida = () => new Partida({ nome: "Marina", vistos: [] });

function marcar(partida, id) {
  partida.examinar(id);
  partida.alternarMarca();
}

test("avaliação de cada combinação de resposta e escolha", () => {
  const casos = [
    ["denunciar", "denunciar", "bom", false],
    ["denunciar", "confirmar", "meio", false],
    ["denunciar", "confiar", "ruim", true],
    ["confirmar", "confirmar", "bom", false],
    ["confirmar", "denunciar", "meio", false],
    ["confirmar", "confiar", "ruim", true],
    ["confiar", "confiar", "bom", false],
    ["confiar", "confirmar", "meio", false],
    ["confiar", "denunciar", "ruim", false],
  ];
  for (const [certa, escolha, nota, mordeu] of casos) {
    const resultado = avaliar(certa, escolha);
    assert.deepEqual([resultado.nota, resultado.mordeu], [nota, mordeu], `${certa} / ${escolha}`);
  }
});

test("uma semana perfeita atinge a pontuação máxima", () => {
  const partida = novaPartida();
  do {
    for (const id of idsDasPistas(partida.mensagem)) marcar(partida, id);
    partida.decidir(partida.mensagem.certa);
  } while (partida.avancar() !== "fim");
  assert.equal(partida.pontos, partida.pontuacaoMaxima);
  assert.equal(partida.historico.length, 15);
});

test("marcar um trecho normal tira pontos, e desmarcar desfaz", () => {
  const partida = novaPartida();
  const normal = Object.keys(partida.mensagem.trechos).find((id) => !partida.mensagem.trechos[id].pista);
  if (!normal) return; // esta mensagem só tem pistas
  marcar(partida, normal);
  const { ganho } = partida.decidir(partida.mensagem.certa);
  assert.equal(ganho, PONTOS.certa + PONTOS.trechoNormalMarcado);
});

test("perder todas as chances leva ao incidente, e repetir o dia desfaz os pontos", () => {
  const partida = novaPartida();
  let proxima;
  do {
    partida.decidir("confiar");
    proxima = partida.avancar();
  } while (proxima === "mensagem" || proxima === "dia");
  if (proxima === "fim") return; // a sorte pode espalhar os golpes, um por dia

  assert.equal(partida.chances, 0);
  const { dia, inicioDoDia } = partida;
  partida.repetirDia();
  assert.equal(partida.dia, dia);
  assert.equal(partida.pontos, inicioDoDia.pontos);
  assert.equal(partida.chances, CHANCES_POR_DIA);
  assert.equal(partida.decisoesDoDia.length, 0);
});

test("uma partida salva continua do começo do dia, com as mesmas mensagens", () => {
  const partida = novaPartida();
  do partida.decidir(partida.mensagem.certa);
  while (partida.avancar() !== "dia");

  const salva = JSON.parse(JSON.stringify(partida.resumoParaSalvar));
  assert.ok(Partida.podeContinuar(salva));
  const continuada = new Partida({ ...salva, nome: "Marina", vistos: [] });
  assert.deepEqual(continuada.semana, partida.semana);
  assert.equal(continuada.pontos, partida.pontos);
});

test("partidas salvas em formato antigo são recusadas", () => {
  assert.equal(Partida.podeContinuar(undefined), false);
  assert.equal(Partida.podeContinuar({ dia: 2, pontos: 5 }), false);
  assert.equal(Partida.podeContinuar({ dia: 2, rodada: [[{ id: 42, hora: "9h00" }]] }), false);
});
