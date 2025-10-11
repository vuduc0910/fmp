"use client";

import { Box, Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { TitleSection } from "./TitleSection";
import { BrochurePamphletsSection } from "./BrochurePamphletsSection";
import { ServicePamphletsSection } from "./ServicePamphletsSection";

export function DownloadPage() {
  return (
    <Stack gap={0}>
      <Box w="100%" h={100} bg="#114c38" />
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Download" }]}
      />
      <TitleSection />
      <BrochurePamphletsSection />
      <ServicePamphletsSection />
    </Stack>
  );
}
