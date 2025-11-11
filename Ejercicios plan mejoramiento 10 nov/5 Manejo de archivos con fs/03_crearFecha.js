import fs from 'fs';

const fecha = new Date().toLocaleString();

fs.writeFile('fecha.txt', `Archivo creado el: ${fecha}`, (error) => {
  if (error) console.log('Error al crear archivo.');
  else console.log('Archivo fecha.txt creado correctamente.');
});
