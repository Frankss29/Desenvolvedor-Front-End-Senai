let redline = require('readline-sync');//importa o pacote redline-sync


let n1 = redline.question("Digite o primeiro número: ");//ler dado no console
let n2 = redline.question("Digite o segundo número: ");
let op = redline.question("Digite a operação: ");
let res;//undefined

n1 = parseFloat(n1);//convertendo texto em número real
n2 = parseFloat(n2);//convertendo texto em número real

if(op == "somar") {
    res = somar(n1, n2);
} else if(op == "subtrair") {
    res = subtrair(n1, n2);
} else if (op == "multiplicar"){
    res = multiplicar(n1, n2);
} else if (op == "dividir"){
    res = dividir(n1, n2);
} else {
    res = "Operação Inválida";
}

console.log( res );

// funções das 4 operações
function somar(n1, n2) {
    return n1 + n2;
}

function subtrair(n1, n2) {
    return n1 - n2;
}

function multiplicar(n1, n2) {
    return n1 * n2;
}

function dividir(n1, n2) {

    if(n2 == 0) {
        return 'Divisão por zero!!'
    } 
    
    
    return n1 / n2;
    
}
