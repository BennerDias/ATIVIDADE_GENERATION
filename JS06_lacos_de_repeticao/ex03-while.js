// WHILE

// Escreva um algoritmo, que leia a idade de várias pessoas (números inteiros), via teclado e mostre na tela o total de pessoas cuja idade seja menor que 21 anos e o total de pessoas cuja idade, seja maior que 50 anos. A leitura dos dados deve ser finalizada ao digitar uma idade negativa

const leia = require('readline-sync');

console.log('Bem vindo')
console.log('Vamos descobrir quantas pessoas são menores de 21 anos e quantas são maiores de 50 anos.')
console.log('Digite qualquer numero negativo para encerrar o programa.')

const menores = [];
const maiores = [];
let idade = leia.questionInt('Digite uma idade: ')

while (idade >= 0){
    idade = leia.questionInt('Digite uma idade: ')
    if(idade < 21){
        menores.push(idade);
    } else if (idade > 50){
        maiores.push(idade)
    }
}
console.log(`Total de pessoas menores de 21 anos: ${menores.length}`)
console.log(`Total de pessoas maiores de 50 anos: ${maiores.length}`)