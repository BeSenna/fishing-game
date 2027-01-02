# Não morda a isca

[![Publicar](https://github.com/BeSenna/phishing-game/actions/workflows/publicar.yml/badge.svg)](https://github.com/BeSenna/phishing-game/actions/workflows/publicar.yml)

**[Jogar agora](https://besenna.github.io/phishing-game/)**

[![Uma mensagem falsa do banco, com quatro pistas destacadas e enganchadas por linhas de pesca, ao lado da explicação de cada uma](docs/captura.png)](https://besenna.github.io/phishing-game/)

Jogo de navegador que treina profissionais de escritório a reconhecer phishing. A pessoa digita o próprio nome, assume um cargo no financeiro de uma empresa fictícia e recebe 15 mensagens ao longo de uma semana: e-mails, SMS, conversas, uma ligação, uma notificação de acesso e um cartaz com QR code.

## Como se joga

1. Toque nos trechos sublinhados para ver o que há por trás deles, como o destino de um link ou o nome completo de um anexo.
2. Marque os trechos suspeitos.
3. Decida: **confiar**, **confirmar** ou **denunciar**.
4. Se for confirmar, escolha com quem: o contato que você já tinha ou o que veio na mensagem. Se for golpe e você perguntar pelo contato da mensagem, quem responde é o golpista.

Para sair no meio, clique em "Não morda a isca", no alto da tela. Enquanto a página estiver aberta, a partida continua da mesma mensagem; se você fechar ou recarregar, ela volta ao começo do dia.

São duas chances por dia. Quem confia em dois golpes no mesmo dia recomeça aquele dia.

O que você entrega pode voltar. Quem cai em um golpe na segunda recebe outro na quarta, feito com a senha, o cartão ou os dados que vazaram. No fim da semana, o relatório mostra seu ponto fraco: pressa, medo, autoridade, curiosidade, dinheiro fácil ou confiança.

| Situação                                                 | Pontos                |
| -------------------------------------------------------- | --------------------- |
| Decisão certa                                            | 100                   |
| Decisão segura, mas não a ideal                          | 50 ou 60              |
| Confirmar uma mensagem legítima pelo contato errado      | 30                    |
| Denunciar uma mensagem legítima                          | 20                    |
| Confiar em um golpe, ou confirmar com o próprio golpista | 0, e perde uma chance |
| Cada pista verdadeira marcada                            | +25                   |
| Cada trecho normal marcado                               | -10                   |

## Publicar no GitHub Pages

O GitHub Actions confere o projeto, gera a versão final e publica a cada envio para a `main`. O passo a passo está em `.github/workflows/publicar.yml`.

Na primeira vez, **antes de enviar o código**, abra **Settings > Pages** e escolha **GitHub Actions** em **Source**. Se a opção ficar em **Deploy from a branch**, o site mostra só "Carregando o jogo", porque o navegador não lê TypeScript.

O endereço é `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. Acompanhe a publicação na aba **Actions**.

Se você tem um blog Jekyll com o tema Chirpy em `SEU-USUARIO.github.io`, inclua `"/NOME-DO-REPOSITORIO"` em `pwa.cache.deny_paths`, no `_config.yml` do blog, **antes** de publicar. Sem isso, o blog pode guardar uma cópia do jogo no navegador e continuar mostrando a versão antiga, ou até um erro 404.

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
  validacao.ts        confere o que volta do armazenamento do navegador
  copia-antiga.ts     apaga cópias velhas do jogo guardadas por outro site do mesmo endereço
  partida.ts          estado e regras, sem contato com a tela
  perfil.ts           descobre o ponto fraco do jogador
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
| Falsa recuperação de dinheiro                             | [Monitor do Mercado, caso Recupera Fácil](https://monitordomercado.com.br/noticias/133860-voce-caiu-no-golpe-da-recupera-facil-saiba-como-funciona/)                   |
| Vírus enviado por contato conhecido                       | [Sophos, caso Sorvepotel, 2025](https://www.sophos.com/pt-br/blog/whatsapp-worm-targets-brazilian-banking-customers)                                                   |

Novos golpes surgem o tempo todo. Vale revisar as histórias pelo menos uma vez por ano.

As consequências ficam à parte, em `src/dados/consequencias.ts`. São cinco golpes, um para cada tipo de vazamento, e não entram no sorteio.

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

## Projetos parecidos

Há outros jogos sobre phishing, e vale conhecê-los:

- [Caça ao Phishing](https://github.com/GabrielDlara22/caca-ao-phishing): caixa de entrada simulada, em português.
- [Iscafina](https://github.com/deiabarbosa/iscafina): golpes brasileiros por e-mail, SMS e WhatsApp, em três níveis.
- [Phishing Sim](https://github.com/ManoelVictorD/phishing-sim): treino por canal, com modo para empresas.
- [Operação Phishing](https://github.com/matheusmathias365/gold-garden-turbo-light): quatro casos, em formato de minicurso.
- [Inbox, Please](https://github.com/Haytes/InboxPlease) e [Inbox Checker](https://github.com/BarakaFidel/Inbox-Inspector): análise de e-mails inspirada em _Papers, Please_, em inglês.
- [Phish Lake](https://github.com/ejan2018/phish-lake): pescaria em 3D em que os peixes trazem e-mails, em inglês.
- [Anti-Phishing Phil](https://cups.cs.cmu.edu/antiphishing_phil/) (2007) e [What.Hack](https://dl.acm.org/doi/10.1145/3290605.3300338) (2019): jogos acadêmicos que abriram esse caminho.

O que este propõe de diferente:

- **Confirmar também pode dar errado.** O jogador escolhe o contato, e o golpista pode estar do outro lado.
- **Os erros voltam.** O que vazou em um dia vira outro golpe dias depois.
- **O relatório fala do jogador**, e não só dos golpes: mostra qual emoção mais o engana.
- **As pistas são fisgadas.** Depois de cada decisão, linhas de pesca enganchadas no texto mostram o que era suspeito.

## Licença

Código sob a licença [MIT](LICENSE). As fontes têm licença própria, a SIL Open Font License 1.1, em `src/fontes/`.
