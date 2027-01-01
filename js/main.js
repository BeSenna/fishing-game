/* Ponto de entrada: liga os eventos da página às regras e às telas. */

import { gravar, ler } from "./armazenamento.js";
import { idValido } from "./mensagens.js";
import { Partida } from "./partida.js";
import { mostrarCapa, mostrarErroDoNome } from "./telas/capa.js";
import { mostrarIncidente } from "./telas/incidente.js";
import { desenharLinhas } from "./telas/linhas.js";
import { atualizarLupa, mostrarMensagem } from "./telas/mensagem.js";
import { mostrarRelatorio, textoDoResultado } from "./telas/relatorio.js";
import { mostrarResultado } from "./telas/resultado.js";
import { focar, tela } from "./telas/tela.js";
import { escapar } from "./util.js";

let partida = null;

const mensagensVistas = () => (ler().vistos ?? []).filter(idValido);

function abrirDia() {
  gravar({ jogo: partida.resumoParaSalvar, vistos: partida.vistos });
  mostrarMensagem(partida);
}

function encerrar() {
  const recordeAnterior = ler().recordePct ?? 0;
  const porcentagem = Math.round((partida.pontos / partida.pontuacaoMaxima) * 100);
  gravar({ jogo: null, recordePct: Math.max(porcentagem, recordeAnterior) });
  mostrarRelatorio(partida, { porcentagem, recordeAnterior });
}

/* Cada botão com data-acao="x" chama ACOES.x. */
const ACOES = {
  novo() {
    partida = new Partida({ nome: ler().nome ?? partida?.nome, vistos: mensagensVistas() });
    abrirDia();
  },
  continuar() {
    const { jogo, nome } = ler();
    partida = new Partida({ ...jogo, nome, vistos: mensagensVistas() });
    abrirDia();
  },
  repetir() {
    partida.repetirDia();
    abrirDia();
  },
  avancar() {
    const proximasTelas = {
      mensagem: () => mostrarMensagem(partida),
      dia: abrirDia,
      incidente: () => mostrarIncidente(partida),
      fim: encerrar,
    };
    proximasTelas[partida.avancar()]();
  },
  marcar() {
    partida.alternarMarca();
    atualizarLupa(partida);
    focar('[data-acao="marcar"]');
  },
  fechar() {
    partida.examinar(null);
    atualizarLupa(partida);
  },
  async copiar(botao) {
    const texto = textoDoResultado(partida);
    try {
      await navigator.clipboard.writeText(texto);
      botao.textContent = "Resultado copiado";
    } catch {
      botao.outerHTML = `<span>${escapar(texto)}</span>`;
    }
  },
};

tela.addEventListener("click", ({ target }) => {
  const botao = target.closest("[data-acao]");
  const decisao = target.closest("[data-decisao]");
  const trecho = target.closest(".trecho");

  if (botao) {
    ACOES[botao.dataset.acao](botao);
  } else if (decisao) {
    mostrarResultado(partida, partida.decidir(decisao.dataset.decisao));
  } else if (trecho && !partida.decidida) {
    partida.examinar(trecho.dataset.id);
    atualizarLupa(partida);
  }
});

tela.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nome = new FormData(evento.target).get("nome").trim().replace(/\s+/g, " ");
  if (!nome) return mostrarErroDoNome();
  gravar({ nome });
  partida = { nome }; // garante o nome mesmo sem armazenamento
  ACOES[evento.submitter?.value ?? "novo"]();
});

/* Trechos não são botões de verdade, porque precisam quebrar de linha com o texto. */
tela.addEventListener("keydown", (evento) => {
  const ativou = evento.key === "Enter" || evento.key === " ";
  if (ativou && evento.target.matches('.trecho[role="button"]')) {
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
