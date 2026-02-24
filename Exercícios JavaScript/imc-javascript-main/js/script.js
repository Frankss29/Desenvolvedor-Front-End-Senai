
function calcularIMC(p, a) {
    return p / (a * a);
}

/*
    Resultado	        Situação
    Menor que 18.5      Magreza Severa
    Entre 18.5 e 24.99	Peso normal
    Entre 25 e 29.99	Acima do peso
    Entre 30 e 34.99	Obesidade I
    Entre 35 e 39.99	Obesidade II (severa)
    Acima de 40	        Cuidado!!! else
*/
function geraSituacao(i) {
    //recebe o imc e retorna o texto     
    if (i < 18.5) {
        return "Magreza Severa";
    } else if (i >= 18.5 && i <= 24.99) {
        return "Peso Normal";
    } else if (i >= 25 && i <= 29.99) {
        return "Acima do Peso";
    } else if (i >= 30 && i <= 34.99) {
        return "Obesidade I";
    } else if (i >= 35 && i <= 39.99) {
        return "Obesidade II";
    } else {
        return "Cuidado!!";
    }
}

function exibeDados(nome, altura, peso, imc, situacao) {
    let linhaHtml = `
                    <tr>
                        <td>${nome}</td>
                        <td>${altura}</td>
                        <td>${peso}</td>
                        <td>${imc.toFixed(2)}</td>
                        <td>${situacao}</td>
                    </tr>`;

        //insere a linha na tabela
        document.getElementById('cadastro').innerHTML += linhaHtml;
}

function calcular() {
    // pegar os dados do formulário
    let nome = document.getElementById('nome').value;
    let altura = document.getElementById('altura').value;
    let peso = document.getElementById('peso').value;

    if (nome == '' || altura == '' || peso == '') {//tem campo vazio
        alert('Preencha todos os campos!');
    } else { //pode calcular
        //calcular o imc
        let imc = calcularIMC(peso, altura);

        // gerar o texto da situação
        let situacao = geraSituacao(imc);

        //mostrar o resultado
        exibeDados(nome, altura, peso, imc, situacao);
    }
}//fim da função calcular


function zerarTabela() {
    document.getElementById('cadastro').innerHTML = "";
}