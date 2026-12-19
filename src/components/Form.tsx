"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { ENQUIRY_CATEGORIES } from "@/app/products/enquiryCategories";
import type { CatalogueCategory } from "@/app/products/catalogueData";

const CATEGORY_LABELS: Record<CatalogueCategory, string> = {
  Skincare: "Skincare Products",
  Haircare: "Haircare Products",
  "Body & Face Cleanser": "Body & Face Cleanser",
  "Men's Grooming": "Men's Grooming",
  "Baby Care": "Baby Care Products",
};

const DEFAULT_CATEGORY_LABEL = "Select Product Category";

const options = ENQUIRY_CATEGORIES.filter(
  (category): category is CatalogueCategory =>
    category !== "Other / Custom Requirement"
).map((category) => CATEGORY_LABELS[category]);

export default function ConsultationSection() {
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const [selected, setSelected] = useState(DEFAULT_CATEGORY_LABEL);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Determine dropdown direction based on available viewport space
  useEffect(() => {
    if (!open) return;

    const updateDirection = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const estimatedMenuHeight = 230;
      setOpenUpward(spaceBelow < estimatedMenuHeight && rect.top > spaceBelow);
    };

    updateDirection();
    window.addEventListener("resize", updateDirection);
    window.addEventListener("scroll", updateDirection, { passive: true });
    return () => {
      window.removeEventListener("resize", updateDirection);
      window.removeEventListener("scroll", updateDirection);
    };
  }, [open]);

  // Close on outside click or Escape
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // 🔹 EMAIL SUBMIT HANDLER
 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (selected === DEFAULT_CATEGORY_LABEL) {
    alert("Please select a product category.");
    setOpen(true);
    return;
  }

  setLoading(true);

  const form = e.currentTarget; // ✅ store ref before async call

  try {
    await emailjs.sendForm(
      "service_6pmn1y3",
      "template_ytwaef2",
      form,              // ✅ use stored ref
      "D4g0tOj1HYdlYdheB",
    );

    alert("Thank you! We will contact you soon.");
    form.reset();        // ✅ use stored ref
    setSelected(DEFAULT_CATEGORY_LABEL);
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <section
      className="relative z-20"
      style={{ background: "var(--clr-bg-light)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-4 -left-0 w-[500px] h-[500px] rounded-full"
          style={{ background: "rgba(83,148,91,0.12)" }}
        />
        <div
          className="absolute bottom-4 right-4 w-[500px] h-[500px] rounded-full"
          style={{ background: "rgba(131,163,60,0.12)" }}
        />
      </div>

      <div className="ui-section">
        <div className="ui-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-16 items-center">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl lg:text-5xl font-semibold leading-tight">
                Let’s Build Your <br />
                <span style={{ color: "var(--clr-primary)" }}>
                  Next Successful Brand
                </span>
              </h2>

              <p className="lg:mt-4 max-w-xl ui-para">
                From concept to compliant manufacturing, MFPL helps you launch
                cosmetic, skincare, and haircare products with speed, quality,
                and confidence.
              </p>

              <div className="mt-5">
                <Link
                  href="/contact-us"
                  className="ui-btn-consultation"
                >
                  Request a Free Consultation
                  <span className="ui-btn-consultation-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-5">
              <div className="p-10 rounded-3xl backdrop-blur-xl bg-white/90 shadow-xl">
                <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>

                {/* 🔹 FORM */}
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="from_name"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-lg border"
                  />

                  <input
                    type="email"
                    name="from_email"
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 rounded-lg border"
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 rounded-lg border"
                  />

                  {/* Hidden dropdown value */}
                  <input
                    type="hidden"
                    name="interest"
                    value={selected === DEFAULT_CATEGORY_LABEL ? "" : selected}
                  />

                  {/* Dropdown */}
                  <div ref={ref} className="relative">
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="listbox"
                      onClick={() => setOpen(!open)}
                      className="w-full flex justify-between px-4 py-3 border rounded-lg"
                    >
                      <span
                        className={
                          selected === DEFAULT_CATEGORY_LABEL ? "text-gray-400" : ""
                        }
                      >
                        {selected}
                      </span>
                      ▼
                    </button>

                    {open && (
                      <ul
                        role="listbox"
                        className={`absolute left-0 right-0 z-50 w-full bg-white border rounded-lg shadow-lg overflow-hidden ${
                          openUpward ? "bottom-full mb-2" : "top-full mt-2"
                        }`}
                      >
                        {options.map((option) => (
                          <li
                            key={option}
                            role="option"
                            aria-selected={selected === option}
                            onClick={() => {
                              setSelected(option);
                              setOpen(false);
                            }}
                            className="px-4 py-2.5 cursor-pointer hover:bg-[var(--clr-primary)] hover:text-white transition-colors"
                          >
                            {option}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 ui-cta-premium"
                  style={{
              background:
                "linear-gradient(135deg, var(--clr-primary), var(--clr-secondary))",
              color: "#fff",
              boxShadow: "0 10px 20px rgba(83,148,91,0.35)",
            }}
                  >
                    {loading ? "Sending..." : "Contact Our Team →"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
