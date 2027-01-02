/* Confere se os endereços inventados do jogo têm dono na vida real.

   O jogo mostra alguns deles como golpe, então não podem ser de ninguém.
   Sem argumentos, confere todos. Para conferir só alguns: npm run dominios -- a.com b.net
   Usa o RDAP, a consulta pública dos registros de domínio: 404 quer dizer livre. */

import { readdir, readFile } from "node:fs/promises";
import { setTimeout as esperar } from "node:timers/promises";

const PASTA = new URL("../src/dados/", import.meta.url);
const LISTA_DE_SERVIDORES = "https://data.iana.org/rdap/dns.json";
const PAUSA_MS = 1000;
const TENTATIVAS = 3;

/* Terminações que aparecem nas explicações, sem serem o endereço de alguém. */
const SO_TERMINACOES = new Set(["com.br", "gov.br", "jus.br"]);

/* "portal.empresa.com.br" vira "empresa.com.br"; "a.b.info" vira "b.info". */
function dominioRegistravel(endereco) {
  const partes = endereco.split(".");
  return partes.slice(endereco.endsWith(".com.br") ? -3 : -2).join(".");
}

/* Tira os espaços de variação, como {t.as}, para não confundi-los com endereços. */
function extrairDominios(texto, terminacoes) {
  const enderecos = texto.replace(/\{\w+(\.\w+)?\}/g, " ").match(/[a-z0-9-]+(\.[a-z0-9-]+)+/g) ?? [];
  const dominios = enderecos
    .filter((endereco) => terminacoes.has(endereco.split(".").at(-1) ?? ""))
    .map(dominioRegistravel)
    .filter((dominio) => !SO_TERMINACOES.has(dominio));
  return new Set(dominios);
}

async function consultar(dominio, servidor) {
  for (let tentativa = 1; tentativa <= TENTATIVAS; tentativa++) {
    try {
      const { status } = await fetch(new URL(`domain/${dominio}`, servidor), { signal: AbortSignal.timeout(15_000) });
      if (status === 404) return "livre";
      if (status === 200) return "TEM DONO";
    } catch {
      // sem resposta: tenta de novo
    }
    await esperar(PAUSA_MS * 5 * tentativa);
  }
  return "não deu para conferir";
}

async function dominiosDoJogo(terminacoes) {
  const arquivos = (await readdir(PASTA)).filter((nome) => nome.endsWith(".ts"));
  const textos = await Promise.all(arquivos.map((nome) => readFile(new URL(nome, PASTA), "utf8")));
  return [...extrairDominios(textos.join("\n"), terminacoes)].sort();
}

async function principal() {
  const { services } = await (await fetch(LISTA_DE_SERVIDORES)).json();
  const servidores = new Map(services.flatMap(([terminacoes, [url]]) => terminacoes.map((t) => [t, url])));
  servidores.delete("zip"); // no jogo, .zip é sempre um arquivo

  const pedidos = process.argv.slice(2);
  const dominios = pedidos.length > 0 ? pedidos : await dominiosDoJogo(new Set(servidores.keys()));

  const problemas = [];
  for (const dominio of dominios) {
    const servidor = servidores.get(dominio.split(".").at(-1));
    const situacao = servidor ? await consultar(dominio, servidor) : "não deu para conferir";
    console.log(`${situacao.padEnd(22)} ${dominio}`);
    if (situacao !== "livre") problemas.push(`${dominio} (${situacao})`);
    await esperar(PAUSA_MS);
  }

  console.log(`\n${dominios.length} endereços conferidos.`);
  if (problemas.length > 0) console.log(`Veja estes:\n- ${problemas.join("\n- ")}`);
  if (problemas.some((problema) => problema.includes("TEM DONO"))) process.exitCode = 1;
}

await principal();
