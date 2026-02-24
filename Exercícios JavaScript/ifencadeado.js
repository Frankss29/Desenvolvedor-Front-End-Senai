// nadador
//<= 12 - Infantil
// < 18  - Juvenil
// < 35 - Profissional
// >= 35 - Master
// >= 50 - +++++

let idade = 50;

if ( idade <= 12 ) {
    console.log('Você está na categoria Infantil');
} else if (idade >= 13 && idade <= 17){
    console.log('Você está na categoria Juvenal');
} else if (idade >= 18 && idade < 35){
    console.log('Você está na categoria Profissional');
} else if( idade >= 35 && idade < 50 ){
    console.log('Você está na categoria Master');
} else {
    console.log('++++++');
}