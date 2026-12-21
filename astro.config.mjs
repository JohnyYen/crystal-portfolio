// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static output: the GitHub archive is fetched at build time (see
// src/lib/github.ts), so the deployed site is plain HTML with no runtime token.
export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
  // Uncomment once the production domain is known:
  // site: "https://example.com",
});
