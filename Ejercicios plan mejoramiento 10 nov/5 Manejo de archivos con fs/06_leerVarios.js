import fs from 'fs';

const archivos = ['saludo.txt', 'datos.txt', 'fecha.txt'];

archivos.forEach((nombre) => {
  if (fs.existsSync(nombre)) {
    const contenido = fs.readFileSync(nombre, 'utf8');
    console.log(`Contenido de ${nombre}:`, contenido);
  } else {
    console.log(`El archivo ${nombre} no existe.`);
  }
});
