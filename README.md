# Não morda a isca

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

1. Envie a pasta inteira para a raiz de um repositório público.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Depois de alguns minutos, o jogo estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Não há etapa de build. O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão.

## Rodar no seu computador

O jogo usa módulos JavaScript, que o navegador não carrega com dois cliques no `index.html`. Use um servidor local:

```bash
npm start   # ou: python3 -m http.server 8000
```

Depois, abra `http://localhost:8000`.

Para trabalhar no código:

```bash
npm install       # só na primeira vez, para lint e formatação
npm test          # testes do conteúdo e das regras
npm run lint      # procura erros comuns
npm run format    # formata os arquivos
```

## Organização

```text
index.html            página única
css/                  um arquivo por tela, mais o base.css
fontes/               fontes e licenças
js/
  main.js             liga os eventos às regras e às telas
  config.js           dias, chances e pontos
  partida.js          estado e regras, sem contato com a tela
  sorteio.js          escolha das mensagens de cada partida
  mensagens.js        transforma histórias em mensagens
  armazenamento.js    dados salvos no navegador
  util.js             funções de apoio
  dados/              empresa fictícia, pessoas e histórias
  telas/              o HTML de cada tela
testes/               testes automáticos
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

O conteúdo fica em `js/dados/`. O formato, com exemplo, está em [js/dados/LEIAME.md](js/dados/LEIAME.md).

## Detalhes técnicos

- HTML, CSS e JavaScript puros, sem bibliotecas. As ferramentas do `package.json` servem só para desenvolver.
- Uma política de segurança de conteúdo (CSP) impede a página de carregar qualquer coisa de outros sites.
- Os links das mensagens são apenas texto. O jogo não abre nenhum endereço externo.
- Não coleta dados. O nome, o recorde, a partida atual e a lista de mensagens já vistas ficam só no `localStorage` do navegador.
- Funciona no celular e pelo teclado.
- Fontes Gabarito e Atkinson Hyperlegible, incluídas no projeto sob a licença SIL Open Font License 1.1.

Empresas, pessoas e endereços do jogo são fictícios. Qualquer semelhança é coincidência.
