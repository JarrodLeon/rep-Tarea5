function verificarEdad(){

let edad = 18

if(edad >= 18){
alert("Es mayor de edad")
}else{
alert("Es menor de edad")
}

}

function mostrarDia(){

let dia = 3

switch(dia){

case 1:
alert("Lunes")
break

case 2:
alert("Martes")
break

case 3:
alert("Miércoles")
break

default:
alert("Otro día")

}

}

function ejemploFor(){

for(let i=1;i<=5;i++){
console.log("Número "+i)
}

alert("Revisa la consola")

}

function ejemploWhile(){

let i = 1

while(i<=3){
console.log("While "+i)
i++
}

alert("While ejecutado")

}

function saludar(){

alert("Hola, esta es una función")

}

function calcular(){

let numero = 9
let raiz = Math.sqrt(numero)

alert("La raíz de 9 es: "+raiz)

}

function mostrarFecha(){

let fecha = new Date()

alert("Fecha actual: "+fecha)

}

function mostrarTexto(){

let texto = "Hola mundo"

alert(texto.toUpperCase())

}

function mostrarArreglo(){

let frutas = ["manzana","banana","uva"]

alert("Primera fruta: "+frutas[0])

}

function cambiarTexto(){

document.getElementById("texto").innerHTML = "El texto cambió con JavaScript"

}

try{

let x = y + 1

}catch(error){

console.log("Error detectado")

}