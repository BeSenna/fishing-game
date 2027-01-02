/* O que aparece depois de cada decisão, na mesma tela da mensagem. */

import { DIAS } from "../config";
import { VAZAMENTOS } from "../dados/vazamentos";
import type { Partida } from "../partida";
import type { Mensagem, Resposta, Resultado } from "../tipos";
import { escapar, plural } from "../util";
import { barra, fila } from "./componentes";
import { desenharLinhas } from "./linhas";
import { atualizarLupa } from "./mensagem";
import { buscar, buscarTodos, focar } from "./tela";

type TituloETexto = [titulo: string, texto: string];

const ACERTOS: Record<Resposta, TituloETexto> = {
  denunciar: ["Golpe denunciado", "A TI bloqueou o golpe e avisou os colegas."],
  confirmar: ["Boa ligação", "A pessoa não sabia de nada. Seu telefonema parou o golpe."],
  confiar: ["Era de verdade", "Você confiou na hora certa, e o trabalho seguiu."],
};

const DEU_SORTE: TituloETexto = [
  "Era de verdade, por sorte",
  "Quem responde pela própria mensagem é quem a enviou. Se fosse um golpista, ele também diria que sim.",
];

function tituloETexto(mensagem: Mensagem, { nota, mordeu, escolha, contato }: Resultado): TituloETexto {
  if (mordeu && contato === "mensagem") return ["Quem confirmou foi o golpista", mensagem.caiu ?? ""];
  if (contato === "mensagem") return DEU_SORTE;
  if (mordeu) return ["Você mordeu a isca", mensagem.caiu ?? ""];
  if (nota === "bom") return ACERTOS[escolha];
  if (mensagem.certa === "confiar") {
    return escolha === "confirmar"
      ? [
          "Era de verdade",
          "Confirmar foi seguro, mas os sinais já bastavam. Guarde as ligações para quando houver dúvida.",
        ]
      : ["Alarme falso", "A mensagem era legítima. A TI perdeu tempo e o trabalho atrasou."];
  }
  return mensagem.certa === "denunciar"
    ? ["Você escapou", "Confirmar evitou o prejuízo. Denunciar também protege os colegas, que receberam a mesma isca."]
    : [
        "Você escapou",
        "Avisar a TI evitou o prejuízo. Uma ligação para o número conhecido descobriria na hora se o pedido era real.",
      ];
}

/* A conversa com quem atendeu. Uma pessoa de verdade e um golpista dizem "sim" do mesmo jeito. */
function conversa({ ligacao }: Mensagem, quem: string, { contato }: Resultado) {
  if (!contato) return "";
  const resposta = contato === "mensagem" && "golpista" in ligacao ? ligacao.golpista : ligacao.atende;
  return `
    <div class="conversa">
      <p><b>Você:</b> Oi, essa mensagem é verdadeira mesmo?</p>
      <p><b>${escapar(quem)}:</b> ${resposta}</p>
    </div>`;
}

const quemAtendeu = (mensagem: Mensagem, { contato }: Resultado) =>
  contato === "agenda" ? mensagem.ligacao.agenda.split(",")[0] : "Resposta";

/* Avisa que o que vazou pode voltar, ou explica de onde veio um golpe que voltou. */
function ligacaoEntreGolpes(mensagem: Mensagem, { mordeu }: Resultado, { chances, dia }: Partida) {
  const volta = mensagem.volta ? `<p class="volta">${escapar(mensagem.volta)}</p>` : "";
  const aindaVolta = mordeu && mensagem.vazou && chances > 0 && dia < DIAS.length - 1;
  if (!aindaVolta) return volta;
  return `${volta}<p class="volta">O golpista agora tem ${VAZAMENTOS[mensagem.vazou].conseguiu}. Isso ainda pode voltar.</p>`;
}

function textoDoGanho({ mordeu, ganho }: Resultado, chances: number) {
  if (!mordeu) return `Você ganhou ${ganho} pontos.`;
  const restantes = chances
    ? `${plural(chances, "chance restante", "chances restantes")} hoje.`
    : "Suas chances de hoje acabaram.";
  return `Nenhum ponto. ${restantes}`;
}

function textoDoBotao({ chances, ultimaDaSemana, ultimaDoDia, dia }: Partida) {
  if (chances <= 0) return "Ver o estrago";
  if (ultimaDaSemana) return "Ver o resultado da semana";
  if (ultimaDoDia) return `Ir para ${DIAS[dia + 1].toLowerCase()}`;
  return "Próxima mensagem";
}

function listaDePistas({ trechos }: Mensagem, { pistas, achadas }: Resultado) {
  if (pistas.length === 0) return "";
  const itens = pistas.map((id) => {
    const achou = achadas.includes(id);
    return `<li><span class="${achou ? "achou" : "escapou"}">${achou ? "Encontrou" : "Escapou"}:</span> ${trechos[id]?.pista}</li>`;
  });
  return `
    <h3>${plural(achadas.length, "pista encontrada", "pistas encontradas")} de ${pistas.length}</h3>
    <ul>${itens.join("")}</ul>`;
}

function listaDeErradas({ trechos }: Mensagem, { erradas }: Resultado) {
  if (erradas.length === 0) return "";
  return `
    <h3>Trechos normais que você marcou</h3>
    <ul>${erradas.map((id) => `<li>${escapar(trechos[id]?.revela ?? "")}.</li>`).join("")}</ul>`;
}

function revelarPistas({ pistas, mordeu }: Resultado) {
  const artigo = buscar(".msg");
  artigo.classList.add("revelada");
  artigo.classList.toggle("fisgada", mordeu);
  for (const trecho of buscarTodos(".trecho")) {
    trecho.removeAttribute("role");
    trecho.removeAttribute("tabindex");
    trecho.classList.toggle("pista", pistas.includes(trecho.dataset.id ?? ""));
  }
  // se o cartão foi fisgado, espera ele parar de balançar
  if (mordeu) artigo.addEventListener("animationend", desenharLinhas, { once: true });
  else desenharLinhas();
}

export function mostrarResultado(partida: Partida, resultado: Resultado) {
  const { mensagem } = partida;
  const [titulo, texto] = tituloETexto(mensagem, resultado);

  buscar(".barra").outerHTML = barra(partida);
  buscar(".fila").outerHTML = fila(partida);
  atualizarLupa(partida);
  revelarPistas(resultado);

  buscar(".decisao").remove();
  buscar(".painel").innerHTML = `
    <div class="resultado ${resultado.mordeu ? "mordeu" : ""}" tabindex="-1">
      <h2>${titulo}</h2>
      ${conversa(mensagem, quemAtendeu(mensagem, resultado), resultado)}
      <p>${texto}</p>
      ${ligacaoEntreGolpes(mensagem, resultado, partida)}
      <p class="ganho">${textoDoGanho(resultado, partida.chances)}</p>
      ${listaDePistas(mensagem, resultado)}
      ${listaDeErradas(mensagem, resultado)}
      <p class="licao"><b>Para levar:</b> ${mensagem.licao}</p>
      <button class="principal" data-acao="avancar">${textoDoBotao(partida)}</button>
    </div>`;

  focar(".resultado");
  const celular = matchMedia("(max-width: 52rem)").matches;
  if (celular) buscar(".painel").scrollIntoView({ block: "start" });
  else scrollTo(0, 0);
}
