import fs from 'fs';

fs.appendFile('saludo.txt', '\nLínea agregada con appendFile.', (error) => {
  if (error) console.log('Error al agregar texto.');
  else console.log('Texto agregado correctamente.');
});
