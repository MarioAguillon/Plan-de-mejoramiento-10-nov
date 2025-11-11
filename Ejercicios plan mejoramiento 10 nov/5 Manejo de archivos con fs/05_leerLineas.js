import fs from 'fs';

fs.readFile('datos.txt', 'utf8', (error, data) => {
  if (error) console.log('Error al leer.');
  else {
    const lineas = data.split('\n');
    lineas.forEach((linea, i) => console.log(`Línea ${i + 1}: ${linea}`));
  }
});
