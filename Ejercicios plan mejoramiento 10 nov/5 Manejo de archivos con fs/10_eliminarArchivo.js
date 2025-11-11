import fs from 'fs';

if (fs.existsSync('fecha.txt')) {
  fs.unlinkSync('fecha.txt');
  console.log('Archivo eliminado correctamente.');
} else {
  console.log('No se puede eliminar: no existe.');
}
