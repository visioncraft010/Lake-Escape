import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/icon-48.png", "/icon-96.png", "/icon-192.png", "/icon-512.png", "/favicon.ico", "/manifest.webmanifest"],
        disallow: ["/admin", "/admin/", "/api/", "/profile", "/auth/"],
      },
    ],
    sitemap: "https://lakeescape.in/sitemap.xml",
    host: "https://lakeescape.in",
  };
}
