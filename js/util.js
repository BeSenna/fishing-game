/* Funções pequenas, sem relação com as regras do jogo. */

export const inteiroAleatorio = (limite) => Math.floor(Math.random() * limite);

export const sortearItem = (lista) => lista[inteiroAleatorio(lista.length)];

/* Devolve uma cópia embaralhada (Fisher-Yates). */
export function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const k = inteiroAleatorio(i + 1);
    [copia[i], copia[k]] = [copia[k], copia[i]];
  }
  return copia;
}

export const maiorDivisorComum = (a, b) => (b ? maiorDivisorComum(b, a % b) : a);

export const plural = (n, singular, varios) => `${n} ${n === 1 ? singular : varios}`;

const ENTIDADES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/* Deixa um texto seguro para entrar no HTML. */
export const escapar = (texto) => texto.replace(/[&<>"']/g, (c) => ENTIDADES[c]);
