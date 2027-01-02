import { defineConfig, devices } from "@playwright/test";

const PORTA = 4173;

/* Testa a versão final, a mesma que vai para o site, no computador e no celular. */
export default defineConfig({
  testDir: "testes/telas",
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${PORTA}/`, trace: "retain-on-failure" },
  projects: [
    { name: "computador", use: devices["Desktop Chrome"] },
    { name: "celular", use: devices["Pixel 7"] },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORTA} --strictPort`,
    port: PORTA,
  },
});
