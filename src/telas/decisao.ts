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

export const opcoes = ({ mensagem }: Partida) => `
  <h2 tabindex="-1">O que você faz?</h2>
  <div class="opcoes">
    <button data-decisao="confiar"><b>Confiar</b>${mensagem.confiar}</button>
    <button data-acao="confirmar"><b>Confirmar</b>Perguntar se é verdade antes de agir</button>
    <button data-decisao="denunciar"><b>Denunciar</b>Não interagir e avisar a TI</button>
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
