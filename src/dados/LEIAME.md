# Como escrever histórias

Cada história vira 20 mensagens, trocando as partes que variam. O arquivo depende da resposta certa:

| Arquivo                 | Resposta certa | Quando usar                                                                    |
| ----------------------- | -------------- | ------------------------------------------------------------------------------ |
| `golpes.ts`             | `denunciar`    | O remetente é falso.                                                           |
| `pedidos-arriscados.ts` | `confirmar`    | O remetente parece verdadeiro, mas o pedido exige confirmação por outro canal. |
| `legitimas.ts`          | `confiar`      | A mensagem é verdadeira. Não pode ter pistas.                                  |

## Exemplo

```js
{
  id: "link-falso",
  nivel: 1,
  canal: "E-mail",
  quem: "{p}",
  assunto: "{t.as}",
  de: "{p} [[de|<contato@{d}>]]",
  corpo: ["Oi, {nome}.", "{t.tx}", "[[link|Abrir documento]]"],
  trechos: {
    de: { tipo: "texto", revela: "O domínio é {d}" },
    link: { tipo: "link", revela: "O link leva para https://outro-site.com", pista: "O link sai da empresa." },
  },
  certa: "denunciar",
  confiar: "Abrir o documento",
  golpe: "Link falso",
  caiu: "O que acontece se a pessoa confiar.",
  licao: "O que ela deve aprender.",
  variacoes: {
    p: ["Ana", "Rui", "Bia"],
    d: ["exemplo.com", "exemplo.net", "exemplo.org"],
    t: [
      { as: "Assunto 1", tx: "Texto 1." },
      { as: "Assunto 2", tx: "Texto 2." },
      { as: "Assunto 3", tx: "Texto 3." },
    ],
  },
}
```

## Campos

- `id`: nome único, em minúsculas e com hífens. Não mude depois de publicar, porque o navegador dos jogadores guarda esse nome.
- `nivel`: dificuldade, de 1 a 3. As mais difíceis tendem a cair no fim da semana.
- `canal`: E-mail, SMS, Chat, Notificação, Ligação, Cartaz ou Página da web.
- `estilo` (opcional): `"balao"` para conversas ou `"cartaz"`.
- `situacao` (opcional): o que o jogador já sabe antes de ler.
- `de` e `corpo`: remetente e parágrafos.
- `trechos`: partes que o jogador pode examinar. No texto, use `[[id|texto visível]]`. O `tipo` é `link`, `anexo`, `imagem` ou `texto`. Com `pista`, o trecho é suspeito.
- `confiar`: o que significa confiar nesta mensagem. Aparece no botão.
- `golpe` e `caiu`: só para golpes e pedidos arriscados.
- `variacoes`: as listas de valores. `{p}` vira um item de `p`, e `{t.as}` vira o campo `as` de um item de `t`. As combinações precisam somar pelo menos 20 (no exemplo, 3 x 3 x 3 = 27).

`{nome}` é o nome digitado pelo jogador e só funciona em `de` e `corpo`.

Os campos estão descritos em `src/tipos.ts`. O editor avisa enquanto você escreve se faltar um campo, se houver um valor inválido ou se uma mensagem legítima tiver pista.

Depois de editar, rode `npm test`. Os testes acusam o que os tipos não veem: espaços sem preencher, trechos sem descrição, ids repetidos e poucas variações.

Se a história usar um endereço novo, rode também `npm run dominios`. Ele consulta os registros públicos e avisa se o endereço já tem dono, para o jogo não apresentar o site de alguém como golpe.
