let readline = require('readline-sync');

let n1 = readline.questionFloat('Digite a primeira nota');
let n2 = readline.questionFloat('Digite a segunda nota');

let media = (n1 + n2) / 2;

console.log("Média é: " + media);