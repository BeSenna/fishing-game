import { COMBINADOS } from "../dados/empresa";
import type { Partida } from "../partida";
import type { Mensagem } from "../tipos";
import { escapar } from "../util";
import { barra, fila, textoDaMensagem } from "./componentes";
import { buscar, buscarTodos, trocarTela } from "./tela";

function cartao(mensagem: Mensagem, nome: string) {
  const texto = (t: string) => textoDaMensagem(t, mensagem, nome);
  return `
    <article class="msg ${mensagem.estilo ?? ""}" tabindex="-1">
      <div class="msg-cabeca">
        <div class="canal"><span>${mensagem.canal}</span><span>${mensagem.hora}</span></div>
        <h2>${escapar(mensagem.assunto)}</h2>
        <p>${texto(mensagem.de)}</p>
      </div>
      <div class="msg-corpo">${mensagem.corpo.map((paragrafo) => `<p>${texto(paragrafo)}</p>`).join("")}</div>
    </article>`;
}

function painelDeDecisao(mensagem: Mensagem, mostrarCombinados: boolean) {
  return `
    <aside class="painel">
      <div class="lupa" aria-live="polite"></div>
      <h2>O que você faz?</h2>
      <div class="opcoes">
        <button data-decisao="confiar"><b>Confiar</b>${mensagem.confiar}</button>
        <button data-decisao="confirmar"><b>Confirmar</b>Falar com a pessoa por um contato que você já tinha</button>
        <button data-decisao="denunciar"><b>Denunciar</b>Não interagir e avisar a TI</button>
      </div>
      <details ${mostrarCombinados ? "open" : ""}>
        <summary>Combinados da empresa</summary>
        <ul>${COMBINADOS.map((item) => `<li>${item}</li>`).join("")}</ul>
      </details>
    </aside>`;
}

export function mostrarMensagem(partida: Partida) {
  const { mensagem, nome } = partida;
  const primeira = partida.dia === 0 && partida.posicao === 0;
  const situacao = mensagem.situacao ? `<p class="situacao"><b>O que você já sabe:</b> ${mensagem.situacao}</p>` : "";

  trocarTela(
    `${barra(partida)}
    <div class="mesa">
      ${fila(partida)}
      <section aria-label="Mensagem">${situacao}${cartao(mensagem, nome)}</section>
      ${painelDeDecisao(mensagem, primeira)}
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
