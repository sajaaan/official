import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  // Relative base so the build works on any sub-path (e.g. GitHub Pages /SAJAN/).
  base: './',
  server: {
    port: 5173,
    open: true,
    watch: {
      ignored: [
        '**/01 Administrasi & Legal/**',
        '**/02 Perencanaan Program/**',
        '**/03 Pelaksanaan Kegiatan/**',
        '**/04 Desain & Publikasi/**',
        '**/05 Film Dokumenter/**',
        '**/Dokumentasi PIJAY/**',
      ],
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      // Multi-page app: every HTML page is its own entry.
      input: {
        main: resolve(root, 'index.html'),
        'fokus-gerak': resolve(root, 'fokus-gerak.html'),
        'agenda-gedsi': resolve(root, 'agenda-gedsi.html'),
        'agenda-lingkungan': resolve(root, 'agenda-lingkungan.html'),
        'agenda-perdamaian': resolve(root, 'agenda-perdamaian.html'),
        'pendekatan-riset': resolve(root, 'pendekatan-riset.html'),
        'pendekatan-advokasi': resolve(root, 'pendekatan-advokasi.html'),
        video: resolve(root, 'video.html'),
        kolaborasi: resolve(root, 'kolaborasi.html'),
        'isu-3': resolve(root, 'isu-3.html'),
        'berita-pidie-jaya': resolve(root, 'berita-pidie-jaya.html'),
        'berita-grow-to-greatness': resolve(root, 'berita-grow-to-greatness.html'),
        'berita-gedsi-mentoring': resolve(root, 'berita-gedsi-mentoring.html'),
      },
    },
  },
});
