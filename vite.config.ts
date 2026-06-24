import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // configurasi for ngrok
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
});
