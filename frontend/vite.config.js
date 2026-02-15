import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from "vite-tsconfig-paths"

const NGROK_HOST = "677b-2401-4900-8fc8-8c3d-4bb-4d61-d5bb-a768.ngrok-free.app";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),tsconfigPaths()],
})
