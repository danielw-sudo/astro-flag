export const SITE_CONFIG = {
  name: "Tools4All",
  description:
    "Discover trending apps, ready-to-use prompts, and more — AI tools for all",
  url: "https://tools4all.ai",
  api: {
    baseUrl: import.meta.env.PUBLIC_API_URL || "http://localhost:3001",
    endpoints: {
      sites: "/api/directory/sites",
      galleries: "/api/galleries",
    },
  },
  links: {
    navi: "https://navi.tools4all.ai",
    gallery: "https://gala.tools4all.ai",
    lib: "https://lib.tools4all.ai",
    blog: "https://blog.tools4all.ai",
  },
} as const;
