//1. pedir la edad del usuario

let edad = prompt("Que edad tienes?");

//2. pasar de texto a numero

edad = Number(edad);

//3. toma de desiciones

if (edad >= 18) {
  alert("El usuario Es mayor que 18");
  
} else { 
  alert("El usuario es menor que 18");
  
}