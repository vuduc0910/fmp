"use client";

import { Box } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { NewsletterSection } from "../blog/NewsletterSection";
import { CareUnits } from "./CareUnits";
import { CoverageZone } from "./CoverageZone";
import { MedicalSystem } from "./MedicalSystem";
import { MembershipBenefits } from "./MembershipBenefits";
import { MembershipHero } from "./MembershipHero";
import { MembershipIntro } from "./MembershipIntro";
import { MembershipPricing } from "./MembershipPricing";
import { MembershipTabs } from "./MembershipTabs";

export function MembershipPage() {
  return (
    <Box bg={"white"}>
      <MembershipHero />

      <MembershipTabs />
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Membership" }]}
      />
      <MembershipIntro />
      <MembershipBenefits />
      <CareUnits />
      <CoverageZone />
      <MedicalSystem />
      <MembershipPricing />
      <NewsletterSection />
    </Box>
  );
}
