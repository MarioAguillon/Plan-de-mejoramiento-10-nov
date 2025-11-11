let edad = prompt("¿Cuántos años tienes?");
// Declara 'edad' y almacena la respuesta del usuario (como string).

let anioActual = new Date().getFullYear();
// Declara 'anioActual'. new Date() crea un objeto fecha actual.
// .getFullYear() extrae el año actual de ese objeto.

let anioNacimiento = anioActual - parseInt(edad);
// Declara 'anioNacimiento'.
// parseInt(edad) convierte el string de la variable 'edad' a un número entero.
// Luego, resta ese número al 'anioActual' para calcular el año de nacimiento.

alert("Si tienes " + edad + " años, naciste aproximadamente en el año " + anioNacimiento + ".");
// Muestra el resultado del cálculo y la edad ingresada en una alerta.