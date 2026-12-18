import { Hero } from "@/app/sections/Hero";
import { AboutUs } from "@/app/sections/AboutUs";
import { Services } from "@/app/sections/Services";
import { Process } from "@/app/sections/Process";
import { Gallery } from "@/app/sections/Gallery";
import { Testimonials } from "@/app/sections/Testimonials";
import { CallToAction } from "@/app/sections/CallToAction";
import { BaseLayout } from "@/app/components/BaseLayout";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <BaseLayout>
      <Hero />
      <AboutUs />
      <Services />
      <Process />
      <Gallery />
      <Testimonials />
      <CallToAction />
    </BaseLayout>
  );
}
