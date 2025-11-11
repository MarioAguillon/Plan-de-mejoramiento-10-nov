// operaciones.js
// Exportamos varias funciones nombradas para usar en app.js
export function restar(a, b) {
  return a - b;
}

export function dividir(a, b) {
  if (b === 0) return "Error: división por cero";
  return a / b;
}
