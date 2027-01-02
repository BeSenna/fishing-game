/* Ponto de entrada: liga os eventos da página às regras e às telas. */

import "./estilos/base.css";
import "./estilos/capa.css";
import "./estilos/jogo.css";
import "./estilos/folha.css";
import { gravar, ler } from "./armazenamento";
import { evitarCopiaAntiga } from "./copia-antiga";
import { Partida } from "./partida";
import { calcularPerfil, pontoFraco } from "./perfil";
import { mostrarCapa, mostrarErroDoNome } from "./telas/capa";
import { mostrarContatos, mostrarOpcoes } from "./telas/decisao";
import { mostrarIncidente } from "./telas/incidente";
import { desenharLinhas } from "./telas/linhas";
import { atualizarLupa, mostrarMensagem } from "./telas/mensagem";
import { mostrarRelatorio, textoDoResultado } from "./telas/relatorio";
import { mostrarResultado } from "./telas/resultado";
import { focar, tela } from "./telas/tela";
import type { Contato, ProximoPasso, Resposta } from "./tipos";
import { escapar } from "./util";

let partida: Partida | null = null;

const mensagensVistas = () => ler().vistos ?? [];

function abrirDia(atual: Partida) {
  partida = atual;
  gravar({ jogo: atual.resumoParaSalvar, vistos: atual.vistos });
  mostrarMensagem(atual);
}

const comecar = (nome: string) => abrirDia(new Partida({ nome, vistos: mensagensVistas() }));

/* Quem voltou ao início pelo cabeçalho retoma da mesma mensagem; quem reabriu o jogo, do começo do dia. */
function continuar(nome: string) {
  if (partida) {
    partida.nome = nome;
    return PROXIMA_TELA[partida.decidida ? partida.avancar() : "mensagem"](partida);
  }
  const { jogo } = ler();
  if (!jogo) return comecar(nome);
  abrirDia(new Partida({ ...jogo, nome, vistos: mensagensVistas() }));
}

function encerrar(atual: Partida) {
  const { recordePct: recordeAnterior = 0, pontoFraco: pontoFracoAnterior } = ler();
  const perfil = calcularPerfil(atual);
  const porcentagem = Math.round((atual.pontos / atual.pontuacaoMaxima) * 100);
  gravar({ jogo: null, recordePct: Math.max(porcentagem, recordeAnterior), pontoFraco: pontoFraco(perfil) });
  mostrarRelatorio(atual, { porcentagem, recordeAnterior, perfil, pontoFracoAnterior });
}

const PROXIMA_TELA: Record<ProximoPasso, (atual: Partida) => void> = {
  mensagem: mostrarMensagem,
  dia: abrirDia,
  incidente: mostrarIncidente,
  fim: encerrar,
};

/* Cada botão com data-acao="x" chama ACOES.x. */
const ACOES: Record<string, (atual: Partida, botao: HTMLElement) => void | Promise<void>> = {
  inicio: (atual) => mostrarCapa(ler(), atual.dia),
  novo: (atual) => comecar(atual.nome),
  avancar: (atual) => PROXIMA_TELA[atual.avancar()](atual),
  repetir(atual) {
    atual.repetirDia();
    abrirDia(atual);
  },
  confirmar(atual) {
    atual.examinar(null);
    atualizarLupa(atual);
    mostrarContatos(atual);
  },
  voltar: mostrarOpcoes,
  marcar(atual) {
    atual.alternarMarca();
    atualizarLupa(atual);
    focar('[data-acao="marcar"]');
  },
  fechar(atual) {
    atual.examinar(null);
    atualizarLupa(atual);
  },
  async copiar(atual, botao) {
    const texto = textoDoResultado(atual);
    try {
      await navigator.clipboard.writeText(texto);
      botao.textContent = "Resultado copiado";
    } catch {
      botao.outerHTML = `<span>${escapar(texto)}</span>`;
    }
  },
};

/* "detail" conta os cliques seguidos. O segundo de um clique duplo é ignorado: a tela já mudou,
   e ele cairia em um botão que o jogador nem viu. */
tela.addEventListener("click", ({ target, detail }) => {
  if (!partida || detail > 1 || !(target instanceof Element)) return;
  const botao = target.closest<HTMLElement>("[data-acao]");
  const decisao = target.closest<HTMLElement>("[data-decisao]");
  const contato = target.closest<HTMLElement>("[data-contato]");
  const trecho = target.closest<HTMLElement>(".trecho");

  if (botao) {
    void ACOES[botao.dataset.acao ?? ""]?.(partida, botao);
  } else if (decisao) {
    mostrarResultado(partida, partida.decidir(decisao.dataset.decisao as Resposta));
  } else if (contato) {
    mostrarResultado(partida, partida.decidir("confirmar", contato.dataset.contato as Contato));
  } else if (trecho && !partida.decidida) {
    partida.examinar(trecho.dataset.id ?? null);
    atualizarLupa(partida);
  }
});

tela.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!(evento.target instanceof HTMLFormElement)) return;
  const nome = String(new FormData(evento.target).get("nome") ?? "")
    .trim()
    .replace(/\s+/g, " ");
  if (!nome) return mostrarErroDoNome();

  gravar({ nome });
  const querContinuar = evento.submitter instanceof HTMLButtonElement && evento.submitter.value === "continuar";
  if (querContinuar) continuar(nome);
  else comecar(nome);
});

/* Trechos não são botões de verdade, porque precisam quebrar de linha com o texto. */
tela.addEventListener("keydown", (evento) => {
  const ativou = evento.key === "Enter" || evento.key === " ";
  if (ativou && evento.target instanceof HTMLElement && evento.target.matches('.trecho[role="button"]')) {
    evento.preventDefault();
    evento.target.click();
  }
});

/* No celular, rolar a página muda só a altura; redesenha apenas se a largura mudar. */
let largura = innerWidth;
addEventListener("resize", () => {
  if (innerWidth === largura) return;
  largura = innerWidth;
  if (partida?.decidida) desenharLinhas();
});

mostrarCapa(ler());
evitarCopiaAntiga();
