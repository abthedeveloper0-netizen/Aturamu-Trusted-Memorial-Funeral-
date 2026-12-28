import { AmbulanceCorridorsSection } from "@/components/AmbulanceCorridorsSection";
import { Hero } from "@/components/Hero";
import { LocationMap } from "@/components/LocationMap";
import { MortuaryCareSection } from "@/components/MortuaryCareSection";
import { PackagesSection } from "@/components/PackagesSection";
import { SchedulesSection } from "@/components/SchedulesSection";
import { TributeHubSection } from "@/components/TributeHubSection";
import { TwoPathInquiryForm } from "@/components/TwoPathInquiryForm";
import { getActiveCorridors } from "@/data/corridors";
import { sampleObituaries } from "@/data/tributes";

export default function HomePage() {
  const corridors = getActiveCorridors();

  return (
    <>
      <Hero />
      <AmbulanceCorridorsSection />
      <MortuaryCareSection />
      <PackagesSection />
      <SchedulesSection />
      <TributeHubSection items={sampleObituaries} />
      <TwoPathInquiryForm corridorNames={corridors.map((c) => c.name)} />
      <LocationMap />
    </>
  );
}
