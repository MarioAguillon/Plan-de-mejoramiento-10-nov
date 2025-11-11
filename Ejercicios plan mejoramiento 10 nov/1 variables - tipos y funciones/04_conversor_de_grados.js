let celsius = prompt("Introduce la temperatura en grados Celsius (°C):");
// Pide la temperatura en Celsius y la guarda como string.

let fahrenheit = (parseFloat(celsius) * 9/5) + 32;
// Declara 'fahrenheit'.
// parseFloat(celsius) convierte la entrada a un número.
// Aplica la fórmula de conversión: C * 9/5 + 32.

alert(celsius + "°C es igual a " + fahrenheit.toFixed(2) + "°F.");
// Muestra el resultado.
// .toFixed(2) formatea el número 'fahrenheit' para que tenga solo 2 decimales.