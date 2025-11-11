function esMayorDeEdad(edad) {
// Declara la función que recibe un parámetro 'edad'.

    if (edad >= 18) {
    // Si la edad es mayor o igual a 18...

        return true;
        // ...devuelve el valor booleano 'true'.

    } else {
    // Si la edad NO es mayor o igual a 18 (es menor)...

        return false;
        // ...devuelve el valor booleano 'false'.
    }
}

let esAdulto = esMayorDeEdad(16);
// Llama a la función con 16. La condición (16 >= 18) es falsa, por lo que retorna false.

console.log("¿Es mayor de edad? " + esAdulto);
// Muestra 'false'.