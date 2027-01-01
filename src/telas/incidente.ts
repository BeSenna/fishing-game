import { DIAS } from "../config";
import { EMPRESA } from "../dados/empresa";
import type { Partida } from "../partida";
import { trocarTela } from "./tela";

const comMinuscula = (texto: string) => texto.charAt(0).toLowerCase() + texto.slice(1);

/* Aparece quando acabam as chances do dia. */
export function mostrarIncidente(partida: Partida) {
  const golpes = partida.decisoesDoDia
    .filter(({ mordeu }) => mordeu)
    .map((decisao) => comMinuscula(partida.mensagemDe(decisao).golpe ?? ""));

  trocarTela(
    `<div class="folha">
      <h1 tabindex="-1">A empresa parou</h1>
      <p>Duas iscas no mesmo dia bastaram. A TI desligou os sistemas da ${EMPRESA} para conter o ataque.</p>
      <p>Foi por aqui que entraram: ${golpes.join(" e ")}.</p>
      <p>Na vida real, avise a TI assim que perceber o erro. Os primeiros minutos fazem diferença, e contar logo ajuda
        mais do que esconder.</p>
      <div class="acoes">
        <button class="principal" data-acao="repetir">Tentar ${DIAS[partida.dia].toLowerCase()} de novo</button>
      </div>
      <p class="nota-dia">As mensagens serão outras.</p>
    </div>`,
    { foco: "h1", classe: "incidente" },
  );
}
