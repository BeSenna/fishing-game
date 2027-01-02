import { assert, test } from "vitest";
import { CHANCES_POR_DIA, MENSAGENS_POR_DIA, PONTOS } from "../src/config";
import { CONSEQUENCIAS } from "../src/dados/consequencias";
import { idsDasPistas } from "../src/mensagens";
import { avaliar, Partida } from "../src/partida";
import { calcularPerfil, pontoFraco } from "../src/perfil";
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

test("confirmar pelo contato da mensagem é cair no golpe", () => {
  assert.isTrue(avaliar("denunciar", "confirmar", "mensagem").mordeu);
  assert.isTrue(avaliar("confirmar", "confirmar", "mensagem").mordeu);

  const legitima = avaliar("confiar", "confirmar", "mensagem");
  assert.isFalse(legitima.mordeu);
  assert.strictEqual(legitima.base, PONTOS.confirmouPeloContatoErrado);
});

/* Joga até o fim do dia, caindo só nas posições indicadas. */
function jogarDia(partida: Partida, mordidas: number[] = []) {
  for (let posicao = 0; posicao < MENSAGENS_POR_DIA; posicao++) {
    partida.decidir(mordidas.includes(posicao) ? "confiar" : partida.mensagem.certa);
    partida.avancar();
  }
}

const consequencias = (partida: Partida) =>
  partida.rodada.flatMap((mensagens, dia) => mensagens.flatMap(({ causa }) => (causa ? [{ dia, causa }] : [])));

test("o que vazou volta dois dias depois, citando o golpe de origem", () => {
  const partida = partidaFixa();
  const { assunto } = partida.mensagem;
  jogarDia(partida, [0]);

  assert.deepEqual(consequencias(partida), [{ dia: 2, causa: { dia: 0, posicao: 0 } }]);
  const volta = partida.semana[2].find((mensagem) => mensagem.volta);
  assert.include(volta?.volta, "segunda");
  assert.include(volta?.volta, assunto);
  assert.strictEqual(volta?.id.split(":")[0], CONSEQUENCIAS.senha.id);
});

test("quem não cai não recebe consequências", () => {
  const partida = partidaFixa();
  for (let dia = 0; dia < 5; dia++) jogarDia(partida);
  assert.isEmpty(consequencias(partida));
});

test("as consequências de dias vizinhos cabem na mesma sexta, e a de sexta não entra", () => {
  const partida = partidaFixa();
  jogarDia(partida);
  jogarDia(partida);
  jogarDia(partida, [0]);
  jogarDia(partida, [0]);
  assert.deepEqual(
    consequencias(partida)
      .map(({ dia, causa }) => [dia, causa.dia])
      .sort(),
    [
      [4, 2],
      [4, 3],
    ],
  );
  jogarDia(partida, [partida.semana[4].findIndex(({ certa }) => certa !== "confiar")]);
  assert.lengthOf(consequencias(partida), 2);
});

test("repetir um dia desfaz o que vazou nele, mas mantém o que já tinha vazado", () => {
  const partida = partidaFixa();
  jogarDia(partida, [0]);
  jogarDia(partida);
  for (let i = 0; partida.chances > 0 && i < MENSAGENS_POR_DIA; i++) {
    partida.decidir("confiar");
    if (partida.chances > 0) partida.avancar();
  }
  partida.repetirDia();
  assert.deepEqual(consequencias(partida), [{ dia: 2, causa: { dia: 0, posicao: 0 } }]);
  assert.lengthOf(partida.mensagensDoDia, MENSAGENS_POR_DIA);
});

test("uma partida salva mantém as consequências", () => {
  const partida = partidaFixa();
  jogarDia(partida, [0]);
  const salva = JSON.parse(JSON.stringify(partida.resumoParaSalvar));
  assert.ok(Partida.podeContinuar(salva));
  assert.deepEqual(new Partida({ ...salva, nome: "Marina", vistos: [] }).semana, partida.semana);
});

test("o ponto fraco é o gatilho que mais enganou", () => {
  const partida = partidaFixa();
  jogarDia(partida, [1]); // prêmio falso
  const perfil = calcularPerfil(partida);
  assert.strictEqual(pontoFraco(perfil), "ganho");
  assert.deepInclude(perfil[0], { gatilho: "ganho", golpes: 1, mordidas: 1, risco: 1 });
});

test("quem reconhece tudo não tem ponto fraco", () => {
  const partida = partidaFixa();
  do {
    for (const id of idsDasPistas(partida.mensagem)) marcar(partida, id);
    partida.decidir(partida.mensagem.certa);
  } while (partida.avancar() !== "fim");
  assert.isNull(pontoFraco(calcularPerfil(partida)));
});
