const duplicar = (numero) => {
// Declara una función flecha como una constante ('const').
// '(numero)' es el parámetro.
// '=>' es la sintaxis de la función flecha.
// Las llaves `{}` son necesarias para múltiples líneas de código.

    return numero * 2;
    // Retorna el valor del parámetro multiplicado por 2.
};
// Nota: Para una sola línea, se podrían omitir las llaves y 'return'.

let resultado = duplicar(8);
// Llama a la función 'duplicar' con el argumento 8.

console.log("El doble de 8 es: " + resultado);
// Muestra el resultado (16).