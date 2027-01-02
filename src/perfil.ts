/* Descobre o que mais engana o jogador, a partir das decisões da partida. */

import type { Partida } from "./partida";
import { idsDasPistas } from "./mensagens";
import type { Gatilho } from "./tipos";

/* Abaixo disso, o jogador reconheceu bem o gatilho. */
const RISCO_MINIMO = 0.15;

/* Uma pista que escapou pesa menos do que cair no golpe. */
const PESO_DAS_PISTAS = 0.5;

export interface DesempenhoNoGatilho {
  gatilho: Gatilho;
  golpes: number;
  mordidas: number;
  pistas: number;
  achadas: number;
  /* De 0 (reconheceu tudo) a 1 (caiu em todos). */
  risco: number;
}

/* Do gatilho mais perigoso para o menos perigoso. */
export function calcularPerfil(partida: Partida): DesempenhoNoGatilho[] {
  const perfil = new Map<Gatilho, DesempenhoNoGatilho>();

  for (const decisao of partida.historico) {
    const mensagem = partida.mensagemDe(decisao);
    const { gatilho } = mensagem;
    if (!gatilho) continue;
    const total = idsDasPistas(mensagem).length;
    const atual = perfil.get(gatilho) ?? { gatilho, golpes: 0, mordidas: 0, pistas: 0, achadas: 0, risco: 0 };
    perfil.set(gatilho, {
      gatilho,
      golpes: atual.golpes + 1,
      mordidas: atual.mordidas + (decisao.mordeu ? 1 : 0),
      pistas: atual.pistas + total,
      achadas: atual.achadas + decisao.achadas,
      risco: atual.risco + (decisao.mordeu ? 1 : PESO_DAS_PISTAS * (1 - decisao.achadas / total)),
    });
  }

  return [...perfil.values()]
    .map((item) => ({ ...item, risco: item.risco / item.golpes }))
    .sort((a, b) => b.mordidas - a.mordidas || b.risco - a.risco);
}

export const pontoFraco = ([primeiro]: DesempenhoNoGatilho[]): Gatilho | null =>
  primeiro && (primeiro.mordidas > 0 || primeiro.risco >= RISCO_MINIMO) ? primeiro.gatilho : null;
