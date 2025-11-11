let ventas = [100, 50, 200, 75];
// Array de montos de ventas.

let totalVentas = ventas.reduce(function(acumulador, valorActual) {
// 'reduce' suma todos los valores del array.
// 'acumulador' guarda el resultado de las sumas anteriores (inicia en el primer valor, o el valor inicial).
// 'valorActual' es el elemento actual del array.

    return acumulador + valorActual;
    // Retorna la suma del acumulador y el valor actual, que se convierte en el nuevo acumulador.
}, 0); 
// El '0' es el valor inicial opcional del acumulador (mejor práctica al sumar).

console.log("Ventas individuales:", ventas);
// Muestra el array original.

console.log("Total de ventas:", totalVentas);
// Muestra el valor único resultante de la suma: 425.