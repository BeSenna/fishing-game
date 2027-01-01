/* Dados guardados no navegador: nome, recorde, partida atual e mensagens já vistas.
   O navegador pode bloquear o localStorage; nesse caso, o jogo segue sem salvar. */

import type { DadosSalvos } from "./tipos";

const CHAVE = "nao-morda-a-isca";

export function ler(): DadosSalvos {
  try {
    return (JSON.parse(localStorage.getItem(CHAVE) ?? "null") as DadosSalvos | null) ?? {};
  } catch {
    return {};
  }
}

export function gravar(dados: DadosSalvos) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...ler(), ...dados }));
  } catch {
    // sem armazenamento, não há o que fazer
  }
}
