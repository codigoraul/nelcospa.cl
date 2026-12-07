// Sube dist/ al hosting por FTP. Uso: npm run deploy  (compila y sube)
// Datos FTP en el archivo .env de esta carpeta (no se sube a GitHub).
import { readFileSync, existsSync } from 'node:fs';
import { Client } from 'basic-ftp';

const root = new URL('../', import.meta.url).pathname;
const envPath = root + '.env';
if (!existsSync(envPath)) {
  console.error('Falta el archivo .env con FTP_SERVER, FTP_USERNAME, FTP_PASSWORD y FTP_DIR.');
  process.exit(1);
}
const env = Object.fromEntries(
  readFileSync(envPath, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#') && l.includes('='))
    .map((l) => {
      const i = l.indexOf('=');
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')];
    })
);
const { FTP_SERVER, FTP_USERNAME, FTP_PASSWORD, FTP_DIR = 'prueba' } = env;
if (!FTP_SERVER || !FTP_USERNAME || !FTP_PASSWORD) {
  console.error('Completa FTP_SERVER, FTP_USERNAME y FTP_PASSWORD en .env');
  process.exit(1);
}

async function connect(secure) {
  const c = new Client(30000);
  await c.access({ host: FTP_SERVER, user: FTP_USERNAME, password: FTP_PASSWORD, secure, secureOptions: { rejectUnauthorized: false } });
  return c;
}

let client;
try {
  client = await connect(true);
  console.log('Conectado por FTPS');
} catch {
  client = await connect(false);
  console.log('Conectado por FTP');
}

try {
  await client.ensureDir(FTP_DIR);   // queda dentro de la carpeta destino
  // Solo se vacía una subcarpeta (ej. prueba). La raíz public_html nunca se vacía.
  if (FTP_DIR && FTP_DIR !== '.' && FTP_DIR !== '/') {
    console.log(`Limpiando /${FTP_DIR} ...`);
    await client.clearWorkingDir();
  }
  console.log(`Subiendo dist/ a /${FTP_DIR} ...`);
  await client.uploadFromDir(root + 'dist');
  console.log(`Listo: sitio publicado en /${FTP_DIR}`);
} catch (e) {
  console.error('Error al subir:', e.message);
  process.exitCode = 1;
} finally {
  client.close();
}
