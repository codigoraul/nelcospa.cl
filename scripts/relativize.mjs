// Convierte rutas absolutas ("/assets/...", "/servicios/") en relativas ("./", "../")
// para que dist/ funcione en cualquier carpeta del hosting (raíz o subcarpeta).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname, posix } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function rel(fromFile, absPath) {
  const fromDir = posix.dirname('/' + relative(DIST, fromFile).split('\\').join('/'));
  let r = posix.relative(fromDir, absPath.split(/[?#]/)[0]);
  const tail = absPath.slice(absPath.split(/[?#]/)[0].length);
  if (absPath.split(/[?#]/)[0].endsWith('/') && r !== '') r += '/';
  if (r === '') r = './';
  else if (!r.startsWith('.')) r = './' + r;
  return r + tail;
}

let count = 0;
for (const file of walk(DIST)) {
  if (!/\.(html|css)$/.test(file)) continue;
  const src = readFileSync(file, 'utf8');
  let out = src
    // atributos: href="/x", src="/x", action="/x", content="/x"
    .replace(/((?:href|src|action|poster|data-src)\s*=\s*["'])\/(?!\/)([^"']*)/g, (_, a, p) => a + rel(file, '/' + p))
    // srcset="/a 1x, /b 2x"
    .replace(/(srcset\s*=\s*["'])([^"']*)/g, (_, a, v) => a + v.replace(/(^|,\s*)\/(?!\/)(\S+)/g, (m, s, p) => s + rel(file, '/' + p)))
    // url(/x) en CSS y estilos inline
    .replace(/url\((["']?)\/(?!\/)([^)"']*)/g, (_, q, p) => `url(${q}${rel(file, '/' + p)}`);
  if (out !== src) { writeFileSync(file, out); count++; }
}
console.log(`relativize: ${count} archivos con rutas relativas`);
