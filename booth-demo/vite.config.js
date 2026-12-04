import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// Static PWA. Deploy with Vercel root directory set to booth-demo.
// The repo-root clinic walkthrough and its vercel.json are unrelated.
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.js",
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.png",
        "icons/apple-touch-icon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "media/provider.mp4",
        "media/provider-last-frame.jpg",
        "media/massihi.jpg",
      ],
      manifest: {
        name: "AUC Telehealth Booth Demo",
        short_name: "AUC Demo",
        description: "Kiosk demo of an Accelerated Urgent Care video visit. Nothing is booked or stored.",
        theme_color: "#FF0000",
        background_color: "#ffffff",
        display: "standalone",
        orientation: "any",
        start_url: "/",
        scope: "/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      injectManifest: {
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,webp,mp4,woff2,ico,webmanifest}"],
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
      },
    }),
  ],
});
