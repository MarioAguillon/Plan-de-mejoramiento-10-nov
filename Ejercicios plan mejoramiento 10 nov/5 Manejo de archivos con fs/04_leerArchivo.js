import fs from 'fs';

// Leemos el archivo "saludo.txt" que creamos antes
fs.readFile('saludo.txt', 'utf8', (error, data) => {
  if (error) console.log('No se pudo leer el archivo.');
  else console.log('Contenido del archivo:', data);
});
