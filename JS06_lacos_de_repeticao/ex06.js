const leia = require('readline-sync')

let numeros = []
let numero, soma = 0
console.log('Olá, vamos definir a media de todos os numeros digitados, para sair basta pressionar 0')

do {
    numero = leia.questionInt('Digite um numero: ')
    numeros.push(numero)
    if(numero > 0){
        soma += numero
    }    
} while (numero !== 0)

console.log('O total da soma é: ' + soma)
console.log(`A media dos numeros é: ${soma / (numeros.length -1 )}`)