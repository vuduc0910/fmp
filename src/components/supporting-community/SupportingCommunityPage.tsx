"use client";

import { Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { IntroSection } from "./IntroSection";
import { ImageSection } from "./ImageSection";
import { ContentSection } from "./ContentSection";

export function SupportingCommunityPage() {
  return (
    <Stack gap={0}>
      <HeroBanner />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Supporting Community" },
        ]}
      />
      <IntroSection />
      <ImageSection />
      <ContentSection />
    </Stack>
  );
}
