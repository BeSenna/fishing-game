/* Remetente verdadeiro, pedido arriscado: a resposta certa é confirmar.
   Veja o formato das histórias em js/dados/LEIAME.md. */

import { CHEFES, COLEGAS, CONTATOS } from "./pessoas";
import type { PedidoArriscado } from "../tipos";

export const PEDIDOS_ARRISCADOS: PedidoArriscado[] = [
  {
    id: "fornecedor-conta-nova",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.emp}",
    assunto: "Re: Fatura do mês, novos dados bancários",
    situacao: "É a resposta de uma conversa real. A fatura existe e o valor confere.",
    de: "{c.nome} [[de|<{c.mail}@{c.dom}>]]",
    corpo: [
      "Oi, {nome}.",
      "[[val|A fatura segue no valor combinado, R$ {x}.]]",
      "[[conta|{m}]]",
      "[[tel|{t}]]",
      "Abraço, {c.pri}",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {c.dom}, o oficial" },
      val: { tipo: "texto", revela: "O valor bate com o do contrato" },
      conta: {
        tipo: "texto",
        revela: "Troca da conta que vai receber o dinheiro",
        pista: "Mudança de conta é o ponto de maior risco. O e-mail de {c.nome} pode ter sido invadido.",
      },
      tel: {
        tipo: "texto",
        revela: "O contato para dúvidas veio na própria mensagem",
        pista: "Se o e-mail foi invadido, esse contato é do golpista. Use o número já cadastrado.",
      },
    },
    certa: "confirmar",
    confiar: "Pagar na conta nova",
    golpe: "Troca de conta bancária",
    caiu: "O e-mail de {c.nome} tinha sido invadido. O parceiro nunca recebeu, e os R$ {x} sumiram.",
    licao:
      "Endereço certo não garante que a pessoa certa escreveu. Para mudar conta bancária, ligue para o número que você já tinha.",
    variacoes: {
      c: CONTATOS,
      x: ["12.640", "8.975", "21.300"],
      m: [
        "Mudamos de banco, então pague desta vez na conta nova, indicada abaixo.",
        "Nossa conta está em auditoria. Use a conta da filial, indicada abaixo.",
        "A partir de agora, recebemos só pela chave Pix abaixo.",
      ],
      t: [
        "Se precisar, use meu telefone novo, que está na assinatura.",
        "Dúvidas, só por este e-mail, porque estou sem telefone.",
        "Qualquer coisa, me chame no celular abaixo.",
      ],
    },
  },

  {
    id: "diretoria-invadida",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.nome}, {c.cargo}",
    assunto: "{as}",
    situacao: "{s} Você tem o celular de {c.nome} na agenda.",
    de: "{c.nome} [[de|<{c.mail}@miguelescote.com.br>]]",
    corpo: [
      "{nome},",
      "{m} [[valor|Preciso que você pague o boleto de R$ {x}]] ainda hoje.",
      "[[sig|{g}]]",
      "[[resp|Assim que pagar, responda este e-mail com o comprovante.]]",
      "{c.pri}",
    ],
    trechos: {
      de: { tipo: "texto", revela: "É o endereço verdadeiro de {c.nome}" },
      valor: {
        tipo: "texto",
        revela: "Valor alto e fora da rotina",
        pista: "Pagamento inédito, urgente e sem passar pelo processo normal.",
      },
      sig: {
        tipo: "texto",
        revela: "Pede segredo aos colegas que poderiam conferir",
        pista: "O sigilo isola você de quem perceberia o golpe.",
      },
      resp: {
        tipo: "texto",
        revela: "Quer manter a conversa só por e-mail",
        pista: "Se a conta foi invadida, a resposta vai direto para o golpista.",
      },
    },
    certa: "confirmar",
    confiar: "Pagar agora",
    golpe: "Conta da diretoria invadida",
    caiu: "Outra pessoa usava a conta de {c.nome}, e o boleto pagou o golpista.",
    licao:
      "Quem pede pode ser a chefia ou alguém com a senha da chefia. Uma ligação de um minuto resolve, e uma boa chefia agradece.",
    variacoes: {
      c: CHEFES,
      as: ["Pagamento confidencial, ainda hoje", "Assunto reservado", "Preciso de você em uma operação"],
      s: ["A diretoria viajou hoje.", "A diretoria está em um evento o dia todo."],
      x: ["38.400", "52.900", "19.750"],
      m: [
        "Estamos fechando a compra de um concorrente.",
        "Precisamos garantir o sinal de um imóvel.",
        "Surgiu uma oportunidade com um fornecedor de fora.",
      ],
      g: [
        "O assunto é sigiloso. Não comente com ninguém do financeiro.",
        "Por questões jurídicas, trate só comigo.",
        "Ainda não é público, então peço discrição.",
      ],
    },
  },

  {
    id: "dados-de-funcionarios",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.nome}, {c.cargo}",
    assunto: "{t.as}",
    situacao: "Você nunca recebeu um pedido desse tipo.",
    de: "{c.nome} [[de|<{c.mail}@miguelescote.com.br>]]",
    corpo: ["Oi, {nome}.", "{m}", "[[dados|Me envie {t.q}.]]", "[[como|{h}]]", "{c.pri}"],
    trechos: {
      de: { tipo: "texto", revela: "É o endereço verdadeiro de {c.nome}" },
      dados: {
        tipo: "texto",
        revela: "Dados pessoais de muita gente em um só arquivo",
        pista: "Se o pedido for falso, todos os colegas ficam expostos. E a LGPD protege esses dados.",
      },
      como: {
        tipo: "texto",
        revela: "Forma de envio fora do padrão",
        pista: "Dados assim circulam pelo sistema do RH, não soltos em uma resposta.",
      },
    },
    certa: "confirmar",
    confiar: "Enviar os dados",
    golpe: "Pedido de dados por conta invadida",
    caiu: "A conta de {c.nome} tinha sido invadida. Os dados da equipe apareceram à venda no dia seguinte.",
    licao: "Antes de mandar dados de outras pessoas, confirme por telefone e pergunte ao RH qual é o caminho certo.",
    variacoes: {
      c: CHEFES,
      m: [
        "Estou montando um material para o conselho.",
        "O contador pediu e estou sem acesso ao sistema.",
        "Preciso disso para uma reunião daqui a pouco.",
      ],
      h: [
        "Pode mandar a planilha aqui mesmo, sem senha.",
        "Responda com o arquivo anexado, que eu encaminho.",
        "Mande o que tiver, mesmo incompleto.",
      ],
      t: [
        { as: "Lista de funcionários", q: "a lista de funcionários com CPF e salário" },
        { as: "Dados para o plano de saúde", q: "nome, CPF e data de nascimento de toda a equipe" },
        { as: "Comprovantes de endereço", q: "os endereços e telefones pessoais do setor" },
      ],
    },
  },

  {
    id: "colega-pede-pix",
    nivel: 2,
    canal: "Chat",
    estilo: "balao",
    quem: "{c.nome}, {c.setor}",
    assunto: "Conversa no chat da empresa",
    de: "[[de|{c.nome}, chat interno da Miguel Escote]]",
    corpo: ["[[tom|{o}]]", "{m}", "[[pix|Consegue me mandar R$ {x} por Pix?]] Devolvo {q}.", "[[chave|{k}]]"],
    trechos: {
      de: { tipo: "texto", revela: "É a conta verdadeira, mas alguém pode ter entrado nela" },
      tom: {
        tipo: "texto",
        revela: "Jeito de falar diferente do habitual",
        pista: "Vocês conversam quase todo dia, e {c.ele} nunca fala assim.",
      },
      pix: {
        tipo: "texto",
        revela: "Pedido de dinheiro por mensagem",
        pista: "Pedido de dinheiro por escrito pede uma conversa de voz antes.",
      },
      chave: {
        tipo: "texto",
        revela: "A conta está em nome de outra pessoa",
        pista: "O dinheiro não iria para quem está pedindo.",
      },
    },
    certa: "confirmar",
    confiar: "Fazer o Pix",
    golpe: "Conta de colega invadida",
    caiu: "{c.A} {c.pri} tinha deixado o computador aberto em um café. O Pix foi para um desconhecido.",
    licao:
      "Ligue ou vá até a mesa da pessoa. Se o pedido for real, ela vai entender. Se não for, você ainda a ajuda a recuperar a conta.",
    variacoes: {
      c: COLEGAS,
      o: ["Prezado, tudo bem com você?", "Saudações, preciso de uma gentileza.", "Olá, está disponível neste momento?"],
      m: ["Tive um problema com meu cartão.", "Estou com uma emergência em casa.", "Meu banco bloqueou o aplicativo."],
      x: ["350", "600", "900"],
      q: ["hoje à noite", "amanhã cedo", "assim que o banco liberar"],
      k: [
        "A chave é de um primo meu, pode mandar.",
        "Manda na conta da minha vizinha.",
        "O nome que aparece é o do dono da loja.",
      ],
    },
  },

  {
    id: "parceiro-envia-virus",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.emp}",
    assunto: "{t.as}",
    situacao: "Vocês trabalham com {c.art} {c.emp}, mas ninguém combinou este envio.",
    de: "{c.nome} [[de|<{c.mail}@{c.dom}>]]",
    corpo: [
      "Olá, {nome}.",
      "[[vago|{t.tx}]]",
      "[[anexo|{t.arq}.zip]]",
      "[[senha|A senha para abrir é {s}.]]",
      "{c.pri}",
    ],
    trechos: {
      de: { tipo: "texto", revela: "O domínio é {c.dom}, o oficial" },
      vago: {
        tipo: "texto",
        revela: "Não cita nenhuma conversa anterior",
        pista: "{c.A} {c.pri} sempre diz do que se trata. Este texto serviria para qualquer cliente.",
      },
      anexo: {
        tipo: "anexo",
        revela: "Arquivo compactado e protegido: {t.arq}.zip",
        pista: "Um .zip inesperado pode trazer um programa em vez de um documento.",
      },
      senha: {
        tipo: "texto",
        revela: "A senha veio junto com o arquivo",
        pista: "Com senha, o antivírus não consegue olhar dentro. E mandá-la junto não protege ninguém.",
      },
    },
    certa: "confirmar",
    confiar: "Abrir o arquivo",
    golpe: "Parceiro invadido envia vírus",
    caiu: "{c.A} {c.pri} não tinha enviado nada. O vírus usou a conta de {c.nome} para chegar até você.",
    licao:
      "Um contato de confiança também pode ser invadido. Anexo inesperado se confirma por telefone antes de abrir.",
    variacoes: {
      c: CONTATOS,
      s: ["2027", "papel123", "4821"],
      t: [
        { as: "Documento importante", tx: "Segue o documento para sua análise.", arq: "documento" },
        { as: "Nova tabela de preços", tx: "Segue a tabela atualizada.", arq: "tabela" },
        { as: "Comprovante em anexo", tx: "Segue o comprovante solicitado.", arq: "comprovante" },
      ],
    },
  },

  {
    id: "desvio-de-salario",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.nome}, {c.setor}",
    assunto: "{as}",
    situacao: "Você ajuda a conferir a folha de pagamento.",
    de: "{c.nome} [[de|<{c.mail}@miguelescote.com.br>]]",
    corpo: [
      "Oi, {nome}.",
      "{m}",
      "[[conta|Pode trocar a conta em que recebo o salário?]] Os dados estão abaixo.",
      "[[pra|{p}]]",
      "[[rh|{r}]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "É o endereço verdadeiro de {c.nome}" },
      conta: {
        tipo: "texto",
        revela: "Troca do destino de um salário",
        pista: "Quem invade um e-mail costuma pedir exatamente isto: receber o salário no lugar da pessoa.",
      },
      pra: {
        tipo: "texto",
        revela: "Quer a mudança antes do próximo pagamento",
        pista: "A pressa aproveita a data do pagamento para pular a conferência.",
      },
      rh: {
        tipo: "texto",
        revela: "Evita o caminho normal",
        pista: "Toda troca de conta passa pelo RH. Quem pede para pular essa etapa precisa explicar por quê.",
      },
    },
    certa: "confirmar",
    confiar: "Trocar a conta",
    golpe: "Desvio de salário",
    caiu: "No dia do pagamento, {c.nome} procurou você: o salário não caiu. {c.A} {c.pri} nunca tinha pedido troca nenhuma.",
    licao: "Troca de conta de salário se confirma ao vivo ou por telefone com a própria pessoa, e segue pelo RH.",
    variacoes: {
      c: COLEGAS,
      as: ["Mudança na minha conta", "Dados bancários novos", "Um pedido sobre o salário"],
      m: ["Abri conta em outro banco.", "Minha conta antiga foi encerrada.", "Estou com problemas no meu banco."],
      p: ["Precisa valer já neste pagamento.", "Se der, faça ainda hoje."],
      r: ["Não precisa envolver o RH, é coisa simples.", "Já falei com o RH, pode fazer direto."],
    },
  },

  {
    id: "acesso-para-prestador",
    nivel: 3,
    canal: "E-mail",
    quem: "{c.nome}, {c.setor}",
    assunto: "{as}",
    situacao: "Você administra os usuários do sistema de pagamentos.",
    de: "{c.nome} [[de|<{c.mail}@miguelescote.com.br>]]",
    corpo: [
      "Oi, {nome}.",
      "{m.tx}",
      "[[ace|Crie um acesso para {m.q} no sistema de pagamentos.]]",
      "[[niv|{v}]]",
      "[[mail|O e-mail é {e}.]]",
    ],
    trechos: {
      de: { tipo: "texto", revela: "É o endereço verdadeiro de {c.nome}" },
      ace: {
        tipo: "texto",
        revela: "Alguém de fora entraria no sistema de pagamentos",
        pista: "Dar acesso a pagamentos é como entregar a chave do cofre. Exige confirmação.",
      },
      niv: {
        tipo: "texto",
        revela: "Pede mais acesso do que o necessário",
        pista: "Ninguém precisa de acesso total para uma tarefa curta.",
      },
      mail: {
        tipo: "texto",
        revela: "É um endereço pessoal gratuito",
        pista: "Prestador sério usa o e-mail da própria empresa.",
      },
    },
    certa: "confirmar",
    confiar: "Criar o acesso",
    golpe: "Pedido de acesso indevido",
    caiu: "O novo usuário aprovou quatro pagamentos para si mesmo antes do fim do dia.",
    licao: "Acesso novo se confirma com quem pediu e com a TI. E sempre com o mínimo necessário.",
    variacoes: {
      c: COLEGAS,
      as: ["Acesso para um prestador", "Novo usuário no sistema", "Liberação de acesso"],
      m: [
        { tx: "Contratamos ajuda para fechar o mês.", q: "um consultor" },
        { tx: "Um técnico vai revisar os relatórios.", q: "o técnico" },
        { tx: "Entrou uma pessoa temporária na equipe.", q: "a pessoa nova" },
      ],
      v: ["Pode ser acesso de administrador, para não travar.", "Libere tudo, depois a gente ajusta."],
      e: ["consultor.sistemas@correio-livre.net", "apoio.fechamento@correio-livre.net"],
    },
  },

  {
    id: "devolucao-conta-trocada",
    nivel: 3,
    canal: "E-mail",
    quem: "{r.q}, cliente",
    assunto: "{as}",
    situacao: "Este cliente existe e fez mesmo um pagamento nesta semana.",
    de: "{r.q} [[de|<financeiro@{r.d}>]]",
    corpo: ["Olá, {nome}.", "{m}", "[[dev|Peço a devolução de R$ {x}]] [[conta|{k}]].", "[[urg|{p}]]"],
    trechos: {
      de: { tipo: "texto", revela: "É o mesmo endereço de sempre deste cliente" },
      dev: {
        tipo: "texto",
        revela: "Saída de dinheiro da empresa",
        pista: "Devolução só depois de conferir se o pagamento caiu mesmo na conta.",
      },
      conta: {
        tipo: "texto",
        revela: "A conta não é a que fez o pagamento",
        pista: "Devolução volta para a conta de origem. Outro destino é sinal de golpe.",
      },
      urg: {
        tipo: "texto",
        revela: "Pressão para decidir rápido",
        pista: "A pressa tenta evitar a conferência do extrato.",
      },
    },
    certa: "confirmar",
    confiar: "Devolver o valor",
    golpe: "Devolução para conta trocada",
    caiu: "O e-mail do cliente tinha sido invadido. A empresa ficou sem o dinheiro e ainda deve ao cliente.",
    licao: "Confira o extrato, ligue para o contato do cadastro e devolva só para a conta de origem.",
    variacoes: {
      r: [
        { q: "Papelaria Girimum", d: "papelariagirimum.com.br" },
        { q: "Gráfica Tamoatá", d: "graficatamoata.com.br" },
        { q: "Livraria Sapoti", d: "livrariasapoti.com.br" },
      ],
      as: ["Pagamento em duplicidade", "Devolução de valor", "Pagamos a mais"],
      m: [
        "Pagamos a mesma fatura duas vezes.",
        "Houve um erro de digitação no nosso pagamento.",
        "Cancelamos parte do pedido.",
      ],
      x: ["7.420", "3.180", "11.900"],
      k: ["na conta do nosso sócio", "na conta nova indicada abaixo"],
      p: ["Precisamos disso ainda hoje para fechar o caixa.", "Nosso contador está esperando."],
    },
  },

  {
    id: "voz-clonada",
    nivel: 3,
    canal: "Ligação",
    estilo: "balao",
    quem: "{c.nome}, {c.cargo}",
    assunto: "{t.as}",
    situacao: "{t.s} Você tem o número de {c.nome} na agenda.",
    de: "[[de|{n}]]",
    corpo: [
      "{nome}, aqui é {c.a} {c.pri}.",
      "[[voz|{t.v}]]",
      "[[pag|Preciso que você faça {q} de R$ {x}.]]",
      "[[sig|{g}]]",
    ],
    trechos: {
      de: {
        tipo: "texto",
        revela: "Não é o número que você tem na agenda",
        pista: "Um contato diferente do habitual pede uma ligação de volta para o número conhecido.",
      },
      voz: {
        tipo: "texto",
        revela: "Parece mesmo {c.a} {c.pri}",
        pista: "Voz e rosto podem ser imitados por inteligência artificial. Parecer a pessoa já não prova que é ela.",
      },
      pag: {
        tipo: "texto",
        revela: "Pagamento fora do processo normal",
        pista: "Pedido de dinheiro por ligação precisa passar pela aprovação de sempre.",
      },
      sig: {
        tipo: "texto",
        revela: "Afasta você de quem poderia conferir",
        pista: "Segredo e pressa aparecem juntos em quase todo golpe contra o financeiro.",
      },
    },
    certa: "confirmar",
    confiar: "Fazer o pagamento",
    golpe: "Voz ou vídeo falso da chefia",
    caiu: "Era uma imitação feita por computador. {c.A} {c.pri} só soube do pagamento no dia seguinte.",
    licao:
      "Desligue e ligue de volta para o número que você já tem. Em 2024, a empresa Arup perdeu cerca de 25 milhões de dólares em uma reunião com vídeos falsos.",
    variacoes: {
      c: CHEFES,
      t: [
        {
          as: "Chamada de vídeo",
          s: "A imagem está um pouco travada.",
          v: "Minha câmera está ruim, mas você está me vendo, não é?",
        },
        {
          as: "Ligação de voz",
          s: "A voz é igual à que você conhece.",
          v: "Reconheceu minha voz, não é? Estou com pouco tempo.",
        },
      ],
      n: ["Número desconhecido", "Número de outro estado"],
      q: ["uma transferência", "três transferências, no total"],
      x: ["48.000", "27.500", "93.000"],
      g: [
        "É uma negociação sigilosa, não comente com a equipe.",
        "Não dá tempo de passar pela aprovação, depois eu explico.",
      ],
    },
  },

  {
    id: "arquivo-de-conhecido",
    nivel: 3,
    canal: "Chat",
    estilo: "balao",
    quem: "{c.nome}, {c.setor}",
    assunto: "Conversa no celular",
    situacao: "É o número de sempre de {c.nome}, mas vocês não combinaram nenhum arquivo.",
    de: "[[de|{c.nome}, contato salvo na sua agenda]]",
    corpo: ["{o}", "[[zip|{a}.zip]]", "[[pc|{p}]]"],
    trechos: {
      de: { tipo: "texto", revela: "O contato é verdadeiro, mas a conta pode estar infectada" },
      zip: {
        tipo: "anexo",
        revela: "Arquivo compactado, com um atalho (.lnk) dentro",
        pista: "Um comprovante ou orçamento costuma ser PDF ou imagem. Um atalho dentro de um .zip executa comandos.",
      },
      pc: {
        tipo: "texto",
        revela: "Insiste para você abrir no computador",
        pista: "O vírus só funciona no computador. Foi assim que o Sorvepotel se espalhou no Brasil em 2025.",
      },
    },
    certa: "confirmar",
    confiar: "Abrir no computador",
    golpe: "Vírus enviado por contato conhecido",
    caiu: "{c.A} {c.pri} nem sabia da mensagem. Em minutos, a sua conta mandou o mesmo arquivo para todos os seus contatos.",
    licao:
      "Arquivo inesperado de um conhecido? Ligue e pergunte se foi a pessoa quem enviou. Se não foi, avise também a TI.",
    variacoes: {
      c: COLEGAS,
      o: ["Oi, tudo bem?", "Boa tarde, segue o arquivo.", "Oi! Pode olhar para mim?"],
      a: ["COMPROVANTE_0912", "ORCAMENTO_4471", "PEDIDO_2086"],
      p: ["Só dá para visualizar no computador.", "Baixe no computador, no celular não abre."],
    },
  },
];
