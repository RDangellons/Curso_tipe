
//sintaxis 1
const numeros : number[]= [1,2,3,4,5]

numeros.push(6)
const frutas: [string, string, string] = ["🍎","🪴", " Hola"]


//sintaxis 2 avanzada

const numerosAlt: Array<number>=[10,20,30]
numerosAlt.push(40)

const vacio= []
vacio.push(1)



//Array de tipos mixtos 

const mixto: (string | number)[]=[1,"dos",3,"cuatro"]
console.log(mixto)