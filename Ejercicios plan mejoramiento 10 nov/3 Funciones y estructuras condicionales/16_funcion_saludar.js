function saludar(nombre) {
// Palabra clave 'function' para declarar la función.
// 'saludar' es el nombre de la función.
// '(nombre)' es el parámetro que la función espera recibir.

    let mensaje = "Hola, " + nombre + ". ¡Bienvenido!";
    // Crea una variable local 'mensaje' concatenando un saludo con el parámetro 'nombre'.

    return mensaje;
    // La palabra clave 'return' finaliza la ejecución de la función y devuelve el valor de 'mensaje'.
}

let saludo = saludar("Adrián");
// Llama a la función 'saludar', pasando el argumento "Adrián".
// El valor devuelto ("Hola, Adrián. ¡Bienvenido!") se almacena en la variable 'saludo'.

console.log(saludo);
// Muestra el resultado final.