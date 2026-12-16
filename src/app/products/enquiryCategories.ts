import { getPublishedProducts, slugify } from "./utils";
import { getCatalogueProductById } from "./catalogueData";

export const ENQUIRY_CATEGORIES = [
  "Skincare",
  "Haircare",
  "Body & Face Cleanser",
  "Men's Grooming",
  "Baby Care",
  "Cosmetics",
  "Other / Custom Requirement",
] as const;

export type EnquiryCategory = (typeof ENQUIRY_CATEGORIES)[number];

/**
 * Brochure and enquiry-only products per category.
 * Published products from skinCareData, hairCareData, and cosmeticsData
 * are merged dynamically so newly published products stay synchronized.
 */
const BROCHURE_PRODUCTS_BY_CATEGORY: Record<
  Exclude<EnquiryCategory, "Other / Custom Requirement">,
  string[]
> = {
  Skincare: [
    "Skin Cream",
    "Hand & Body Lotion",
    "Body Lotion",
    "Fairness Cream",
    "Massage Cream",
    "Moisturizing Lotion",
    "Night Cream",
    "Skin Whitening Cream",
    "Underarm Cream",
    "Anti Acne Cream",
    "Anti Acne Serum",
    "Anti Wrinkle Cream",
    "Stretch Mark Cream",
    "Under Eye Cream",
    "Under Eye",
    "Sunscreen Lotion",
    "Sun Cream",
    "Lip Balm",
    "Lip Scrub",
    "Lip Care",
    "BB Cream",
    "Face Serum with Actives",
    "Skin Serum",
    "Skin Gel",
    "Skin Toner",
    "Boba Cream",
    "Capsule Cream",
  ],
  Haircare: [
    "Hair Shampoo",
    "Hair Conditioner",
    "Hair Oil",
    "Hair Serum",
    "Hair Fall Lotion",
    "Hair Cream",
    "Hair Styling Wax",
    "Hair Styling Gel",
    "Hair Gel",
    "Hair Food",
    "Hair Pomade",
    "Hair Relaxer",
    "Leave-In Hair Conditioner",
    "Hair Mask",
    "Hair Spa",
    "Anti Hair Fall Treatment",
    "Anti Dandruff Treatment",
    "Keratin Hair Treatment",
    "Hair Botox Treatment",
  ],
  "Body & Face Cleanser": [
    "Face Wash",
    "Face Cleanser",
    "Face Gel",
    "Body Wash",
    "Shower Gel",
    "Shower Gel & Body Wash",
    "Face Scrub",
    "Body Scrub",
    "Cleansing Milk",
    "Peel Off Mask",
    "Aloe Vera Gel",
    "Natural Massage",
    "Gel Face Pack",
    "Facial Kit",
    "Massage Oil",
    "Essential Oils",
    "Face Serum",
    "Intimate Care",
    "Hand Wash",
    "Alcohol-Free Hair & Body Mist",
    "Scrubs & Pack",
  ],
  "Men's Grooming": [
    "Men's Grooming",
    "Shaving Gel",
    "Shaving Cream",
    "Hair Styling Wax",
    "Hair Styling Gel",
    "Body Wash",
    "Beard Growth",
  ],
  "Baby Care": [
    "Baby Care",
    "Baby Cream",
    "Baby Lotion",
    "Baby Shampoo",
    "Baby Tip to Toe Wash",
    "Baby Bubble Bath",
    "Baby Hair Oil",
    "Baby Massage Oil",
    "Baby Diaper Rash Cream",
  ],
  Cosmetics: ["Lip Care", "Men's Grooming"],
};

/**
 * Maps specific published product slugs to their primary enquiry category
 * when they belong to a specialized category rather than the broad dataset category.
 */
const PUBLISHED_SLUG_CATEGORY_OVERRIDES: Record<
  string,
  Exclude<EnquiryCategory, "Other / Custom Requirement">
> = {
  "face-gel": "Body & Face Cleanser",
  "face-cleanser": "Body & Face Cleanser",
  "shower-gel-and-body-wash": "Body & Face Cleanser",
  "intimate-care": "Body & Face Cleanser",
  "hand-wash": "Body & Face Cleanser",
  "alcohol-free-hair-and-body-mist": "Body & Face Cleanser",
  "scrubs-and-pack": "Body & Face Cleanser",
  "baby-care": "Baby Care",
  "mens-grooming": "Men's Grooming",
};

function mapPublishedProductCategory(
  category: string,
  productSlug: string
): Exclude<EnquiryCategory, "Other / Custom Requirement"> {
  if (PUBLISHED_SLUG_CATEGORY_OVERRIDES[productSlug]) {
    return PUBLISHED_SLUG_CATEGORY_OVERRIDES[productSlug];
  }
  if (category === "Hair Care") return "Haircare";
  if (category === "Skin Care") return "Skincare";
  if (category === "Cosmetics") return "Cosmetics";
  return "Skincare";
}

function deduplicateNames(names: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const name of names) {
    const key = name.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(name.trim());
  }
  return result;
}

/**
 * Returns the synchronized product list for each enquiry category,
 * merging brochure/enquiry-only items with all currently published products.
 */
export function getEnquiryProductsByCategory(): Record<
  Exclude<EnquiryCategory, "Other / Custom Requirement">,
  string[]
> {
  const map: Record<
    Exclude<EnquiryCategory, "Other / Custom Requirement">,
    string[]
  > = {
    Skincare: [...BROCHURE_PRODUCTS_BY_CATEGORY.Skincare],
    Haircare: [...BROCHURE_PRODUCTS_BY_CATEGORY.Haircare],
    "Body & Face Cleanser": [
      ...BROCHURE_PRODUCTS_BY_CATEGORY["Body & Face Cleanser"],
    ],
    "Men's Grooming": [...BROCHURE_PRODUCTS_BY_CATEGORY["Men's Grooming"]],
    "Baby Care": [...BROCHURE_PRODUCTS_BY_CATEGORY["Baby Care"]],
    Cosmetics: [...BROCHURE_PRODUCTS_BY_CATEGORY.Cosmetics],
  };

  for (const product of getPublishedProducts()) {
    const productSlug = product.slug || slugify(product.name);
    const targetCategory = mapPublishedProductCategory(
      product.category,
      productSlug
    );
    map[targetCategory].push(product.name);
  }

  return {
    Skincare: deduplicateNames(map.Skincare),
    Haircare: deduplicateNames(map.Haircare),
    "Body & Face Cleanser": deduplicateNames(map["Body & Face Cleanser"]),
    "Men's Grooming": deduplicateNames(map["Men's Grooming"]),
    "Baby Care": deduplicateNames(map["Baby Care"]),
    Cosmetics: deduplicateNames(map.Cosmetics),
  };
}

/**
 * Resolves a published product slug (from ?product=<slug>) to its
 * enquiry category and exact product name for automatic pre-selection.
 */
export function resolveEnquirySelectionBySlug(slug: string): {
  category: Exclude<EnquiryCategory, "Other / Custom Requirement">;
  productName: string;
} | null {
  if (!slug) return null;
  const normalizedSlug = slug.toLowerCase().trim();

  const published = getPublishedProducts();
  const match = published.find(
    (p) =>
      p.slug === normalizedSlug ||
      slugify(p.name) === normalizedSlug ||
      (p.aliases && p.aliases.includes(normalizedSlug))
  );

  if (!match) return null;

  const productSlug = match.slug || slugify(match.name);
  return {
    category: mapPublishedProductCategory(match.category, productSlug),
    productName: match.name,
  };
}

/**
 * Resolves a stable catalogue product ID (from ?productId=<id>) to its
 * enquiry category and exact product name for automatic pre-selection.
 */
export function resolveEnquirySelectionById(id: string): {
  category: Exclude<EnquiryCategory, "Other / Custom Requirement">;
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
): Exclude<EnquiryCategory, "Other / Custom Requirement"> | null {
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
