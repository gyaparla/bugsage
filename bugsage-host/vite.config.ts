import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { federation } from "@module-federation/vite";

export default defineConfig({
  server: {
    origin: "http://localhost:3000",
    port: 3000,
  },
  base: "http://localhost:3000",
  build: {
    target: "chrome89",
    modulePreload: false,
  },
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: "host",
      manifest: true, // ✅ helps runtime resolve remotes
      remotes: {
        authApp: {
          type: "module", // ✅ tells runtime to treat remoteEntry as ES module
          name: "authApp",
          entry: "http://localhost:3001/remoteEntry.js",
        },
      },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true },
      },
    }),
  ],
});
