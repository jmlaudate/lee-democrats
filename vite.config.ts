import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

// Relative paths let the built site run from any folder on the web host.
export default defineConfig({base: './', plugins: [react()]});
