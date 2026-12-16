"use client";

import "./products.css";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import ProductCard from "@/components/ProductCard";
import {
  CatalogueCategory,
  getCatalogueProducts,
} from "./catalogueData";

/* ================= URL → FILTER MAP ================= */
const urlToFilter: Record<string, CatalogueCategory> = {
  "skin-care": "Skincare",
  "hair-care": "Haircare",
  "body-and-face-cleanser": "Body & Face Cleanser",
  "mens-grooming-products": "Men's Grooming",
  "baby-care-products": "Baby Care",
};

type FilterItem = {
  label: CatalogueCategory | "All";
  href: string;
};

const filters: FilterItem[] = [
  { label: "All", href: "/products" },
  { label: "Skincare", href: "/products/skin-care" },
  { label: "Haircare", href: "/products/hair-care" },
  { label: "Body & Face Cleanser", href: "/products/body-and-face-cleanser" },
  { label: "Men's Grooming", href: "/products/mens-grooming-products" },
  { label: "Baby Care", href: "/products/baby-care-products" },
];

interface ProductsClientProps {
  /** The URL segment for the active category, e.g. "skin-care", "hair-care", "body-and-face-cleanser".
   *  Omit (or pass undefined) for the All Products page. */
  categorySlug?: string;
}

export default function ProductsClient({
  categorySlug,
}: ProductsClientProps = {}) {
  // Derive active filter from the prop — no searchParams needed
  const activeFilter: CatalogueCategory | "All" =
    categorySlug && urlToFilter[categorySlug]
      ? urlToFilter[categorySlug]
      : "All";

  // Scroll to top whenever the active category changes (client navigation)
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [categorySlug]);

  const products = useMemo(() => getCatalogueProducts(), []);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "All") {
      return products;
    }
    return products.filter(
      (p) =>
        p.category === activeFilter ||
        p.secondaryCategories?.includes(activeFilter)
    );
  }, [products, activeFilter]);

  const categoryContent: Record<
    CatalogueCategory | "All",
    { heading: string; description: string }
  > = {
    All: {
      heading: "Skincare, Haircare & Personal Care Formulations",
      description:
        "Explore skincare, haircare, body & face cleanser, men's grooming, and baby care formulations available for private label and contract manufacturing.",
    },
    Skincare: {
      heading: "Private Label Skincare Manufacturer in India",
      description:
        "Discover skincare products including creams, serums, lotions, sunscreens, and gels for private label manufacturing in India with customized formulations and packaging.",
    },
    Haircare: {
      heading: "Private Label Haircare Manufacturer in India",
      description:
        "Explore shampoos, conditioners, hair oils, serums, masks, and treatments for private label haircare manufacturing in India with customized formulations and packaging.",
    },
    "Body & Face Cleanser": {
      heading: "Private Label Body & Face Cleanser Manufacturer in India",
      description:
        "Explore face washes, cleansers, body washes, shower gels, scrubs, masks, and massage oils for private label and contract manufacturing in India.",
    },
    "Men's Grooming": {
      heading: "Private Label Men's Grooming Manufacturer in India",
      description:
        "Partner with Medicosmo for private label men's grooming formulations including shaving gels, shaving creams, beard care, hair styling, and body care products.",
    },
    "Baby Care": {
      heading: "Private Label Baby Care Manufacturer in India",
      description:
        "Develop gentle baby care products including baby creams, lotions, shampoos, washes, and massage oils with custom private label manufacturing in India.",
    },
  };

  const currentContent = categoryContent[activeFilter];

  return (
    <>
      <section className="lg:relative lg:h-[23vh] xl:h-[30vh] lg:py-6">
        <div className="max-w-[1500px] mx-auto lg:px-6">
          <div className="relative rounded-[2rem] md:rounded-[3.5rem] p-2 bg-gradient-to-b from-white/60 to-transparent">
            <div className="relative min-h-[360px] md:min-h-[420px] lg:min-h-[300px] overflow-hidden rounded-[2rem] md:rounded-[3rem] bg-gradient-to-r from-[#EDF5EE] via-[#E1EFE4] to-[#D4E8D8] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.15)]">
              <div className="relative grid h-full grid-cols-1 md:grid-cols-3 items-center px-6 sm:px-10 md:px-20">
                {/* CONTENT   2 COLUMNS */}
                <div className="max-w-6xl mt-4 lg:mt-0 text-left md:col-span-2">
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#14542B] leading-tight mb-3">
                    {currentContent.heading}
                  </h1>

                  <p className="text-[#14542B]/80 mb-5">
                    {currentContent.description}
                  </p>

                  <Link
                    href="/contact-us"
                    className="
        inline-flex items-center gap-2
        bg-[#83A33C] text-white
        px-5 py-2.5 rounded-full
        text-sm font-semibold
        shadow-lg
        hover:shadow-xl hover:scale-105
        transition
      "
                  >
                    Get Quote →
                  </Link>
                </div>

                {/* IMAGE   1 COLUMN */}
                <div className="flex justify-center md:justify-end md:col-span-1">
                  <img
                    src="/product-hero.png"
                    alt="Private Label Cosmetic Products - Medicosmo Formulations"
                    className="h-[220px] md:h-[300px] object-contain drop-shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ui-section">
        <h2 className="ui-h1 text-center text-[var(--clr-primary)]">
          {activeFilter === "All"
            ? "Product Categories"
            : `${activeFilter} Products`}
        </h2>

        {/* FILTERS */}
        <div className="flex justify-center gap-2 sm:gap-3 mt-4 sm:mt-6 flex-wrap">
          {filters.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className={`product-filter-btn-compact px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full text-[13px] sm:text-sm font-semibold transition
              ${
                activeFilter === label
                  ? "bg-[var(--clr-primary)] text-white shadow-lg"
                  : "bg-white text-[#14542B] shadow hover:shadow-md"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* GRID */}
        <div className="product-grid-compact grid mt-5 sm:mt-6 lg:mt-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-3.5 sm:gap-6 lg:gap-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
