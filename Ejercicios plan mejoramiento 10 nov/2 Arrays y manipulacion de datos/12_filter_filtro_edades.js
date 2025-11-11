let edades = [15, 22, 18, 17, 30];
// Array de edades.

let adultos = edades.filter(function(edad) {
// 'filter' crea un nuevo array ('adultos') que solo incluye elementos que,
// al ser evaluados por la función, devuelven 'true'.

    return edad >= 18;
    // La condición: solo mantiene las edades mayores o iguales a 18.
});

console.log("Edades originales:", edades);
// Muestra el array original.

console.log("Edades adultas (>=18):", adultos);
// Muestra el nuevo array filtrado: [22, 18, 30].