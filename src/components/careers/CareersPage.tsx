"use client";

import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { IntroSection } from "./IntroSection";
import { MissionSection } from "./MissionSection";
import { ValuesSection } from "./ValuesSection";
import { BenefitsSection } from "./BenefitsSection";
import { JobOpeningsSection } from "./JobOpeningsSection";

export function CareersPage() {
  return (
    <>
      <HeroBanner />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Careers at FMP Group" },
        ]}
      />

      <IntroSection />

      <MissionSection />

      <ValuesSection />

      <BenefitsSection />

      <JobOpeningsSection />
    </>
  );
}
