const obtenerPrecio = (clienteVIP) => 
    // Función flecha con un parámetro.
    // Al no usar llaves ni 'return', el valor de la expresión en la siguiente línea se retorna implícitamente.

    clienteVIP ? 80 : 100;
    // Operador Ternario:
    // Si 'clienteVIP' es TRUE, retorna 80.
    // Si 'clienteVIP' es FALSE, retorna 100.
    // Este valor (80 o 100) es el que retorna implícitamente la función.

let precioNormal = obtenerPrecio(false);
// Llama a la función. 'clienteVIP' es false, retorna 100.

let precioVIP = obtenerPrecio(true);
// Llama a la función. 'clienteVIP' es true, retorna 80.

console.log("Precio estándar: $" + precioNormal);
console.log("Precio VIP: $" + precioVIP);