import { AmbulanceCorridorsSection } from "@/components/AmbulanceCorridorsSection";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { LocationMap } from "@/components/LocationMap";
import { MortuaryCareSection } from "@/components/MortuaryCareSection";
import { PackagesSection } from "@/components/PackagesSection";
import { SchedulesSection } from "@/components/SchedulesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AmbulanceCorridorsSection />
      <MortuaryCareSection />
      <PackagesSection />
      <SchedulesSection />
      <ContactSection />
      <LocationMap />
    </>
  );
}
