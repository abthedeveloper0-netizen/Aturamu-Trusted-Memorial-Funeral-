import { AmbulanceCorridorsSection } from "@/components/AmbulanceCorridorsSection";
import { Hero } from "@/components/Hero";
import { LocationMap } from "@/components/LocationMap";
import { MortuaryCareSection } from "@/components/MortuaryCareSection";
import { PackagesSection } from "@/components/PackagesSection";
import { SchedulesSection } from "@/components/SchedulesSection";
import { TributeHubSection } from "@/components/TributeHubSection";
import { TwoPathInquiryForm } from "@/components/TwoPathInquiryForm";
import { sampleObituaries } from "@/data/tributes";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AmbulanceCorridorsSection />
      <MortuaryCareSection />
      <PackagesSection />
      <SchedulesSection />
      <TributeHubSection items={sampleObituaries} />
      <TwoPathInquiryForm />
      <LocationMap />
    </>
  );
}
