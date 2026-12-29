import { getPosts } from "@/utils/utils";
import { baseURL, routes as routesConfig } from "@/resources";

export const dynamic = "force-static";

export default async function sitemap() {
  const researchs = getPosts(["src", "app", "research", "papers"]).map((post) => ({
    url: `${baseURL}/research/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const projects = getPosts(["src", "app", "work", "projects"]).map((post) => ({
    url: `${baseURL}/work/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig],
  );

  const routes = activeRoutes.map((route) => ({
    url: `${baseURL}${route !== "/" ? route : ""}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));

  return [...routes, ...researchs, ...projects];
}
