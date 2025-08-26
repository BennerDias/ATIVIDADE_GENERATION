// Escreva um algoritmo, que leia números inteiros via teclado, até que o número zero seja digitado. 
// Ao final, mostre na tela a soma de todos os números digitados, que sejam positivos

const leia = require('readline-sync')


let numero, soma = 0
console.log('Olá, vamos somar todos os numeros digitados, para sair basta pressionar 0')

do {
    numero = leia.questionInt('Digite um numero: ')
    if(numero > 0){
        soma += numero
    }    
} while (numero !== 0)

console.log('O total da soma é: ' + soma)