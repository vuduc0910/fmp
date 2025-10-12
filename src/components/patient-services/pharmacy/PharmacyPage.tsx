"use client";

import { Box } from "@mantine/core";
import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { ContentSection } from "./ContentSection";
import { OtherServicesSection } from "./OtherServicesSection";

const breadcrumbItems = [
  { label: "Home", href: "/" },
  { label: "Patient Services", href: "#" },
  { label: "Pharmacy", href: "/patient-services/pharmacy" },
];

export function PharmacyPage() {
  return (
    <Box w="100%" bg="white" pos="relative">
      <HeroBanner />

      <Box px={160} py={40}>
        <Breadcrumb items={breadcrumbItems} />
      </Box>

      <ContentSection />

      <OtherServicesSection />
    </Box>
  );
}
