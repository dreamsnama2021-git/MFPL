"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import emailjs from "@emailjs/browser";
import { CaretDown, Check, Heart, MagnifyingGlass, X } from "@phosphor-icons/react";
import {
  ENQUIRY_CATEGORIES,
  EnquiryCategory,
  getCategoryForProductName,
  getEnquiryProductsByCategory,
  resolveEnquirySelectionById,
  resolveEnquirySelectionBySlug,
} from "../products/enquiryCategories";

const MIN_QTY = 50;

export default function ContactPage() {
  const productsByCategory = useMemo(() => getEnquiryProductsByCategory(), []);

  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<EnquiryCategory | "">("");
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [customProduct, setCustomProduct] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [quantity, setQuantity] = useState<number | "">("");
  const [country, setCountry] = useState("");
  const [otherCountry, setOtherCountry] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleResolvedPreselect = (resolved: {
    category: Exclude<EnquiryCategory, "Other / Custom Requirement">;
    productName: string;
  }) => {
    setActiveCategory(resolved.category);
    setSelectedProducts((prev) =>
      prev.includes(resolved.productName)
        ? prev
        : [...prev, resolved.productName]
    );
  };

  // Close searchable dropdown on outside click or Escape key
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (dropdownOpen) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    } else {
      setProductSearch("");
    }
  }, [dropdownOpen]);

  const isCustomCategory = activeCategory === "Other / Custom Requirement";

  const availableCategoryProducts = useMemo(() => {
    if (!activeCategory || isCustomCategory) return [];
    return productsByCategory[activeCategory] || [];
  }, [activeCategory, isCustomCategory, productsByCategory]);

  const filteredProducts = useMemo(() => {
    const query = productSearch.trim().toLowerCase();
    if (!query) return availableCategoryProducts;
    return availableCategoryProducts.filter((item) =>
      item.toLowerCase().includes(query)
    );
  }, [availableCategoryProducts, productSearch]);

  // Derive all selected categories from selected products + custom requirement
  const selectedCategoriesSummary = useMemo(() => {
    const cats = new Set<string>();
    for (const prod of selectedProducts) {
      const cat = getCategoryForProductName(prod);
      if (cat) cats.add(cat);
    }
    if (customProduct.trim()) {
      cats.add("Other / Custom Requirement");
    } else if (cats.size === 0 && activeCategory) {
      cats.add(activeCategory);
    }
    return Array.from(cats).join(", ");
  }, [selectedProducts, customProduct, activeCategory]);

  const selectedProductsPayload = useMemo(() => {
    const items = [...selectedProducts];
    if (customProduct.trim()) {
      items.push(`Custom: ${customProduct.trim()}`);
    }
    return items.join(", ");
  }, [selectedProducts, customProduct]);

  const hasProductSelection =
    selectedProducts.length > 0 || Boolean(customProduct.trim());

  const toggleProduct = (productName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productName)
        ? prev.filter((item) => item !== productName)
        : [...prev, productName]
    );
  };

  const removeProduct = (productName: string) => {
    setSelectedProducts((prev) => prev.filter((item) => item !== productName));
  };

  const handleQuantityChange = (value: string) => {
    if (value === "") return setQuantity("");
    const num = Number(value);
    setQuantity(isNaN(num) ? "" : num);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!hasProductSelection) {
      alert(
        isCustomCategory
          ? "Please enter your custom product requirement."
          : "Please select a product category and at least one product."
      );
      return;
    }

    if (typeof quantity === "number" && quantity < MIN_QTY) {
      alert(`Minimum quantity is ${MIN_QTY} units.`);
      return;
    }

    const form = e.currentTarget; // capture before first await — e.currentTarget is nullified by React after the sync call stack returns

    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_6pmn1y3",
        "template_1sefwnp",
        form,
        "D4g0tOj1HYdlYdheB"
      );

      alert("Thank you! Our team will contact you shortly.");
      form.reset();
      setActiveCategory("");
      setSelectedProducts([]);
      setCustomProduct("");
      setProductSearch("");
      setDropdownOpen(false);
      setQuantity("");
      setCountry("");
      setOtherCountry("");
    } catch (err) {
      console.error(err);
      alert("Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-6 sm:py-10 xl:py-24 flex justify-center px-4 sm:px-6 bg-gradient-to-br from-[#effaed] via-white to-[#f6fbf3]">
      <Suspense fallback={null}>
        <ProductPreselectWatcher onResolve={handleResolvedPreselect} />
      </Suspense>
      <div className="relative z-10 w-full max-w-6xl border-2 border-[var(--clr-secondary)] bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl p-5 sm:p-10 md:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16">
          {/* LEFT */}
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-[#14542B] mb-3 sm:mb-4">
              Tell Us Your Requirements
            </h1>
            <p className="ui-para text-[#242424]/75 max-w-md mb-4 sm:mb-5 text-sm sm:text-base leading-relaxed">
              Share your product idea, formulation needs, and customization
              preferences. Our team will review your requirements and get in
              touch with a suitable solution, product suggestions, and a detailed
              quote.
            </p>
            <div className="flex items-center gap-2 sm:gap-3 text-[#14542B]">
              <Heart
                size={20}
                className="sm:w-[22px] sm:h-[22px]"
                weight="fill"
              />
              <span className="text-xs sm:text-sm">We’re happy to help</span>
            </div>
          </div>

          {/* FORM */}
          <form
            className="space-y-4 sm:space-y-7 md:space-y-10"
            onSubmit={handleSubmit}
          >
            {/* Hidden fields for EmailJS template compatibility */}
            <input
              type="hidden"
              name="category"
              value={selectedCategoriesSummary}
            />
            <input
              type="hidden"
              name="selected_products"
              value={selectedProductsPayload}
            />
            <input
              type="hidden"
              name="products"
              value={selectedProductsPayload}
            />
            <input
              type="hidden"
              name="other_category"
              value={customProduct.trim()}
            />

            {/* NAME + COMPANY */}
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              <Input label="Name" name="from_name" required />
              <Input label="Company" name="company" />
            </div>

            {/* EMAIL + COUNTRY */}
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              <Input label="Email" name="from_email" type="email" required />

              <div>
                <label className="text-xs uppercase tracking-wide text-[#242424]/60">
                  Country
                </label>
                <select
                  name="country"
                  className="form-select"
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    setOtherCountry("");
                  }}
                >
                  <option value="">Select Country</option>
                  <option>India</option>
                  <option>USA</option>
                  <option>UK</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>Germany</option>
                  <option>France</option>
                  <option>UAE</option>
                  <option>Singapore</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            {country === "Other" && (
              <Input
                label="Specify Country"
                name="other_country"
                value={otherCountry}
                onChange={(e) => setOtherCountry(e.target.value)}
              />
            )}

            {/* PRODUCT CATEGORY + SELECT PRODUCTS (DEPENDENT) */}
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-start">
              {/* 1. PRODUCT CATEGORY */}
              <div>
                <label
                  htmlFor="product-category-select"
                  className="text-xs uppercase tracking-wide text-[#242424]/60"
                >
                  Product Category
                </label>
                <select
                  id="product-category-select"
                  className="form-select"
                  value={activeCategory}
                  onChange={(e) => {
                    const nextCategory = e.target.value as EnquiryCategory | "";
                    setActiveCategory(nextCategory);
                    setProductSearch("");
                    setDropdownOpen(false);
                  }}
                >
                  <option value="">Select Category</option>
                  {ENQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. SELECT PRODUCTS (SEARCHABLE MULTI-SELECT) OR CUSTOM INPUT */}
              {isCustomCategory ? (
                <Input
                  label="Custom Product Requirement"
                  name="custom_product_display"
                  value={customProduct}
                  onChange={(e) => setCustomProduct(e.target.value)}
                  placeholder="Enter product name"
                  required={!selectedProducts.length}
                />
              ) : (
                <div ref={dropdownRef} className="relative">
                  <label className="text-xs uppercase tracking-wide text-[#242424]/60">
                    Select Products
                  </label>
                  <button
                    type="button"
                    disabled={!activeCategory}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="listbox"
                    aria-controls="enquiry-products-listbox"
                    onClick={() => {
                      if (!activeCategory) return;
                      setDropdownOpen((prev) => !prev);
                    }}
                    className={`w-full border-b py-1.5 sm:py-2 bg-transparent flex items-center justify-between gap-2 text-left transition-colors focus:outline-none focus:border-[#53945B] ${
                      !activeCategory
                        ? "opacity-50 cursor-not-allowed text-[#242424]/50"
                        : "cursor-pointer text-[#242424]"
                    }`}
                  >
                    <span className="truncate text-sm sm:text-base">
                      {!activeCategory
                        ? "Select a category first"
                        : selectedProducts.length > 0
                          ? `Add / manage products (${selectedProducts.length} selected)`
                          : `Select ${activeCategory} products`}
                    </span>
                    <CaretDown
                      size={16}
                      className={`shrink-0 text-[#14542B] transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && activeCategory && (
                    <div
                      id="enquiry-products-listbox"
                      role="listbox"
                      aria-multiselectable="true"
                      data-lenis-prevent
                      className="absolute left-0 right-0 z-50 mt-2 bg-white border border-[#53945B]/30 rounded-2xl shadow-xl overflow-hidden"
                    >
                      {/* Search input */}
                      <div className="p-2.5 border-b border-[#14542B]/10 bg-[#F8FAF8]">
                        <div className="relative flex items-center">
                          <MagnifyingGlass
                            size={16}
                            className="absolute left-2.5 text-[#14542B]/60 pointer-events-none"
                          />
                          <input
                            ref={searchInputRef}
                            type="text"
                            value={productSearch}
                            onChange={(e) => setProductSearch(e.target.value)}
                            placeholder={`Search ${activeCategory} products...`}
                            aria-label="Search products"
                            className="w-full pl-8 pr-3 py-1.5 text-sm bg-white border border-[#53945B]/25 rounded-lg focus:outline-none focus:border-[#53945B]"
                          />
                        </div>
                      </div>

                      {/* Scrollable checkbox options */}
                      <div className="enquiry-dropdown-scroll max-h-60 divide-y divide-[#14542B]/5">
                        {filteredProducts.length === 0 ? (
                          <div className="px-4 py-4 text-sm text-center text-[#242424]/60">
                            No products found
                          </div>
                        ) : (
                          filteredProducts.map((productName) => {
                            const isChecked =
                              selectedProducts.includes(productName);
                            return (
                              <label
                                key={productName}
                                role="option"
                                aria-selected={isChecked}
                                className={`flex items-center gap-3 px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                                  isChecked
                                    ? "bg-[#EDF5EE] text-[#14542B] font-medium"
                                    : "text-[#242424] hover:bg-[#F6FBF3]"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => toggleProduct(productName)}
                                  className="sr-only peer"
                                />
                                <span
                                  className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#53945B]/50 ${
                                    isChecked
                                      ? "bg-[#53945B] border-[#53945B] text-white"
                                      : "bg-white border-[#53945B]/40"
                                  }`}
                                >
                                  {isChecked && <Check size={12} weight="bold" />}
                                </span>
                                <span className="leading-snug">
                                  {productName}
                                </span>
                              </label>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SELECTED PRODUCTS CHIPS */}
            {(selectedProducts.length > 0 || customProduct.trim()) && (
              <div className="flex flex-wrap gap-2 -mt-1">
                {selectedProducts.map((productName) => (
                  <span
                    key={productName}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#EDF5EE] text-[#14542B] border border-[#53945B]/30"
                  >
                    <span>{productName}</span>
                    <button
                      type="button"
                      onClick={() => removeProduct(productName)}
                      aria-label={`Remove ${productName}`}
                      className="inline-flex items-center justify-center rounded-full p-0.5 hover:bg-[#53945B]/20 text-[#14542B] transition-colors cursor-pointer"
                    >
                      <X size={13} weight="bold" />
                    </button>
                  </span>
                ))}
                {customProduct.trim() && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#EDF5EE] text-[#14542B] border border-[#53945B]/30">
                    <span>Custom: {customProduct.trim()}</span>
                    <button
                      type="button"
                      onClick={() => setCustomProduct("")}
                      aria-label="Remove custom product requirement"
                      className="inline-flex items-center justify-center rounded-full p-0.5 hover:bg-[#53945B]/20 text-[#14542B] transition-colors cursor-pointer"
                    >
                      <X size={13} weight="bold" />
                    </button>
                  </span>
                )}
              </div>
            )}

            {/* QUANTITY */}
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              <div>
                <label className="text-xs uppercase tracking-wide text-[#242424]/60">
                  Quantity
                </label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="MOQ 50"
                  min={MIN_QTY}
                  value={quantity}
                  onChange={(e) => handleQuantityChange(e.target.value)}
                  disabled={!hasProductSelection}
                  className={`w-full border-b py-1.5 sm:py-2 bg-transparent focus:outline-none focus:border-[#53945B] ${
                    !hasProductSelection ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                />
              </div>
            </div>

            {/* MESSAGE */}
            <div>
              <label className="text-xs uppercase tracking-wide text-[#242424]/60">
                Message
              </label>
              <textarea
                name="message"
                rows={3}
                placeholder="Tell us about your requirements (e.g. formulation, ingredients, packaging, target market, etc.)"
                className="form-textarea sm:min-h-[96px] placeholder:text-[#242424]/45"
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="ui-badge-2 w-full sm:w-auto px-8 sm:px-10 py-2.5 sm:py-3 rounded-full text-white font-semibold text-center"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* INPUT */
function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wide text-[#242424]/60">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full border-b py-1.5 sm:py-2 bg-transparent focus:outline-none focus:border-[#53945B]"
      />
    </div>
  );
}

function ProductPreselectWatcher({
  onResolve,
}: {
  onResolve: (resolved: {
    category: Exclude<EnquiryCategory, "Other / Custom Requirement">;
    productName: string;
  }) => void;
}) {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");
  const productIdParam = searchParams.get("productId");

  useEffect(() => {
    const resolved = productIdParam
      ? resolveEnquirySelectionById(productIdParam)
      : productParam
        ? resolveEnquirySelectionBySlug(productParam)
        : null;
    if (!resolved) return;

    onResolve(resolved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productIdParam, productParam]);

  return null;
}
