// Deja permisos web en dist/: carpetas 755 y archivos 644 (evita 403 por archivos 600 al subir por FTP).
import { readdirSync, statSync, chmodSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
let n = 0;
(function walk(dir) {
  chmodSync(dir, 0o755);
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else { chmodSync(p, 0o644); n++; }
  }
})(DIST);
console.log(`perms: ${n} archivos en 644, carpetas en 755`);
