let nombres = ["Ana", "Beto", "Carlos", "Diana"];
// Array de nombres a iterar.

for (let i = 0; i < nombres.length; i++) {
// Inicializa el contador 'i' en 0.
// El bucle se ejecuta mientras 'i' sea menor que la longitud del array (4).
// En cada iteración, 'i' se incrementa en 1.

    let nombreActual = nombres[i];
    // Accede al elemento actual del array usando el índice 'i'.

    console.log("Índice " + i + ": " + nombreActual);
    // Muestra el índice y el nombre correspondiente en cada vuelta del bucle.
}
// El bucle termina cuando i llega a 4.