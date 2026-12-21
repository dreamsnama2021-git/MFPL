import Link from "next/link";
import { FlaskIcon } from "@phosphor-icons/react";
import type { CatalogueProduct } from "@/app/products/catalogueData";

interface ProductCardProps {
  product: CatalogueProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isPublished = Boolean(product.publishedSlug);
  const href = isPublished
    ? `/products/${product.publishedSlug}`
    : `/contact-us?productId=${encodeURIComponent(product.id)}`;

  return (
    <Link
      href={href}
      className="product-card-compact group relative overflow-hidden rounded-2xl lg:rounded-3xl bg-white shadow-[0_15px_35px_rgba(20,84,43,0.1)] lg:shadow-[0_30px_60px_rgba(20,84,43,0.15)] hover:shadow-[0_40px_80px_rgba(20,84,43,0.25)] transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
    >
      {/* IMAGE OR MANUFACTURING PLACEHOLDER */}
      <div className="product-card-img-compact relative h-[160px] sm:h-52 lg:h-80 bg-[#EDF5EE] overflow-hidden shrink-0">
        {product.img ? (
          <img
            src={product.img}
            alt={`${product.name} - Medicosmo Formulations`}
            className={`w-full h-full ${
              product.publishedSlug === "capsule-cream"
                ? "object-contain"
                : "object-fill"
            } transition duration-500 group-hover:scale-105`}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#EDF5EE] via-[#E4F0E6] to-[#DAEADA] flex flex-col items-center justify-center px-3 text-center">
            <FlaskIcon
              size={38}
              weight="duotone"
              className="text-[#4F8B55] mb-2.5 sm:w-11 sm:h-11 transition-transform duration-500 group-hover:scale-110"
              aria-hidden="true"
            />
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14542B]/80 leading-snug">
              PRIVATE LABEL MANUFACTURING
            </span>
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="product-card-content-compact relative p-3.5 sm:p-6 bg-white flex-1 flex flex-col justify-between">
        <div className="flex-1 flex flex-col">
          <h3
            className="product-card-title-compact text-left font-serif font-bold text-[#17452B] text-[19px] sm:text-[20px] lg:text-[22px] leading-tight sm:leading-snug mb-1"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {product.name}
          </h3>
          <p className="product-card-desc-compact text-left text-[#777777] text-[14px] lg:text-[16px] leading-[1.45] font-normal mt-1 sm:mt-2">
            {product.description}
          </p>
        </div>

        {/* DIVIDER */}
        <div className="product-card-divider-compact w-full border-t border-[#E5E9E5] my-2.5 sm:my-3 lg:my-4" />

        {/* ACTION BUTTON */}
        <div className="flex justify-center">
          <span className="product-card-btn-compact inline-flex items-center justify-center h-[38px] sm:h-[42px] px-3.5 sm:px-5 rounded-xl sm:rounded-full bg-[#4F8B55] group-hover:bg-[#3d6e42] text-white text-[13.5px] sm:text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 shadow-sm text-center w-auto max-w-full">
            {isPublished ? "View Details →" : "Request a Quote →"}
          </span>
        </div>
      </div>
    </Link>
  );
}
