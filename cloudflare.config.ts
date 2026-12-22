import { defineConfig } from "cf/config";

// Static assets only: `pnpm run deploy` uploads the prebuilt dist/.
export default defineConfig({
  worker: {
    name: "palgogo-blog",
    compatibilityDate: "2026-12-22",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["blog.palgogo.com"],
    workersDev: true,
  },
});
