// FOR
// Escreva um algoritmo, que 
// leia 2 números inteiros via teclado, onde 
// o primeiro número deve ser menor do que o segundo número. 
// Caso contrário, deve ser exibida uma mensagem na tela informando que o intervalo é inválido e sair do programa. 
// No intervalo informado, mostre na tela todos os números que são múltiplos de 3 e 5


const leia = require('readline-sync');

let numero1 = leia.questionInt('Digite o primeiro numero do intervalo: ')
let numero2 = leia.questionInt('Digite o segundo numero do intervalo: ')
let multiplos = []

while( numero1 > numero2 ){
    console.log('O primeiro numero nao pode ser maior que o segundo, insira novamente os numeros...')
    numero1 = leia.questionInt('Digite o primeiro numero do intervalo: ')
    numero2 = leia.questionInt('Digite o segundo numero do intervalo: ')
}
for(let i = numero1; i <= numero2; i++){
    if(i % 3 === 0 && i % 5 === 0){
        multiplos.push(i)
    }
}

console.log(`Os numeros digitados foram ${numero1} e ${numero2}.`) 
console.log(`Nesse intervalo temos os seguintes numeros multiplos de 3 e 5... ${multiplos.join(', ')}`)