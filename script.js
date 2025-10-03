// Función para imprimir en consola y en el DOM
function print(msg) {
  console.log(msg);
  document.getElementById("output").innerHTML += msg + "<br>";
}

// Pedir los 3 números
let num1 = Number(prompt("Ingresa el primer número:"));
if (isNaN(num1)) {
  alert("Debes ingresar un número válido en el primer campo.");
}

let num2 = Number(prompt("Ingresa el segundo número:"));
if (isNaN(num2)) {
  alert("Debes ingresar un número válido en el segundo campo.");
}

let num3 = Number(prompt("Ingresa el tercer número:"));
if (isNaN(num3)) {
  alert("Debes ingresar un número válido en el tercer campo.");
}

// Guardar
let numeros = [num1, num2, num3];

// Verificar 
if (num1 === num2 && num2 === num3) {
  print("Los tres números son iguales: " + numeros.join(", "));
} else {
  let descendente = [...numeros].sort((a, b) => b - a);
  let ascendente = [...numeros].sort((a, b) => a - b);

  print("De mayor a menor: " + descendente.join(", "));
  print("De menor a mayor: " + ascendente.join(", "));
}
