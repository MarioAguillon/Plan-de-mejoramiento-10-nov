import fs from 'fs';

const datos = "Nombre: Mario\nEdad: 25\nCiudad: Bogotá";

fs.writeFile('datos.txt', datos, (error) => {
  if (error) console.log('Error al crear archivo.');
  else console.log('Archivo datos.txt creado con éxito.');
});
