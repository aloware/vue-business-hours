import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// Vue 2.7 and its tools live in vue2/ (npm run setup:vue2) so they never meet the Vue 3 install at the root
const vue2Require = createRequire(new URL('./vue2/package.json', import.meta.url));
const vue2 = vue2Require('@vitejs/plugin-vue2');

// Tests load the CommonJS build, the copy @vue/test-utils 1 requires; two copies of Vue would not share reactivity
const vueEntry = process.env.VITEST
  ? vue2Require.resolve('vue')
  : vue2Require.resolve('vue/dist/vue.runtime.esm.js');

export default defineConfig({
  root: 'demo/vue2',
  // Its own prebundle cache: the Vue 3 demo's cache holds a different `vue`
  cacheDir: fileURLToPath(new URL('./node_modules/.vite-vue2', import.meta.url)),
  plugins: [vue2({ compiler: vue2Require('vue/compiler-sfc') })],
  resolve: {
    alias: [
      { find: /^vue$/, replacement: vueEntry },
      { find: /^@vue\/test-utils$/, replacement: vue2Require.resolve('@vue/test-utils') }
    ]
  },
  server: {
    port: 5174,
    fs: { allow: [fileURLToPath(new URL('.', import.meta.url))] }
  },
  test: {
    root: '.',
    environment: 'jsdom',
    include: ['test/**/*.spec.js'],
    env: { VUE_MAJOR: '2' }
  }
});
