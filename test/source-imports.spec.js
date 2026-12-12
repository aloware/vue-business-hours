// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer, parseAst } from 'vite';
import { afterAll, beforeAll, expect, it } from 'vitest';

// Apps load src/ through the ESM entry. Vite's dev server then sends each module src/ imports from node_modules
// to the browser as is, so a CommonJS one fails to load there while builds and these tests still pass.
const root = fileURLToPath(new URL('..', import.meta.url));

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) {
      return sourceFiles(path);
    }
    return /\.(js|vue)$/.test(entry.name) ? [path] : [];
  });
}

function outsideImports() {
  const importers = new Map();
  for (const file of sourceFiles(`${root}src`)) {
    for (const [, specifier] of readFileSync(file, 'utf8').matchAll(/^import\s[^'"]*['"]([^'"]+)['"]/gm)) {
      if (!specifier.startsWith('.') && !importers.has(specifier)) {
        importers.set(specifier, file);
      }
    }
  }
  return importers;
}

let server = null;

beforeAll(async () => {
  server = await createServer({
    root,
    configFile: false,
    logLevel: 'silent',
    server: { middlewareMode: true, hmr: false },
    optimizeDeps: { noDiscovery: true, include: [] }
  });
});

afterAll(() => server.close());

it('imports from node_modules only ES modules, which Vite serves unbundled', async () => {
  const importers = outsideImports();
  const notModules = [];

  for (const [specifier, importer] of importers) {
    const resolved = await server.environments.client.pluginContainer.resolveId(specifier, importer);
    const code = readFileSync(resolved.id.split('?')[0], 'utf8');
    if (!parseAst(code).body.some(node => node.type.startsWith('Export'))) {
      notModules.push(specifier);
    }
  }

  expect([...importers.keys()]).toContain('moment');
  expect(notModules).toEqual([]);
});
