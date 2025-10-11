"use client";

import { Breadcrumb } from "@/components/Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { ContentSection } from "./ContentSection";

export function MedicalStationPage() {
  return (
    <>
      {/* Hero Banner */}
      <HeroBanner />

      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Medical Stations" }]}
      />

      {/* Main Content */}
      <ContentSection />
    </>
  );
}
