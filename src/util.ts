/* Funções pequenas, sem relação com as regras do jogo. */

export const inteiroAleatorio = (limite: number) => Math.floor(Math.random() * limite);

export const sortearItem = <T>(lista: T[]): T => lista[inteiroAleatorio(lista.length)];

/* Devolve uma cópia embaralhada (Fisher-Yates). */
export function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const k = inteiroAleatorio(i + 1);
    [copia[i], copia[k]] = [copia[k], copia[i]];
  }
  return copia;
}

export const maiorDivisorComum = (a: number, b: number): number => (b ? maiorDivisorComum(b, a % b) : a);

export const plural = (n: number, singular: string, varios: string) => `${n} ${n === 1 ? singular : varios}`;

const ENTIDADES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/* Deixa um texto seguro para entrar no HTML. */
export const escapar = (texto: string) => texto.replace(/[&<>"']/g, (c) => ENTIDADES[c] ?? c);
