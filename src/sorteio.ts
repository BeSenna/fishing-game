/* Sorteia as mensagens de cada partida, evitando as que o jogador já viu.

   "vistos" é a lista de ids já mostrados, do mais antigo ao mais recente.
   As funções deste arquivo acrescentam a ela o que sorteiam. */

import { DIAS, MENSAGENS_POR_DIA, TOTAL_MENSAGENS } from "./config";
import { HISTORIAS } from "./dados/historias";
import { historiaDe, idsDaHistoria } from "./mensagens";
import type { Historia, MensagemSorteada, Resposta, Semana } from "./tipos";
import { embaralhar, inteiroAleatorio, sortearItem } from "./util";

const PRIMEIRA_HORA = [8, 11, 15];

const ehGolpe = (id: string) => historiaDe(id).certa !== "confiar";

/* Quando todas as mensagens de um grupo já foram vistas, libera a metade mais antiga. */
function esquecerMetade(grupo: Historia[], vistos: string[]) {
  const doGrupo = vistos.filter((id) => grupo.includes(historiaDe(id)));
  const antigos = new Set(doGrupo.slice(0, Math.ceil(doGrupo.length / 2)));
  vistos.splice(0, vistos.length, ...vistos.filter((id) => !antigos.has(id)));
}

function sortearMensagem(certa: Resposta, vistos: string[], historiasNaPartida: Set<Historia>) {
  const grupo = HISTORIAS.filter((h) => h.certa === certa && !historiasNaPartida.has(h));
  const ineditas = (historia: Historia) => idsDaHistoria(historia).filter((id) => !vistos.includes(id));
  const comIneditas = () => grupo.filter((historia) => ineditas(historia).length > 0);

  let opcoes = comIneditas();
  if (opcoes.length === 0) {
    esquecerMetade(grupo, vistos);
    opcoes = comIneditas();
  }

  // dá preferência às histórias que não aparecem há mais tempo
  const ultimoUso = new Map(vistos.map((id, posicao) => [historiaDe(id), posicao]));
  const posicao = (historia: Historia) => ultimoUso.get(historia) ?? -1;
  const maisAntigas = embaralhar(opcoes)
    .sort((a, b) => posicao(a) - posicao(b))
    .slice(0, Math.ceil(grupo.length / 3));

  const historia = sortearItem(maisAntigas);
  const id = sortearItem(ineditas(historia));
  vistos.push(id);
  historiasNaPartida.add(historia);
  return id;
}

const sortearHorario = (posicao: number) => {
  const hora = PRIMEIRA_HORA[posicao] + inteiroAleatorio(2);
  return `${hora}h${String(inteiroAleatorio(60)).padStart(2, "0")}`;
};

const comHorario = (ids: string[]): MensagemSorteada[] =>
  ids.map((id, posicao) => ({ id, hora: sortearHorario(posicao) }));

/* As histórias mais difíceis tendem a cair no fim da semana, sem ordem rígida. */
function ordenarPorDificuldade(ids: string[]) {
  return ids
    .map((id) => ({ id, peso: historiaDe(id).nivel + Math.random() * 1.6 }))
    .sort((a, b) => a.peso - b.peso)
    .map(({ id }) => id);
}

/* Troca mensagens entre dias até que todo dia tenha pelo menos um golpe. */
function garantirGolpeTodoDia(semana: string[][]) {
  for (const dia of semana) {
    if (dia.some(ehGolpe)) continue;
    const doador = semana.find((outro) => outro.filter(ehGolpe).length > 1);
    if (!doador) return; // não acontece: há sempre mais golpes do que dias
    const posicao = doador.findIndex(ehGolpe);
    [dia[0], doador[posicao]] = [doador[posicao], dia[0]];
  }
}

/* Devolve cinco dias, cada um com uma lista de { id, hora }. */
export function sortearSemana(vistos: string[]): Semana {
  const legitimas = 5 + inteiroAleatorio(2);
  const arriscadas = 2 + inteiroAleatorio(2);
  const respostas: Resposta[] = [
    ...Array<Resposta>(legitimas).fill("confiar"),
    ...Array<Resposta>(arriscadas).fill("confirmar"),
    ...Array<Resposta>(TOTAL_MENSAGENS - legitimas - arriscadas).fill("denunciar"),
  ];

  const historiasNaPartida = new Set<Historia>();
  const ids = ordenarPorDificuldade(respostas.map((certa) => sortearMensagem(certa, vistos, historiasNaPartida)));
  const semana = DIAS.map((_, dia) => embaralhar(ids.slice(dia * MENSAGENS_POR_DIA, (dia + 1) * MENSAGENS_POR_DIA)));
  garantirGolpeTodoDia(semana);
  return semana.map(comHorario);
}

/* Sorteia outro dia com os mesmos tipos de mensagem, sem repetir histórias da semana. */
export function sortearDiaNovo(semana: Semana, dia: number, vistos: string[]) {
  const historiasNaPartida = new Set(semana.flat().map(({ id }) => historiaDe(id)));
  const ids = semana[dia].map(({ id }) => sortearMensagem(historiaDe(id).certa, vistos, historiasNaPartida));
  return comHorario(embaralhar(ids));
}
