/* A linha de pesca que desce por trás do texto e engancha cada pista. */

import { tela } from "./tela";

const ATRASO_ENTRE_LINHAS = 0.12; // segundos

function linhaAte(pista: Element, cartao: DOMRect, ordem: number) {
  const ultimaLinhaDoTexto = [...pista.getClientRects()].at(-1) ?? pista.getBoundingClientRect();
  const x = Math.min(ultimaLinhaDoTexto.right - cartao.left + 9, cartao.width - 8);
  const y = ultimaLinhaDoTexto.bottom - cartao.top - 9;
  const comprimento = Math.ceil(y + 90);
  return `<path style="--c:${comprimento};--d:${ordem * ATRASO_ENTRE_LINHAS}s"
    d="M${x} -14V${y}c0 15 -17 15 -17 2l-4 5m4 -5l5 4"/>`;
}

export function desenharLinhas() {
  const artigo = tela.querySelector(".msg.revelada");
  if (!artigo) return;
  artigo.querySelector(".linhas")?.remove();
  const cartao = artigo.getBoundingClientRect();
  const linhas = [...artigo.querySelectorAll(".pista")].map((pista, i) => linhaAte(pista, cartao, i));
  artigo.insertAdjacentHTML("afterbegin", `<svg class="linhas" aria-hidden="true">${linhas.join("")}</svg>`);
}
