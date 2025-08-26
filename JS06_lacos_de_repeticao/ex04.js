const leia = require('readline-sync');

let continuar;
let colaboradores = []



do {
    let idade = leia.questionInt('Qual sua idade? ')

    console.log('**IDENTIDADE DE GENERO**')
    console.log('************************')
    console.log('   1   |   Mulher Cis   ')
    console.log('   2   |   Homem Cis    ')
    console.log('   3   |   Nao Binario  ')
    console.log('   4   |   Mulher Trans ')
    console.log('   5   |   Homem Trans  ')
    console.log('   6   |   Outros       ')
    console.log('************************')
    console.log('STACK DE DESENVOLVIMENTO')
    console.log('************************')
    console.log('   1   |   Backend      ')
    console.log('   2   |   Frontend     ')
    console.log('   3   |   Mobile       ')
    console.log('   4   |   FullStack    ')

    
    let identidadeDeGenero = leia.questionInt('Com qual genero voce se identifica? ')
    let stackDev = leia.questionInt('Qual seu stack de desenvolvimento? ')
    continuar = leia.keyInYN('Deseja inserir um novo colaborador? ')

    colaboradores.push({ idade, genero: identidadeDeGenero, stack: stackDev })

} while (continuar === true)

let backend = colaboradores.filter( dev => dev.stack === 1 )
let mulheres = colaboradores.filter(mulher => mulher.genero === 1 || mulher.genero === 4 && mulher.stack === 2)
let mobileHomens = colaboradores.filter(homem => homem.genero === 2 || homem.genero === 5 && homem.idade > 40 && homem.stack === 3)
let fullStackNaoBinarios = colaboradores.filter( nb => nb.genero === 3 && nb.stack === 4 && nb.idade < 30)
let somaDeIdade = colaboradores.reduce((acm, colaborador) => acm + colaborador.idade, 0)


console.log(`Temos ${backend.length} desenvolvedores Backend no time`)
console.log(`Temos ${mulheres.length} Mulheres Cis e Trans desenvolvedoras no time`)
console.log(`Temos ${mobileHomens.length} Homens acima de 40 anos e desenvolvedores Mobile no time`)
console.log(`Temos ${fullStackNaoBinarios.length} Não Binarios abaixo de 30 anos desenvolvedores FullStack no time`)
console.log(`${colaboradores.length} colaboradores responderam a pesquisa.`)
console.log(`A media de idade foi de: ${somaDeIdade / colaboradores.length}`)
console.log('Obrigado pela contribuicao!')

