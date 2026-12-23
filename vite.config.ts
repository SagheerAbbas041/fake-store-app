
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      // Fake Store API requests
      "/api": {
        target: "https://fakestoreapi.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
        secure: true,
      },

      // Fake Store product images
      "/product-images": {
        target: "https://fakestoreapi.com",
        changeOrigin: true,
        rewrite: (path) =>
          path.replace(/^\/product-images/, "/img"),
        secure: true,
      },
    },
  },
});
