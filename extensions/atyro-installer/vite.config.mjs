import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        target: 'es2022',
        rollupOptions: {
            input: 'src/client/index.tsx',
            external: ['react', 'react-dom', 'react/jsx-runtime', '@pterodactyl/sdk'],
            output: {
                format: 'es',
                entryFileNames: 'client.js',
                chunkFileNames: 'chunks/[name]-[hash].js',
            },
        },
    },
});
