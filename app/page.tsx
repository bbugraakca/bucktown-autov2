import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import BodyShop from "@/components/BodyShop";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Reviews from "@/components/Reviews";
import CallbackForm from "@/components/CallbackForm";
import { MapSection } from "@/components/MapSection";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <BodyShop compact />
      <WhyUs />
      <Process />
      <Reviews limit={6} />
      <CallbackForm />
      <MapSection />
      <CtaBanner />
    </>
  );
}
