/* Os formatos de dados do jogo. */

/* ---------- Conteúdo ---------- */

export type Resposta = "denunciar" | "confirmar" | "confiar";

export type Canal = "E-mail" | "SMS" | "Chat" | "Notificação" | "Ligação" | "Cartaz" | "Página da web";

interface TrechoBase {
  tipo: "link" | "anexo" | "imagem" | "texto";
  /* O que aparece ao examinar. */
  revela: string;
}

/* Com pista, o trecho é suspeito, e o texto explica por quê. */
export type Trecho = TrechoBase & { pista?: string };
type TrechoSemPista = TrechoBase & { pista?: never };

interface MensagemBase {
  id: string;
  /* Dificuldade: as mais altas tendem a cair no fim da semana. */
  nivel: 1 | 2 | 3;
  canal: Canal;
  estilo?: "balao" | "cartaz";
  quem: string;
  assunto: string;
  /* O que o jogador já sabe antes de ler. */
  situacao?: string;
  de: string;
  corpo: string[];
  /* O que significa confiar nesta mensagem. Aparece no botão. */
  confiar: string;
  licao: string;
}

interface ModeloDeGolpe<Certa extends Resposta> extends MensagemBase {
  certa: Certa;
  trechos: Record<string, Trecho>;
  golpe: string;
  /* O que acontece se o jogador confiar. */
  caiu: string;
}

interface ModeloLegitimo extends MensagemBase {
  certa: "confiar";
  trechos: Record<string, TrechoSemPista>;
  golpe?: never;
  caiu?: never;
}

type Modelo = ModeloDeGolpe<"denunciar"> | ModeloDeGolpe<"confirmar"> | ModeloLegitimo;

export type Valor = string | Record<string, string>;

interface ComVariacoes {
  variacoes: Record<string, Valor[]>;
}

export type Golpe = ModeloDeGolpe<"denunciar"> & ComVariacoes;
export type PedidoArriscado = ModeloDeGolpe<"confirmar"> & ComVariacoes;
export type MensagemLegitima = ModeloLegitimo & ComVariacoes;
export type Historia = Golpe | PedidoArriscado | MensagemLegitima;

/* ---------- Partida ---------- */

/* Uma história com as variações já preenchidas. */
export type Mensagem = Modelo & { hora: string };

export interface MensagemSorteada {
  id: string;
  hora: string;
}

export type Semana = MensagemSorteada[][];

export type Nota = "bom" | "meio" | "ruim";

export interface Avaliacao {
  nota: Nota;
  base: number;
  mordeu: boolean;
}

export interface Resultado extends Avaliacao {
  escolha: Resposta;
  ganho: number;
  /* Ids dos trechos. */
  pistas: string[];
  achadas: string[];
  erradas: string[];
}

export interface Decisao {
  nota: Nota;
  mordeu: boolean;
  dia: number;
  posicao: number;
}

export type ProximoPasso = "mensagem" | "dia" | "incidente" | "fim";

/* ---------- Dados guardados no navegador ---------- */

export interface JogoSalvo {
  rodada: Semana;
  dia: number;
  pontos: number;
  historico: Decisao[];
}

export interface DadosSalvos {
  nome?: string;
  recordePct?: number;
  vistos?: string[];
  jogo?: JogoSalvo | null;
}
