import { defineConfig } from 'vite';

export default defineConfig({
  // Chỉ quét entry React; bỏ qua các file HTML tham chiếu được giải nén từ Stitch.
  optimizeDeps: { entries: ['index.html'] },
  build: { rollupOptions: { input: 'index.html' } },
});
