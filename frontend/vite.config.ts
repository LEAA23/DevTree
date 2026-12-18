import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite';
import tailwindcss from "@tailwindcss/vite";
import tailwindForms from "@tailwindcss/forms"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), tailwindForms ]
})
