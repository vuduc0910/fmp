"use client";

import { Box } from "@mantine/core";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TitleSection } from "./TitleSection";
import { ContentSection } from "./ContentSection";

export function TermsAndConditionsPage() {
  return (
    <>
      <Box w="100%" h={100} bg="#114c38" />

      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <TitleSection />

      <ContentSection />
    </>
  );
}
