import { defineConfig } from "vitest/config";
import type { Plugin } from "vite";

const POLITICA = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "style-src-attr 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

/* Só no build: o servidor de desenvolvimento injeta estilos e usa WebSocket, que a política bloquearia. */
const politicaDeSeguranca = (): Plugin => ({
  name: "politica-de-seguranca",
  apply: "build",
  transformIndexHtml: () => [
    { tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: POLITICA }, injectTo: "head-prepend" },
  ],
});

export default defineConfig({
  base: "./", // caminhos relativos funcionam em qualquer nome de repositório
  build: { assetsInlineLimit: 0 },
  plugins: [politicaDeSeguranca()],
  test: { include: ["testes/**/*.test.ts"] },
});
