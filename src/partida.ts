/* Estado e regras de uma partida. Não conhece a tela nem o armazenamento. */

import { CHANCES_POR_DIA, DIAS, PONTOS } from "./config";
import { idsDasPistas, idValido, montarMensagem, type Origem } from "./mensagens";
import { agendarConsequencia, sortearDiaNovo, sortearSemana } from "./sorteio";
import type {
  Avaliacao,
  Contato,
  Decisao,
  JogoSalvo,
  Lugar,
  Mensagem,
  ProximoPasso,
  Resposta,
  Resultado,
  Semana,
} from "./tipos";

/* Avalia a escolha do jogador.
   nota: "bom" (ideal), "meio" (segura, mas não a ideal) ou "ruim". */
export function avaliar(certa: Resposta, escolha: Resposta, contato: Contato = "agenda"): Avaliacao {
  if (escolha === "confirmar" && contato === "mensagem") {
    // quem responde pela própria mensagem é quem a enviou: se for golpe, o golpista confirma tudo
    return certa === "confiar"
      ? { nota: "meio", base: PONTOS.confirmouPeloContatoErrado, mordeu: false }
      : { nota: "ruim", base: 0, mordeu: true };
  }
  if (escolha === certa) return { nota: "bom", base: PONTOS.certa, mordeu: false };
  if (escolha === "confiar") return { nota: "ruim", base: 0, mordeu: true };
  if (certa === "confiar") {
    return escolha === "confirmar"
      ? { nota: "meio", base: PONTOS.confirmouLegitima, mordeu: false }
      : { nota: "ruim", base: PONTOS.denunciouLegitima, mordeu: false };
  }
  return { nota: "meio", base: PONTOS.seguraMasNaoIdeal, mordeu: false };
}

interface DadosDaPartida extends Partial<JogoSalvo> {
  nome: string;
  vistos: string[];
}

export class Partida {
  readonly nome: string;
  readonly vistos: string[];
  readonly rodada: Semana;
  semana: Mensagem[][] = [];
  historico: Decisao[];
  dia: number;
  pontos: number;

  // do dia
  posicao = 0;
  chances = CHANCES_POR_DIA;
  inicioDoDia: Pick<JogoSalvo, "pontos" | "historico"> = { pontos: 0, historico: [] };

  // da mensagem
  marcas = new Set<string>();
  trechoAberto: string | null = null;
  decidida = false;

  constructor({ nome, vistos, rodada, dia = 0, pontos = 0, historico = [] }: DadosDaPartida) {
    this.nome = nome;
    this.vistos = vistos;
    this.rodada = rodada ?? sortearSemana(vistos);
    this.dia = dia;
    this.pontos = pontos;
    this.historico = historico;
    this.#montarSemana();
    this.#comecarDia();
  }

  /* Diz se uma partida salva pode ser continuada. Uma versão antiga pode ter outro formato. */
  static podeContinuar(salva: Partial<JogoSalvo> | null | undefined): salva is JogoSalvo {
    const dia = salva?.dia ?? 0;
    const mensagens = salva?.rodada?.flat() ?? [];
    const historicoValido = salva?.historico?.every(({ achadas }) => typeof achadas === "number") ?? false;
    return (
      dia > 0 &&
      dia < DIAS.length &&
      historicoValido &&
      mensagens.length > 0 &&
      mensagens.every(({ id }) => idValido(id))
    );
  }

  /* O que precisa ser salvo para continuar do começo do dia. */
  get resumoParaSalvar(): JogoSalvo {
    return { rodada: this.rodada, dia: this.dia, ...this.inicioDoDia };
  }

  get mensagensDoDia(): Mensagem[] {
    return this.semana[this.dia];
  }

  get mensagem(): Mensagem {
    return this.mensagensDoDia[this.posicao];
  }

  get ultimaDoDia() {
    return this.posicao === this.mensagensDoDia.length - 1;
  }

  get ultimaDaSemana() {
    return this.ultimaDoDia && this.dia === DIAS.length - 1;
  }

  get decisoesDoDia() {
    return this.historico.slice(this.inicioDoDia.historico.length);
  }

  get pontuacaoMaxima() {
    return this.semana
      .flat()
      .reduce((total, m) => total + PONTOS.certa + PONTOS.pistaMarcada * idsDasPistas(m).length, 0);
  }

  mensagemDe({ dia, posicao }: Lugar): Mensagem {
    return this.semana[dia][posicao];
  }

  examinar(idTrecho: string | null) {
    this.trechoAberto = this.trechoAberto === idTrecho ? null : idTrecho;
  }

  alternarMarca() {
    if (this.trechoAberto === null) return;
    if (!this.marcas.delete(this.trechoAberto)) this.marcas.add(this.trechoAberto);
  }

  decidir(escolha: Resposta, contato: Contato = "agenda"): Resultado {
    const { mensagem, marcas } = this;
    const avaliacao = avaliar(mensagem.certa, escolha, contato);
    const pistas = idsDasPistas(mensagem);
    const achadas = pistas.filter((id) => marcas.has(id));
    const erradas = [...marcas].filter((id) => !pistas.includes(id));
    const ganho = avaliacao.mordeu
      ? 0
      : Math.max(
          0,
          avaliacao.base + achadas.length * PONTOS.pistaMarcada + erradas.length * PONTOS.trechoNormalMarcado,
        );

    this.decidida = true;
    this.trechoAberto = null;
    this.pontos += ganho;
    if (avaliacao.mordeu) this.chances--;
    this.historico.push({
      nota: avaliacao.nota,
      mordeu: avaliacao.mordeu,
      achadas: achadas.length,
      dia: this.dia,
      posicao: this.posicao,
    });
    return {
      ...avaliacao,
      escolha,
      contato: escolha === "confirmar" ? contato : undefined,
      ganho,
      pistas,
      achadas,
      erradas,
    };
  }

  /* Passa adiante e diz o que vem: "incidente", "mensagem", "dia" ou "fim". */
  avancar(): ProximoPasso {
    if (this.chances <= 0) return "incidente";
    if (!this.ultimaDoDia) {
      this.posicao++;
      this.#comecarMensagem();
      return "mensagem";
    }
    if (this.ultimaDaSemana) return "fim";
    this.#agendarConsequencias();
    this.dia++;
    this.#comecarDia();
    return "dia";
  }

  /* Recomeça o dia perdido com mensagens novas. */
  repetirDia() {
    this.pontos = this.inicioDoDia.pontos;
    this.historico = this.inicioDoDia.historico;
    this.rodada[this.dia] = sortearDiaNovo(this.rodada, this.dia, this.vistos);
    this.#montarSemana();
    this.#comecarDia();
  }

  #montarSemana() {
    this.semana = this.rodada.map((dia) =>
      dia.map((sorteada) => montarMensagem(sorteada, sorteada.causa && this.#origem(sorteada.causa))),
    );
  }

  /* Uma causa pode ser, ela mesma, uma consequência. */
  #origem(causa: Lugar): Origem {
    const sorteada = this.rodada[causa.dia][causa.posicao];
    const { assunto } = montarMensagem(sorteada, sorteada.causa && this.#origem(sorteada.causa));
    return { dia: DIAS[causa.dia].toLowerCase(), assunto };
  }

  /* Só no fim do dia: se o jogador repetir o dia, o que vazou nele não conta. */
  #agendarConsequencias() {
    for (const { mordeu, dia, posicao } of this.decisoesDoDia) {
      const { vazou } = this.mensagemDe({ dia, posicao });
      if (mordeu && vazou) agendarConsequencia(this.rodada, { dia, posicao }, vazou);
    }
    this.#montarSemana();
  }

  #comecarDia() {
    this.posicao = 0;
    this.chances = CHANCES_POR_DIA;
    this.inicioDoDia = { pontos: this.pontos, historico: [...this.historico] };
    this.#comecarMensagem();
  }

  #comecarMensagem() {
    this.marcas = new Set();
    this.trechoAberto = null;
    this.decidida = false;
  }
}
