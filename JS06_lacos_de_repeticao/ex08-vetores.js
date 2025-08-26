const leia = require('readline-sync')

let vetor = []
let impares = []
let pares = []
let soma = 0
let media

for (let i = 0; i <10 ; i++){
    let numero = leia.questionInt(`Digite o ${i + 1} numero: `)
    vetor.push(numero)
    if(vetor[i] % 2 === 0){
        pares.push(numero)
    }else{
        impares.push(numero)
    }
    soma += numero;
    media = soma / vetor.length

}
console.log(`Os numeros pares são: ${pares.join(', ')}`)
console.log(`Os numeros impares são: ${impares.join(', ')}`)
console.log(`A soma total é: ${soma}`)
console.log(`A media total é: ${media}`)
