// FOR

const leia = require('readline-sync');

let impares = [];
let pares = [];

for(let i = 0; i < 10; i++){
    let numero = leia.questionInt(`Digite o ${i + 1} numero: `)
    if(numero % 2 === 0){
        pares.push(numero)
    } else {
        impares.push(numero)
    }
    console.log(`Total de numeros pares: ${pares.length}`)
    console.log(`Total de numeros impares: ${impares.length}`)
}