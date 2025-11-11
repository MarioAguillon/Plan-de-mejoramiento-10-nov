import fs from 'fs';

fs.writeFile('datos.txt', 'Nuevo contenido reemplazado.', (error) => {
  if (error) console.log('Error al reescribir.');
  else console.log('Archivo datos.txt reemplazado.');
});
