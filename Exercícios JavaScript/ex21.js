// Faça um programa que receba 15 números inteiros e imprima na tela
// a somatória dos 15 números.

let entrada = require('readline-sync');
let total = 0;

for( let rodada = 1; rodada <= 15; rodada++ ){
    let numeroDigitado = entrada.question("Digite um número: ");//pega o número no console
    
    numeroDigitado = parseFloat(numeroDigitado);//converte em número
    total = total + numeroDigitado;//soma com o anterio
}

console.log("Somatório é " + total);