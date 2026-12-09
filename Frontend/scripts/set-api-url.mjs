// Fija la URL de la API en src/environments/environment.amplify.ts a partir de la variable
// de entorno API_URL (por ejemplo https://strattonapp-back.onrender.com/api).
// Si API_URL no está definida, deja el fichero como está (URL del backend de Render por defecto).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const apiUrl = (process.env.API_URL || '').trim();
if (!apiUrl) {
  console.log('[set-api-url] API_URL no definida: se mantiene la URL por defecto de environment.amplify.ts');
  process.exit(0);
}
if (!/^https?:\/\/[^\s"']+$/.test(apiUrl)) {
  console.error(`[set-api-url] API_URL no es una URL válida: ${apiUrl}`);
  process.exit(1);
}
const archivo = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'environments', 'environment.amplify.ts');
const original = readFileSync(archivo, 'utf8');
const actualizado = original.replace(/apiUrl: '[^']*'/, `apiUrl: '${apiUrl.replace(/\/+$/, '')}'`);
writeFileSync(archivo, actualizado);
console.log(`[set-api-url] environment.amplify.ts -> apiUrl: ${apiUrl}`);
