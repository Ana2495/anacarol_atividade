// Exer. 1

let vendedor = prompt("Digite o nome do professor:")
let salario = Number(prompt("Informe o salário fixo mensal:"))
let valordevendas = Number(prompt("Informe o valor total das aulas extras dadas no mês:"))

let comissao = (valordevendas * 1)
let totalareceber = comissao + salario

alert(`O valor total que o professor vai receber é: ${totalareceber}`)

//Exer. 2

let codigo1 = prompt("Digite o código do primeiro material:")
let valor1 = Number(prompt("Digite o valor desse material:"))
let quantidade1 = Number(prompt("Digite a quantidade comprada:"))

let codigo2 = prompt("Digite o código do segundo material:")
let valor2 = Number(prompt("Digite o valor desse material:"))
let quantidade2 = Number(prompt("Digite a quantidade comprada:"))

let totalpecas1 = (valor1 * quantidade1)
let totalpecas2 = (valor2 * quantidade2)

let total = (totalpecas1 + totalpecas2)
alert(`O valor total a pagar é: ${total}`)

//Exer. 3

let distancia = Number(prompt("Digite a distância percorrida pelo transporte escolar (em km): "))
let litros = Number(prompt("Digite a quantidade de combustível usada: "))

let total = (distancia/litros)

alert(`O consumo médio do transporte escolar é: ${total} km por litro`)

//Exer. 4

let num1 = Number(prompt("Digite o valor A:"))
let num2 = Number(prompt("Digite o valor B:"))
let num3 = Number(prompt("Digite o valor C:"))

let delta = (num2 ** 2) - (4 * num1 * num3)

if (delta <= 0){
  console.log("Não é possível calcular com esses valores")
} else {
  let x1 = (-num2 + Math.sqrt(delta)) / (2 * num1)
  let x2 = (-num2 - Math.sqrt(delta)) / (2 * num1)

console.log (`O valor do delta é: ${delta}`)
console.log (`O primeiro resultado é: ${x1}`)
console.log (`O segundo resultado é: ${x2}`)
}
