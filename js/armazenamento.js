/* Dados guardados no navegador: nome, recorde, partida atual e mensagens já vistas.
   O navegador pode bloquear o localStorage; nesse caso, o jogo segue sem salvar. */

const CHAVE = "nao-morda-a-isca";

export function ler() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? {};
  } catch {
    return {};
  }
}

export function gravar(dados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...ler(), ...dados }));
  } catch {
    // sem armazenamento, não há o que fazer
  }
}
