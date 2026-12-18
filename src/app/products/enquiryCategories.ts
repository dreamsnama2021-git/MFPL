import {
  CatalogueCategory,
  getCatalogueProductById,
  getCatalogueProducts,
} from "./catalogueData";
import { getPublishedProducts, slugify } from "./utils";

export const ENQUIRY_CATEGORIES = [
  "Skincare",
  "Haircare",
  "Body & Face Cleanser",
  "Men's Grooming",
  "Baby Care",
  "Other / Custom Requirement",
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number];

/**
 * Returns the synchronized product list for each of the five current
 * product categories, derived directly from the centralized catalogueData.ts.
 */
export function getEnquiryProductsByCategory(): Record<
  CatalogueCategory,
  string[]
> {
  const map: Record<CatalogueCategory, string[]> = {
    Skincare: [],
    Haircare: [],
    "Body & Face Cleanser": [],
    "Men's Grooming": [],
    "Baby Care": [],
  };

  for (const product of getCatalogueProducts()) {
    map[product.category].push(product.name);
    if (product.secondaryCategories) {
      for (const secondary of product.secondaryCategories) {
        if (!map[secondary].includes(product.name)) {
          map[secondary].push(product.name);
        }
      }
    }
  }

  return map;
}

/**
 * Resolves a published product slug (from ?product=<slug>) to its
 * enquiry category and exact product name for automatic pre-selection.
 */
export function resolveEnquirySelectionBySlug(slug: string): {
  category: CatalogueCategory;
  productName: string;
} | null {
  if (!slug) return null;
  const normalizedSlug = slug.toLowerCase().trim();

  const publishedMatch = getPublishedProducts().find(
    (p) =>
      p.slug === normalizedSlug ||
      slugify(p.name) === normalizedSlug ||
      (p.aliases && p.aliases.includes(normalizedSlug))
  );

  if (!publishedMatch) return null;

  const canonicalSlug = publishedMatch.slug || slugify(publishedMatch.name);
  const catalogueItem = getCatalogueProductById(`pub-${canonicalSlug}`);
  if (!catalogueItem) return null;

  return {
    category: catalogueItem.category,
    productName: catalogueItem.name,
  };
}

/**
 * Resolves a stable catalogue product ID (from ?productId=<id>) to its
 * enquiry category and exact product name for automatic pre-selection.
 */
export function resolveEnquirySelectionById(id: string): {
  category: CatalogueCategory;
  productName: string;
} | null {
  if (!id) return null;
  const match = getCatalogueProductById(id.trim());
  if (!match) return null;
  return {
    category: match.category,
    productName: match.name,
  };
}

/**
 * Finds the primary enquiry category for a given product name.
 */
export function getCategoryForProductName(
  productName: string
): CatalogueCategory | null {
  const byCategory = getEnquiryProductsByCategory();
  const target = productName.trim().toLowerCase();
  for (const category of ENQUIRY_CATEGORIES) {
    if (category === "Other / Custom Requirement") continue;
    if (byCategory[category].some((item) => item.toLowerCase() === target)) {
      return category;
    }
  }
  return null;
}
