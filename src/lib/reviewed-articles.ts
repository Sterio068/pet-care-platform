/**
 * Health and food articles that were reviewed and moved back to indexable.
 *
 * Health, food and emergency articles start as "improve" (noindex, no ads)
 * in content-policy.ts. An article listed here has at least two sources and
 * two contextual internal links, and has been taken out of
 * IMPROVE_ARTICLE_SLUGS. The content audit allows exactly these exceptions.
 *
 * Batch 1 (2026-12): everyday feeding and care guides, no diagnosis or dosing.
 */
export const REVIEWED_ARTICLE_SLUGS = new Set<string>([
  "dog-safe-vegetables",
  "cat-safe-fruits",
  "dog-water-intake",
  "cat-water-intake",
  "cat-food-guide",
  "senior-cat-diet",
  "senior-dog-care",
  "pet-summer-care",
]);
