import Image from "next/image";
import Link from "next/link";
import { LeafIcon } from "@phosphor-icons/react/dist/ssr";

interface ProductCategoryCard {
  title: string;
  href: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

const categories: ProductCategoryCard[] = [
  {
    title: "Skincare\nProducts",
    href: "/products/skin-care",
    image: "/Skincare Collection.png",
    alt: "Skincare Products - Medicosmo Private Label Formulations",
    width: 1536,
    height: 1024,
  },
  {
    title: "Haircare\nProducts",
    href: "/products/hair-care",
    image: "/Haircare Collection.png",
    alt: "Haircare Products - Medicosmo Private Label Formulations",
    width: 1254,
    height: 1254,
  },
  {
    title: "Body & Face\nCleanser",
    href: "/products/body-and-face-cleanser",
    image: "/body and face.png",
    alt: "Body & Face Cleanser - Medicosmo Private Label Formulations",
    width: 1254,
    height: 1254,
  },
  {
    title: "Men's\nGrooming",
    href: "/products/mens-grooming-products",
    image: "/mens_gromming.png",
    alt: "Men's Grooming - Medicosmo Private Label Formulations",
    width: 1254,
    height: 1254,
  },
  {
    title: "Baby Care\nProducts",
    href: "/products/baby-care-products",
    image: "/Baby Care.png",
    alt: "Baby Care Products - Medicosmo Private Label Formulations",
    width: 1254,
    height: 1254,
  },
];

export default function OurProducts() {
  return (
    <section className="bg-white py-10 sm:py-12 lg:py-16 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= HEADER ================= */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="ui-h1 lg:ui-h2">
            Our <span style={{ color: "var(--clr-primary)" }}>Products</span>
          </h2>
          <p className="mt-1 ui-para max-w-xl mx-auto">
            Elevate Your Brand with Diverse Creations
          </p>
        </div>

        {/* ================= 5-CATEGORY GRID =================
            - Mobile (< md): 2 per row, 5th category centered
            - Tablet (md): 3 in row 1, 2 centered in row 2
            - Desktop (lg+): all 5 in a single horizontal row */}
        <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-5 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-6 items-end">
          {categories.map((item, index) => {
            const isFourthOnTablet = index === 3;
            const isLastOnMobile = index === categories.length - 1;

            const gridClasses = [
              isLastOnMobile
                ? "col-span-2 md:col-span-2 lg:col-span-1 justify-self-center md:justify-self-stretch w-[calc(50%-0.5rem)] md:w-full"
                : "col-span-1 md:col-span-2 lg:col-span-1 w-full",
              isFourthOnTablet ? "md:col-start-2 lg:col-start-auto" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.title.replace("\n", " ")}
                className={`${gridClasses} group flex flex-col items-center cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#53945B] focus-visible:ring-offset-4`}
              >
                {/* PRODUCT IMAGE CONTAINER */}
                <div className="relative z-10 w-full max-w-[165px] sm:max-w-[190px] lg:max-w-[205px] h-[140px] sm:h-[165px] lg:h-[185px] flex items-end justify-center">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 640px) 165px, (max-width: 1024px) 190px, 205px"
                    className="max-h-full w-auto max-w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                  />
                </div>

                {/* SEMICIRCULAR GREEN PLATFORM */}
                <div className="ui-badge-2 w-full max-w-[175px] sm:max-w-[200px] lg:max-w-[215px] h-[92px] sm:h-[104px] lg:h-[112px] rounded-b-full flex flex-col items-center justify-center px-3 pt-2 pb-4 text-center text-white shadow-[0_16px_32px_rgba(83,148,91,0.32)] group-hover:shadow-[0_22px_40px_rgba(83,148,91,0.48)] transition-all duration-300 motion-reduce:transition-none">
                  <span className="text-[13px] sm:text-[14.5px] lg:text-[15.5px] font-semibold leading-tight whitespace-pre-line">
                    {item.title}
                  </span>
                  <LeafIcon
                    size={16}
                    weight="fill"
                    className="mt-1.5 text-white/90 shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
