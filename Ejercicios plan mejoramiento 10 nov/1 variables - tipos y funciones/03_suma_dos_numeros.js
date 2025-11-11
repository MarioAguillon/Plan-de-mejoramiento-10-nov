let num1 = prompt("Introduce el primer número:");
// Pide el primer número y lo guarda en 'num1' (como string).

let num2 = prompt("Introduce el segundo número:");
// Pide el segundo número y lo guarda en 'num2' (como string).

let resultado = parseFloat(num1) + parseFloat(num2);
// Declara 'resultado'.
// parseFloat() convierte las cadenas 'num1' y 'num2' a números (permitiendo decimales).
// Luego, realiza la operación de suma con los valores numéricos.

alert("La suma de " + num1 + " y " + num2 + " es: " + resultado);
// Muestra el resultado final de la suma.