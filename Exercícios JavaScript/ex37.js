// Faça um programa que contenha um array tamanho 10. Solicite ao usuário que digite números pares, inteiros, e os guarde no vetor. Para isso utilize a estrutura de repetição WHILE. Ao final, exiba todos os valores com a estrutura de repetição FOR. Exibir também o total dos números pares capturados.

let entrada = require('readline-sync');

//pegar os dados do usuario
//verificar se o número é par
//guardar o número par dentro do array
//exibir os dados com o for
let numeros = [];//array vazio
let contador = 1;//início da contagem

// Capturar os dados - Entrada

while (contador <= 3) {
    let numeroDigitado = entrada.questionInt("Digite um número par: ");

    if(numeroDigitado % 2 == 0){//número realmente é par
        numeros.push(numeroDigitado);
    }

    contador++;
}

console.clear();
// Exibir os dados - saída
let soma = 0;//vamos exibir a soma dos números pares capturados
for (let index = 0; index < numeros.length; index++) {
    console.log( `Número par digitado: ${numeros[index]}` );
    soma = soma + numeros[index];
}

console.log(" ");
console.log(`TOTAL DE NÚMEROS PARES CAPTURADOS: ${soma}`);