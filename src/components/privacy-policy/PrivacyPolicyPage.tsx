"use client";

import { Box } from "@mantine/core";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TitleSection } from "./TitleSection";
import { ContentSection } from "./ContentSection";

export function PrivacyPolicyPage() {
  return (
    <>
      <Box w="100%" h={100} bg="#114c38" />

      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <TitleSection />

      <ContentSection />
    </>
  );
}
