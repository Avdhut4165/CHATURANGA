import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Embed assets (the logo) in the bundle so the game is fully self-contained.
  build: { assetsInlineLimit: 1_000_000 },
  test: { include: ['tests/**/*.test.{ts,tsx}'] },
});
