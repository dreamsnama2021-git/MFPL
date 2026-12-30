import CertificatesMarquee from "@/components/Certificates";
import HeroSlider from "@/components/Hero";
import HomeIntro from "@/components/HomeIntro";
import OrderSteps from "@/components/OrderSteps";
import OurClients from "@/components/OurClients";
import OurProducts from "@/components/OurProducts";

import ConsultationSection from "@/components/Form";
import OurBrands from "@/components/OurBrands";
import OurServicesSection from "@/components/Services";
import StatsTestimonialSection from "@/components/Stats";
import AboutUs from "@/components/About-Us";

import Image from "next/image";
import OurProcess from "../components/Process";

export default function Home() {
  return (
    <div className="">
      <HeroSlider />
      <HomeIntro />
      {/* <AboutUs /> */}
      <OurServicesSection />
      <OurProducts />
      <OrderSteps />
      <OurProcess />
      <CertificatesMarquee />
      <OurClients />
      {/* <StatsTestimonialSection /> */}
      <ConsultationSection />
      <OurBrands />
      {/* <OurBlogs /> */}
    </div>
  );
}
