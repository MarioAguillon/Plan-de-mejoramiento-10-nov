// Importamos el módulo 'fs'
import fs from 'fs';

// Creamos un archivo llamado "saludo.txt" con un mensaje
fs.writeFile('saludo.txt', '¡Hola, este es mi primer archivo creado con FS!', (error) => {
  if (error) {
    console.log('Ocurrió un error:', error);
  } else {
    console.log('Archivo creado correctamente.');
  }
});
