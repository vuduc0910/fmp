"use client";

import { Box, Stack } from "@mantine/core";
import { HeroBanner } from "./HeroBanner";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FMPLocationsSection } from "./FMPLocationsSection";
import { ContactFormSection } from "./ContactFormSection";

export function ContactUsPage() {
  return (
    <Stack gap={0} bg={"white"}>
      <HeroBanner />

      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <FMPLocationsSection />

      <ContactFormSection />
    </Stack>
  );
}
