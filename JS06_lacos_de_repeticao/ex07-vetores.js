const leia = require('readline-sync')

const vetor = [2, 5, 1, 3, 4, 9, 7, 8, 10, 6]

let numero = leia.questionInt('Digite um numero para encontrarmos na lista: ')
let posicao = vetor.indexOf(numero)


if(posicao !== - 1){
    console.log(`O numero esta na posicao: ${vetor.indexOf(numero)}`)     // poderia ser a posição também, mas já tinha digitado, não tem porque apagar né?! kkk
}else {
    console.log('Numero não encontrado no vetor.')
}