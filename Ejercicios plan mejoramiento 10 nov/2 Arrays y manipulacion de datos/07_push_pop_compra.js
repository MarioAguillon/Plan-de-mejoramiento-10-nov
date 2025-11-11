let listaCompra = ["Pan", "Leche", "Huevos"];
// Inicializa un array con tres elementos.

listaCompra.push("Cereal");
// El método 'push' agrega el elemento "Cereal" al final del array.
// listaCompra ahora es: ["Pan", "Leche", "Huevos", "Cereal"].

console.log("Después de push:", listaCompra);
// Muestra el array modificado.

let elementoEliminado = listaCompra.pop();
// El método 'pop' elimina el ÚLTIMO elemento ("Cereal") del array.
// También devuelve el elemento eliminado, que se guarda en 'elementoEliminado'.

console.log("Elemento sacado con pop:", elementoEliminado);
// Muestra el elemento que fue eliminado ("Cereal").

console.log("Array final:", listaCompra);
// Muestra el array después de la eliminación: ["Pan", "Leche", "Huevos"].