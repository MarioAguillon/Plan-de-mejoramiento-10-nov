function calcularArea(largo, ancho = 1) {
// Declara la función. 'largo' debe proporcionarse.
// 'ancho = 1' es un parámetro por defecto. Si el segundo argumento se omite, 'ancho' será 1.

    if (largo <= 0) {
    // Condición de validación: si el largo no es válido...

        return "Error: El largo debe ser positivo.";
        // ...retorna un mensaje de error.
    }

    return largo * ancho;
    // Si la validación pasa, retorna el cálculo del área.
}

let area1 = calcularArea(10, 5);
// Llama con largo=10 y ancho=5. Resultado: 50.

let area2 = calcularArea(7);
// Llama solo con largo=7. 'ancho' toma su valor por defecto: 1. Resultado: 7.

console.log("Área 1:", area1);
console.log("Área 2 (por defecto):", area2);