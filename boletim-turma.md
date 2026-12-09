
No fim do semestre, a coordenadora da escola precisa saber como foi a turma: a média geral, quem passou, quem reprovou e quem foi o destaque. Hoje ela faz tudo na mão, aluno por aluno.

Você foi chamado para criar o programa que gera o **boletim da turma**.

## Estrutura

Crie uma pasta chamada `boletim-turma` com os arquivos
  - index.html
  - functions.js
  - script.js

Cada arquivo tem um papel:

- **`functions.js`**: só as funções de cálculo do boletim.
- **`script.js`**: os dados e a função `gerarBoletim()`, que usa as funções do `functions.js` e mostra o `alert`.
- **`index.html`**: um botão **"Gerar boletim"** com o atributo `onclick` chamando `gerarBoletim()`.

O boletim **não** deve aparecer quando a página carrega. Ele só aparece quando alguém clica no botão.

> Atenção: no `index.html`, o `functions.js` precisa ser carregado **antes** do `script.js`.

## Os dados

Cada aluno é um **objeto**, com nome, nota final e número de faltas:

```js
const alunos = [
  { nome: "Ana", nota: 8, faltas: 2 },
  { nome: "Bruno", nota: 5, faltas: 6 },
  { nome: "Carla", nota: 9, faltas: 0 },
  { nome: "Diego", nota: 6, faltas: 1 },
  { nome: "Elisa", nota: 7, faltas: 9 },
  { nome: "Felipe", nota: 4, faltas: 3 },
];
```

## A regra da escola

Um aluno está **aprovado** quando as **duas** condições são verdadeiras:

- a nota é **maior ou igual a 6**;
- as faltas são **no máximo 5**.

Se uma das duas falhar, o aluno está reprovado.

## O que você deve entregar

Ao clicar no botão, o programa deve mostrar, em um único `alert`, o seguinte boletim:

```
Boletim da turma
Total de alunos: 6
Média da turma: 6.5
Aprovados: 3
Reprovados: 3
Melhor aluno: Carla (nota 9)
```

## Requisitos

No arquivo `functions.js`:

1. Crie a função `estaAprovado(aluno)`, que recebe **um único aluno** (um objeto) e **devolve** `true` ou `false`.
2. Crie a função `calcularMediaDaTurma(alunos)`, que **devolve** a média das notas da turma.
3. Crie a função `contarAprovados(alunos)`, que **devolve** quantos alunos foram aprovados. Ela deve **usar** a função `estaAprovado`.
4. Crie a função `melhorAluno(alunos)`, que **devolve o objeto inteiro** do aluno com a maior nota.

No arquivo `script.js`:

5. Crie a função `gerarBoletim()`, que chama as funções acima, monta o texto e mostra o `alert`.
6. O total de alunos e a quantidade de reprovados devem ser descobertos pelo próprio programa.

## Regras

- Use um laço **`for`** para percorrer os alunos.
- As funções do `functions.js` **não** usam `alert`. Elas só calculam e devolvem o resultado. Quem mostra o boletim é a `gerarBoletim()`.
- A regra de aprovação fica escrita em **um único lugar**: dentro de `estaAprovado`.
- Nada é executado quando a página carrega: o `script.js` só **declara** os dados e a função. Quem dispara o boletim é o botão.
- É proibido escrever os resultados na mão. O programa precisa **calcular**.

## Teste de aceitação

Adicione a aluna `{ nome: "Gabi", nota: 10, faltas: 4 }` no final do array, sem mudar mais nenhuma linha. Ao clicar no botão, o boletim deve mostrar:

```
Total de alunos: 7
Média da turma: 7
Aprovados: 4
Reprovados: 3
Melhor aluno: Gabi (nota 10)
```

## Dica

Repare na Elisa: ela tirou 7, mas reprovou. Para juntar as duas condições num `if`, use o **`&&`** (e). 😉

Os reprovados não precisam de uma função nova: se você sabe o total e sabe quantos foram aprovados...

## Bônus (para quem terminar antes)

1. Crie no `functions.js` a função `listarReprovados(alunos)`, que **devolve um texto** com o nome dos reprovados, e mostre no boletim: *"Reprovados: Bruno, Elisa, Felipe"*.
2. Crie no `functions.js` a função `motivoReprovacao(aluno)`, que devolve `"nota"`, `"faltas"` ou `"nota e faltas"`, e mostre o motivo ao lado de cada reprovado: *"Elisa (faltas)"*.

> Dica: a função `motivoReprovacao` também recebe **um único aluno**, igual à `estaAprovado`.

## Por que estamos usando essas ferramentas?

| Ferramenta | Por quê? |
| --- | --- |
| **Objeto** | Nota e faltas de um aluno andam **juntas**. Se elas ficassem em dois arrays separados, bastaria um erro de posição para a nota da Ana ir parar no Bruno. No objeto, cada aluno carrega as próprias informações. |
| **Função que recebe um objeto** | `estaAprovado(aluno)` resolve o problema para **um** aluno. Depois, as outras funções só precisam chamá-la para cada aluno da lista. Se a escola mudar a regra, você muda em um lugar só. |
| **`for`** | Precisamos olhar **cada aluno** da turma, sem saber quantos existem. |
| **`&&`** | A aprovação depende de **duas** condições ao mesmo tempo. |
| **`functions.js` separado** | As regras e os cálculos ficam num arquivo só deles. O `script.js` só junta os resultados e mostra o boletim. |
| **`onclick`** | O boletim é gerado quando a coordenadora **pede**, e não sozinho ao abrir a página. |
