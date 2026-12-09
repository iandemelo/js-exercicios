
A Papelaria Ponto Final controla o estoque numa planilha de papel. Todo mês o dono descobre tarde demais que um produto acabou, e nunca sabe quanto dinheiro tem parado na prateleira.

Você foi contratado para criar um programa que gere o **relatório do estoque** automaticamente.

## Estrutura

Crie uma pasta chamada `estoque-papelaria` com os arquivos
  - index.html
  - functions.js
  - script.js

Cada arquivo tem um papel:

- **`functions.js`**: só as funções de cálculo do relatório.
- **`script.js`**: os dados e a função `gerarRelatorio()`, que usa as funções do `functions.js` e mostra o `alert`.
- **`index.html`**: um botão **"Gerar relatório"** com o atributo `onclick` chamando `gerarRelatorio()`.

O relatório **não** deve aparecer quando a página carrega. Ele só aparece quando alguém clica no botão.

> Atenção: no `index.html`, o `functions.js` precisa ser carregado **antes** do `script.js`.

## Os dados

Cada produto agora é um **objeto**, com nome, preço e quantidade:

```js
const produtos = [
  { nome: "Caderno", preco: 15, quantidade: 10 },
  { nome: "Caneta", preco: 2, quantidade: 50 },
  { nome: "Borracha", preco: 1, quantidade: 3 },
  { nome: "Mochila", preco: 80, quantidade: 2 },
  { nome: "Lápis", preco: 1, quantidade: 4 },
];
```

## O que você deve entregar

Ao clicar no botão, o programa deve mostrar, em um único `alert`, o seguinte relatório:

```
Relatório do estoque
Produtos cadastrados: 5
Valor total em estoque: R$ 417
Produtos acabando: 3
Produto mais caro: Mochila (R$ 80)
```

## Requisitos

No arquivo `functions.js`:

1. Crie a função `calcularValorEstoque(produtos)`, que **devolve** o valor total do estoque. O valor de cada produto é o **preço vezes a quantidade**.
2. Crie a função `contarProdutosAcabando(produtos, minimo)`, que **devolve** quantos produtos têm quantidade **menor** que o mínimo informado. No relatório, use o mínimo `5`.
3. Crie a função `produtoMaisCaro(produtos)`, que **devolve o objeto inteiro** do produto mais caro (e não só o preço).

No arquivo `script.js`:

4. Crie a função `gerarRelatorio()`, que chama as funções acima, monta o texto e mostra o `alert`.
5. A quantidade de produtos cadastrados deve ser descoberta pelo próprio programa.

## Regras

- Use um laço **`for`** para percorrer os produtos.
- As funções do `functions.js` **não** usam `alert`. Elas só calculam e devolvem o resultado. Quem mostra o relatório é a `gerarRelatorio()`.
- Nada é executado quando a página carrega: o `script.js` só **declara** os dados e a função. Quem dispara o relatório é o botão.
- É proibido escrever os resultados na mão, como `alert("Mais caro: Mochila")`. O programa precisa **calcular**.

## Teste de aceitação

Adicione o produto `{ nome: "Calculadora", preco: 90, quantidade: 1 }` no final do array, **sem mudar mais nenhuma linha**. Ao clicar no botão, o relatório deve mostrar:

```
Produtos cadastrados: 6
Valor total em estoque: R$ 507
Produtos acabando: 4
Produto mais caro: Calculadora (R$ 90)
```

Se o seu programa passou nesse teste, ele está pronto para o mundo real.

## Dica

Para pegar uma informação de dentro de um objeto, use o **ponto**: `produtos[i].preco`, `produtos[i].nome`. 😉

Na função `produtoMaisCaro`, guarde numa variável o **produto** campeão (o objeto), e não só o preço dele. Assim, no final, você tem o nome **e** o preço.

## Bônus (para quem terminar antes)

1. Crie no `functions.js` a função `contarItens(produtos)` e mostre no relatório o total de unidades no estoque: *"Total de itens: 69"*.
2. Crie no `functions.js` a função `listarProdutosAcabando(produtos, minimo)`, que **devolve um texto** com o nome dos produtos acabando, e mostre no relatório: *"Repor: Borracha, Mochila, Lápis"*.

## Por que estamos usando essas ferramentas?

| Ferramenta | Por quê? |
| --- | --- |
| **Objeto** | Um produto não é só um número: ele tem nome, preço e quantidade. O objeto junta essas informações num **único pacote**, e cada uma tem um nome (`preco`, `quantidade`) que explica o que ela é. |
| **Array de objetos** | A papelaria tem vários produtos. O array guarda **todos** eles, e cada posição tem um objeto completo. |
| **`for`** | Precisamos olhar **cada produto** do array, sem saber quantos existem. O `for` repete isso automaticamente. |
| **Funções** | Cada função resolve **um problema só**. Se o valor do estoque estiver errado, você sabe exatamente onde procurar. |
| **`functions.js` separado** | As funções de cálculo ficam num arquivo só delas. O `script.js` fica curto e fácil de ler, e as funções podem ser reaproveitadas em outra página. |
| **`onclick`** | O programa roda quando o usuário **pede**, e não sozinho ao abrir a página. Dá para clicar de novo e gerar o relatório quantas vezes quiser. |
