/* Os formatos de dados do jogo. */

/* ---------- Conteúdo ---------- */

export type Resposta = "denunciar" | "confirmar" | "confiar";

export type Canal = "E-mail" | "SMS" | "Chat" | "Notificação" | "Ligação" | "Cartaz" | "Página da web";

/* O que o golpe explora em quem lê. */
export type Gatilho = "pressa" | "medo" | "autoridade" | "curiosidade" | "ganho" | "confianca";

/* O que o golpista consegue quando o jogador cai. Volta dias depois, em outro golpe. */
export type Vazamento = "senha" | "cartao" | "dados" | "computador" | "dinheiro";

/* Como o jogador confirma: pelo contato que já tinha ou pelo que veio na mensagem. */
export type Contato = "agenda" | "mensagem";

interface Ligacao {
  /* O contato certo, que o jogador já tinha. */
  agenda: string;
  /* O que a pessoa de verdade responde. */
  atende: string;
}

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
  gatilho: Gatilho;
  vazou: Vazamento;
  /* "golpista" é o que responde quem está do outro lado da mensagem. */
  ligacao: Ligacao & { golpista: string };
  golpe: string;
  /* O que acontece se o jogador confiar. */
  caiu: string;
  /* Só nas consequências: liga este golpe ao que deu certo antes. */
  volta?: string;
}

interface ModeloLegitimo extends MensagemBase {
  certa: "confiar";
  trechos: Record<string, TrechoSemPista>;
  ligacao: Ligacao;
  gatilho?: never;
  vazou?: never;
  golpe?: never;
  caiu?: never;
  volta?: never;
}

type Modelo = ModeloDeGolpe<"denunciar"> | ModeloDeGolpe<"confirmar"> | ModeloLegitimo;

export type Valor = string | Record<string, string>;

interface ComVariacoes {
  variacoes: Record<string, Valor[]>;
}

export type Golpe = ModeloDeGolpe<"denunciar"> & ComVariacoes;
export type PedidoArriscado = ModeloDeGolpe<"confirmar"> & ComVariacoes;
export type Consequencia = Golpe & { volta: string };
export type MensagemLegitima = ModeloLegitimo & ComVariacoes;
export type Historia = Golpe | PedidoArriscado | MensagemLegitima;

/* ---------- Partida ---------- */

/* Uma história com as variações já preenchidas. */
export type Mensagem = Modelo & { hora: string };

export interface Lugar {
  dia: number;
  posicao: number;
}

export interface MensagemSorteada {
  id: string;
  hora: string;
  /* Nas consequências, onde está o golpe que as causou. */
  causa?: Lugar;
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
  /* Só quando a escolha é confirmar. */
  contato?: Contato;
  ganho: number;
  /* Ids dos trechos. */
  pistas: string[];
  achadas: string[];
  erradas: string[];
}

export interface Decisao extends Lugar {
  nota: Nota;
  mordeu: boolean;
  /* Quantas pistas o jogador marcou. */
  achadas: number;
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
  /* O ponto fraco da última partida; nulo se não apareceu nenhum. */
  pontoFraco?: Gatilho | null;
  vistos?: string[];
  jogo?: JogoSalvo | null;
}
