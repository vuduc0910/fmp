"use client";

import { Box, Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import {
  HeroBanner,
  SpecialtiesSection,
  ProceduresSection,
  DoctorsSection,
  MedicalDirectorSection,
  AppointmentSection,
} from ".";
import { NewsletterSection } from "../blog/NewsletterSection";

export function LocationDetailPage() {
  return (
    <Stack gap={0} bg="white">
      <HeroBanner />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: "HO CHI MINH CITY - District 1" },
        ]}
      />
      <SpecialtiesSection />
      <ProceduresSection />
      <DoctorsSection />
      <MedicalDirectorSection />
      <AppointmentSection />
      <NewsletterSection />
    </Stack>
  );
}
