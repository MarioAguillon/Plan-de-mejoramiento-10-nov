let edad = 20;
let tienePermiso = true;
// Variables a evaluar.

if (edad >= 18 && tienePermiso) {
// Condición con AND (&&): Ambas partes deben ser TRUE para que el bloque se ejecute.
// (20 >= 18) es TRUE. (tienePermiso) es TRUE. TRUE && TRUE es TRUE.

    console.log("Puede conducir el vehículo.");
    // Este mensaje se muestra.

} else if (edad < 18 || tienePermiso) {
// Condición con OR (||): Si al menos una de las partes es TRUE, el bloque se ejecuta.
// (20 < 18) es FALSE. (tienePermiso) es TRUE. FALSE || TRUE es TRUE.
// Sin embargo, este bloque NO se evalúa porque el 'if' anterior fue TRUE.
    
    // Para ilustrar el OR, asumamos que el primer 'if' falló.
    // Si edad fuera 16, el primer 'if' fallaría. El segundo 'else if' se evaluaría así:
    // (16 < 18) es TRUE. (tienePermiso) es TRUE. TRUE || TRUE es TRUE.
    console.log("Necesita supervisión o es demasiado joven.");

} else {
    console.log("Restricción total.");
}