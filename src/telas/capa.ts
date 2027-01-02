import { DIAS, TOTAL_MENSAGENS } from "../config";
import { EMPRESA } from "../dados/empresa";
import type { DadosSalvos } from "../tipos";
import { escapar } from "../util";
import { buscar, trocarTela } from "./tela";

const ANZOL = `
  <svg class="anzol-capa" viewBox="0 0 368 640" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <g class="balanco">
      <path d="M184 -400V392" stroke="#D42A23" stroke-width="3"/>
      <g transform="rotate(-5 184 480)">
        <rect x="34" y="392" width="300" height="190" rx="4" fill="#fff"/>
        <path d="M34 396l150 104 150-104" fill="none" stroke="#9CC6CC" stroke-width="4"/>
        <circle cx="184" cy="506" r="31" fill="#FFC629"/>
        <path d="M184 489v20m0 9v3" stroke="#0B3C49" stroke-width="7" stroke-linecap="round"/>
      </g>
      <path d="M184 380v44c0 42-58 42-58 4l0-10m0 0l-11 15m11-15l12 13" fill="none" stroke="#D42A23"
        stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="184" cy="372" r="9" fill="none" stroke="#D42A23" stroke-width="6"/>
    </g>
  </svg>`;

function botoes(dia: number | undefined) {
  if (dia === undefined) {
    return `<button class="principal" type="submit" value="novo">Começar a segunda-feira</button>`;
  }
  return `
    <button class="principal" type="submit" value="continuar">Continuar de ${DIAS[dia].toLowerCase()}</button>
    <button class="simples" type="submit" value="novo">Começar de novo</button>`;
}

/* "diaEmAndamento" vem de quem saiu no meio da partida, sem recarregar a página. */
export function mostrarCapa({ nome = "", jogo, recordePct }: DadosSalvos, diaEmAndamento?: number) {
  const rodape = recordePct
    ? `Seu recorde é de ${recordePct}% dos pontos.`
    : "Leva cerca de 10 minutos. Nada do que você faz aqui sai do seu navegador.";

  trocarTela(
    `<div class="capa">
      <div class="capa-ar"><h1 tabindex="-1">Não morda<br>a isca</h1></div>
      <div class="capa-agua"><div>
        <p>Você trabalha no financeiro da ${EMPRESA}. Em uma semana chegam ${TOTAL_MENSAGENS} mensagens: algumas são
          trabalho, outras são golpe. Examine cada uma e decida o que fazer. As mensagens mudam a cada partida.</p>
        <form class="entrada" novalidate>
          <label for="nome">Qual é o seu nome?</label>
          <input id="nome" name="nome" type="text" maxlength="40" autocomplete="name"
            value="${escapar(nome)}" aria-describedby="erro-nome">
          <p id="erro-nome" class="erro" role="alert"></p>
          <div class="acoes">${botoes(diaEmAndamento ?? jogo?.dia)}</div>
        </form>
        <p class="recorde">${rodape}</p>
        <p class="ficticio">Todos os nomes, empresas, endereços e e-mails das mensagens são fictícios. Qualquer
          semelhança com pessoas ou organizações reais é coincidência.</p>
      </div></div>
      ${ANZOL}
    </div>`,
    { foco: diaEmAndamento === undefined ? undefined : "h1" },
  );
}

export function mostrarErroDoNome() {
  const campo = buscar("#nome");
  buscar("#erro-nome").textContent = "Digite seu nome para começar.";
  campo.setAttribute("aria-invalid", "true");
  campo.focus();
}
