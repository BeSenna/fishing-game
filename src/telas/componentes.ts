/* Pedaços de HTML usados por mais de uma tela. */

import { CHANCES_POR_DIA, DIAS } from "../config";
import type { Partida } from "../partida";
import type { Mensagem, Nota } from "../tipos";
import { escapar, plural } from "../util";

/* Cada chance é um peixe livre; o que mordeu a isca vira só um contorno. */
const peixe = (fisgado: boolean) => `
  <svg viewBox="0 0 36 24" aria-hidden="true" class="${fisgado ? "fisgado" : ""}">
    <path d="M2 12.5C7 5 17 3 25 9.5L34 4c-2 5.5-2 11 0 16.5l-9-5.5C17 21.5 7 20 2 12.5z"/>
    <circle cx="9.5" cy="11" r="1.7"/>
  </svg>`;

const itemDoDia = (nome: string, indice: number, diaAtual: number) => {
  if (indice === diaAtual) return `<li class="hoje" aria-current="step">${nome}</li>`;
  return `<li class="${indice < diaAtual ? "feito" : ""}">${nome}</li>`;
};

export function barra({ dia, chances, pontos, nome }: Partida) {
  const peixes = Array.from({ length: CHANCES_POR_DIA }, (_, i) => peixe(i >= chances)).join("");
  return `
    <header class="barra">
      <button class="marca" data-acao="inicio" title="Voltar ao início">Não morda a isca</button>
      <ol class="dias" aria-label="Dias da semana">${DIAS.map((nome, i) => itemDoDia(nome, i, dia)).join("")}</ol>
      <div class="placar">
        <span class="chances" role="img" title="Chances de hoje"
          aria-label="${plural(chances, "chance restante", "chances restantes")} hoje">${peixes}</span>
        <span>${plural(pontos, "ponto", "pontos")}</span>
        ${avatar(nome)}
      </div>
    </header>`;
}

/* O círculo com a inicial. A cor depende só do nome, e não diz nada sobre a mensagem ser golpe ou não. */
const CORES_DO_AVATAR = 5;

export function avatar(nome: string) {
  const soma = [...nome].reduce((total, letra) => total + (letra.codePointAt(0) ?? 0), 0);
  const inicial = (/[\p{L}\p{N}]/u.exec(nome)?.[0] ?? "").toUpperCase();
  return `<span class="avatar cor-${soma % CORES_DO_AVATAR}" aria-hidden="true">${escapar(inicial)}</span>`;
}

const SITUACAO: Record<Nota, string> = { bom: "certo", meio: "seguro", ruim: "errado" };

/* O começo do texto, como na lista de um programa de e-mail. */
const previa = ({ corpo }: Mensagem, nome: string) =>
  corpo
    .join(" ")
    .replace(/\[\[\w+\|(.+?)\]\]/g, "$1")
    .replaceAll("{nome}", () => nome);

function itemDaFila(partida: Partida, dia: number, posicao: number) {
  const mensagem = partida.mensagemDe({ dia, posicao });
  const nota = partida.historico.find((decisao) => decisao.dia === dia && decisao.posicao === posicao)?.nota;
  const aberta = dia === partida.dia && posicao === partida.posicao;
  return `
    <li class="${nota ?? "nova"} ${aberta ? "aberta" : ""}" ${aberta ? 'aria-current="true"' : ""}>
      ${avatar(mensagem.quem)}
      <div>
        <p class="item-topo"><b>${escapar(mensagem.quem)}</b><span>${mensagem.hora}</span></p>
        <p class="item-assunto"><span>${escapar(mensagem.assunto)}</span>${nota ? `<em>${SITUACAO[nota]}</em>` : ""}</p>
        <p class="item-previa" aria-hidden="true">${escapar(previa(mensagem, partida.nome))}</p>
      </div>
    </li>`;
}

/* A caixa de entrada: da mensagem mais nova para a mais antiga, com as dos dias anteriores embaixo. */
export function fila(partida: Partida) {
  const { dia: hoje, posicao, mensagensDoDia } = partida;
  const faltam = mensagensDoDia.length - 1 - posicao;
  const grupo = (dia: number) => {
    const ultima = dia === hoje ? posicao : partida.semana[dia].length - 1;
    const itens = Array.from({ length: ultima + 1 }, (_, i) => itemDaFila(partida, dia, ultima - i));
    return `<h3>${dia === hoje ? `Hoje, ${DIAS[dia].toLowerCase()}` : DIAS[dia]}</h3><ol>${itens.join("")}</ol>`;
  };
  return `
    <nav class="fila" aria-label="Caixa de entrada">
      <h2>Caixa de entrada</h2>
      <p class="chegando">${faltam ? `${plural(faltam, "mensagem ainda chega", "mensagens ainda chegam")} hoje` : "Última mensagem de hoje"}</p>
      ${Array.from({ length: hoje + 1 }, (_, i) => grupo(hoje - i)).join("")}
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

const ICONE_DE_ARQUIVO = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.5h8l5 5v14H6zM14 2.5v5h5"/></svg>`;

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
      const conteudo =
        tipo === "imagem" ? desenhoDeQrCode() : `${tipo === "anexo" ? ICONE_DE_ARQUIVO : ""}${comNome(visivel)}`;
      return `<span class="trecho ${tipo}" role="button" tabindex="0" data-id="${id}">${conteudo}</span>`;
    })
    .join("");
}
