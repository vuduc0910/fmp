"use client";

import { Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { ChatWidget } from "../ChatWidget";
import { HeroBanner } from "./HeroBanner";
import { SearchSection } from "./SearchSection";
import { TopConditionsSection } from "./TopConditionsSection";

export function ConditionsTreatmentsPage() {
  return (
    <Stack gap={0} bg="white">
      <HeroBanner />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Conditions & Treatments" },
        ]}
      />
      <SearchSection />
      <TopConditionsSection />
    </Stack>
  );
}
