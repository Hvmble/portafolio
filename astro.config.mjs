import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  site: isGitHubPages ? "https://hvmble.github.io" : undefined,
  base: isGitHubPages ? "/portafolio" : "/",
  integrations: [tailwind(), react()],
});
