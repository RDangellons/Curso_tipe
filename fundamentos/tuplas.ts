//===========================================
//Tuplas en Typescript
//============================================


const persona:[string, number]= ["Angel", 27]
const [personaName, personaAge]= persona


// 1. Cordenadas 
type Coordenadas = [latitud:number, longitude:number]
const [lat, lon]: Coordenadas=[40.4164, -3.84743587]

//2. colores rgb

type RGB = [number,number,number]
const rojo: RGB=[255,0,0]
const verde: RGB=[0,255,0]
const azul: RGB=[0,0,255]

//3.Rango de valores 
type Rango = [min:number, max:number]
const rangoEdad: Rango=[18, 65]

//4. Tipo useState de react 

type EstadoContador=[number ,(nuevoValor:number)=>void]
//Tuplas con Rest elements

type StringYMuchosNumeros = [string, ...number[]]
const [text, firstNumber, ...restOfNumber]: StringYMuchosNumeros=["texte", 1,1,2,3,4,5,6,]