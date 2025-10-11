"use client";

import { Stack } from "@mantine/core";
import { HomeHeroBanner } from "./HomeHeroBanner";
import { ShortcutBar } from "./ShortcutBar";
import SpecialtiesHomeSection from "./SpecialtiesHomeSection";
import WhyFMPSection from "./WhyFMPSection";
import PatientServicesSection from "./PatientServicesSection";
import TestimonialsSection from "./TestimonialsSection";
import ConditionsTreatmentsSection from "./ConditionsTreatmentsSection";
import MembershipHomeSection from "./MembershipHomeSection";
import ArticlesHomeSection from "./ArticlesHomeSection";
import { FMPLocationsSection } from "../contact-us";
import { DoctorsSection } from "../location-detail";

export default function HomePage() {
  return (
    <Stack gap={0} bg="white">
      <HomeHeroBanner />
      <ShortcutBar />
      <div id="specialties">
        <SpecialtiesHomeSection />
      </div>
      <div id="doctors">
        <DoctorsSection />
      </div>
      <div id="locations">
        <FMPLocationsSection />
      </div>
      <WhyFMPSection />
      <PatientServicesSection />
      <TestimonialsSection />
      <ConditionsTreatmentsSection />
      <MembershipHomeSection />
      <ArticlesHomeSection />
    </Stack>
  );
}
