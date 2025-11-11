let puntaje = 85;
// Puntuación a evaluar.

if (puntaje >= 90) {
// Primera condición: ¿Puntaje es mayor o igual a 90? (False, 85 no lo es).

    console.log("Calificación: A");

} else if (puntaje >= 80) {
// Segunda condición (solo se evalúa si la primera es falsa): ¿85 es mayor o igual a 80? (True).

    console.log("Calificación: B");
    // Este bloque se ejecuta y el resto de la estructura se salta.

} else if (puntaje >= 70) {
// Esta condición ya no se evalúa.

    console.log("Calificación: C");

} else {
// Este bloque es el valor por defecto y no se ejecuta.

    console.log("Calificación: D");
}