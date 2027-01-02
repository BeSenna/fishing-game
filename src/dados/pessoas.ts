/* Listas de pessoas e domínios reaproveitadas pelas histórias. */

export const COLEGAS = [
  { nome: "Bruno Tavares", pri: "Bruno", a: "o", A: "O", ele: "ele", setor: "vendas", mail: "bruno.tavares" },
  { nome: "Lívia Antunes", pri: "Lívia", a: "a", A: "A", ele: "ela", setor: "marketing", mail: "livia.antunes" },
  { nome: "Otávio Reis", pri: "Otávio", a: "o", A: "O", ele: "ele", setor: "logística", mail: "otavio.reis" },
  { nome: "Jussara Maia", pri: "Jussara", a: "a", A: "A", ele: "ela", setor: "compras", mail: "jussara.maia" },
  { nome: "Davi Lacerda", pri: "Davi", a: "o", A: "O", ele: "ele", setor: "estoque", mail: "davi.lacerda" },
  { nome: "Tainá Borges", pri: "Tainá", a: "a", A: "A", ele: "ela", setor: "qualidade", mail: "taina.borges" },
];
export const CHEFES = [
  {
    nome: "Regina Falcão",
    pri: "Regina",
    a: "a",
    A: "A",
    ele: "ela",
    cargo: "diretora financeira",
    mail: "regina.falcao",
  },
  { nome: "Hélio Barros", pri: "Hélio", a: "o", A: "O", ele: "ele", cargo: "diretor comercial", mail: "helio.barros" },
  { nome: "Sônia Vidal", pri: "Sônia", a: "a", A: "A", ele: "ela", cargo: "diretora geral", mail: "sonia.vidal" },
];
export const CONTATOS = [
  // pessoas dos parceiros oficiais
  {
    nome: "Paulo Nery",
    pri: "Paulo",
    a: "o",
    A: "O",
    emp: "Vaivém Cargas",
    art: "a",
    dom: "vaivemcargas.com.br",
    mail: "paulo.nery",
  },
  {
    nome: "Marta Queiroz",
    pri: "Marta",
    a: "a",
    A: "A",
    emp: "Viajumba",
    art: "a",
    dom: "viajumba.com.br",
    mail: "marta.queiroz",
  },
  {
    nome: "Renan Pires",
    pri: "Renan",
    a: "o",
    A: "O",
    emp: "Firmapapiro",
    art: "o",
    dom: "firmapapiro.com.br",
    mail: "renan.pires",
  },
];
export const PARECIDOS = [
  // imitações do domínio da empresa
  {
    d: "rniguelescote.com.br",
    ex: "É “rniguel”, com R e N no lugar do M. Lidas depressa, as letras “rn” parecem um “m”.",
  },
  { d: "miguelescole.com.br", ex: "Está escrito “escole”, com L, e não “escote”. Uma letra muda o dono do endereço." },
  { d: "niguelescote.com.br", ex: "É “niguel”, com N no lugar do M." },
  { d: "miguelescote.net", ex: "O endereço termina em “.net”, e não em “.com.br”. É outro domínio." },
  { d: "miguelescotte.com.br", ex: "Há um T a mais em “escote”." },
];
export const DISFARCES = [
  // domínios que só usam o nome da empresa como enfeite
  { d: "miguelescote-webmail.com" },
  { d: "suporte-miguelescote.net" },
  { d: "miguelescote.com.br.acesso-conta.net" },
  { d: "portal-miguelescote.info" },
  { d: "miguelescote.contas-ativas.com" },
];
