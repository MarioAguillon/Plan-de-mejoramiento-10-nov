let frase = prompt("Escribe una frase corta:");
// Pide una frase al usuario y la almacena en 'frase'.

let repeticiones = prompt("¿Cuántas veces quieres repetir la frase?");
// Pide el número de repeticiones y lo guarda como string.

let fraseRepetida = frase.repeat(parseInt(repeticiones));
// Declara 'fraseRepetida'.
// parseInt(repeticiones) convierte la cantidad de repeticiones a un número entero.
// .repeat() es un método de String que repite la cadena ('frase') el número de veces especificado.

alert("Aquí está tu frase repetida " + repeticiones + " veces:\n\n" + fraseRepetida);
// Muestra el resultado. \n\n inserta dos saltos de línea para mejor formato en la alerta.