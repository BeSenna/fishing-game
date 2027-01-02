# Não morda a isca

[![Publicar](https://github.com/BeSenna/phishing-game/actions/workflows/publicar.yml/badge.svg)](https://github.com/BeSenna/phishing-game/actions/workflows/publicar.yml)

**[Jogar agora](https://besenna.github.io/phishing-game/)**

[![Uma mensagem falsa do banco, com quatro pistas destacadas e enganchadas por linhas de pesca, ao lado da explicação de cada uma](docs/captura.png)](https://besenna.github.io/phishing-game/)

Jogo de navegador que treina profissionais de escritório a reconhecer phishing. A pessoa digita o próprio nome, assume um cargo no financeiro de uma empresa fictícia e recebe 15 mensagens ao longo de uma semana: e-mails, SMS, conversas, uma ligação, uma notificação de acesso e um cartaz com QR code.

## Como se joga

1. Toque nos trechos sublinhados para ver o que há por trás deles, como o destino de um link ou o nome completo de um anexo.
2. Marque os trechos suspeitos.
3. Decida: **confiar**, **confirmar** por um contato conhecido ou **denunciar**.

São duas chances por dia. Quem confia em dois golpes no mesmo dia recomeça aquele dia.

| Situação                        | Pontos                |
| ------------------------------- | --------------------- |
| Decisão certa                   | 100                   |
| Decisão segura, mas não a ideal | 50 ou 60              |
| Denunciar uma mensagem legítima | 20                    |
| Confiar em um golpe             | 0, e perde uma chance |
| Cada pista verdadeira marcada   | +25                   |
| Cada trecho normal marcado      | -10                   |

## Publicar no GitHub Pages

O GitHub Actions confere o projeto, gera a versão final e publica a cada envio para a `main`. O passo a passo está em `.github/workflows/publicar.yml`.

Na primeira vez, **antes de enviar o código**, abra **Settings > Pages** e escolha **GitHub Actions** em **Source**. Se a opção ficar em **Deploy from a branch**, o site mostra só "Carregando o jogo", porque o navegador não lê TypeScript.

O endereço é `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. Acompanhe a publicação na aba **Actions**.

## Rodar no seu computador

Requer Node.js 22.12 ou mais recente.

```bash
npm install
npm run dev       # abre um servidor local que atualiza a cada mudança
```

| Comando              | O que faz                                                       |
| -------------------- | --------------------------------------------------------------- |
| `npm run check`      | tipos, lint, formatação e testes das regras                     |
| `npm test`           | só os testes das regras e do conteúdo                           |
| `npm run test:telas` | joga a versão final em um navegador, no computador e no celular |
| `npm run format`     | formata os arquivos                                             |
| `npm run dominios`   | confere se algum endereço inventado do jogo tem dono            |
| `npm run build`      | gera a versão final em `dist/`                                  |
| `npm run preview`    | mostra a versão final, para conferir antes de enviar            |

Antes do primeiro `npm run test:telas`, instale o navegador de testes com `npx playwright install chromium`.

## Organização

```text
index.html            página única
public/               arquivos copiados sem alteração
src/
  main.ts             liga os eventos às regras e às telas
  tipos.ts            formatos de dados do jogo
  config.ts           dias, chances e pontos
  partida.ts          estado e regras, sem contato com a tela
  sorteio.ts          escolha das mensagens de cada partida
  mensagens.ts        transforma histórias em mensagens
  armazenamento.ts    dados salvos no navegador
  util.ts             funções de apoio
  dados/              empresa fictícia, pessoas e histórias
  telas/              o HTML de cada tela
  estilos/            um arquivo por tela, mais o base.css
  fontes/             fontes e licenças
testes/               testes das regras, do conteúdo e, em telas/, do jogo no navegador
```

As regras não conhecem a tela, e as telas não decidem regras. Por isso, dá para testar o jogo sem navegador e mudar o visual sem mexer na pontuação.

## Banco de mensagens

São 1.040 mensagens, montadas a partir de 52 histórias com 20 variações cada. As variações mudam detalhes como remetente, domínio, assunto, valor e prazo. Cada partida sorteia 15, sempre com uma mistura de golpes, pedidos que exigem confirmação e mensagens legítimas.

O navegador guarda quais mensagens a pessoa já viu. Só há repetição depois de cerca de 60 partidas, e o sorteio dá preferência às histórias que não aparecem há mais tempo. Repetir um dia perdido também traz mensagens novas.

## Base em casos reais

As histórias reproduzem técnicas documentadas entre 2016 e 2026. Os textos são originais, e as empresas, fictícias. Principais referências:

| No jogo                                                   | Referência                                                                                                                                                             |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Taxa falsa de entrega por SMS                             | [Alerta dos Correios, 2024](https://www.agazeta.com.br/brasil/correios-alertam-sobre-golpe-cobrando-taxa-para-retirar-encomenda-0824)                                  |
| Falso gerente, falsa central e acesso remoto              | [Febraban, via Agência Brasil, 2024](https://agenciabrasil.ebc.com.br/economia/noticia/2024-01/como-evitar-cair-em-golpes-bancarios)                                   |
| Número novo no celular                                    | [Nubank](https://blog.nubank.com.br/golpe-do-novo-numero/)                                                                                                             |
| Falsa restituição                                         | [Alerta do Banco Central](https://borainvestir.b3.com.br/noticias/bc-alerta-sobre-aumento-de-golpes-no-sistema-de-valores-a-receber/)                                  |
| Intimação de protesto                                     | [Cartórios e IEPTB, 2022](https://www.correiobraziliense.com.br/brasil/2022/07/amp/5025019-cartorios-alertam-para-golpe-com-intimacoes-falsas-de-dividas.html)         |
| Cobrança e notificação com vírus                          | [ESET, caso Grandoreiro, 2022](https://www.welivesecurity.com/br/2022/07/25/fatura-falsa-criminosos-se-fazem-passar-por-operadora-para-propagar-o-trojan-grandoreiro/) |
| Troca de conta, dados de funcionários e desvio de salário | [FBI/IC3, 2019](https://www.ic3.gov/PSA/2019/PSA190910)                                                                                                                |
| Vale-presente a pedido do chefe                           | [FBI/IC3, 2018](https://www.ic3.gov/media/2018/181024.aspx)                                                                                                            |
| Aprovação de acesso por cansaço                           | [Invasão da Uber, 2022](https://www.darkreading.com/cyberattacks-data-breaches/uber-breach-external-contractor-mfa-bombing-attack)                                     |
| Voz ou vídeo falso da chefia                              | [Caso Arup, 2024](https://www.weforum.org/stories/emerging-technologies/deepfake-ai-cybercrime-arup/)                                                                  |
| Domínio parecido, com "rn" no lugar de "m"                | [Netcraft](https://www.netcraft.com/blog/the-lowest-tech-homoglyph-that-wont-die)                                                                                      |
| Temas de RH e TI                                          | [KnowBe4, 2025](https://www.knowbe4.com/press/knowbe4-releases-q1-2025-phishing-report-with-internal-communications-dominating)                                        |
| QR code falso                                             | [CBC, 2025](https://www.cbc.ca/lite/story/1.7587253)                                                                                                                   |
| Falsa agência de viagem                                   | [Olhar Digital, 2025](https://olhardigital.com.br/2025/11/11/seguranca/golpe-faz-voce-pagar-em-dobro-pela-sua-reserva/)                                                |
| Convite de reunião falso                                  | [Cofense, 2026](https://cofense.com/blog/invitation-to-trouble-the-rise-of-calendar-phishing-attacks)                                                                  |
| Anexos .iso e .lnk                                        | [Canaltech, 2022](https://canaltech.com.br/seguranca/bloqueio-de-macros-da-microsoft-faz-cibecriminosos-mudarem-campanhas-de-phishing-222050/)                         |
| "É você neste vídeo?"                                     | [Sophos](https://www.sophos.com/en-us/blog/is-it-you-in-the-video-dont-fall-for-this-messenger-scam)                                                                   |
| Devolução para conta trocada                              | [Febraban, via Tecnoblog](https://tecnoblog.net/noticias/febraban-tome-cuidado-com-o-golpe-do-pix-errado/)                                                             |
| Verificação falsa (ClickFix)                              | [Canaltech](https://canaltech.com.br/seguranca/clickfix-captchas-falsos-levam-usuarios-a-baixar-malware-de-acesso-remoto/)                                             |
| Vírus enviado por contato conhecido                       | [Sophos, caso Sorvepotel, 2025](https://www.sophos.com/pt-br/blog/whatsapp-worm-targets-brazilian-banking-customers)                                                   |

Novos golpes surgem o tempo todo. Vale revisar as histórias pelo menos uma vez por ano.

## Editar ou criar histórias

O conteúdo fica em `src/dados/`. O formato, com exemplo, está em [src/dados/LEIAME.md](src/dados/LEIAME.md).

## Detalhes técnicos

- TypeScript, HTML e CSS, sem bibliotecas no navegador. As ferramentas do `package.json` (Vite, Vitest, Playwright, ESLint e Prettier) servem só para desenvolver.
- Uma política de segurança de conteúdo (CSP) impede a página de carregar qualquer coisa de outros sites.
- Os links das mensagens são apenas texto. O jogo não abre nenhum endereço externo.
- Não coleta dados. O nome, o recorde, a partida atual e a lista de mensagens já vistas ficam só no `localStorage` do navegador.
- Funciona no celular e pelo teclado.
- Fontes Gabarito e Atkinson Hyperlegible, incluídas no projeto sob a licença SIL Open Font License 1.1.

Empresas, pessoas e endereços do jogo são fictícios. Qualquer semelhança é coincidência.

## Licença

Código sob a licença [MIT](LICENSE). As fontes têm licença própria, a SIL Open Font License 1.1, em `src/fontes/`.
