/* Pedaços de HTML usados por mais de uma tela. */

import { CHANCES_POR_DIA, DIAS } from "../config";
import type { Partida } from "../partida";
import type { Mensagem } from "../tipos";
import { escapar, plural } from "../util";

const boia = (perdida: boolean) => `
  <svg viewBox="0 0 32 32" aria-hidden="true" class="${perdida ? "perdida" : ""}">
    <circle cx="16" cy="16" r="13" fill="#fff"/>
    <path d="M3 16a13 13 0 0 1 26 0z" fill="#D42A23"/>
    <circle cx="16" cy="16" r="13" fill="none" stroke="#fff" stroke-width="2"/>
  </svg>`;

const itemDoDia = (nome: string, indice: number, diaAtual: number) => {
  if (indice === diaAtual) return `<li class="hoje" aria-current="step">${nome}</li>`;
  return `<li class="${indice < diaAtual ? "feito" : ""}">${nome}</li>`;
};

export function barra({ dia, chances, pontos }: Partida) {
  const boias = Array.from({ length: CHANCES_POR_DIA }, (_, i) => boia(i >= chances)).join("");
  return `
    <header class="barra">
      <span class="marca">Não morda a isca</span>
      <ol class="dias" aria-label="Dias da semana">${DIAS.map((nome, i) => itemDoDia(nome, i, dia)).join("")}</ol>
      <div class="placar">
        <span class="boias" role="img" title="Chances de hoje"
          aria-label="${plural(chances, "chance restante", "chances restantes")} hoje">${boias}</span>
        <span>${plural(pontos, "ponto", "pontos")}</span>
      </div>
    </header>`;
}

export function fila({ dia, posicao, mensagensDoDia, decisoesDoDia }: Partida) {
  const item = (mensagem: Mensagem, i: number) =>
    i > posicao
      ? `<li class="espera">Chega às ${mensagem.hora}</li>`
      : `<li class="${decisoesDoDia[i]?.nota ?? ""}"><b>${mensagem.quem}</b>${mensagem.canal}, ${mensagem.hora}</li>`;
  return `
    <nav class="fila" aria-label="Mensagens do dia">
      <h2>${DIAS[dia]}</h2>
      <ol>${mensagensDoDia.map(item).join("")}</ol>
    </nav>`;
}

/* Desenho decorativo: não é um código legível. */
function desenhoDeQrCode() {
  const LADO = 21;
  const quadrados: string[] = [];
  let semente = 7;
  for (let y = 0; y < LADO; y++) {
    for (let x = 0; x < LADO; x++) {
      const noCanto = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
      semente = (semente * 73 + 41) % 1009;
      if (!noCanto && semente % 2) quadrados.push(`<rect x="${x}" y="${y}" width="1.03" height="1.03"/>`);
    }
  }
  const cantos = [
    [0, 0],
    [14, 0],
    [0, 14],
  ].map(
    ([x, y]) =>
      `<path d="M${x} ${y}h7v7h-7zm1 1v5h5v-5z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`,
  );
  return `<svg class="qr" viewBox="0 0 ${LADO} ${LADO}" fill="#0B3C49" role="img" aria-label="QR code">${quadrados.join("")}${cantos.join("")}</svg>`;
}

/* Converte o texto de uma mensagem em HTML: troca {nome} e transforma
   [[id|texto]] em um trecho que o jogador pode examinar. */
export function textoDaMensagem(texto: string, { trechos }: Mensagem, nome: string) {
  const comNome = (parte: string) => escapar(parte).replaceAll("{nome}", () => escapar(nome));
  return texto
    .split(/(\[\[\w+\|.+?\]\])/)
    .map((parte) => {
      const [, id, visivel] = parte.match(/^\[\[(\w+)\|(.+)\]\]$/) ?? [];
      const tipo = id && trechos[id]?.tipo;
      if (!tipo || !visivel) return comNome(parte);
      const conteudo = tipo === "imagem" ? desenhoDeQrCode() : comNome(visivel);
      return `<span class="trecho ${tipo}" role="button" tabindex="0" data-id="${id}">${conteudo}</span>`;
    })
    .join("");
}
