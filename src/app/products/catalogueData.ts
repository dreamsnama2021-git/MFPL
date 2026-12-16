import { getPublishedProducts, slugify } from "./utils";

export type CatalogueCategory =
  | "Skincare"
  | "Haircare"
  | "Body & Face Cleanser"
  | "Men's Grooming"
  | "Baby Care";

export interface CatalogueProduct {
  id: string;
  name: string;
  description: string;
  category: CatalogueCategory;
  secondaryCategories?: CatalogueCategory[];
  img?: string;
  publishedSlug?: string;
}

/**
 * Maps published product slugs to their primary catalogue category.
 */
const PUBLISHED_CATEGORY_MAP: Record<string, CatalogueCategory> = {
  "face-gel": "Body & Face Cleanser",
  "face-cleanser": "Body & Face Cleanser",
  "shower-gel-and-body-wash": "Body & Face Cleanser",
  "intimate-care": "Body & Face Cleanser",
  "hand-wash": "Body & Face Cleanser",
  "alcohol-free-hair-and-body-mist": "Body & Face Cleanser",
  "scrubs-and-pack": "Body & Face Cleanser",
  "baby-care": "Baby Care",
  "mens-grooming": "Men's Grooming",
  "lip-care": "Skincare",
};

interface EnquiryOnlyProductSeed {
  id: string;
  name: string;
  description: string;
  category: CatalogueCategory;
  secondaryCategories?: CatalogueCategory[];
  img?: string;
}

const ENQUIRY_ONLY_PRODUCTS: EnquiryOnlyProductSeed[] = [
  /* ===================== SKINCARE (17 enquiry-only) ===================== */
  {
    id: "skincare-hand-and-body-lotion",
    name: "Hand & Body Lotion",
    description:
      "Custom private-label hand and body lotion formulation for daily skin hydration.",
    category: "Skincare",
  },
  {
    id: "skincare-fairness-cream",
    name: "Fairness Cream",
    description:
      "Private-label facial cream formulation tailored for even-toned skin care lines.",
    category: "Skincare",
  },
  {
    id: "skincare-massage-cream",
    name: "Massage Cream",
    description:
      "Rich cream base formulated for salon and spa facial massage applications.",
    category: "Skincare",
  },
  {
    id: "skincare-moisturizing-lotion",
    name: "Moisturizing Lotion",
    description:
      "Lightweight private-label moisturizing lotion developed for daily skin care brands.",
    category: "Skincare",
  },
  {
    id: "skincare-night-cream",
    name: "Night Cream",
    description:
      "Custom overnight skincare cream formulation for private-label beauty brands.",
    category: "Skincare",
  },
  {
    id: "skincare-skin-whitening-cream",
    name: "Skin Whitening Cream",
    description:
      "Contract-manufactured cream formulation designed for targeted skincare ranges.",
    category: "Skincare",
  },
  {
    id: "skincare-underarm-cream",
    name: "Underarm Cream",
    description:
      "Specialized topical cream formulation for targeted personal care lines.",
    category: "Skincare",
  },
  {
    id: "skincare-anti-acne-cream",
    name: "Anti Acne Cream",
    description:
      "Targeted private-label cream formulation developed for blemish-care ranges.",
    category: "Skincare",
  },
  {
    id: "skincare-anti-acne-serum",
    name: "Anti Acne Serum",
    description:
      "Lightweight contract-manufactured serum formulated for clarifying skincare lines.",
    category: "Skincare",
  },
  {
    id: "skincare-anti-wrinkle-cream",
    name: "Anti Wrinkle Cream",
    description:
      "Custom-blended cream formulation tailored for mature skincare product lines.",
    category: "Skincare",
  },
  {
    id: "skincare-stretch-mark-cream",
    name: "Stretch Mark Cream",
    description:
      "Nourishing body care cream formulation for private-label skincare brands.",
    category: "Skincare",
  },
  {
    id: "skincare-under-eye-cream",
    name: "Under Eye Cream",
    description:
      "Delicate-area cream formulation developed for private-label eye care ranges.",
    category: "Skincare",
  },
  {
    id: "skincare-sunscreen-lotion",
    name: "Sunscreen Lotion",
    description:
      "Custom sun-care lotion formulation for private-label and contract manufacturing.",
    category: "Skincare",
  },
  {
    id: "skincare-lip-balm",
    name: "Lip Balm",
    description:
      "Custom-formulated lip balm available in tailored packaging for personal care brands.",
    category: "Skincare",
  },
  {
    id: "skincare-lip-scrub",
    name: "Lip Scrub",
    description:
      "Exfoliating lip care formulation developed for private-label beauty lines.",
    category: "Skincare",
  },
  {
    id: "skincare-bb-cream",
    name: "BB Cream",
    description:
      "Multi-purpose tinted skincare cream formulation for custom beauty brands.",
    category: "Skincare",
  },
  {
    id: "skincare-face-serum-with-actives",
    name: "Face Serum with Actives",
    description:
      "Concentrated facial serum formulation customizable to your brand's active profile.",
    category: "Skincare",
  },

  /* ===================== HAIRCARE (9 enquiry-only) ===================== */
  {
    id: "haircare-hair-oil",
    name: "Hair Oil",
    description:
      "Custom private-label hair oil formulation for scalp and hair care collections.",
    category: "Haircare",
  },
  {
    id: "haircare-hair-fall-lotion",
    name: "Hair Fall Lotion",
    description:
      "Targeted scalp and hair lotion formulation for specialized haircare brands.",
    category: "Haircare",
  },
  {
    id: "haircare-hair-cream",
    name: "Hair Cream",
    description:
      "Leave-on conditioning cream formulation for private-label haircare lines.",
    category: "Haircare",
  },
  {
    id: "haircare-hair-styling-wax",
    name: "Hair Styling Wax",
    description:
      "Custom-hold hair styling wax formulation for salon and grooming brands.",
    category: "Haircare",
    secondaryCategories: ["Men's Grooming"],
  },
  {
    id: "haircare-hair-styling-gel",
    name: "Hair Styling Gel",
    description:
      "Private-label styling gel formulation designed for controlled hair styling.",
    category: "Haircare",
    secondaryCategories: ["Men's Grooming"],
  },
  {
    id: "haircare-hair-food",
    name: "Hair Food",
    description:
      "Nourishing hair care cream formulation for custom private-label hair ranges.",
    category: "Haircare",
  },
  {
    id: "haircare-hair-pomade",
    name: "Hair Pomade",
    description:
      "Smooth styling pomade formulation for professional and retail haircare brands.",
    category: "Haircare",
  },
  {
    id: "haircare-hair-relaxer",
    name: "Hair Relaxer",
    description:
      "Salon-grade hair smoothing formulation for contract cosmetic manufacturing.",
    category: "Haircare",
  },
  {
    id: "haircare-leave-in-hair-conditioner",
    name: "Leave-In Hair Conditioner",
    description:
      "Lightweight leave-in conditioning formulation for daily haircare lines.",
    category: "Haircare",
  },

  /* ===================== BODY & FACE CLEANSER (14 enquiry-only) ===================== */
  {
    id: "cleanser-face-wash",
    name: "Face Wash",
    description:
      "Custom daily facial wash formulation for private-label skincare brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-body-wash",
    name: "Body Wash",
    description:
      "Custom-fragranced body wash formulation for personal care and grooming lines.",
    category: "Body & Face Cleanser",
    secondaryCategories: ["Men's Grooming"],
  },
  {
    id: "cleanser-shower-gel",
    name: "Shower Gel",
    description:
      "Refreshing private-label shower gel formulation for bath and body brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-face-scrub",
    name: "Face Scrub",
    description:
      "Gentle exfoliating facial scrub formulation for private-label skincare lines.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-body-scrub",
    name: "Body Scrub",
    description:
      "Exfoliating body scrub formulation tailored for spa and retail body care brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-cleansing-milk",
    name: "Cleansing Milk",
    description:
      "Mild emulsion cleanser formulation designed for daily facial care ranges.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-peel-off-mask",
    name: "Peel Off Mask",
    description:
      "Custom peel-off facial mask formulation for private-label skincare brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-aloe-vera-gel",
    name: "Aloe Vera Gel",
    description:
      "Soothing gel formulation manufactured for multi-purpose skin and hair care.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-natural-massage",
    name: "Natural Massage",
    description:
      "Custom massage formulation tailored for spa, salon, and personal care brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-gel-face-pack",
    name: "Gel Face Pack",
    description:
      "Cooling gel-based face pack formulation for private-label skincare lines.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-facial-kit",
    name: "Facial Kit",
    description:
      "Complete multi-step facial treatment kit packaged for salon and retail brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-massage-oil",
    name: "Massage Oil",
    description:
      "Custom-blended body massage oil formulation for spa and wellness brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-essential-oils",
    name: "Essential Oils",
    description:
      "Private-label aromatic and carrier oil range for personal care brands.",
    category: "Body & Face Cleanser",
  },
  {
    id: "cleanser-face-serum",
    name: "Face Serum",
    description:
      "Custom facial serum formulation developed for private-label skincare lines.",
    category: "Body & Face Cleanser",
  },

  /* ===================== MEN'S GROOMING (3 unique enquiry-only) ===================== */
  {
    id: "mens-shaving-gel",
    name: "Shaving Gel",
    description:
      "Smooth-glide shaving gel formulation tailored for men's grooming brands.",
    category: "Men's Grooming",
  },
  {
    id: "mens-shaving-cream",
    name: "Shaving Cream",
    description:
      "Rich lathering shaving cream formulation for private-label men's care lines.",
    category: "Men's Grooming",
  },
  {
    id: "mens-beard-growth",
    name: "Beard Growth",
    description:
      "Targeted beard care formulation developed for men's grooming collections.",
    category: "Men's Grooming",
  },

  /* ===================== BABY CARE (8 enquiry-only) ===================== */
  {
    id: "baby-cream",
    name: "Baby Cream",
    description:
      "Mild private-label baby cream formulation developed for delicate baby skin.",
    category: "Baby Care",
  },
  {
    id: "baby-lotion",
    name: "Baby Lotion",
    description:
      "Gentle moisturizing baby lotion formulation for infant personal care brands.",
    category: "Baby Care",
  },
  {
    id: "baby-shampoo",
    name: "Baby Shampoo",
    description:
      "Mild, gentle-cleansing baby shampoo formulation for private-label baby ranges.",
    category: "Baby Care",
  },
  {
    id: "baby-tip-to-toe-wash",
    name: "Baby Tip to Toe Wash",
    description:
      "All-in-one gentle baby wash formulation for head-to-toe cleansing.",
    category: "Baby Care",
  },
  {
    id: "baby-bubble-bath",
    name: "Baby Bubble Bath",
    description:
      "Mild foaming bath formulation tailored for private-label baby care lines.",
    category: "Baby Care",
  },
  {
    id: "baby-hair-oil",
    name: "Baby Hair Oil",
    description:
      "Light, gentle baby hair oil formulation for infant care collections.",
    category: "Baby Care",
  },
  {
    id: "baby-massage-oil",
    name: "Baby Massage Oil",
    description:
      "Mild baby massage oil formulation for private-label infant skincare brands.",
    category: "Baby Care",
  },
  {
    id: "baby-diaper-rash-cream",
    name: "Baby Diaper Rash Cream",
    description:
      "Protective barrier cream formulation developed for baby care product lines.",
    category: "Baby Care",
  },
];

/**
 * Returns the complete unified catalogue:
 * 29 published products (with detail pages) + 51 enquiry-only brochure products.
 * Deduplicated by product name so no duplicate cards appear in "All" view.
 */
export function getCatalogueProducts(): CatalogueProduct[] {
  const published = getPublishedProducts().map((p): CatalogueProduct => {
    const publishedSlug = p.slug || slugify(p.name);
    const mappedCategory: CatalogueCategory =
      PUBLISHED_CATEGORY_MAP[publishedSlug] ||
      (p.category === "Hair Care" ? "Haircare" : "Skincare");

    return {
      id: `pub-${publishedSlug}`,
      name: p.name,
      description:
        p.description ||
        `Custom private-label and contract manufacturing for ${p.name}.`,
      category: mappedCategory,
      img: p.img || undefined,
      publishedSlug,
    };
  });

  const seenNames = new Set(
    published.map((item) => item.name.trim().toLowerCase())
  );

  const enquiryOnly: CatalogueProduct[] = [];
  for (const item of ENQUIRY_ONLY_PRODUCTS) {
    const key = item.name.trim().toLowerCase();
    if (seenNames.has(key)) continue;
    seenNames.add(key);
    enquiryOnly.push({
      id: item.id,
      name: item.name,
      description: item.description,
      category: item.category,
      secondaryCategories: item.secondaryCategories,
      img: item.img,
    });
  }

  return [...published, ...enquiryOnly];
}

export function getCatalogueProductById(
  id: string
): CatalogueProduct | undefined {
  return getCatalogueProducts().find((p) => p.id === id);
}
