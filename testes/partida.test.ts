import { assert, test } from "vitest";
import { CHANCES_POR_DIA, PONTOS } from "../src/config";
import { idsDasPistas } from "../src/mensagens";
import { avaliar, Partida } from "../src/partida";
import type { Nota, ProximoPasso, Resposta } from "../src/tipos";

const novaPartida = () => new Partida({ nome: "Marina", vistos: [] });

function marcar(partida: Partida, id: string) {
  partida.examinar(id);
  partida.alternarMarca();
}

test("avaliação de cada combinação de resposta e escolha", () => {
  const casos: [Resposta, Resposta, Nota, boolean][] = [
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
  assert.strictEqual(partida.pontos, partida.pontuacaoMaxima);
  assert.strictEqual(partida.historico.length, 15);
});

test("marcar um trecho normal tira pontos, e desmarcar desfaz", () => {
  const partida = novaPartida();
  const normal = Object.keys(partida.mensagem.trechos).find((id) => !partida.mensagem.trechos[id].pista);
  if (!normal) return; // esta mensagem só tem pistas
  marcar(partida, normal);
  const { ganho } = partida.decidir(partida.mensagem.certa);
  assert.strictEqual(ganho, PONTOS.certa + PONTOS.trechoNormalMarcado);
});

test("perder todas as chances leva ao incidente, e repetir o dia desfaz os pontos", () => {
  const partida = novaPartida();
  let proxima: ProximoPasso;
  do {
    partida.decidir("confiar");
    proxima = partida.avancar();
  } while (proxima === "mensagem" || proxima === "dia");
  if (proxima === "fim") return; // a sorte pode espalhar os golpes, um por dia

  assert.strictEqual(partida.chances, 0);
  const { dia, inicioDoDia } = partida;
  partida.repetirDia();
  assert.strictEqual(partida.dia, dia);
  assert.strictEqual(partida.pontos, inicioDoDia.pontos);
  assert.strictEqual(partida.chances, CHANCES_POR_DIA);
  assert.strictEqual(partida.decisoesDoDia.length, 0);
});

test("uma partida salva continua do começo do dia, com as mesmas mensagens", () => {
  const partida = novaPartida();
  do partida.decidir(partida.mensagem.certa);
  while (partida.avancar() !== "dia");

  const salva = JSON.parse(JSON.stringify(partida.resumoParaSalvar));
  assert.ok(Partida.podeContinuar(salva));
  const continuada = new Partida({ ...salva, nome: "Marina", vistos: [] });
  assert.deepEqual(continuada.semana, partida.semana);
  assert.strictEqual(continuada.pontos, partida.pontos);
});

test("partidas salvas em formato antigo são recusadas", () => {
  assert.strictEqual(Partida.podeContinuar(undefined), false);
  assert.strictEqual(Partida.podeContinuar({ dia: 2, pontos: 5 }), false);
  assert.strictEqual(
    Partida.podeContinuar({ dia: 2, rodada: [[{ id: 42 as unknown as string, hora: "9h00" }]] }),
    false,
  );
});
