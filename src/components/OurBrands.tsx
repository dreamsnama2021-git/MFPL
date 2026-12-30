import Image from "next/image";

interface BrandItem {
  name: string;
  description: string;
  logo: string;
  alt: string;
  width: number;
  height: number;
  website?: string;
}

const brands: BrandItem[] = [
  {
    name: "HAIRMAC",
    description: "Professional Hair Care",
    logo: "/Hairmac Professional Logo-2.png",
    alt: "Hairmac - Professional Hair Care",
    width: 1863,
    height: 844,
    website: "https://hairmac.in/",
  },
  {
    name: "SOKOTREE",
    description: "Korean-Inspired Skincare",
    logo: "/sokotree-official-logo.png",
    alt: "SokoTree - Korean-Inspired Skincare",
    width: 1024,
    height: 512,
    website: "https://sokotree.in/",
  },
  {
    name: "HYDROSOLIS",
    description: "Economical FMCG Products",
    logo: "/Monochrome Hydrosolis Water-Drop Logo.png",
    alt: "Hydrosolis - Economical FMCG Products",
    width: 1536,
    height: 1024,
  },
];

export default function OurBrands() {
  return (
    <section
      id="our-brands"
      className="relative z-10 bg-white py-10 sm:py-12 lg:py-16 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-7 sm:mb-9 lg:mb-11">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#242424]">
            OUR{" "}
            <span style={{ color: "var(--clr-primary)" }}>
              BRANDS &amp; BUSINESSES
            </span>
          </h2>

          <p
            className="mt-2 sm:mt-3 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2 sm:px-0"
            style={{ color: "var(--clr-text-muted)" }}
          >
            Explore our family of beauty and personal care businesses.
          </p>
        </div>

        {/* 3-CARD EQUAL-HEIGHT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {brands.map((brand) => {
            const cardClasses =
              "group flex flex-col h-full items-center text-center rounded-2xl bg-white border border-[#53945B]/20 shadow-[0_6px_20px_rgba(20,84,43,0.06)] p-6 sm:p-8 transition-all duration-300 motion-reduce:transition-none";

            const cardContent = (
              <>
                <div className="w-full max-w-[220px] h-24 sm:h-28 flex items-center justify-center mb-5">
                  <Image
                    src={brand.logo}
                    alt={brand.alt}
                    width={brand.width}
                    height={brand.height}
                    loading="lazy"
                    sizes="(max-width: 639px) 60vw, (max-width: 1023px) 35vw, 220px"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </div>

                <h3 className="text-lg sm:text-xl font-bold tracking-wide text-[#14542B] mb-2">
                  {brand.name}
                </h3>

                <p className="text-sm sm:text-base text-[#242424]/75 mb-6 flex-1">
                  {brand.description}
                </p>

                {brand.website ? (
                  <span className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4F8B55] group-hover:bg-[#3d6e42] text-white px-6 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 shadow-sm">
                    Visit Website →
                  </span>
                ) : (
                  <span
                    aria-disabled="true"
                    className="mt-auto inline-flex items-center justify-center rounded-full bg-[#EDF5EE] text-[#14542B]/65 border border-[#53945B]/20 px-6 py-2.5 text-sm font-semibold whitespace-nowrap cursor-default"
                  >
                    Website Coming Soon
                  </span>
                )}
              </>
            );

            if (brand.website) {
              return (
                <a
                  key={brand.name}
                  href={brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${brand.name} website`}
                  className={`${cardClasses} cursor-pointer hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,84,43,0.12)] motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53945B] focus-visible:ring-offset-2`}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <div key={brand.name} className={cardClasses}>
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
