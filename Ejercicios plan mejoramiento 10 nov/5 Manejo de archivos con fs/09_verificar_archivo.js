import fs from 'fs';

if (fs.existsSync('fecha.txt')) {
  console.log('El archivo fecha.txt sí existe.');
} else {
  console.log('El archivo fecha.txt no existe.');
}
