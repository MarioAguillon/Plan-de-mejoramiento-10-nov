let colores = ["Rojo", "Verde", "Azul"];
// Array de colores.

colores.forEach(function(color, indice) {
// 'forEach' ejecuta una función de callback para cada elemento del array.
// 'color' es el elemento actual (ej: "Rojo").
// 'indice' es la posición actual (ej: 0).

    let mensaje = "El color #" + (indice + 1) + " es " + color.toUpperCase();
    // Crea un mensaje, sumándole 1 al índice para que empiece en #1.
    // .toUpperCase() convierte el string a mayúsculas.

    console.log(mensaje);
    // Muestra el mensaje para el elemento actual.
});
// 'forEach' itera sobre los 3 elementos y termina.