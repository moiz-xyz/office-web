export default function sitemap() {
  const base = "https://www.nexacorex.com"
  const routes = [
    "",
    "/about-us",
    "/services",
    "/contact-us",
    "/service-detail",
  ]

  return routes.map(path => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1.0 : 0.7,
  }))
}
