import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// `vite` serves the demo; `vite build` writes the UMD bundle, `--mode min` its minified copy
export default defineConfig(({ mode }) => ({
  plugins: [vue()],
  build: {
    outDir: 'dist',
    emptyOutDir: mode !== 'min',
    copyPublicDir: false,
    minify: mode === 'min' ? 'esbuild' : false,
    sourcemap: true,
    lib: {
      entry: 'src/entry.js',
      name: 'VueBusinessHours',
      formats: ['umd'],
      fileName: () => (mode === 'min' ? 'VueBusinessHours.umd.min.js' : 'VueBusinessHours.umd.js'),
      cssFileName: 'VueBusinessHours'
    },
    rollupOptions: {
      external: ['vue', 'moment'],
      output: {
        exports: 'default',
        globals: { vue: 'Vue', moment: 'moment' }
      }
    }
  },
  test: {
    environment: 'jsdom',
    include: ['test/**/*.spec.js'],
    env: { VUE_MAJOR: '3' }
  }
}));
