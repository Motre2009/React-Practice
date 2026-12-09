type MathOperation = (a: number, b: number) => number

const add: MathOperation = (a, b) => a + b
const multiply: MathOperation = (a, b) => a * b

console.log('Додавання:', add(5, 3))
console.log('Множення:', multiply(5, 3))
