import { test as base, expect, type Page } from "@playwright/test";
import { idsDasPistas, montarMensagem } from "../../src/mensagens";
import type { DadosSalvos, Mensagem } from "../../src/tipos";
import { semanaFixa } from "../semana-fixa";

const CHAVE = "nao-morda-a-isca";

/* Todo teste falha se a página registrar um erro, inclusive bloqueios da política de segurança. */
const test = base.extend<{ erros: string[] }>({
  erros: [
    async ({ page }, use) => {
      const erros: string[] = [];
      page.on("pageerror", (erro) => erros.push(erro.message));
      page.on("console", (mensagem) => {
        if (mensagem.type() === "error") erros.push(mensagem.text());
      });
      await use(erros);
      expect(erros).toEqual([]);
    },
    { auto: true },
  ],
});

/* Abre o jogo com uma partida de mensagens conhecidas, salva no começo da terça-feira. */
async function continuarNaTerca(page: Page, nome = "Marina") {
  const salvos: DadosSalvos = {
    nome,
    jogo: { rodada: semanaFixa(), dia: 1, pontos: 0, historico: [] },
  };
  await page.goto("./");
  await page.evaluate(([chave, dados]) => localStorage.setItem(chave, dados), [CHAVE, JSON.stringify(salvos)] as const);
  await page.reload();
  await page.getByRole("button", { name: "Continuar de terça" }).click();
}

async function comecar(page: Page, nome: string) {
  await page.goto("./");
  await page.getByLabel("Qual é o seu nome?").fill(nome);
  await page.getByRole("button", { name: "Começar a segunda-feira" }).click();
}

async function mensagensDoDia(page: Page): Promise<Mensagem[]> {
  const texto = await page.evaluate((chave) => localStorage.getItem(chave), CHAVE);
  const { jogo } = JSON.parse(texto ?? "{}") as DadosSalvos;
  return (jogo?.rodada[jogo.dia] ?? []).map(montarMensagem);
}

const decidir = (page: Page, escolha: string) => page.locator(`[data-decisao="${escolha}"]`).click();
const avancar = (page: Page) => page.locator('[data-acao="avancar"]').click();

test("a capa avisa que tudo é fictício", async ({ page }) => {
  await page.goto("./");
  await expect(
    page.getByText("Todos os nomes, empresas, endereços e e-mails das mensagens são fictícios."),
  ).toBeVisible();
});

test("não começa sem nome", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Começar a segunda-feira" }).click();
  await expect(page.getByRole("alert")).toHaveText("Digite seu nome para começar.");
});

test("uma semana perfeita chega ao relatório com 100%", async ({ page }) => {
  await comecar(page, "Marina");
  for (let dia = 0; dia < 5; dia++) {
    for (const mensagem of await mensagensDoDia(page)) {
      for (const pista of idsDasPistas(mensagem)) {
        await page.locator(`[data-id="${pista}"]`).click();
        await page.getByRole("button", { name: "Marcar como suspeito" }).click();
      }
      const fechar = page.getByRole("button", { name: "Fechar", exact: true });
      if (await fechar.isVisible()) await fechar.click();
      await decidir(page, mensagem.certa);
      await avancar(page);
    }
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nenhuma isca mordida");
  await expect(page.locator(".folha")).toContainText("(100%)");
});

test("cair em dois golpes para a empresa, e o dia recomeça", async ({ page }) => {
  await continuarNaTerca(page);
  for (let i = 0; i < 2; i++) {
    await decidir(page, "confiar");
    await expect(page.getByRole("heading", { name: "Você mordeu a isca" })).toBeVisible();
    await avancar(page);
  }
  await expect(page.getByRole("heading", { name: "A empresa parou" })).toBeVisible();
  await page.getByRole("button", { name: "Tentar terça de novo" }).click();
  await expect(page.locator(".dias .hoje")).toHaveText("Terça");
  await expect(page.getByRole("heading", { name: "O que você faz?" })).toBeVisible();
});

test("o resultado mostra as pistas que escaparam e desenha as linhas", async ({ page }) => {
  await continuarNaTerca(page);
  const [mensagem] = await mensagensDoDia(page);
  const pistas = mensagem ? idsDasPistas(mensagem).length : 0;
  await decidir(page, "denunciar");
  await expect(page.locator(".escapou")).toHaveCount(pistas);
  await expect(page.locator(".linhas path")).toHaveCount(pistas);
});

test("dá para examinar e marcar um trecho pelo teclado", async ({ page }) => {
  await continuarNaTerca(page);
  const trecho = page.locator(".trecho").first();
  await trecho.press("Enter");
  await expect(page.getByRole("heading", { name: "Você examinou" })).toBeVisible();
  await page.getByRole("button", { name: "Marcar como suspeito" }).press("Enter");
  await expect(page.getByRole("button", { name: "Marcado como suspeito" })).toBeFocused();
  await expect(trecho).toHaveClass(/marcado/);
});

test("o nome digitado aparece na mensagem e nunca vira HTML", async ({ page }) => {
  const nome = '<b id="x">Zé</b> [[de|x]]';
  await continuarNaTerca(page, nome);
  await decidir(page, "denunciar");
  await avancar(page);
  await expect(page.locator(".msg-corpo")).toContainText(nome);
  await expect(page.locator("#x")).toHaveCount(0);
});

test("nada passa da largura da tela", async ({ page }) => {
  await continuarNaTerca(page);
  const sobra = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(await sobra()).toBeLessThanOrEqual(0);
  await decidir(page, "denunciar");
  expect(await sobra()).toBeLessThanOrEqual(0);
});
