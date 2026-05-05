const readline = require ('readline-sync')

// crie um laço "for" que mostre a tabuada de um número, onde o usuário informe qual número será usado, o valor inicial e o valor final da tabuada.

let numero = readline.questionInt('informe o número da tabuada: ')
let inicio = readline.questionInt('informe o valor inicial: ')
let fim = readline.questionInt('informe o valor final:  ')

for (let i = inicio; i <= fim; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`)
}