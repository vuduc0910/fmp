"use client";
import { Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { ServicesGrid } from "./ServicesGrid";

export function PatientServicesPage() {
  return (
    <Stack gap={0} bg="white">
      <HeroBanner />
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Patient Services" }]}
      />
      <ServicesGrid />
    </Stack>
  );
}
