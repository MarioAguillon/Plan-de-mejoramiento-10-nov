let matriz = [
// Se declara una matriz (array de arrays).
    [1, 2, 3],  // Fila 0
    [4, 5, 6],  // Fila 1
    [7, 8, 9]   // Fila 2
];

console.log("Toda la matriz:");
console.log(matriz);
// Muestra toda la estructura de la matriz.

let elementoCentral = matriz[1][1];
// Accede a la Fila 1 (segundo array) y luego al Índice 1 (segundo elemento de esa fila).
// Esto selecciona el valor 5.

matriz[2][0] = 70;
// Modifica el elemento en la Fila 2 (índice 2), en la Posición 0, cambiando 7 por 70.

console.log("Elemento central (matriz[1][1]): " + elementoCentral);
// Muestra el valor 5.

console.log("Elemento modificado (matriz[2][0]): " + matriz[2][0]);
// Muestra el nuevo valor 70.