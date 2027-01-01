/* Acesso à área da página em que o jogo é desenhado. */

function encontrarTela(): HTMLElement {
  const elemento = document.getElementById("tela");
  if (!elemento) throw new Error("O index.html precisa de um elemento com id “tela”.");
  return elemento;
}

export const tela = encontrarTela();

/* Busca um elemento que deveria estar na tela; se não estiver, é erro de programação. */
export function buscar<T extends HTMLElement = HTMLElement>(seletor: string): T {
  const elemento = tela.querySelector<T>(seletor);
  if (!elemento) throw new Error(`Elemento não encontrado: ${seletor}`);
  return elemento;
}

export const buscarTodos = (seletor: string) => tela.querySelectorAll<HTMLElement>(seletor);

/* Leva o foco para a tela nova, para leitores de tela e teclado. */
export const focar = (seletor: string) => buscar(seletor).focus({ preventScroll: true });

interface OpcoesDaTela {
  foco?: string;
  classe?: string;
}

export function trocarTela(html: string, { foco, classe = "" }: OpcoesDaTela = {}) {
  document.body.className = classe;
  tela.innerHTML = html;
  scrollTo(0, 0);
  if (foco) focar(foco);
}
