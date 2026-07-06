import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://admissionexpertz.com";
  const routes = [
    "",
    "/about",
    "/services",
    "/countries",
    "/universities",
    "/courses",
    "/scholarships",
    "/career-guidance",
    "/success-stories",
    "/blog",
    "/knowledge-hub",
    "/faq",
    "/contact",
    "/book-counselling",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
