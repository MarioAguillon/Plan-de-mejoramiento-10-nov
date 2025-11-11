let usuarioActivo = true;
let tieneLicencia = false;
// Dos variables booleanas para las condiciones.

if (usuarioActivo) {
// Condición externa: Si el usuario está activo (True)...

    console.log("Verificación de cuenta: Aprobada.");
    // Este mensaje se muestra.

    if (tieneLicencia) {
    // Condición interna (solo se verifica si la externa es True): ¿Tiene licencia? (False).

        console.log("Acceso concedido a funciones Pro.");

    } else {
    // Else anidado: Si el usuario está activo pero NO tiene licencia...

        console.log("Acceso limitado a funciones básicas.");
        // Este mensaje se muestra.
    }

} else {
// Else externo: Si el usuario NO está activo...

    console.log("Cuenta inactiva. Inicie sesión.");
}