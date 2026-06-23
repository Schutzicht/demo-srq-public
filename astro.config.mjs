import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://srq-public-adjusters-demo.vercel.app",
  server: { port: 4409, host: true },
  vite: {
    plugins: [tailwindcss()],
  },
});
