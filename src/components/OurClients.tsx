import Image from "next/image";

interface ClientBrand {
  name: string;
  logo: string;
  alt: string;
  width: number;
  height: number;
}

const clients: ClientBrand[] = [
  {
    name: "Biosoft",
    logo: "/BIOSOFT Premium Waxing Solutions-1.png",
    alt: "Biosoft Premium Waxing Solutions - Medicosmo Manufacturing Client",
    width: 1728,
    height: 910,
  },
  {
    name: "Hairmac Professional",
    logo: "/Hairmac Professional Logo-2.png",
    alt: "Hairmac Professional - Medicosmo Manufacturing Client",
    width: 1863,
    height: 844,
  },
  {
    name: "Arnaa",
    logo: "/Dark Teal ARNAA Infinity Logo-3.png",
    alt: "Arnaa - Medicosmo Manufacturing Client",
    width: 1914,
    height: 822,
  },
  {
    name: "Paula Rocca Professionals",
    logo: "/Paula Rocca Professionals Logo-5.png",
    alt: "Paula Rocca Professionals - Medicosmo Manufacturing Client",
    width: 1634,
    height: 962,
  },
  {
    name: "Bad Hair",
    logo: "/bad-hair.png",
    alt: "Bad Hair - Medicosmo Manufacturing Client",
    width: 1389,
    height: 1132,
  },
  {
    name: "Hairologix",
    logo: "/Hairologix DNA Leaf Logo.png",
    alt: "Hairologix - Medicosmo Manufacturing Client",
    width: 1536,
    height: 1024,
  },
  {
    name: "RealDrop",
    logo: "/RealDrop Glow Naturally Logo.png",
    alt: "RealDrop Glow Naturally - Medicosmo Manufacturing Client",
    width: 1738,
    height: 905,
  },
  {
    name: "SokoTree",
    logo: "/Sokotree Botanical Logo on Transparency.png",
    alt: "SokoTree Botanical - Medicosmo Manufacturing Client",
    width: 1405,
    height: 1120,
  },
];

export default function OurClients() {
  return (
    <section
      id="our-clients"
      className="bg-[#F8FAF8] py-10 sm:py-12 lg:py-16 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-7 sm:mb-9 lg:mb-11">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#53945B] mb-2">
            OUR CLIENTS
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#242424]">
            Trusted by{" "}
            <span style={{ color: "var(--clr-primary)" }}>Leading Brands</span>
          </h2>

          <p
            className="mt-2 sm:mt-3 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2 sm:px-0"
            style={{ color: "var(--clr-text-muted)" }}
          >
            We partner with leading beauty and personal care brands to deliver
            innovative, high-quality cosmetic manufacturing solutions.
          </p>
        </div>

        {/* CLIENT LOGOS GRID:
            - Mobile: 2 per row (4 rows for 8 logos; centers last item if odd)
            - Tablet (md): 3 per row
            - Desktop (lg): 4 per row (2 balanced rows of 4) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {clients.map((client, index) => {
            const isLastOddMobile =
              clients.length % 2 === 1 && index === clients.length - 1;

            const spanClasses = isLastOddMobile
              ? "col-span-2 md:col-span-1 justify-self-center md:justify-self-stretch w-[calc(50%-0.375rem)] md:w-full"
              : "col-span-1 w-full";

            return (
              <div
                key={client.name}
                className={`${spanClasses} h-24 sm:h-28 lg:h-32 rounded-2xl bg-white border border-[#53945B]/20 shadow-[0_6px_20px_rgba(20,84,43,0.06)] p-3.5 sm:p-5 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(20,84,43,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
              >
                <Image
                  src={client.logo}
                  alt={client.alt}
                  width={client.width}
                  height={client.height}
                  loading="lazy"
                  sizes="(max-width: 767px) 45vw, (max-width: 1023px) 30vw, 18vw"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
