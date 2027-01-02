import { DIAS, TOTAL_MENSAGENS } from "../config";
import { GATILHOS } from "../dados/gatilhos";
import { VAZAMENTOS } from "../dados/vazamentos";
import type { Partida } from "../partida";
import { pontoFraco, type DesempenhoNoGatilho } from "../perfil";
import type { Decisao, Gatilho } from "../tipos";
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
  perfil: DesempenhoNoGatilho[];
  pontoFracoAnterior?: Gatilho | null;
}

const comMaiuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

function comparacao(atual: Gatilho | null, anterior: Gatilho | null | undefined) {
  if (!anterior) return "";
  const nome = GATILHOS[anterior].nome;
  if (anterior === atual) return `Na partida passada, também foi ${nome}.`;
  return `Na partida passada, foi ${nome}.`;
}

const linhaDoPerfil = ({ gatilho, golpes, mordidas, pistas, achadas, risco }: DesempenhoNoGatilho) => `
  <li>
    <span><b>${comMaiuscula(GATILHOS[gatilho].nome)}</b>
      ${mordidas ? `enganou você em ${mordidas} de ${golpes}` : `não enganou você em ${plural(golpes, "golpe", "golpes")}`};
      você marcou ${achadas} de ${plural(pistas, "pista", "pistas")}</span>
    <span class="medidor" aria-hidden="true"><span style="width:${Math.round(risco * 100)}%"></span></span>
  </li>`;

function secaoDoPerfil(perfil: DesempenhoNoGatilho[], anterior: Gatilho | null | undefined) {
  const gatilho = pontoFraco(perfil);
  const descricao = gatilho && GATILHOS[gatilho];
  const abertura = descricao
    ? `<h2>Seu ponto fraco: ${descricao.nome}</h2>
      <p>${descricao.efeito} ${comparacao(gatilho, anterior)}</p>
      <p><b>Para treinar:</b> ${descricao.treino}</p>`
    : `<h2>Nenhum ponto fraco apareceu</h2>
      <p>Você reconheceu o que cada golpe tentava explorar. ${comparacao(null, anterior)}</p>`;
  return `
    <section class="perfil">
      ${abertura}
      <ul>${perfil.map(linhaDoPerfil).join("")}</ul>
      <p class="legenda">Quanto maior a barra, maior o risco: cair pesa mais, mas pistas que escaparam também contam.</p>
    </section>`;
}

/* O que vazou na sexta não tem mais dia para voltar no jogo. */
function avisoDaSexta(partida: Partida) {
  const ultimoDia = DIAS.length - 1;
  const decisao = partida.historico.find(({ mordeu, dia }) => mordeu && dia === ultimoDia);
  const vazou = decisao && partida.mensagemDe(decisao).vazou;
  if (!vazou) return "";
  const { conseguiu, providencia } = VAZAMENTOS[vazou];
  return `
    <p class="volta">Na sexta, um golpista conseguiu ${conseguiu}. Fora do jogo, isso voltaria na semana seguinte.
      O certo seria agir logo: ${providencia}.</p>`;
}

export function mostrarRelatorio(
  partida: Partida,
  { porcentagem, recordeAnterior, perfil, pontoFracoAnterior }: Desempenho,
) {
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
      ${avisoDaSexta(partida)}
      <div class="acoes">
        <button class="principal" data-acao="novo">Jogar de novo</button>
        <button class="simples" data-acao="copiar">Copiar resultado</button>
      </div>
      ${secaoDoPerfil(perfil, pontoFracoAnterior)}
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
