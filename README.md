Nível 1 — básico
1. Sequência
5, 10, 15, 20, ?
2. Sequência
1, 2, 4, 8, 16, ?
3. Sequência
30, 25, 20, 15, ?
4. Par ou ímpar
O número 42 é par ou ímpar?
5. Maior número
[4, 18, 7, 25, 10]

Qual é o maior?

6. Menor número
[9, 3, 14, 1, 8]

Qual é o menor?

7. Soma
[5, 5, 10, 20]

Qual é a soma?

8. Média
[7, 8, 9]

Qual é a média?

Nível 2 — lógica de QA
9. Regra de aprovação
Nota >= 7 = aprovado
Nota < 7 = reprovado

Aluno: nota 7

Qual é o status?
// Aprovado

10. Login
Para acessar:
- precisa estar logado
- E a senha precisa estar correta

Logado: true
Senha correta: false

Pode acessar?
 //Não pode acessar

11. Desconto
Para ganhar desconto:
- precisa ser cliente premium
- OU ter cupom

Premium: false
Cupom: false

Ganha desconto?
//Não ganha desconto 

12. Bug de formulário
Regra:
O botão "ailCadastrar" só deve ativar quando nome, e-m e senha estiverem preenchidos.

Cenário:
Nome preenchido
E-mail preenchido
Senha vazia
Botão ativo

Existe bug?

13. Frete grátis
Regra:
Frete grátis para compras de R$100 ou mais.

Compra: R$100
Sistema: sem frete grátis

Está correto?

Nível 3 — JavaScript
14. Resultado do código
let idade = 16;

if (idade >= 18) {
  console.log("Pode entrar");
} else {
  console.log("Não pode entrar");
}

Qual será o resultado?

15. Resultado do código
let numero = 10;

if (numero % 2 === 0) {
  console.log("Par");
} else {
  console.log("Ímpar");
}

Qual será o resultado?

16. Array
const cursos = ["QA", "Cypress", "JavaScript"];

console.log(cursos.includes("Python"));

Qual será o resultado?

17. Contador
let contador = 0;

contador++;
contador++;
contador++;

console.log(contador);

Qual será o resultado?

18. For
for (let i = 0; i < 3; i++) {
  console.log(i);
}

Qual será o resultado?

Nível 4 — mais parecido com entrevista
19. Palíndromo
A palavra "radar" é palíndromo?
20. Contar letra
Na palavra "javascript", quantas vezes aparece a letra "a"?
21. Encontrar aprovado
const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Carlos", nota: 5 },
  { nome: "Richard", nota: 9 }
];

Quais alunos estão aprovados, considerando nota >= 7?

22. Teste de regra
Regra:
Usuários menores de 18 anos não podem comprar.

Cenário:
Usuário tem 17 anos.
Sistema permitiu compra.

Existe bug?

23. Teste de limite
Campo senha:
mínimo 8 caracteres.

Senha testada:
"1234567"

Deve aceitar ou bloquear?

24. Teste de limite
Campo senha:
mínimo 8 caracteres.

Senha testada:
"12345678"

Deve aceitar ou bloquear?