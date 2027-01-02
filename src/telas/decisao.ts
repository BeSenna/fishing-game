/* Os botões de decisão e a cena de confirmar. */

import type { Partida } from "../partida";
import type { Canal, Mensagem } from "../tipos";
import { escapar } from "../util";
import { buscar, focar } from "./tela";

/* O contato que a própria mensagem oferece: é quem a enviou que vai responder. */
const CONTATO_DA_MENSAGEM: Record<Canal, string> = {
  "E-mail": "Responder a este e-mail",
  SMS: "Ligar para o número do SMS",
  Chat: "Perguntar nesta mesma conversa",
  Notificação: "Falar com o suporte pela notificação",
  Ligação: "Perguntar a quem está na linha",
  Cartaz: "Ligar para o contato do cartaz",
  "Página da web": "Usar o chat de ajuda da página",
};

export const contatoDaMensagem = ({ canal }: Mensagem) => CONTATO_DA_MENSAGEM[canal];

const icone = (desenho: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${desenho}"/></svg>`;
const ICONES = {
  confiar: icone("M4 12.5l5.5 5.5L20 7"),
  confirmar: icone(
    "M6 3h3.5l1.5 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 1.5V18a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
  ),
  denunciar: icone("M5 21V4h13l-3 4.5 3 4.5H5"),
};

export const opcoes = ({ mensagem }: Partida) => `
  <h2 tabindex="-1">O que você faz?</h2>
  <div class="opcoes">
    <button data-decisao="confiar">${ICONES.confiar}<span><b>Confiar</b>${mensagem.confiar}</span></button>
    <button data-acao="confirmar">${ICONES.confirmar}<span><b>Confirmar</b>Perguntar se é verdade antes de agir</span></button>
    <button data-decisao="denunciar">${ICONES.denunciar}<span><b>Denunciar</b>Não interagir e avisar a TI</span></button>
  </div>`;

export function mostrarOpcoes(partida: Partida) {
  buscar(".decisao").innerHTML = opcoes(partida);
  focar(".decisao h2");
}

/* Confirmar só protege se for pelo contato certo: o jogador precisa escolher. */
export function mostrarContatos(partida: Partida) {
  const { mensagem, dia, posicao } = partida;
  const contatos = [
    `<button data-contato="agenda"><b>${escapar(mensagem.ligacao.agenda)}</b></button>`,
    `<button data-contato="mensagem"><b>${contatoDaMensagem(mensagem)}</b></button>`,
  ];
  // alterna a ordem, para a resposta não ficar sempre no mesmo lugar
  if ((dia + posicao) % 2 === 0) contatos.reverse();

  buscar(".decisao").innerHTML = `
    <h2 tabindex="-1">Com quem você confirma?</h2>
    <div class="opcoes contatos">${contatos.join("")}</div>
    <button class="simples" data-acao="voltar">Voltar</button>`;
  focar(".decisao h2");
}
