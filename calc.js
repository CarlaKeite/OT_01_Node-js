const somar = require('./somar');
const subtrair = require('./subtracao');
const multiplicar = require('./multiplicacao');
const dividir = require('./divisao');

const a = 10;
const b = 2;

console.log(`Soma: ${somar(a, b)}`);
console.log(`Subtração: ${subtrair(a, b)}`);
console.log(`Multiplicação: ${multiplicar(a, b)}`);
console.log(`Divisão: ${dividir(a, b)}`);
