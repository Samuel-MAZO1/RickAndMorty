import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Configuración de resolución de rutas.
  resolve: {
    alias: {
      // Creamos un alias '@' que apunta a la carpeta 'src'.
      "@": path.resolve(__dirname, "./src"),
    },
  },

  // Configuración del servidor de desarrollo.
  server: {
    allowedHosts: true,
  },
});

