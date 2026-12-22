import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://blog.palgogo.com/",
    title: "Palgogo",
    description:
      "Notes on backend engineering, observability, and platform engineering by Pavel, a backend engineer working with Java, Kotlin, Spring, and Kafka.",
    author: "Pavel",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [{ name: "github", url: "https://github.com/Palgogo" }],
  shareLinks: [],
});
