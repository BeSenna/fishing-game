import { TOTAL_MENSAGENS } from "../config";
import type { Partida } from "../partida";
import type { Decisao } from "../tipos";
import { escapar, plural } from "../util";
import { trocarTela } from "./tela";

const DICAS = [
  ["Pare quando houver pressa.", "Urgência, medo e prêmio são as iscas mais comuns."],
  ["Leia o endereço, não o nome.", "Nome, foto e assinatura se copiam em segundos."],
  ["Confirme por outro caminho.", "Use o contato que você já tinha, nunca o que veio na mensagem."],
  ["Clicou? Avise logo.", "Conte à TI, troque a senha e não apague a mensagem."],
];

const contarCertas = ({ historico }: Partida) => historico.filter(({ nota }) => nota === "bom").length;
const contarMordidas = ({ historico }: Partida) => historico.filter(({ mordeu }) => mordeu).length;

function tituloDaSemana(mordidas: number) {
  if (mordidas === 0) return "Nenhuma isca mordida";
  return mordidas < 3 ? "Semana salva, com arranhões" : "O mar estava bravo";
}

function nomeDoResultado({ mordeu, nota }: Decisao) {
  if (mordeu) return "Mordeu";
  return { bom: "Acertou", meio: "Ficou seguro", ruim: "Alarme falso" }[nota];
}

export const textoDoResultado = (partida: Partida) =>
  `Não morda a isca: ${partida.nome} fez ${partida.pontos} de ${partida.pontuacaoMaxima} pontos, ` +
  `com ${contarCertas(partida)} de ${TOTAL_MENSAGENS} decisões certas.`;

interface Desempenho {
  porcentagem: number;
  recordeAnterior: number;
}

export function mostrarRelatorio(partida: Partida, { porcentagem, recordeAnterior }: Desempenho) {
  const mordidas = contarMordidas(partida);
  const novoRecorde = recordeAnterior > 0 && porcentagem > recordeAnterior;
  const linhas = partida.historico.map((decisao) => {
    const { assunto, golpe } = partida.mensagemDe(decisao);
    return `<tr><td>${escapar(assunto)}</td><td>${golpe ?? "Mensagem legítima"}</td><td>${nomeDoResultado(decisao)}</td></tr>`;
  });

  trocarTela(
    `<div class="folha">
      <h1 tabindex="-1">${tituloDaSemana(mordidas)}</h1>
      <p>${escapar(partida.nome)}, você fez <b>${partida.pontos} de ${partida.pontuacaoMaxima} pontos</b>
        (${porcentagem}%), acertou ${contarCertas(partida)} de ${TOTAL_MENSAGENS} decisões e
        ${mordidas ? `mordeu ${plural(mordidas, "isca", "iscas")}` : "não mordeu nenhuma isca"}.
        ${novoRecorde ? "É o seu novo recorde." : ""}</p>
      <div class="acoes">
        <button class="principal" data-acao="novo">Jogar de novo</button>
        <button class="simples" data-acao="copiar">Copiar resultado</button>
      </div>
      <h2>Leve para o trabalho</h2>
      <ul class="dicas">${DICAS.map(([dica, motivo]) => `<li><b>${dica}</b> ${motivo}</li>`).join("")}</ul>
      <h2>Suas decisões</h2>
      <table>
        <thead><tr><th>Mensagem</th><th>Era</th><th>Resultado</th></tr></thead>
        <tbody>${linhas.join("")}</tbody>
      </table>
    </div>`,
    { foco: "h1" },
  );
}
