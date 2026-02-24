// Faça um programa que pergunte para o usuário a quantidade de números que ele quer digitar. Após isso crie um laço que exiba o número que o usuário digitar apenas se for PAR. Utilize a estrutura WHILE.

let entrada = require('readline-sync');

let qtdNumeros = entrada.question("Quantos números você quer digitar? ");//3
let inicio = 1;

while ( inicio <= qtdNumeros ) {
    let nDigitado = entrada.question("Digite um número: ");

    if( nDigitado % 2 == 0 ){//número é par?
        console.log("Número par digitado é " + nDigitado);
    }
    
    inicio++;
}