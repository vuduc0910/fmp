"use client";

import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { ContentSection } from "./ContentSection";

export function MedicalStationPage() {
  return (
    <>
      <HeroBanner />
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Medical Stations" }]}
      />
      <ContentSection />
    </>
  );
}
