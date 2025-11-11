let fila = ["A", "B", "C"];
// Inicializa un array que representa una fila.

let primeroFuera = fila.shift();
// El método 'shift' elimina el PRIMER elemento ("A") del array.
// El elemento eliminado se guarda en 'primeroFuera'.

console.log("Elemento que sale de la fila:", primeroFuera);
// Muestra el elemento eliminado ("A").

console.log("Fila después de shift:", fila);
// Muestra el array modificado: ["B", "C"].

fila.unshift("X", "Y");
// El método 'unshift' añade uno o más elementos ("X", "Y") al INICIO del array.
// fila ahora es: ["X", "Y", "B", "C"].

console.log("Fila después de unshift:", fila);
// Muestra el array final.