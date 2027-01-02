import { assert, test } from "vitest";
import { CHANCES_POR_DIA, MENSAGENS_POR_DIA, PONTOS } from "../src/config";
import { idsDasPistas } from "../src/mensagens";
import { avaliar, Partida } from "../src/partida";
import type { Nota, Resposta } from "../src/tipos";
import { semanaFixa } from "./semana-fixa";

const partidaFixa = () => new Partida({ nome: "Marina", vistos: [], rodada: semanaFixa() });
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

test("marcar um trecho normal tira pontos", () => {
  const partida = partidaFixa();
  marcar(partida, "ass"); // a assinatura correta de um e-mail falso
  const { ganho, erradas } = partida.decidir("denunciar");
  assert.deepEqual(erradas, ["ass"]);
  assert.strictEqual(ganho, PONTOS.certa + PONTOS.trechoNormalMarcado);
});

test("desmarcar um trecho desfaz o efeito", () => {
  const partida = partidaFixa();
  marcar(partida, "ass");
  partida.alternarMarca();
  assert.strictEqual(partida.decidir("denunciar").ganho, PONTOS.certa);
});

test("cair em um golpe não dá pontos, mesmo com pistas marcadas, e tira uma chance", () => {
  const partida = partidaFixa();
  marcar(partida, "de");
  const { ganho, achadas } = partida.decidir("confiar");
  assert.deepEqual(achadas, ["de"]);
  assert.strictEqual(ganho, 0);
  assert.strictEqual(partida.chances, CHANCES_POR_DIA - 1);
});

test("perder todas as chances leva ao incidente, e repetir o dia desfaz os pontos", () => {
  const partida = partidaFixa();
  for (let i = 0; i < MENSAGENS_POR_DIA; i++) {
    partida.decidir(partida.mensagem.certa);
    partida.avancar();
  }
  const pontosDaSegunda = partida.pontos;
  assert.strictEqual(partida.dia, 1);

  partida.decidir("confiar");
  assert.strictEqual(partida.avancar(), "mensagem");
  partida.decidir("confiar");
  assert.strictEqual(partida.avancar(), "incidente");
  assert.strictEqual(partida.decisoesDoDia.length, 2);

  const antes = partida.mensagensDoDia.map(({ id }) => id);
  partida.repetirDia();
  assert.strictEqual(partida.dia, 1);
  assert.strictEqual(partida.pontos, pontosDaSegunda);
  assert.strictEqual(partida.chances, CHANCES_POR_DIA);
  assert.strictEqual(partida.decisoesDoDia.length, 0);
  for (const { id } of partida.mensagensDoDia) assert.notInclude(antes, id);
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
