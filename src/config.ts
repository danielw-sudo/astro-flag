// ━━━ SITE CONFIGURATION ━━━
// Edit this file to customize your portal.
// All components read from this single config.

export const SITE_CONFIG = {
  name: "Astro Flag",
  description:
    "A modern landing page template for multi-product portals. Built with Astro, Tailwind, and the Carta design system.",
  url: "https://your-domain.com",
  api: {
    baseUrl: import.meta.env.PUBLIC_API_URL || "http://localhost:3001",
    endpoints: {
      sites: "/api/directory/sites",
      galleries: "/api/galleries",
    },
  },
  links: {
    navi: "#products",
    gallery: "#gallery",
    lib: "#library",
    blog: "#blog",
  },
} as const;
