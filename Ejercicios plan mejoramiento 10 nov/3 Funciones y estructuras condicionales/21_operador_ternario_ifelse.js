let stock = 15;
// Variable que representa la cantidad de un producto.

let estado = (stock > 0) ? "En Stock" : "Agotado";
// Operador Ternario: Es una forma abreviada de 'if/else'.
// (stock > 0)          -> Condición a evaluar.
// ? "En Stock"         -> Valor a asignar si la condición es VERDADERA.
// : "Agotado"          -> Valor a asignar si la condición es FALSA.

console.log("Estado del producto: " + estado);
// Muestra "En Stock" porque 15 > 0 es verdadero.

// Demostración con stock cero
stock = 0;
let estado2 = (stock > 0) ? "En Stock" : "Agotado";
// La condición (0 > 0) es falsa.

console.log("Estado con stock cero: " + estado2);
// Muestra "Agotado".