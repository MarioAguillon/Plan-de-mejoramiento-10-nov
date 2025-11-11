let precios = [10, 25, 50];
// Array original de precios.

let preciosIVA = precios.map(function(precio) {
// 'map' recorre 'precios' y devuelve un nuevo array ('preciosIVA').
// La función se aplica a cada 'precio' individualmente.

    return precio * 1.16;
    // La función devuelve el precio incrementado en el 16% de IVA.
});

console.log("Precios originales:", precios);
// Muestra el array original, que NO ha sido modificado.

console.log("Precios con IVA:", preciosIVA);
// Muestra el nuevo array: [11.6, 29, 58].