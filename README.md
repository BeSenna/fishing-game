# Não morda a isca

Jogo de navegador que treina profissionais de escritório a reconhecer phishing. A pessoa digita o próprio nome, assume um cargo no financeiro de uma empresa fictícia e recebe 15 mensagens ao longo de uma semana: e-mails, SMS, conversas, uma ligação, uma notificação de acesso e um cartaz com QR code.

## Como se joga

1. Toque nos trechos sublinhados para ver o que há por trás deles, como o destino de um link ou o nome completo de um anexo.
2. Marque os trechos suspeitos.
3. Decida: **confiar**, **confirmar** por um contato conhecido ou **denunciar**.

São duas chances por dia. Quem confia em dois golpes no mesmo dia recomeça aquele dia.

| Situação | Pontos |
| --- | --- |
| Decisão certa | 100 |
| Decisão segura, mas não a ideal | 50 ou 60 |
| Denunciar uma mensagem legítima | 20 |
| Confiar em um golpe | 0, e perde uma chance |
| Cada pista verdadeira marcada | +25 |
| Cada trecho normal marcado | -10 |

## Publicar no GitHub Pages

1. Crie um repositório público e envie `index.html` e `README.md` para a raiz.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Depois de alguns minutos, o jogo estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Se você já tem um site no GitHub Pages, também pode colocar o `index.html` em uma pasta dele, por exemplo `jogo/`.

## Editar as mensagens

Todo o conteúdo está no começo do `<script>`, em `index.html`, na constante `SEMANA`. Um comentário logo acima explica cada campo. Exemplo:

```js
{ canal:"E-mail", hora:"9h00", quem:"Fulana", assunto:"Assunto da mensagem",
  de:"Fulana [[de|<fulana@exemplo.com>]]",
  corpo:["Oi, {nome}.", "[[link|Abrir documento]]"],
  trechos:{
    de:{tipo:"texto", revela:"O domínio é exemplo.com"},
    link:{tipo:"link", revela:"O link leva para https://outro-site.com", pista:"O link sai da empresa."}
  },
  certa:"denunciar", confiar:"Abrir o documento", golpe:"Link falso",
  caiu:"O que acontece se a pessoa confiar.",
  licao:"O que ela deve aprender." }
```

Escreva `{nome}` em `de` ou `corpo` para usar o nome que a pessoa digitou.

O total de mensagens e a pontuação máxima se ajustam sozinhos.

## Detalhes técnicos

- Um único arquivo HTML, sem dependências, etapa de build ou servidor.
- Os links das mensagens são apenas texto. O jogo não abre nenhum endereço externo.
- Não coleta dados. O nome, o recorde e o dia atual ficam só no `localStorage` do navegador.
- Funciona no celular e pelo teclado.
- Fontes Gabarito e Atkinson Hyperlegible embutidas, sob a licença SIL Open Font License 1.1.

Empresas, pessoas e endereços do jogo são fictícios. Qualquer semelhança é coincidência.
