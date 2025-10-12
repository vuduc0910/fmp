"use client";

import { Box } from "@mantine/core";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { ContentSection } from "./ContentSection";
import { InsuranceCompaniesSection } from "./InsuranceCompaniesSection";
import { OtherServicesSection } from "./OtherServicesSection";

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Patient Services", href: "#" },
  { label: "Insurance & Cashless Direct Billing Services" },
];

export function InsurancePage() {
  return (
    <Box w="100%" bg="white">
      <HeroBanner />

      <Box px={160} py={40}>
        <Breadcrumb items={breadcrumbItems} />
      </Box>

      <ContentSection />

      <InsuranceCompaniesSection />

      <OtherServicesSection />
    </Box>
  );
}
