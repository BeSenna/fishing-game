/* Golpes: a resposta certa é denunciar.
   Veja o formato das histórias em js/dados/LEIAME.md. */

import { CHEFES, COLEGAS, DISFARCES, PARECIDOS } from "./pessoas";
import type { Golpe } from "../tipos";

export const GOLPES: Golpe[] = [
  {
    id: "suporte-ti-falso",
    nivel: 1,
    canal: "E-mail",
    quem: "Suporte de TI",
    assunto: "{t.as}",
    de: "Suporte de TI [[de|<suporte@{d.d}>]]",
    corpo: ["[[oi|{oi}]]", "{t.tx} [[prazo|{p}]]", "[[link|{t.bt}]]", "[[ass|Equipe de Suporte]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d.d}",
        pista:
          "O final do domínio não é miguelescote.com.br. Ter o nome da empresa no meio não torna o e-mail interno.",
      },
      oi: {
        tipo: "texto",
        revela: "A mensagem não usa o seu nome",
        pista: "Saudação genérica. O golpista dispara o mesmo texto para milhares de pessoas.",
      },
      prazo: {
        tipo: "texto",
        revela: "Ameaça com prazo curto",
        pista: "Pressa e medo servem para você clicar antes de pensar.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para http://{d.d}/entrar",
        pista: "O link abre uma página de senha fora dos sistemas da empresa.",
      },
      ass: { tipo: "texto", revela: "Assinatura sem nome de pessoa" },
    },
    certa: "denunciar",
    confiar: "Clicar e resolver agora",
    golpe: "Falso suporte de TI",
    caiu: "Você digitou sua senha em uma página falsa. Vinte minutos depois, sua conta já enviava o mesmo golpe para os colegas.",
    licao:
      "Quem manda em um endereço é o final do domínio, a parte colada no “.com” ou “.com.br” antes da primeira barra. O que vem antes dela pode ser qualquer nome.",
    variacoes: {
      d: DISFARCES,
      oi: ["Prezado usuário,", "Caro colaborador,", "Olá, titular da conta,"],
      p: [
        "Todas as mensagens serão apagadas em 2 horas.",
        "O acesso será cortado ainda hoje.",
        "Sem resposta, a conta será excluída em 60 minutos.",
      ],
      t: [
        {
          as: "Sua caixa de e-mail será bloqueada hoje",
          tx: "Sua caixa de entrada atingiu 98% do limite.",
          bt: "Liberar mais espaço",
        },
        {
          as: "Sua senha expirou",
          tx: "Sua senha venceu e precisa ser mantida ou trocada.",
          bt: "Manter minha senha atual",
        },
        {
          as: "7 mensagens retidas no servidor",
          tx: "Há mensagens importantes presas por falta de validação.",
          bt: "Recuperar mensagens",
        },
        {
          as: "Atividade incomum na sua conta",
          tx: "Detectamos um acesso suspeito ao seu e-mail.",
          bt: "Confirmar que sou eu",
        },
      ],
    },
  },

  {
    id: "sms-taxa-entrega",
    nivel: 1,
    canal: "SMS",
    estilo: "balao",
    quem: "Número desconhecido",
    assunto: "Mensagem de texto",
    situacao: "Você não está esperando nenhuma encomenda no seu nome.",
    de: "[[de|Número desconhecido, final {f}]]",
    corpo: [
      "Vaivém Cargas: sua encomenda está [[ret|{m}]].",
      "Pague a [[taxa|taxa de R$ {x}]] ainda hoje para liberar: [[link|{d}]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Celular comum, fora dos seus contatos",
        pista: "A transportadora não avisaria por um celular desconhecido.",
      },
      ret: {
        tipo: "texto",
        revela: "Fala de uma entrega que você não espera",
        pista: "Você não aguarda encomenda. A mensagem conta com a sua curiosidade.",
      },
      taxa: {
        tipo: "texto",
        revela: "Cobrança pequena, com prazo para hoje",
        pista: "O valor baixo é a isca. O que o golpista quer são os dados do cartão.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}",
        pista: "O endereço oficial é vaivemcargas.com.br. Este é outro site.",
      },
    },
    certa: "denunciar",
    confiar: "Pagar os R$ {x}",
    golpe: "Taxa falsa por SMS",
    caiu: "A taxa era de R$ {x}. Com os dados do cartão corporativo, fizeram R$ 6.200 em compras.",
    licao: "Recebeu cobrança por SMS? Abra o site ou o aplicativo oficial por conta própria e consulte lá.",
    variacoes: {
      f: ["0417", "8823", "1190", "5561"],
      m: [
        "retida no centro de distribuição",
        "com endereço incompleto",
        "aguardando liberação",
        "taxada pela fiscalização",
      ],
      x: ["3,90", "7,45", "2,99", "11,20"],
      d: [
        "vaivem-entrega.top/pagar",
        "vaivemcargas.rastreio-br.click",
        "entrega-vaivem.info/taxa",
        "vaivem.libera-pacote-br.shop",
      ],
    },
  },

  {
    id: "anexo-disfarcado",
    nivel: 1,
    canal: "E-mail",
    quem: "{r.q}",
    assunto: "{r.as}",
    situacao: "Você cuida das notas de fornecedores e não reconhece este.",
    de: "{r.q} [[de|<{r.m}@{d}>]]",
    corpo: [
      "Bom dia,",
      "Consta em aberto o título {num}. [[prot|{p}]]",
      "Segue o documento para pagamento:",
      "[[anexo|{r.arq}_{num}.pdf]]",
      "[[forn|Departamento Financeiro]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d}",
        pista: "Domínio genérico, que não diz qual empresa está cobrando.",
      },
      prot: {
        tipo: "texto",
        revela: "Ameaça com prazo de horas",
        pista: "Ameaça jurídica com prazo curtíssimo é pressão para você abrir o anexo.",
      },
      anexo: {
        tipo: "anexo",
        revela: "Nome completo do arquivo: {r.arq}_{num}.pdf{e}",
        pista: "O arquivo termina em {e}, não em .pdf. O “.pdf” do meio é só disfarce.",
      },
      forn: {
        tipo: "texto",
        revela: "Nenhuma empresa, CNPJ ou telefone",
        pista: "Cobrança de verdade diz quem está cobrando.",
      },
    },
    certa: "denunciar",
    confiar: "Abrir o documento",
    golpe: "Anexo disfarçado",
    caiu: "O “PDF” não era um PDF. Ao abrir, você entregou ao golpista o acesso ao seu computador.",
    licao: "O que vale é o fim do nome do arquivo. Desconfie de extensão dupla, .html, .exe, .iso e .zip inesperados.",
    variacoes: {
      r: [
        { q: "Setor de Cobrança", m: "cobranca", as: "Nota fiscal em atraso: evite o protesto", arq: "NF" },
        { q: "Contas a Receber", m: "financeiro", as: "Segunda via de boleto vencido", arq: "Boleto" },
        { q: "Cartório Digital", m: "avisos", as: "Intimação de protesto", arq: "Protesto" },
      ],
      d: ["notas-envio.net", "cobranca-online.info", "doc-fiscal.click", "avisos-titulos.com"],
      num: ["48213", "90177", "35502", "71846"],
      e: [".html", ".exe", ".iso"],
      p: [
        "O título será protestado ainda hoje.",
        "O nome da empresa será negativado às 18h.",
        "Sem pagamento, a cobrança vira processo amanhã.",
      ],
    },
  },

  {
    id: "dominio-parecido",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.nome}, {c.cargo}",
    assunto: "{t.as}",
    de: "{c.nome} [[de|<{c.mail}@{d.d}>]]",
    corpo: ["{nome}, tudo bem?", "{t.tx} [[rev|{t.pd}]]", "[[link|{t.arq}]]", "[[ass|{c.nome}, {c.cargo}]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d.d}", pista: "{d.ex}" },
      rev: { tipo: "texto", revela: "Pedido comum na sua rotina" },
      link: {
        tipo: "link",
        revela: "O link leva para https://docs.{d.d}/entrar",
        pista: "O arquivo não está nos sistemas da empresa, e o endereço termina em “entrar”: é uma tela de senha.",
      },
      ass: { tipo: "texto", revela: "Nome e cargo corretos, mas qualquer pessoa pode copiá-los" },
    },
    certa: "denunciar",
    confiar: "Abrir o arquivo",
    golpe: "Domínio parecido",
    caiu: "Não havia arquivo nenhum. O golpista ficou com sua senha e passou a ler as conversas da diretoria.",
    licao:
      "Nome, cargo e assinatura são fáceis de copiar. Confira o endereço letra por letra, principalmente quando a mensagem parece normal.",
    variacoes: {
      c: CHEFES,
      d: PARECIDOS,
      t: [
        {
          as: "Orçamento: preciso da sua revisão",
          tx: "Subi a planilha do orçamento.",
          pd: "Dê uma olhada na aba de custos e me diga o que achou.",
          arq: "Orçamento anual.xlsx",
        },
        {
          as: "Contrato para conferir",
          tx: "Recebi a minuta do contrato novo.",
          pd: "Confira os valores da cláusula 4, por favor.",
          arq: "Minuta do contrato.docx",
        },
        {
          as: "Apresentação do conselho",
          tx: "Atualizei os números da apresentação.",
          pd: "Veja se os gráficos batem com os seus.",
          arq: "Conselho - versão final.pptx",
        },
        {
          as: "Metas do trimestre",
          tx: "Fechei a proposta de metas.",
          pd: "Preciso da sua opinião antes de divulgar.",
          arq: "Metas do trimestre.xlsx",
        },
      ],
    },
  },

  {
    id: "chefe-numero-novo",
    nivel: 2,
    canal: "Chat",
    estilo: "balao",
    quem: "“{c.pri}”, número novo",
    assunto: "Conversa no celular",
    de: "[[de|Número fora dos contatos, com a foto de {c.nome}]]",
    corpo: [
      "Oi {nome}, aqui é {c.a} {c.pri}. {n}",
      "Preciso de um favor: [[pix|faz um Pix de R$ {x} {p}]], eu acerto com você depois.",
      "[[reu|{r}]]",
      "[[urg|Tem que ser nos próximos {t} minutos.]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Número que você nunca viu; a foto está em um perfil público",
        pista: "Foto e nome qualquer um copia. Um número novo pede confirmação no número antigo.",
      },
      pix: {
        tipo: "texto",
        revela: "Pagamento fora do processo, com o seu dinheiro",
        pista: "A empresa não paga despesas pela conta pessoal de um funcionário.",
      },
      reu: {
        tipo: "texto",
        revela: "Impede você de ouvir a voz da pessoa",
        pista: "A desculpa bloqueia justamente a checagem que derrubaria o golpe.",
      },
      urg: {
        tipo: "texto",
        revela: "Prazo de {t} minutos",
        pista: "A urgência existe para você não falar com ninguém antes.",
      },
    },
    certa: "denunciar",
    confiar: "Fazer o Pix",
    golpe: "Falso chefe com número novo",
    caiu: "{c.A} {c.pri} de verdade não sabia de Pix nenhum. O dinheiro foi repassado para outras contas em minutos.",
    licao:
      "Se já fez um Pix desses, avise seu banco na hora e peça a devolução pelo MED, o mecanismo do Pix para casos de golpe.",
    variacoes: {
      c: CHEFES,
      n: [
        "Troquei de número, salva este aí.",
        "Meu celular quebrou, estou usando este.",
        "Salva este número, o outro vai ficar só para a família.",
      ],
      x: ["4.800", "2.350", "1.990", "6.700"],
      p: ["para um fornecedor", "para liberar uma entrega", "para o técnico que está aqui"],
      r: [
        "Estou em reunião, não consigo atender ligação.",
        "O áudio deste aparelho não funciona.",
        "Não dá para falar agora, só por mensagem.",
      ],
      t: ["10", "15", "20"],
    },
  },

  {
    id: "aprovacao-por-cansaco",
    nivel: 2,
    canal: "Notificação",
    quem: "Aplicativo de acesso",
    assunto: "Aprovar entrada na sua conta?",
    situacao: "{s}",
    de: "[[de|Aplicativo de acesso da Miguel Escote]]",
    corpo: ["[[qtd|Este é o {q}º pedido em {m} minutos.]]", "Local: [[local|{l}]]", "Aparelho: {ap}"],
    trechos: {
      de: { tipo: "texto", revela: "O aplicativo é verdadeiro. A pergunta é quem fez o pedido" },
      qtd: {
        tipo: "texto",
        revela: "Vários pedidos seguidos",
        pista: "O golpista insiste para você aprovar por cansaço.",
      },
      local: {
        tipo: "texto",
        revela: "Não é onde você está",
        pista: "Alguém está tentando entrar, e não é você. Isso indica que já tem a sua senha.",
      },
    },
    certa: "denunciar",
    confiar: "Aprovar para parar de tocar",
    golpe: "Aprovação por cansaço",
    caiu: "As notificações pararam porque o golpista entrou. Sua aprovação era a última barreira.",
    licao:
      "Pedido que você não iniciou se nega sempre. Depois, avise a TI e troque a senha, porque ela provavelmente vazou.",
    variacoes: {
      s: [
        "Você está no ônibus, a caminho do trabalho, e não tentou entrar em nada.",
        "Você está almoçando, longe do computador.",
        "Você está em uma reunião, com o computador fechado.",
      ],
      q: ["6", "4", "9"],
      m: ["4", "3", "7"],
      l: ["cidade onde você nunca esteve", "outro estado", "outro país", "local não identificado"],
      ap: ["computador desconhecido", "celular desconhecido", "navegador nunca usado antes"],
    },
  },

  {
    id: "codigo-por-telefone",
    nivel: 2,
    canal: "Ligação",
    estilo: "balao",
    quem: "“{p}, da TI”",
    assunto: "Ligação de número externo",
    de: "[[de|Número externo, não é o ramal 2200]]",
    corpo: [
      "{nome}? Aqui é {p}, da TI. [[inv|{i}]]",
      "[[dados|{k}]]",
      "Mandei um código de seis números para o seu celular. [[cod|{c}]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "A chamada vem de fora da empresa",
        pista: "A TI ligaria do ramal. Na dúvida, desligue e ligue você para o 2200.",
      },
      inv: {
        tipo: "texto",
        revela: "Notícia alarmante para abrir a conversa",
        pista: "O susto faz você aceitar ajuda sem perguntar quem está ajudando.",
      },
      dados: {
        tipo: "texto",
        revela: "Informações que estão em redes sociais profissionais",
        pista: "Saber detalhes do seu trabalho não prova nada. São dados fáceis de achar.",
      },
      cod: {
        tipo: "texto",
        revela: "Pede o seu código de acesso",
        pista: "O código é a chave da sua conta. Ninguém legítimo pede para você ditá-lo.",
      },
    },
    certa: "denunciar",
    confiar: "Ler o código em voz alta",
    golpe: "Código pedido por telefone",
    caiu: "O invasor era quem estava na linha. Com o código, entrou na sua conta enquanto agradecia a ajuda.",
    licao: "Código de acesso não se dita, não se encaminha e não se fotografa. Para ninguém.",
    variacoes: {
      p: ["Marcos", "Patrícia", "Anderson", "Camila"],
      i: [
        "Detectamos uma invasão na sua conta agora mesmo.",
        "Seu computador está espalhando vírus na rede.",
        "Sua conta vai ser bloqueada em poucos minutos.",
      ],
      k: [
        "Você é do financeiro, trabalha com a Regina, certo?",
        "Você entrou no sistema de pagamentos hoje cedo, não foi?",
        "Seu e-mail é o da Companhia de Papel Miguel Escote, correto?",
      ],
      c: [
        "Leia para mim que eu bloqueio o invasor.",
        "Me passa os números para eu validar seu acesso.",
        "Preciso dele para encerrar o chamado.",
      ],
    },
  },

  {
    id: "qr-code-falso",
    nivel: 2,
    canal: "Cartaz",
    estilo: "cartaz",
    quem: "Cartaz {l.q}",
    assunto: "Colado {l.q}",
    de: "[[de|Sem logotipo, setor ou nome de responsável]]",
    corpo: ["{t.ti}", "{t.tx} [[vagas|{w}]]", "[[qr|QR]]", "[[login|{t.l}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Ninguém assina o cartaz",
        pista: "Qualquer visitante pode colar um papel na parede. Nenhum setor avisou sobre isso.",
      },
      vagas: {
        tipo: "texto",
        revela: "Pressão para agir logo",
        pista: "A pressa serve para você escanear sem conferir.",
      },
      qr: {
        tipo: "imagem",
        revela: "O código leva para https://{d}",
        pista: "O QR code é só um link que você não consegue ler. Este sai da empresa.",
      },
      login: { tipo: "texto", revela: "Pede {t.r}", pista: "{t.p}" },
    },
    certa: "denunciar",
    confiar: "Escanear e participar",
    golpe: "QR code falso",
    caiu: "O código levava a uma página falsa. Trinta pessoas entregaram seus dados antes do almoço.",
    licao: "Ao escanear um QR code, leia o endereço que o celular mostra antes de abrir.",
    variacoes: {
      l: [{ q: "no elevador" }, { q: "na copa" }, { q: "no estacionamento" }, { q: "ao lado da impressora" }],
      w: ["Só para os 30 primeiros.", "Válido somente hoje.", "Não deixe para depois."],
      d: ["pesquisa-premiada.click", "miguelescote-beneficios.click", "cadastro-rapido.info"],
      t: [
        {
          ti: "Responda e ganhe um vale de R$ 200!",
          tx: "Pesquisa de clima da equipe.",
          l: "Entre com seu e-mail e senha do trabalho.",
          r: "a senha corporativa",
          p: "Nada disso precisa da sua senha de trabalho.",
        },
        {
          ti: "Internet grátis para funcionários",
          tx: "Cadastre seu aparelho na nova rede.",
          l: "Entre com seu e-mail e senha do trabalho.",
          r: "a senha corporativa",
          p: "Nada disso precisa da sua senha de trabalho.",
        },
        {
          ti: "Pague o estacionamento pelo celular",
          tx: "Evite multa: regularize sua vaga agora.",
          l: "Tenha o cartão em mãos.",
          r: "os dados do cartão",
          p: "Códigos falsos de estacionamento já roubaram cartões em várias cidades. Pague só pelo canal oficial.",
        },
        {
          ti: "Sorteio de fim de expediente",
          tx: "Concorra a um fone de ouvido.",
          l: "Entre com seu e-mail e senha do trabalho.",
          r: "a senha corporativa",
          p: "Nada disso precisa da sua senha de trabalho.",
        },
      ],
    },
  },

  {
    id: "premio-falso",
    nivel: 1,
    canal: "E-mail",
    quem: "{r.q}",
    assunto: "{r.as}",
    de: "{r.q} [[de|<premios@{d}>]]",
    corpo: ["Parabéns!", "[[sorte|{r.tx}]]", "[[prazo|{p}]]", "[[link|{b}]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d}", pista: "Não é um endereço da empresa nem de um parceiro." },
      sorte: {
        tipo: "texto",
        revela: "Prêmio de algo em que você não se inscreveu",
        pista: "Ninguém ganha sorteio de que não participou.",
      },
      prazo: {
        tipo: "texto",
        revela: "Prazo apertado para resgatar",
        pista: "A pressa evita que você pergunte a um colega se ele também “ganhou”.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}/resgate?dados=cartao",
        pista: "Para entregar um prêmio, não é preciso pedir dados de cartão.",
      },
    },
    certa: "denunciar",
    confiar: "Resgatar o prêmio",
    golpe: "Prêmio falso",
    caiu: "Pediram o cartão “só para validar o resgate”. O prêmio não veio, mas a fatura sim.",
    licao: "Prêmio inesperado com prazo curto é isca. Benefício de verdade é anunciado pelo RH e fica na intranet.",
    variacoes: {
      r: [
        {
          q: "Clube de Vantagens",
          as: "Você foi escolhido: vale-compras de R$ 500",
          tx: "Seu e-mail foi sorteado entre milhares de participantes.",
        },
        {
          q: "Central de Brindes",
          as: "Seu presente está separado",
          tx: "Você ganhou uma cafeteira por ser um cliente especial.",
        },
        {
          q: "Programa de Recompensas",
          as: "Seus pontos viraram dinheiro",
          tx: "Você acumulou 48.000 pontos e pode trocá-los hoje.",
        },
        {
          q: "Promoção Aniversário",
          as: "Resultado do sorteio: você ganhou",
          tx: "Seu nome saiu para uma viagem com acompanhante.",
        },
      ],
      d: ["clube-vantagens.click", "brindes-para-hoje.click", "recompensa-br.info"],
      p: ["O resgate termina em 1 hora.", "Restam 3 unidades.", "Sem resposta hoje, o prêmio passa para outra pessoa."],
      b: ["Resgatar agora", "Quero meu prêmio"],
    },
  },

  {
    id: "banco-falso",
    nivel: 1,
    canal: "E-mail",
    quem: "Banco Malone",
    assunto: "{t.as}",
    de: "Banco Malone [[de|<seguranca@{d}>]]",
    corpo: ["[[oi|Caro cliente,]]", "{t.tx}", "[[prazo|{p}]]", "[[link|{t.bt}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d}",
        pista: "O banco usa bancomalone.com.br. Este endereço é de outra pessoa.",
      },
      oi: {
        tipo: "texto",
        revela: "Não cita seu nome nem a empresa",
        pista: "O banco sabe o nome do cliente. O golpista, não.",
      },
      prazo: {
        tipo: "texto",
        revela: "Ameaça de bloqueio",
        pista: "Ameaçar o dinheiro da empresa é um jeito de tirar sua calma.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}/token",
        pista: "A página pede a senha e o código do banco. Com os dois, o golpista movimenta a conta.",
      },
    },
    certa: "denunciar",
    confiar: "Seguir as instruções do banco",
    golpe: "Falso banco",
    caiu: "A página copiou sua senha e seu código. A conta da empresa foi esvaziada em duas transferências.",
    licao: "Assunto de banco se resolve no aplicativo ou digitando o endereço do banco. Nunca pelo link da mensagem.",
    variacoes: {
      d: [
        "bancomalone-seguro.com",
        "malone-token.net",
        "bancomalone.com.br.atualiza-conta-br.info",
        "bancomallone.com.br",
      ],
      p: [
        "A conta será bloqueada em 24 horas.",
        "Pagamentos serão suspensos ainda hoje.",
        "Evite a cobrança de multa de R$ 380.",
      ],
      t: [
        {
          as: "Seu token expira hoje",
          tx: "É necessário sincronizar o dispositivo de segurança da conta.",
          bt: "Sincronizar token",
        },
        {
          as: "Transferência de R$ 9.870 em análise",
          tx: "Uma transferência aguarda sua confirmação. Se não reconhece, cancele.",
          bt: "Cancelar transferência",
        },
        {
          as: "Atualização obrigatória de cadastro",
          tx: "Os dados da conta empresarial estão desatualizados.",
          bt: "Atualizar cadastro",
        },
      ],
    },
  },

  {
    id: "rh-falso",
    nivel: 2,
    canal: "E-mail",
    quem: "Recursos Humanos",
    assunto: "{t.as}",
    de: "Recursos Humanos [[de|<rh@{d.d}>]]",
    corpo: ["Olá,", "[[isca|{t.tx}]]", "Consulte o documento e [[pede|{p}]].", "[[link|{t.bt}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d.d}",
        pista: "O RH escreve de @miguelescote.com.br. Aqui o nome da empresa é só enfeite.",
      },
      isca: {
        tipo: "texto",
        revela: "Assunto que mexe com o seu bolso",
        pista: "Salário desperta curiosidade na hora. É por isso que o golpista escolhe esse tema.",
      },
      pede: {
        tipo: "texto",
        revela: "Pede sua senha para ver um documento",
        pista: "O RH não precisa da sua senha de e-mail para mostrar um documento.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d.d}/folha",
        pista: "Os documentos do RH ficam na intranet, não neste site.",
      },
    },
    certa: "denunciar",
    confiar: "Abrir o documento",
    golpe: "Falso RH",
    caiu: "O documento nunca abriu. Com sua senha, tentaram trocar a conta em que você recebe o salário.",
    licao:
      "Quanto mais um assunto mexe com você, mais devagar vale ler. Salário, bônus e demissão são temas preferidos dos golpistas.",
    variacoes: {
      d: DISFARCES,
      p: ["confirme com sua senha de e-mail", "valide seu acesso com a senha da rede"],
      t: [
        {
          as: "Correção no seu holerite",
          tx: "Encontramos uma diferença a seu favor no último pagamento.",
          bt: "Ver holerite corrigido",
        },
        {
          as: "Lista de desligamentos do mês",
          tx: "Este documento é confidencial e foi enviado a você por engano.",
          bt: "Abrir lista",
        },
        { as: "Seu bônus foi aprovado", tx: "O valor do seu bônus anual já está definido.", bt: "Ver valor do bônus" },
        {
          as: "Nova tabela de salários",
          tx: "Confira sua nova faixa salarial, válida a partir deste mês.",
          bt: "Ver minha faixa",
        },
      ],
    },
  },

  {
    id: "atualizacao-falsa",
    nivel: 2,
    canal: "E-mail",
    quem: "Segurança da Informação",
    assunto: "{t.as}",
    de: "Segurança da Informação [[de|<atualizacao@{d.d}>]]",
    corpo: ["Atenção,", "[[medo|{t.tx}]]", "Instale a correção {q}:", "[[anexo|{t.arq}]]", "[[aviso|{w}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d.d}",
        pista: "A TI não usa esse domínio, e o nome do setor foi inventado para parecer oficial.",
      },
      medo: {
        tipo: "texto",
        revela: "Alerta grave, sem detalhes que você possa conferir",
        pista: "Alarme vago serve para assustar. A TI explicaria o que houve e onde tirar dúvidas.",
      },
      anexo: {
        tipo: "anexo",
        revela: "Nome completo do arquivo: {t.arq}. É um programa",
        pista: "Programas não chegam por e-mail. A TI instala atualizações direto nos computadores.",
      },
      aviso: {
        tipo: "texto",
        revela: "Orienta você a ignorar a proteção do computador",
        pista: "Quem pede para desligar ou ignorar a proteção quer passar por ela.",
      },
    },
    certa: "denunciar",
    confiar: "Instalar a correção",
    golpe: "Atualização falsa",
    caiu: "A “correção” era um programa espião. Ele ficou três semanas registrando tudo o que você digitava.",
    licao: "Atualização de verdade chega pelo próprio sistema ou pela TI. Na dúvida, ramal 2200.",
    variacoes: {
      d: DISFARCES,
      q: ["agora", "antes de desligar o computador", "em até 30 minutos"],
      w: [
        "Se o antivírus reclamar, clique em “Permitir”.",
        "Desative o antivírus durante a instalação.",
        "Ignore o aviso de programa desconhecido.",
      ],
      t: [
        {
          as: "Vírus detectado no seu computador",
          tx: "Seu computador foi infectado e pode contaminar a rede.",
          arq: "limpeza_urgente.exe",
        },
        {
          as: "Atualização crítica do navegador",
          tx: "Seu navegador está vulnerável a invasões.",
          arq: "navegador_atual.msi",
        },
        {
          as: "Falha grave no leitor de PDF",
          tx: "Uma falha permite o roubo dos seus arquivos.",
          arq: "correcao_pdf.scr",
        },
      ],
    },
  },

  {
    id: "compartilhamento-falso",
    nivel: 2,
    canal: "E-mail",
    quem: "Compartilhamento de arquivos",
    assunto: "{c.nome} compartilhou “{f}” com você",
    de: "Compartilhamento [[de|<aviso@{d}>]]",
    corpo: [
      "[[quem|{c.nome} enviou um arquivo para você.]]",
      "{f}",
      "[[exp|{p}]]",
      "[[link|Abrir com minha conta de e-mail]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d}", pista: "Não é um sistema da empresa nem um parceiro conhecido." },
      quem: {
        tipo: "texto",
        revela: "Usa o nome de um colega real",
        pista: "{c.A} {c.pri} não comentou nada com você. Nome de colega é fácil de achar.",
      },
      exp: {
        tipo: "texto",
        revela: "Prazo para abrir o arquivo",
        pista: "Arquivo de trabalho não some em poucas horas.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}/login-email",
        pista: "Pede a senha do seu e-mail em um site que não é o do seu e-mail.",
      },
    },
    certa: "denunciar",
    confiar: "Abrir o arquivo",
    golpe: "Compartilhamento falso",
    caiu: "O arquivo não existia. A página só queria a senha do seu e-mail, e conseguiu.",
    licao: "Arquivo que você não esperava? Pergunte no chat interno a quem teria enviado. Leva dez segundos.",
    variacoes: {
      c: COLEGAS,
      d: ["arquivos-nuvem.click", "docs-compartilha.info", "nuvem-segura.top"],
      f: [
        "Fotos da confraternização",
        "Relatório confidencial.pdf",
        "Planilha de custos.xlsx",
        "Contrato assinado.pdf",
      ],
      p: ["O link expira em 3 horas.", "Disponível somente hoje.", "O acesso será removido à meia-noite."],
    },
  },

  {
    id: "anexo-com-virus",
    nivel: 2,
    canal: "E-mail",
    quem: "{r}",
    assunto: "{t.as}",
    situacao: "Você não cuida de contratações nem conhece esta pessoa.",
    de: "{r} [[de|<{m}>]]",
    corpo: ["Olá,", "[[vago|{t.tx}]]", "[[anexo|{a.v}]]", "[[senha|{w}]]", "Fico no aguardo."],
    trechos: {
      de: { tipo: "texto", revela: "Endereço pessoal, criado em serviço gratuito" },
      vago: {
        tipo: "texto",
        revela: "Não diz qual vaga, produto ou contato",
        pista: "O texto serviria para qualquer empresa. É um disparo em massa.",
      },
      anexo: { tipo: "anexo", revela: "Nome completo do arquivo: {a.r}", pista: "{a.ex}" },
      senha: {
        tipo: "texto",
        revela: "Instrução para contornar a proteção",
        pista: "Currículo ou proposta não precisa disso. A instrução existe para o vírus passar.",
      },
    },
    certa: "denunciar",
    confiar: "Abrir o anexo",
    golpe: "Anexo com vírus",
    caiu: "O anexo instalou um vírus que embaralhou os arquivos do financeiro. O resgate pedido foi de R$ 90 mil.",
    licao: "Anexo de desconhecido que pede um passo extra para abrir é sinal de vírus. Não abra nem por curiosidade.",
    variacoes: {
      r: ["Felipe Arruda", "Carla Menezes", "Júlio Siqueira"],
      m: ["contato.candidato@correio-livre.net", "propostas2027@correio-livre.net"],
      t: [
        { as: "Currículo para a vaga", tx: "Vi a vaga na empresa de vocês e segue meu currículo." },
        { as: "Proposta comercial", tx: "Conforme conversamos, segue a proposta para sua empresa." },
        { as: "Orçamento solicitado", tx: "Segue o orçamento que vocês pediram." },
      ],
      a: [
        {
          v: "Documento.iso",
          r: "Documento.iso, com um atalho dentro",
          ex: "Um .iso é a cópia de um disco, não um documento. Dentro dele há um atalho que executa comandos.",
        },
        {
          v: "Documento.zip",
          r: "Documento.zip, com um arquivo .js dentro",
          ex: "Dentro do .zip há um programa, não um documento.",
        },
        {
          v: "Documento.pdf",
          r: "Documento.pdf.lnk",
          ex: "É um atalho (.lnk) disfarçado de PDF, que executa comandos.",
        },
      ],
      w: [
        "Abra no computador, no celular não funciona.",
        "A senha do arquivo é 1234.",
        "Se aparecer um aviso, clique em “Executar assim mesmo”.",
      ],
    },
  },

  {
    id: "notificacao-oficial-falsa",
    nivel: 1,
    canal: "E-mail",
    quem: "{r.q}",
    assunto: "{r.as}",
    de: "{r.q} [[de|<notificacao@{d}>]]",
    corpo: ["Prezado(a),", "[[vago|{r.tx}]]", "[[amea|{p}]]", "[[link|{b}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d}",
        pista: "Órgãos públicos brasileiros usam endereços terminados em .gov.br ou .jus.br.",
      },
      vago: {
        tipo: "texto",
        revela: "Não informa número, nome nem documento",
        pista: "Uma notificação real identifica o caso e a pessoa.",
      },
      amea: {
        tipo: "texto",
        revela: "Ameaça de punição",
        pista: "O medo de um problema com a lei faz muita gente clicar sem conferir.",
      },
      link: {
        tipo: "link",
        revela: "O link baixa o arquivo intimacao.vbs",
        pista: "O link baixa um programa, não um documento.",
      },
    },
    certa: "denunciar",
    confiar: "Abrir a notificação",
    golpe: "Falsa notificação oficial",
    caiu: "Não havia processo nenhum. O arquivo baixado abriu seu computador para o golpista.",
    licao: "Recebeu uma notificação assustadora? Consulte o site oficial do órgão, digitando o endereço você mesmo.",
    variacoes: {
      d: ["intimacao-digital.com", "justica-notifica-br.net", "multas-consulta.info"],
      r: [
        {
          q: "Central de Intimações",
          as: "Você foi intimado a comparecer",
          tx: "Há uma audiência marcada em seu nome.",
        },
        { q: "Consulta de Multas", as: "Multa de trânsito pendente", tx: "Consta uma infração grave no seu veículo." },
        {
          q: "Ouvidoria Trabalhista",
          as: "Denúncia registrada contra você",
          tx: "Um colega registrou uma denúncia que envolve o seu nome.",
        },
      ],
      p: [
        "A falta de resposta será tratada como confissão.",
        "Seu documento será bloqueado em 48 horas.",
        "O prazo de defesa termina hoje.",
      ],
      b: ["Ver notificação", "Baixar documento completo"],
    },
  },

  {
    id: "vale-presente",
    nivel: 2,
    canal: "E-mail",
    quem: "{c.nome}",
    assunto: "{as}",
    de: "{c.nome} [[de|<{c.mail}.diretoria@correio-livre.net>]]",
    corpo: [
      "{nome}, pode falar agora?",
      "[[vale|Compre {q} vales-presente de R$ {x}]] {m}.",
      "[[cod|Raspe e me mande a foto dos códigos por aqui.]]",
      "[[seg|{s}]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Endereço pessoal de um serviço gratuito",
        pista: "{c.A} {c.pri} usa @miguelescote.com.br. Qualquer pessoa cria um e-mail gratuito com esse nome.",
      },
      vale: {
        tipo: "texto",
        revela: "Compra de vales-presente em nome da empresa",
        pista: "Vale-presente é o dinheiro preferido do golpista: não dá para rastrear nem cancelar.",
      },
      cod: {
        tipo: "texto",
        revela: "Quer os códigos, não os cartões",
        pista: "Com os códigos, o valor some em minutos. Quem vai dar um presente entrega o cartão.",
      },
      seg: {
        tipo: "texto",
        revela: "Pede que você não fale com ninguém",
        pista: "O segredo evita que alguém avise que é golpe.",
      },
    },
    certa: "denunciar",
    confiar: "Comprar os vales",
    golpe: "Falso chefe pede vale-presente",
    caiu: "Você pagou com o próprio cartão. Os códigos foram usados antes de você voltar da loja.",
    licao: "Nenhuma empresa séria pede vale-presente por e-mail. O pedido já é a pista.",
    variacoes: {
      c: CHEFES,
      as: ["Você está na mesa?", "Um favor rápido", "Preciso de ajuda com uma surpresa"],
      q: ["5", "8", "10"],
      x: ["200", "300", "500"],
      m: ["para premiar a equipe", "para um cliente importante", "para os aniversariantes do mês"],
      s: [
        "É surpresa, não comente com ninguém.",
        "Peço discrição. Me avise quando terminar.",
        "Só você sabe disso. Conto com a sua discrição.",
      ],
    },
  },

  {
    id: "roubo-de-dados",
    nivel: 2,
    canal: "E-mail",
    quem: "Cadastro de Pessoal",
    assunto: "{t.as}",
    de: "Cadastro de Pessoal [[de|<cadastro@{d.d}>]]",
    corpo: [
      "Olá, {nome}.",
      "{t.tx}",
      "Preencha o formulário com [[dados|{q}]].",
      "[[amea|{p}]]",
      "[[link|Preencher formulário]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d.d}", pista: "{d.ex}" },
      dados: {
        tipo: "texto",
        revela: "Informações que permitem abrir conta em seu nome",
        pista: "Com esses dados, um golpista faz empréstimos no seu nome. O RH já tem o que precisa.",
      },
      amea: {
        tipo: "texto",
        revela: "Punição se você não responder",
        pista: "A ameaça serve para você não questionar o pedido.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://formulario-gratis.info/cadastro",
        pista: "É um formulário público, fora da intranet.",
      },
    },
    certa: "denunciar",
    confiar: "Preencher o formulário",
    golpe: "Roubo de dados pessoais",
    caiu: "Duas semanas depois, chegou a cobrança de um empréstimo que você nunca fez.",
    licao:
      "Usar seu nome não prova que a mensagem é verdadeira. Antes de mandar documentos, confirme com o RH e use só a intranet.",
    variacoes: {
      d: PARECIDOS,
      q: [
        "CPF, foto do documento e uma selfie",
        "CPF, nome da mãe e dados do cartão",
        "foto do documento, endereço e conta bancária",
      ],
      p: [
        "Quem não enviar ficará sem o próximo pagamento.",
        "Sem resposta, seu acesso ao prédio será suspenso.",
        "Quem não responder perde o plano de saúde.",
      ],
      t: [
        { as: "Recadastramento obrigatório", tx: "Estamos atualizando o cadastro de todos os funcionários." },
        { as: "Novo crachá: envie seus dados", tx: "Os crachás serão trocados neste mês." },
        { as: "Atualização do benefício", tx: "O vale-refeição vai mudar de operadora." },
      ],
    },
  },

  {
    id: "restituicao-falsa",
    nivel: 1,
    canal: "E-mail",
    quem: "{r.q}",
    assunto: "{r.as}",
    de: "{r.q} [[de|<restituicao@{d}>]]",
    corpo: [
      "Prezado contribuinte,",
      "[[din|{r.tx} R$ {x}.]]",
      "Para receber, [[taxa|{p}]].",
      "[[link|Solicitar depósito]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d}",
        pista: "O domínio não pertence a nenhuma empresa ou órgão que você conheça.",
      },
      din: {
        tipo: "texto",
        revela: "Dinheiro que você nunca pediu",
        pista: "Dinheiro inesperado baixa a guarda. Desconfie do que parece sorte.",
      },
      taxa: {
        tipo: "texto",
        revela: "Pede algo antes de pagar",
        pista: "Quem devolve dinheiro não cobra nem pede a senha do cartão.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}/receber",
        pista: "A página coleta seus dados bancários.",
      },
    },
    certa: "denunciar",
    confiar: "Solicitar o depósito",
    golpe: "Falsa restituição",
    caiu: "Nenhum depósito chegou. Com seus dados, fizeram um saque na sua conta.",
    licao: "Se existe dinheiro a receber, ele aparece no canal oficial. Entre por lá, nunca pela mensagem.",
    variacoes: {
      r: [
        {
          q: "Central de Restituição",
          as: "Você tem valores a receber",
          tx: "Identificamos um valor esquecido em seu nome:",
        },
        {
          q: "Devolução de Tarifas",
          as: "Cobrança indevida na conta de luz",
          tx: "Você pagou a mais na conta de luz e tem direito a",
        },
        { q: "Atendimento ao Consumidor", as: "Indenização liberada", tx: "Sua indenização foi aprovada no valor de" },
      ],
      x: ["1.284,70", "673,15", "2.410,00", "918,33"],
      d: ["valores-receber.click", "restitui-facil-br.info", "consulta-saldo.top"],
      p: ["informe o cartão e a senha", "pague a taxa de liberação de R$ 59,90", "confirme a senha do seu banco"],
    },
  },

  {
    id: "convite-falso",
    nivel: 3,
    canal: "E-mail",
    quem: "Convite de reunião",
    assunto: "{t}",
    de: "{c.nome} [[de|<{c.mail}@{d.d}>]]",
    corpo: [
      "Você recebeu um convite.",
      "Organização: {c.nome}, {c.cargo}",
      "Horário: [[hora|começa em {m} minutos]]",
      "[[link|Entrar na reunião]]",
      "[[nota|{n}]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d.d}", pista: "{d.ex}" },
      hora: {
        tipo: "texto",
        revela: "Reunião marcada em cima da hora",
        pista: "O atraso iminente faz você entrar correndo, sem olhar o endereço.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://reuniao.{d.d}/senha",
        pista: "Uma sala de reunião não fica nesse endereço nem pede a senha do e-mail.",
      },
      nota: { tipo: "texto", revela: "Texto comum em convites" },
    },
    certa: "denunciar",
    confiar: "Entrar na reunião",
    golpe: "Convite de reunião falso",
    caiu: "A sala “caiu” depois que você digitou a senha. A reunião nunca existiu.",
    licao:
      "Convite surpresa? Abra seu calendário ou pergunte a quem convidou. Reunião de verdade sobrevive a dois minutos de atraso.",
    variacoes: {
      c: CHEFES,
      d: PARECIDOS,
      t: [
        "Reunião urgente: resultado do mês",
        "Alinhamento sobre mudanças na equipe",
        "Conversa rápida sobre seu desempenho",
      ],
      m: ["5", "10", "3"],
      n: ["Câmera opcional.", "Duração prevista de 30 minutos.", "Traga seus números do mês."],
    },
  },

  {
    id: "assinatura-falsa",
    nivel: 3,
    canal: "E-mail",
    quem: "Firmapapiro",
    assunto: "{t.as}",
    situacao: "Você não está esperando nenhum documento para assinar.",
    de: "Firmapapiro [[de|<assinaturas@{d.d}>]]",
    corpo: ["Olá, {nome}.", "[[doc|{t.tx}]]", "[[link|Ler e assinar]]", "[[val|{p}]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d.d}", pista: "{d.ex}" },
      doc: {
        tipo: "texto",
        revela: "Documento que ninguém avisou que viria",
        pista: "Ninguém comentou sobre este documento. O que chega sem aviso merece uma pergunta.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d.d}/assinar",
        pista: "O endereço oficial é firmapapiro.com.br. Este é uma cópia.",
      },
      val: { tipo: "texto", revela: "Prazo informado na mensagem" },
    },
    certa: "denunciar",
    confiar: "Ler e assinar",
    golpe: "Assinatura eletrônica falsa",
    caiu: "Não havia contrato. Você entrou com sua senha em uma cópia do site, e ela foi vendida no mesmo dia.",
    licao: "Serviços conhecidos também são imitados. Confira o domínio e se você esperava aquele documento.",
    variacoes: {
      d: [
        { d: "firrnapapiro.com.br", ex: "Está escrito “firrnapapiro”, com R e N no lugar do M." },
        { d: "firmapapiro-assina.com", ex: "O domínio é firmapapiro-assina.com, e não firmapapiro.com.br." },
        { d: "firmapappiro.com.br", ex: "Há um P a mais: “firmapappiro”." },
        {
          d: "firmapapiro.com.br.assina-doc-br.net",
          ex: "O final é assina-doc-br.net. O “firmapapiro.com.br” do começo é só enfeite.",
        },
      ],
      p: ["O documento fica disponível por 2 dias.", "Assine até amanhã.", "Prazo: 24 horas."],
      t: [
        { as: "Contrato aguardando sua assinatura", tx: "Há um contrato em seu nome aguardando assinatura." },
        { as: "Aditivo contratual pendente", tx: "O aditivo do seu contrato de trabalho está pronto." },
        { as: "Procuração para assinar", tx: "Seu nome foi incluído em uma procuração da empresa." },
      ],
    },
  },

  {
    id: "falsa-central",
    nivel: 2,
    canal: "SMS",
    estilo: "balao",
    quem: "“Banco Malone”",
    assunto: "Mensagem de texto",
    situacao: "Você não fez nenhuma compra hoje.",
    de: "[[de|Número curto, sem identificação]]",
    corpo: [
      "Banco Malone: [[compra|compra de R$ {x} aprovada em {l}]].",
      "Não reconhece? [[fone|Ligue agora para {t}]] e [[dados|{p}]].",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Qualquer pessoa pode enviar SMS usando o nome de um banco",
        pista: "O nome que aparece no SMS pode ser falsificado.",
      },
      compra: {
        tipo: "texto",
        revela: "Compra que você não fez",
        pista: "O susto é proposital: a compra não existe, mas você vai querer cancelá-la.",
      },
      fone: {
        tipo: "texto",
        revela: "O telefone veio na própria mensagem",
        pista: "Quem atende nesse número é o golpista. Use o telefone que está no verso do cartão.",
      },
      dados: {
        tipo: "texto",
        revela: "Pede informação secreta para cancelar",
        pista: "Para cancelar uma compra, o banco nunca pede sua senha nem seu código.",
      },
    },
    certa: "denunciar",
    confiar: "Ligar para o número",
    golpe: "Falsa central do banco",
    caiu: "A “atendente” foi muito gentil. Com a sua senha, ela fez a compra que antes não existia.",
    licao: "Abra o aplicativo do banco e veja se a compra está lá. Se precisar ligar, use o número do verso do cartão.",
    variacoes: {
      x: ["3.489,90", "1.250,00", "5.799,00", "899,90"],
      l: ["loja de eletrônicos", "site de viagens", "joalheria", "loja de móveis"],
      t: ["0800 000 0417", "4000-0000", "0800 000 7782"],
      p: ["informe sua senha", "tenha em mãos o código do cartão", "confirme o código enviado"],
    },
  },

  {
    id: "conhecido-invadido",
    nivel: 1,
    canal: "Chat",
    estilo: "balao",
    quem: "{r}",
    assunto: "Mensagem em rede social",
    de: "[[de|{r}, conhecido de anos atrás]]",
    corpo: ["[[isca|{t}]]", "[[link|{d}]]", "[[pede|{p}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Vocês não conversam há anos",
        pista: "Contato antigo que reaparece com um link costuma ser uma conta invadida.",
      },
      isca: {
        tipo: "texto",
        revela: "Frase que desperta curiosidade ou vergonha",
        pista: "A frase não diz nada de concreto. É feita para servir a qualquer pessoa.",
      },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}",
        pista: "Endereço desconhecido, que não mostra o que você vai abrir.",
      },
      pede: {
        tipo: "texto",
        revela: "Prepara você para digitar a senha",
        pista: "Nenhum vídeo ou foto precisa da sua senha de novo.",
      },
    },
    certa: "denunciar",
    confiar: "Abrir o link",
    golpe: "Conta de conhecido invadida",
    caiu: "Não havia nada para ver. Agora é a sua conta que manda a mesma frase para todos os seus contatos.",
    licao:
      "Mensagem estranha de conhecido? Fale com a pessoa por outro meio e avise que a conta dela pode ter sido invadida.",
    variacoes: {
      r: ["Fábio Luz", "Renata Dias", "Caio Moura", "Lúcia Teles"],
      t: [
        "Nossa, é você neste vídeo?",
        "Olha o que estão falando de você aqui.",
        "Achei uma foto antiga sua, morri de rir.",
        "Vota em mim neste concurso, por favor?",
      ],
      d: ["video-seu.click/a8f2", "veja-foto-sua.top/x91", "encurta.info/7Qp"],
      p: [
        "Se pedir, é só entrar com a sua senha.",
        "Talvez precise fazer login de novo.",
        "Ele pede o código do SMS, pode colocar.",
      ],
    },
  },

  {
    id: "agencia-de-viagem-falsa",
    nivel: 2,
    canal: "E-mail",
    quem: "Viajumba",
    assunto: "{t.as}",
    situacao: "Você tem uma viagem a trabalho para Recife, marcada para o mês que vem.",
    de: "Viajumba [[de|<reservas@{d}>]]",
    corpo: ["Olá, {nome}.", "[[susto|{t.tx}]]", "[[prazo|{p}]]", "[[link|{t.bt}]]"],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {d}", pista: "A Viajumba usa viajumba.com.br. Este é outro endereço." },
      susto: { tipo: "texto", revela: "{t.r}", pista: "{t.p}" },
      prazo: { tipo: "texto", revela: "Prazo de poucas horas", pista: "Medo de perder a viagem é a pressa da vez." },
      link: {
        tipo: "link",
        revela: "O link leva para https://{d}/cartao",
        pista: "Pede o cartão corporativo fora do site oficial.",
      },
    },
    certa: "denunciar",
    confiar: "Resolver a reserva",
    golpe: "Falsa agência de viagem",
    caiu: "Sua viagem estava intacta. O cartão corporativo, não: pagou três passagens para outra pessoa.",
    licao:
      "O golpe pode citar sua viagem de verdade, porque reservas também vazam. Confira no site oficial antes de agir.",
    variacoes: {
      d: ["viajumba-reservas.com", "viajumba.cancela-reserva-br.info", "viajunba.com.br", "minhaviagem-viajumba.net"],
      p: ["Você tem 2 horas para regularizar.", "A reserva cai hoje às 20h.", "Restam poucos lugares no mesmo voo."],
      t: [
        {
          as: "Sua reserva será cancelada",
          tx: "O pagamento da sua reserva foi recusado.",
          bt: "Atualizar cartão",
          r: "Não cita destino nem data",
          p: "Você tem mesmo uma viagem, mas a mensagem não sabe dizer qual. Foi um tiro no escuro.",
        },
        {
          as: "Confirme sua viagem para Recife",
          tx: "Sua hospedagem em Recife precisa de uma nova verificação do cartão.",
          bt: "Verificar cartão",
          r: "O destino está certo",
          p: "Dados verdadeiros não provam nada: criminosos já usaram reservas vazadas de hotéis. O que denuncia é pedir o cartão de novo.",
        },
        {
          as: "Mudança no seu voo para Recife",
          tx: "Seu voo para Recife foi alterado, e há uma diferença a pagar.",
          bt: "Pagar diferença",
          r: "O destino está certo",
          p: "Dados verdadeiros não provam nada: criminosos já usaram reservas vazadas. Confira a mudança no site oficial antes de pagar.",
        },
      ],
    },
  },

  {
    id: "falso-gerente",
    nivel: 3,
    canal: "Ligação",
    estilo: "balao",
    quem: "“{p}, do Banco Malone”",
    assunto: "Ligação de número externo",
    de: "[[de|O número na tela é igual ao do banco]]",
    corpo: ["{nome}? Aqui é {p}, gerente da conta da Miguel Escote.", "[[susto|{s}]]", "[[app|{a}]]", "[[fica|{f}]]"],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O número exibido em uma ligação pode ser falsificado",
        pista: "Número igual ao do banco não prova nada. Existe programa que mostra o número que o golpista quiser.",
      },
      susto: {
        tipo: "texto",
        revela: "Problema grave que só quem ligou pode resolver",
        pista: "Primeiro vem o susto, depois a ajuda. É o roteiro clássico.",
      },
      app: {
        tipo: "texto",
        revela: "Dá a quem ligou o controle do dinheiro ou do aparelho",
        pista: "Nenhum banco pede acesso ao seu computador nem transferência para “conta segura”.",
      },
      fica: {
        tipo: "texto",
        revela: "Impede você de ligar para o banco",
        pista: "Manter você na linha evita que confira a história.",
      },
    },
    certa: "denunciar",
    confiar: "Seguir as orientações",
    golpe: "Falso gerente do banco",
    caiu: "Com a sua ajuda, o “gerente” limpou a conta da empresa sem precisar invadir nada.",
    licao:
      "Desligue, espere alguns minutos e ligue você para o banco, no número que já conhece. Gerente de verdade entende.",
    variacoes: {
      p: ["Rodrigo", "Vanessa", "Leandro", "Priscila"],
      s: [
        "Tem uma transferência de R$ 27 mil saindo da conta agora.",
        "Bloqueamos três tentativas de fraude na conta de vocês.",
        "A conta de vocês foi clonada nesta madrugada.",
      ],
      a: [
        "Instale este aplicativo de acesso remoto para eu cancelar.",
        "Transfira o saldo para uma conta segura que vou passar.",
        "Compartilhe sua tela para eu acompanhar a correção.",
      ],
      f: [
        "Não desligue, senão perdemos o bloqueio.",
        "Continue na linha e não fale com mais ninguém, é sigilo bancário.",
      ],
    },
  },

  {
    id: "verificacao-falsa",
    nivel: 2,
    canal: "Página da web",
    quem: "Página de verificação",
    assunto: "{as}",
    situacao: "Você clicou em um link {s}, e esta página abriu.",
    de: "[[de|Endereço: {d}]]",
    corpo: [
      "{m}",
      "1. [[exe|Aperte a tecla Windows junto com a letra R.]]",
      "2. [[cola|Aperte Ctrl e V para colar o código.]]",
      "3. Aperte Enter.",
      "[[fim|{f}]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "O domínio é {d}",
        pista: "Você não conhece este site, e ele não é da empresa nem de um parceiro.",
      },
      exe: {
        tipo: "texto",
        revela: "Abre a janela que executa comandos no computador",
        pista: "Verificação de verdade acontece dentro da página. Ela nunca pede para abrir uma janela do sistema.",
      },
      cola: {
        tipo: "texto",
        revela: "Cola um comando que a página copiou sem avisar",
        pista: "Você não copiou nada. O que seria colado é um comando do golpista.",
      },
      fim: {
        tipo: "texto",
        revela: "Apressa você a terminar os passos",
        pista: "A promessa de liberar o acesso faz você seguir os passos sem pensar.",
      },
    },
    certa: "denunciar",
    confiar: "Seguir os três passos",
    golpe: "Verificação falsa (ClickFix)",
    caiu: "Você mesmo instalou o vírus, sem baixar nenhum arquivo. Ele copiou as senhas salvas no navegador.",
    licao:
      "Nenhum teste de “não sou um robô” pede para colar algo no computador. Se pedir, feche a página e avise a TI.",
    variacoes: {
      as: ["Confirme que você não é um robô", "Verificação de segurança", "Erro ao abrir o documento"],
      s: ["recebido por e-mail", "de um resultado de busca", "em um convite de reunião"],
      d: ["verifica-acesso.click", "documento-seguro.top", "checagem-navegador.info"],
      m: ["Para continuar, complete a verificação:", "Não foi possível confirmar seu acesso. Siga os passos:"],
      f: ["O documento será aberto em seguida.", "O acesso expira em 2 minutos."],
    },
  },
];
