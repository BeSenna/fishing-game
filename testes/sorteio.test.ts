import { assert, test } from "vitest";
import { DIAS, MENSAGENS_POR_DIA } from "../src/config";
import { historiaDe } from "../src/mensagens";
import type { MensagemSorteada, Semana } from "../src/tipos";
import { sortearDiaNovo, sortearSemana } from "../src/sorteio";

const ids = (semana: Semana) => semana.flat().map(({ id }) => id);

test("a semana tem todos os dias, e cada dia tem ao menos um golpe", () => {
  for (let i = 0; i < 200; i++) {
    const semana = sortearSemana([]);
    assert.strictEqual(semana.length, DIAS.length);
    for (const dia of semana) {
      assert.strictEqual(dia.length, MENSAGENS_POR_DIA);
      assert.ok(dia.some(({ id }) => historiaDe(id).certa !== "confiar"));
    }
  }
});

test("50 partidas seguidas não repetem nenhuma mensagem", () => {
  const vistos: string[] = [];
  const mostradas = Array.from({ length: 50 }, () => ids(sortearSemana(vistos))).flat();
  assert.strictEqual(new Set(mostradas).size, mostradas.length);
});

test("o sorteio continua funcionando depois que as mensagens acabam", () => {
  const vistos: string[] = [];
  for (let i = 0; i < 200; i++) {
    const historias = ids(sortearSemana(vistos)).map(historiaDe);
    assert.strictEqual(new Set(historias).size, historias.length, "história repetida na mesma partida");
  }
});

test("o dia repetido traz mensagens novas dos mesmos tipos", () => {
  const vistos: string[] = [];
  const semana = sortearSemana(vistos);
  const tipos = (dia: MensagemSorteada[]) => dia.map(({ id }) => historiaDe(id).certa).sort();
  const novo = sortearDiaNovo(semana, 2, vistos);
  assert.deepEqual(tipos(novo), tipos(semana[2]));
  for (const { id } of novo) assert.ok(!ids(semana).includes(id));
});
