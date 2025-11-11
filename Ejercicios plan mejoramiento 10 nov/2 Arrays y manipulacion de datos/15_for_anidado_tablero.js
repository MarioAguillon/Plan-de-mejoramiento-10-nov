let tablero = [
// Matriz que simula un tablero simple (2x3).
    ["X", "O", "X"],
    ["O", "X", "O"]
];

for (let fila = 0; fila < tablero.length; fila++) {
// Bucle externo: Itera sobre las FILAS del 'tablero' (índices 0 y 1).

    console.log("--- Fila " + fila + " ---");
    // Muestra un separador para cada fila.

    for (let columna = 0; columna < tablero[fila].length; columna++) {
    // Bucle interno: Itera sobre los elementos (COLUMNAS) de la fila actual.
    // tablero[fila].length es la longitud del array interno (3).

        let celda = tablero[fila][columna];
        // Accede al elemento actual usando [fila] y [columna].

        console.log("Posición [" + fila + "][" + columna + "] = " + celda);
        // Muestra la posición (coordenadas) y el valor de la celda.
    }
}
// El bucle externo se repite, y el interno recorre todos los elementos dentro de cada fila.