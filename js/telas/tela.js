/* Acesso à área da página em que o jogo é desenhado. */

export const tela = document.getElementById("tela");

export const buscar = (seletor) => tela.querySelector(seletor);

export const buscarTodos = (seletor) => tela.querySelectorAll(seletor);

/* Leva o foco para a tela nova, para leitores de tela e teclado. */
export const focar = (seletor) => buscar(seletor)?.focus({ preventScroll: true });

export function trocarTela(html, { foco, classe = "" }) {
  document.body.className = classe;
  tela.innerHTML = html;
  scrollTo(0, 0);
  if (foco) focar(foco);
}
