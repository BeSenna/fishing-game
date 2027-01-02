/* Mensagens legítimas: a resposta certa é confiar.
   Veja o formato das histórias em js/dados/LEIAME.md. */

import { CHEFES, COLEGAS, CONTATOS } from "./pessoas";
import type { MensagemLegitima } from "../tipos";

export const LEGITIMAS: MensagemLegitima[] = [
  {
    id: "aviso-do-rh",
    nivel: 1,
    canal: "E-mail",
    quem: "Célia Prado, RH",
    assunto: "{t.as}",
    de: "Célia Prado [[de|<celia.prado@miguelescote.com.br>]]",
    corpo: ["Oi, {nome}!", "{t.tx} [[prazo|{p}]]", "[[link|{t.bt}]]", "{f}", "Célia"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      prazo: { tipo: "texto", revela: "Prazo folgado, sem ameaça" },
      link: { tipo: "link", revela: "O link leva para https://intranet.miguelescote.com.br/{t.u}" },
    },
    certa: "confiar",
    confiar: "Abrir o link da intranet",
    licao: "Domínio certo, link para a intranet e nenhum pedido estranho. Nem todo e-mail com link é golpe.",
    variacoes: {
      p: ["Combine com sua equipe até o fim do mês.", "Veja com calma, sem pressa.", "Responda nas próximas semanas."],
      f: ["Qualquer dúvida, passe aqui no RH.", "Se preferir, me procure pessoalmente."],
      t: [
        {
          as: "Datas do recesso de Carnaval",
          tx: "O calendário do recesso já está na intranet.",
          bt: "Ver o calendário",
          u: "calendario",
        },
        {
          as: "Curso de planilhas: inscrições abertas",
          tx: "Abrimos uma turma nova do curso de planilhas.",
          bt: "Ver horários",
          u: "cursos",
        },
        {
          as: "Novo guia de benefícios",
          tx: "Publicamos o guia de benefícios atualizado.",
          bt: "Ler o guia",
          u: "beneficios",
        },
        {
          as: "Campanha de doação de agasalhos",
          tx: "Neste ano, a caixa de doações fica na recepção.",
          bt: "Saber mais",
          u: "campanha",
        },
      ],
    },
  },

  {
    id: "aviso-do-banco",
    nivel: 1,
    canal: "E-mail",
    quem: "Banco Malone",
    assunto: "{t.as}",
    de: "Banco Malone [[de|<avisos@bancomalone.com.br>]]",
    corpo: ["Olá, {nome}.", "{t.tx}", "[[como|{h}]] [[sem|{s}]]", "Banco Malone"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é bancomalone.com.br" },
      como: { tipo: "texto", revela: "Orienta você a chegar ao banco por conta própria" },
      sem: { tipo: "texto", revela: "Não há link nem anexo na mensagem" },
    },
    certa: "confiar",
    confiar: "Consultar no aplicativo do banco",
    licao:
      "A mensagem não pede dados e manda você entrar pelo caminho que já conhece. Mesmo se fosse falsa, seguir essa orientação não faria mal.",
    variacoes: {
      h: ["Entre no aplicativo ou digite o endereço do banco no navegador.", "Consulte no aplicativo que você já usa."],
      s: [
        "Por segurança, não enviamos links por e-mail.",
        "Não pedimos senhas nem códigos por mensagem.",
        "Esta mensagem é só um aviso.",
      ],
      t: [
        {
          as: "Seu extrato mensal está disponível",
          tx: "O extrato da conta da Companhia de Papel Miguel Escote já pode ser consultado.",
        },
        { as: "Novo horário de atendimento", tx: "Nosso atendimento por telefone passa a funcionar das 8h às 20h." },
        {
          as: "Comprovante de pagamento disponível",
          tx: "O comprovante do pagamento de ontem já está no seu aplicativo.",
        },
        { as: "Informe de tarifas do ano", tx: "O informe anual de tarifas da conta já pode ser consultado." },
      ],
    },
  },

  {
    id: "colega-projeto",
    nivel: 1,
    canal: "Chat",
    estilo: "balao",
    quem: "{c.nome}, {c.setor}",
    assunto: "Conversa no chat da empresa",
    situacao: "Você e {c.nome} {t.s}.",
    de: "[[de|{c.nome}, chat interno da Miguel Escote]]",
    corpo: ["{o}", "[[ped|{t.pd}]]", "[[pasta|{p}]]"],
    trechos: {
      de: { tipo: "texto", revela: "Conta interna, com o histórico das conversas de vocês" },
      ped: { tipo: "texto", revela: "Continua um trabalho que vocês já combinaram" },
      pasta: { tipo: "texto", revela: "Nenhum link novo e nenhum acesso novo" },
    },
    certa: "confiar",
    confiar: "Atender ao pedido",
    licao: "Pessoa conhecida, canal conhecido e pedido esperado. Quando os três combinam, siga o trabalho.",
    variacoes: {
      c: COLEGAS,
      o: [
        "Oi! Terminei a minha parte.",
        "E aí, tudo certo? Avancei bastante hoje.",
        "Oi, consegui os números que faltavam.",
      ],
      p: ["É a mesma pasta de sempre.", "Está tudo na pasta do projeto.", "Pode salvar no lugar de costume."],
      t: [
        { s: "preparam juntos uma apresentação", pd: "Consegue colocar seus gráficos na pasta do projeto até amanhã?" },
        { s: "estão fechando o inventário", pd: "Pode conferir a contagem do setor B?" },
        { s: "organizam a visita de um cliente", pd: "Consegue revisar o roteiro da visita?" },
      ],
    },
  },

  {
    id: "troca-de-senha",
    nivel: 3,
    canal: "E-mail",
    quem: "Suporte de TI",
    assunto: "{as}",
    situacao: "{s}",
    de: "Suporte de TI [[de|<suporte@miguelescote.com.br>]]",
    corpo: [
      "Oi, {nome}.",
      "[[prazo|{p}]]",
      "[[como|Digite portal.miguelescote.com.br no navegador]] e escolha “Trocar senha”. {n}",
      "[[ram|{r}]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      prazo: { tipo: "texto", revela: "Prazo razoável, já anunciado antes" },
      como: { tipo: "texto", revela: "Endereço interno, que você mesmo digita" },
      ram: { tipo: "texto", revela: "O ramal 2200 é o oficial da TI" },
    },
    certa: "confiar",
    confiar: "Digitar o endereço e trocar a senha",
    licao:
      "O assunto parece golpe, mas os detalhes batem: domínio, aviso prévio, ramal e caminho digitado por você. Julgue os detalhes, não o tema.",
    variacoes: {
      as: ["Troca de senha obrigatória", "Sua senha precisa ser renovada", "Renovação geral de senhas"],
      s: [
        "Ontem a Regina comentou na reunião que a TI pediria uma troca geral de senhas.",
        "Há um aviso sobre a troca de senhas no mural da TI desde a semana passada.",
      ],
      p: [
        "Todas as senhas precisam ser trocadas até o fim da semana que vem.",
        "Você tem dez dias para trocar sua senha.",
      ],
      n: ["Não vamos enviar link nem pedir a senha por mensagem.", "A TI nunca pergunta qual é a sua senha."],
      r: ["Dúvidas? Ramal 2200.", "Se precisar de ajuda, ligue para o ramal 2200."],
    },
  },

  {
    id: "assinatura-esperada",
    nivel: 3,
    canal: "E-mail",
    quem: "Firmapapiro",
    assunto: "Célia Prado enviou um documento para você assinar",
    situacao: "{t.s} A Célia avisou, pessoalmente, que o documento chegaria hoje pelo Firmapapiro.",
    de: "Firmapapiro [[de|<assinaturas@firmapapiro.com.br>]]",
    corpo: ["Olá, {nome}.", "{o} [[doc|{t.d}]].", "[[link|{b}]]", "[[val|O documento fica disponível por {p} dias.]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é firmapapiro.com.br, parceiro da empresa" },
      doc: { tipo: "texto", revela: "É o documento que você está esperando" },
      link: { tipo: "link", revela: "O link leva para https://firmapapiro.com.br/assinar" },
      val: { tipo: "texto", revela: "Prazo folgado" },
    },
    certa: "confiar",
    confiar: "Ler e assinar",
    licao:
      "Você esperava o documento, recebeu o aviso por outro canal, e os endereços conferem. Leia e assine com tranquilidade.",
    variacoes: {
      o: [
        "Célia Prado, da Companhia de Papel Miguel Escote, pediu sua assinatura em:",
        "Há um documento de Célia Prado, da Companhia de Papel Miguel Escote, para você:",
      ],
      b: ["Ler e assinar", "Abrir documento"],
      p: ["15", "30", "10"],
      t: [
        { s: "Você pediu férias ontem.", d: "Termo de férias" },
        { s: "Você aceitou mudar de horário na semana passada.", d: "Acordo de horário" },
        { s: "Você recebeu um notebook novo da empresa.", d: "Termo de entrega de equipamento" },
        { s: "Você se inscreveu no auxílio-creche.", d: "Pedido de auxílio-creche" },
      ],
    },
  },

  {
    id: "aviso-da-ti",
    nivel: 1,
    canal: "E-mail",
    quem: "Suporte de TI",
    assunto: "{t.as}",
    de: "Suporte de TI [[de|<suporte@miguelescote.com.br>]]",
    corpo: ["Oi, {nome}.", "{t.tx} [[q|{q}]]", "[[nada|{n}]]", "[[ram|Dúvidas? Ramal 2200.]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      q: { tipo: "texto", revela: "Aviso com antecedência" },
      nada: { tipo: "texto", revela: "Não pede clique, senha nem instalação" },
      ram: { tipo: "texto", revela: "O ramal 2200 é o oficial da TI" },
    },
    certa: "confiar",
    confiar: "Seguir o aviso",
    licao:
      "Um aviso que não pede nada sensível e traz o ramal certo é só um aviso. Denunciá-lo tiraria a TI de um problema real.",
    variacoes: {
      q: [
        "Será no próximo sábado, das 8h ao meio-dia.",
        "Será no domingo, a partir das 10h.",
        "Será no feriado, durante a manhã.",
      ],
      n: [
        "Você não precisa fazer nada.",
        "Basta salvar seus arquivos antes de sair.",
        "Só deixe o computador ligado na véspera.",
      ],
      t: [
        { as: "Manutenção programada", tx: "Os sistemas ficarão fora do ar para manutenção." },
        { as: "Troca das impressoras", tx: "Vamos trocar as impressoras do andar." },
        { as: "Atualização dos computadores", tx: "Os computadores serão atualizados automaticamente." },
      ],
    },
  },

  {
    id: "convite-de-colega",
    nivel: 1,
    canal: "E-mail",
    quem: "{c.nome}, {c.setor}",
    assunto: "{t.as}",
    de: "{c.nome} [[de|<{c.mail}@miguelescote.com.br>]]",
    corpo: [
      "Oi, {nome}!",
      "[[conv|{t.tx}]]",
      "Vamos nos reunir {l}, na quarta que vem, às {h}.",
      "[[pauta|{t.pa}]]",
      "{c.pri}",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      conv: { tipo: "texto", revela: "Assunto ligado ao seu trabalho" },
      pauta: { tipo: "texto", revela: "Pedido simples, sem link nem dados sensíveis" },
    },
    certa: "confiar",
    confiar: "Confirmar presença",
    licao: "Colega real, endereço certo e uma reunião presencial. Não há nada aqui que um golpista ganharia.",
    variacoes: {
      c: COLEGAS,
      l: ["na sala 3", "na copa", "no auditório"],
      h: ["10h", "14h30", "16h"],
      t: [
        {
          as: "Reunião sobre o estoque",
          tx: "Precisamos rever os pedidos do próximo mês.",
          pa: "Se puder, leve a lista de pagamentos em aberto.",
        },
        {
          as: "Planejamento da feira de papelaria",
          tx: "A feira está chegando, e falta dividir as tarefas.",
          pa: "Pense em duas ideias para o nosso estande.",
        },
        {
          as: "Conversa sobre os prazos",
          tx: "Quero ouvir o financeiro sobre os prazos de entrega.",
          pa: "Não precisa preparar nada.",
        },
      ],
    },
  },

  {
    id: "entrega-esperada",
    nivel: 2,
    canal: "SMS",
    estilo: "balao",
    quem: "Vaivém Cargas",
    assunto: "Mensagem de texto",
    situacao: "A empresa comprou {t} na semana passada, e você acompanha a entrega.",
    de: "[[de|Mesmo número que avisou a entrega do mês passado]]",
    corpo: ["Vaivém Cargas: [[ped|pedido {n}]] {s}.", "[[como|{h}]]", "[[nada|{z}]]"],
    trechos: {
      de: { tipo: "texto", revela: "Número com mensagens anteriores que você já conferiu" },
      ped: { tipo: "texto", revela: "É o número que está na sua nota" },
      como: { tipo: "texto", revela: "Manda você consultar por conta própria" },
      nada: { tipo: "texto", revela: "Não cobra nada" },
    },
    certa: "confiar",
    confiar: "Aguardar a entrega",
    licao:
      "Entrega esperada, número do pedido correto, nenhum link e nenhuma cobrança. Compare com os SMS que pedem “taxa”.",
    variacoes: {
      t: ["uma caixa de envelopes", "cadeiras novas", "cartuchos de impressora"],
      n: ["TP-2291", "TP-3058", "TP-1874"],
      s: ["sai para entrega hoje à tarde", "chega amanhã pela manhã", "está a caminho"],
      h: [
        "Acompanhe digitando vaivemcargas.com.br no navegador.",
        "Para rastrear, entre no nosso site pelo endereço de sempre.",
      ],
      z: ["Não há taxa a pagar.", "Nunca cobramos valores por SMS."],
    },
  },

  {
    id: "acesso-iniciado-por-voce",
    nivel: 2,
    canal: "Notificação",
    quem: "Aplicativo de acesso",
    assunto: "Aprovar entrada na sua conta?",
    situacao: "Você acabou de digitar sua senha {s}.",
    de: "[[de|Aplicativo de acesso da Miguel Escote]]",
    corpo: ["[[qtd|{q}]]", "Local: [[local|{l}]]", "Aparelho: [[ap|{a}]]"],
    trechos: {
      de: { tipo: "texto", revela: "É o aplicativo oficial da empresa" },
      qtd: { tipo: "texto", revela: "Um único pedido, no momento em que você entrou" },
      local: { tipo: "texto", revela: "É onde você está agora" },
      ap: { tipo: "texto", revela: "É o aparelho que você está usando" },
    },
    certa: "confiar",
    confiar: "Aprovar a entrada",
    licao: "Aprove quando você iniciou o pedido e o local e o aparelho batem. Se algum dos três falhar, negue.",
    variacoes: {
      s: ["no sistema de pagamentos", "no e-mail da empresa", "na intranet", "no portal do RH"],
      q: ["Pedido feito há 5 segundos.", "Primeiro pedido de hoje.", "Pedido único, feito agora."],
      l: ["sua cidade, escritório da Miguel Escote", "rede interna da empresa"],
      a: ["seu computador de trabalho", "notebook da empresa, no seu nome"],
    },
  },

  {
    id: "retorno-da-ti",
    nivel: 2,
    canal: "Ligação",
    estilo: "balao",
    quem: "{p}, da TI",
    assunto: "Ligação do ramal 2200",
    situacao: "Hoje cedo você abriu um chamado porque {t.s}.",
    de: "[[de|Ramal 2200]]",
    corpo: ["Oi, {nome}, aqui é {p}, da TI.", "[[cham|{o} {t.c}.]]", "[[faz|{f}]]", "[[sen|{n}]]"],
    trechos: {
      de: { tipo: "texto", revela: "É o ramal oficial da TI" },
      cham: { tipo: "texto", revela: "Fala do chamado que você abriu" },
      faz: { tipo: "texto", revela: "Não pede para você instalar nem aprovar nada" },
      sen: { tipo: "texto", revela: "Respeita o combinado: a TI não pede senha" },
    },
    certa: "confiar",
    confiar: "Combinar o atendimento",
    licao: "Você pediu ajuda, o ramal é o certo e ninguém quer sua senha. É a TI fazendo o trabalho dela.",
    variacoes: {
      p: ["Rafael", "Simone", "Gustavo"],
      o: ["Estou ligando sobre", "Peguei o seu chamado sobre", "É a respeito do seu chamado sobre"],
      f: ["Passo na sua mesa em dez minutos, pode ser?", "Posso ir aí depois do almoço?"],
      n: ["Não precisa me passar senha nenhuma.", "Você mesmo digita a senha quando eu chegar."],
      t: [
        { s: "a impressora travou", c: "a impressora" },
        { s: "o monitor apagou", c: "o monitor" },
        { s: "o teclado parou de funcionar", c: "o teclado" },
      ],
    },
  },

  {
    id: "cartaz-do-rh",
    nivel: 2,
    canal: "Cartaz",
    estilo: "cartaz",
    quem: "Cartaz {l}",
    assunto: "Fixado {l}",
    situacao: "O RH anunciou este cartaz na reunião geral, e a Célia o colou na sua frente.",
    de: "[[de|Assinado por Célia Prado, RH, com ramal]]",
    corpo: ["{t.ti}", "{t.tx} [[vol|{p}]]", "[[qr|QR]]", "[[sem|{n}]]"],
    trechos: {
      de: { tipo: "texto", revela: "Tem responsável e um ramal que você conhece" },
      vol: { tipo: "texto", revela: "Sem prêmio e sem pressa" },
      qr: { tipo: "imagem", revela: "O código leva para https://intranet.miguelescote.com.br/{t.u}" },
      sem: { tipo: "texto", revela: "Não pede nenhum dado" },
    },
    certa: "confiar",
    confiar: "Escanear o código",
    licao:
      "Cartaz anunciado, com responsável, e código que leva à intranet. QR code não é golpe por si só: o que importa é o destino.",
    variacoes: {
      l: ["na copa", "na recepção", "no corredor"],
      p: ["A participação é livre.", "Veja quando puder.", "Vale para todo o ano."],
      n: ["Não é preciso entrar com senha.", "A página é só para leitura."],
      t: [
        { ti: "Cardápio da semana", tx: "Agora o cardápio do refeitório fica na intranet.", u: "cardapio" },
        { ti: "Saídas de emergência", tx: "Conheça as rotas de saída do prédio.", u: "seguranca" },
        { ti: "Coleta seletiva", tx: "Saiba onde descartar cada material.", u: "coleta" },
      ],
    },
  },

  {
    id: "viagem-confirmada",
    nivel: 2,
    canal: "E-mail",
    quem: "Viajumba",
    assunto: "{as} {t.c}",
    situacao: "Sua viagem a trabalho para {t.c} foi marcada ontem com a Viajumba. O código da reserva é {k}.",
    de: "Viajumba [[de|<reservas@viajumba.com.br>]]",
    corpo: [
      "Olá, {nome}.",
      "[[res|Reserva {k}, com destino a {t.c}.]]",
      "{h}",
      "[[link|Ver minha reserva]]",
      "[[pago|{g}]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é viajumba.com.br, parceiro da empresa" },
      res: { tipo: "texto", revela: "Código e destino conferem com a sua reserva" },
      link: { tipo: "link", revela: "O link leva para https://viajumba.com.br/reserva" },
      pago: { tipo: "texto", revela: "Não pede pagamento nem cartão" },
    },
    certa: "confiar",
    confiar: "Ver a reserva",
    licao:
      "O domínio é o oficial, e ninguém pede cartão nem pagamento. Só o destino correto não bastaria, porque dados de reservas também vazam.",
    variacoes: {
      as: ["Passagem confirmada:", "Sua reserva para"],
      k: ["VJ7K2", "VJ3M9", "VJ8T4"],
      h: ["Chegue ao aeroporto com duas horas de antecedência.", "O hotel inclui café da manhã."],
      g: ["A reserva já está paga pela Companhia de Papel Miguel Escote.", "Não há valores pendentes."],
      t: [{ c: "Recife" }, { c: "Curitiba" }, { c: "Belém" }, { c: "Goiânia" }],
    },
  },

  {
    id: "plano-de-saude",
    nivel: 2,
    canal: "E-mail",
    quem: "Bemtevejo, plano de saúde",
    assunto: "{t.as}",
    situacao: "A Bemtevejo é o plano de saúde da empresa.",
    de: "Bemtevejo [[de|<avisos@bemtevejo-saude.com.br>]]",
    corpo: ["Olá, {nome}.", "{t.tx}", "[[como|{h}]]", "[[nada|{n}]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é bemtevejo-saude.com.br, parceiro da empresa" },
      como: { tipo: "texto", revela: "Caminho que você já usa" },
      nada: { tipo: "texto", revela: "Não pede documento, senha nem pagamento" },
    },
    certa: "confiar",
    confiar: "Consultar no aplicativo",
    licao: "Parceiro da lista, domínio certo e nada a informar. Você pode seguir pelo aplicativo sem medo.",
    variacoes: {
      h: ["Consulte no aplicativo que você já usa.", "Abra o aplicativo da Bemtevejo no seu celular."],
      n: [
        "Você não precisa enviar nenhum documento.",
        "Não há custo adicional.",
        "Se já viu, desconsidere este aviso.",
      ],
      t: [
        { as: "Sua carteirinha digital foi renovada", tx: "A carteirinha do novo ano já está disponível." },
        { as: "Novos médicos na rede", tx: "A rede de atendimento da sua região cresceu." },
        { as: "Campanha de vacinação na empresa", tx: "Nossa equipe estará na Miguel Escote no próximo mês." },
        { as: "Telefone de atendimento", tx: "O atendimento agora funciona também aos domingos." },
      ],
    },
  },

  {
    id: "pesquisa-de-clima",
    nivel: 3,
    canal: "E-mail",
    quem: "Célia Prado, RH",
    assunto: "{as}",
    situacao: "{s}",
    de: "Célia Prado [[de|<celia.prado@miguelescote.com.br>]]",
    corpo: ["Oi, {nome}!", "{o} [[anon|{a}]]", "[[link|Responder à pesquisa]]", "[[prazo|{p}]]", "Célia"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      anon: { tipo: "texto", revela: "Não pede nome, senha nem dados" },
      link: { tipo: "link", revela: "O link leva para https://intranet.miguelescote.com.br/pesquisa" },
      prazo: { tipo: "texto", revela: "Prazo folgado e sem prêmio" },
    },
    certa: "confiar",
    confiar: "Responder à pesquisa",
    licao:
      "Golpes também usam pesquisas como tema, mas aqui o destino é a intranet, e ninguém oferece prêmio nem pede senha.",
    variacoes: {
      as: ["Pesquisa de clima", "Queremos ouvir você", "Como está o seu dia a dia aqui?"],
      s: ["A Célia falou desta pesquisa na reunião geral.", "Há um aviso sobre a pesquisa no mural do RH."],
      o: ["A pesquisa anual de clima está no ar.", "Abrimos a pesquisa sobre o ambiente de trabalho."],
      a: ["As respostas são anônimas.", "Não pedimos seu nome nem sua matrícula."],
      p: ["Fica aberta por três semanas.", "Responda até o fim do mês, se quiser."],
    },
  },

  {
    id: "fatura-de-rotina",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.emp}",
    assunto: "{as}",
    situacao: "Todo mês chega uma fatura d{c.art} {c.emp}. Você tem o contrato aberto na tela.",
    de: "{c.nome} [[de|<{c.mail}@{c.dom}>]]",
    corpo: ["Oi, {nome}.", "[[val|{o} R$ {x}, como no contrato.]]", "[[conta|{k}]]", "[[venc|{p}]]", "Abraço, {c.pri}"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {c.dom}, o oficial" },
      val: { tipo: "texto", revela: "O valor é igual ao do contrato" },
      conta: { tipo: "texto", revela: "É a mesma conta dos meses anteriores" },
      venc: { tipo: "texto", revela: "É o prazo normal do contrato" },
    },
    certa: "confiar",
    confiar: "Seguir com o pagamento normal",
    licao:
      "Domínio, valor, conta e prazo são os de sempre. O alerta acende quando um deles muda, principalmente a conta.",
    variacoes: {
      c: CONTATOS,
      as: ["Fatura do mês", "Cobrança mensal"],
      o: ["A fatura deste mês ficou em", "Fechamos o mês em"],
      x: ["12.640", "8.975", "21.300"],
      k: ["O pagamento é na conta de sempre, já cadastrada.", "Nada mudou nos dados bancários."],
      p: ["O vencimento é em 20 dias.", "Pode pagar no prazo normal do contrato."],
    },
  },

  {
    id: "documentos-no-portal",
    nivel: 2,
    canal: "E-mail",
    quem: "Célia Prado, RH",
    assunto: "{t.as}",
    de: "Célia Prado [[de|<celia.prado@miguelescote.com.br>]]",
    corpo: ["Oi, {nome}.", "{t.tx}", "[[como|{h}]]", "[[duv|{d}]]", "Célia"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      como: { tipo: "texto", revela: "Caminho interno, sem link na mensagem" },
      duv: { tipo: "texto", revela: "Oferece conversar pessoalmente" },
    },
    certa: "confiar",
    confiar: "Consultar no portal",
    licao:
      "O tema é dinheiro, mas a mensagem não pede senha e manda você ao portal de sempre. É assim que o RH de verdade avisa.",
    variacoes: {
      h: [
        "Entre no portal do RH pelo endereço de sempre.",
        "Digite portal.miguelescote.com.br no navegador.",
        "Consulte no portal, na área “Meus documentos”.",
      ],
      d: ["Se algo não bater, venha falar comigo.", "Estou na sala do RH a tarde toda."],
      t: [
        { as: "Holerite disponível", tx: "O holerite deste mês já está no portal." },
        { as: "Informe de rendimentos", tx: "O informe de rendimentos do ano já pode ser consultado." },
        { as: "Saldo de férias atualizado", tx: "Atualizamos o saldo de férias de toda a equipe." },
        { as: "Comprovante do vale-transporte", tx: "O comprovante do vale-transporte foi publicado." },
      ],
    },
  },

  {
    id: "relatorio-de-rotina",
    nivel: 2,
    canal: "E-mail",
    quem: "{c.nome}, {c.cargo}",
    assunto: "{t.as}",
    situacao: "Você prepara este material para a diretoria todos os meses.",
    de: "{c.nome} [[de|<{c.mail}@miguelescote.com.br>]]",
    corpo: ["Oi, {nome}.", "[[ped|{t.tx}]]", "[[onde|{o}]]", "{p}", "{c.pri}"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é miguelescote.com.br" },
      ped: { tipo: "texto", revela: "É a tarefa que você já faz todo mês" },
      onde: { tipo: "texto", revela: "Usa a pasta interna de sempre" },
    },
    certa: "confiar",
    confiar: "Preparar o material",
    licao:
      "Pedido da chefia não é sempre golpe. Este é rotineiro, fica dentro da empresa e não envolve pagamento nem segredo.",
    variacoes: {
      c: CHEFES,
      o: ["Salve na pasta da diretoria, como sempre.", "Pode deixar na mesma pasta do mês passado."],
      p: ["Sem pressa, pode ser na semana que vem.", "Agradeço a ajuda de sempre."],
      t: [
        { as: "Relatório mensal", tx: "Quando puder, feche o relatório de despesas do mês." },
        { as: "Resumo das contas a pagar", tx: "Preciso do resumo das contas a pagar, no formato de sempre." },
        { as: "Números para a reunião mensal", tx: "Pode atualizar os números da nossa reunião mensal?" },
      ],
    },
  },
];
