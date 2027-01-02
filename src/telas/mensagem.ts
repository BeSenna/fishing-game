import { COMBINADOS } from "../dados/empresa";
import type { Partida } from "../partida";
import type { Mensagem } from "../tipos";
import { escapar } from "../util";
import { avatar, barra, fila, textoDaMensagem } from "./componentes";
import { opcoes } from "./decisao";
import { buscar, buscarTodos, trocarTela } from "./tela";

/* Em e-mails, "de" traz o nome e o endereço; nos outros canais, só a origem. */
function remetente(mensagem: Mensagem, nome: string) {
  const inicioDoTrecho = mensagem.de.indexOf("[[");
  const quem = mensagem.de.slice(0, inicioDoTrecho).trim() || mensagem.quem;
  const origem = textoDaMensagem(mensagem.de.slice(inicioDoTrecho), mensagem, nome);
  const ehEmail = mensagem.canal === "E-mail";
  return `
    <div class="remetente">
      ${avatar(quem)}
      <div>
        <p><span class="hora">${mensagem.hora}</span><b>${escapar(quem)}</b> ${ehEmail ? origem : ""}</p>
        <p class="destino">${ehEmail ? `para ${escapar(nome)}` : origem}</p>
      </div>
    </div>`;
}

function cartao(mensagem: Mensagem, nome: string) {
  const texto = (t: string) => textoDaMensagem(t, mensagem, nome);
  const canal = mensagem.canal === "E-mail" ? "" : ` <span class="canal">${mensagem.canal}</span>`;
  return `
    <article class="msg ${mensagem.estilo ?? ""}" tabindex="-1">
      <div class="msg-cabeca">
        <h2>${escapar(mensagem.assunto)}${canal}</h2>
        ${remetente(mensagem, nome)}
      </div>
      <div class="msg-corpo">${mensagem.corpo.map((paragrafo) => `<p>${texto(paragrafo)}</p>`).join("")}</div>
    </article>`;
}

const painel = (mostrarCombinados: boolean) => `
  <aside class="painel">
    <div class="lupa" aria-live="polite"></div>
    <details ${mostrarCombinados ? "open" : ""}>
      <summary>Combinados da empresa</summary>
      <ul>${COMBINADOS.map((item) => `<li>${item}</li>`).join("")}</ul>
    </details>
  </aside>`;

export function mostrarMensagem(partida: Partida) {
  const { mensagem, nome } = partida;
  const primeira = partida.dia === 0 && partida.posicao === 0;
  const situacao = mensagem.situacao ? `<p class="situacao"><b>O que você já sabe:</b> ${mensagem.situacao}</p>` : "";

  trocarTela(
    `${barra(partida)}
    <div class="mesa">
      ${fila(partida)}
      <section class="leitura" aria-label="Mensagem">
        <p class="pasta">Caixa de entrada, ${partida.posicao + 1} de ${partida.mensagensDoDia.length} de hoje</p>
        ${situacao}${cartao(mensagem, nome)}</section>
      ${painel(primeira && !matchMedia("(max-width: 52rem)").matches)}
      <div class="decisao">${opcoes(partida)}</div>
    </div>`,
    { foco: ".msg" },
  );
  atualizarLupa(partida);
}

/* Mostra o que há por trás do trecho aberto e pinta os trechos marcados. */
export function atualizarLupa({ mensagem, trechoAberto, marcas }: Partida) {
  const trecho = trechoAberto === null ? undefined : mensagem.trechos[trechoAberto];
  const marcado = trechoAberto !== null && marcas.has(trechoAberto);
  const lupa = buscar(".lupa");

  lupa.classList.toggle("ativa", Boolean(trecho));
  buscar(".mesa").classList.toggle("com-lupa", Boolean(trecho));
  lupa.innerHTML = trecho
    ? `<h2>Você examinou</h2>
      <p class="valor">${escapar(trecho.revela)}</p>
      <button data-acao="marcar" aria-pressed="${marcado}">${marcado ? "Marcado como suspeito" : "Marcar como suspeito"}</button>
      <button class="fechar" data-acao="fechar">Fechar</button>`
    : `<h2>Examine antes de decidir</h2>
      <p>Toque nos trechos sublinhados para ver o que há por trás. Marcar pistas verdadeiras vale pontos.</p>`;

  for (const elemento of buscarTodos(".trecho")) {
    const { id = "" } = elemento.dataset;
    elemento.classList.toggle("aberto", id === trechoAberto);
    elemento.classList.toggle("marcado", marcas.has(id));
  }
}
