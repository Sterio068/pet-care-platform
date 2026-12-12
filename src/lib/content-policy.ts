export type ContentStatus = "indexable" | "improve";

/** Pages intentionally kept directly reachable while quality work is in progress. */
export const IMPROVE_ARTICLE_SLUGS = new Set<string>([
  "pet-emergency-first-aid",
  "cat-dental-disease",
  "cat-sneezing-causes",
  "cat-vomiting-reasons",
  "cat-kidney-disease",
  "cat-toxic-foods",
  "cat-hair-loss",
  "pet-flea-tick-guide",
  "dog-heatstroke-prevention",
  "pet-summer-care",
  "how-to-choose-vet",
  "dog-skin-allergy",
  "cat-vaccination-guide",
  "common-pet-diseases",
  "dog-arthritis-care",
  "dog-poop-health",
  "dog-neuter-guide",
  "dog-overweight-check",
  "senior-dog-care",
  "senior-pet-care-complete",
  "dog-safe-fruits",
  "dog-water-intake",
  "senior-cat-diet",
  "dog-homemade-food",
  "dog-food-brand-comparison",
  "cat-food-guide",
  "cat-safe-fruits",
  "cat-water-intake",
  "dog-safe-vegetables",
  "pet-nutrition-complete-guide",
]);

export const IMPROVE_TOOL_PATHS = new Set([
  "/tools/symptom-checker",
  "/tools/toxic-checker",
  "/tools/emergency-guide",
  "/tools/food-calculator",
  "/tools/vaccine-schedule",
  "/tools/vaccine-reminder",
]);

export function contentStatus(slug: string): ContentStatus {
  return IMPROVE_ARTICLE_SLUGS.has(slug) ? "improve" : "indexable";
}

export function isIndexableArticle(article: { slug: string; contentStatus?: ContentStatus }) {
  return (article.contentStatus ?? contentStatus(article.slug)) === "indexable";
}

export function isIndexablePath(pathname: string): boolean {
  const path = pathname.split("?")[0].replace(/\/+$/, "") || "/";
  if (IMPROVE_TOOL_PATHS.has(path)) return false;
  if (path.startsWith("/articles/")) {
    const rest = path.slice("/articles/".length);
    if (rest.startsWith("tag/")) return false;
    if (rest.startsWith("category/")) {
      return !["health", "food"].includes(rest.slice("category/".length));
    }
    return isIndexableArticle({ slug: rest });
  }
  if (path.startsWith("/breeds/")) return false;
  return true;
}

export const isMonetizablePath = isIndexablePath;
