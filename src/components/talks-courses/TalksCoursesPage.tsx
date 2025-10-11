"use client";

import { Box, Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { IntroSection } from "./IntroSection";
import { HealthTalkTopicsSection } from "./HealthTalkTopicsSection";
import { PresenterSection } from "./PresenterSection";
import { DoctorCardsSection } from "./DoctorCardsSection";

export function TalksCoursesPage() {
  return (
    <Stack gap={0} bg={"white"}>
      <HeroBanner />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Medical Health Talks & Courses" },
        ]}
      />

      <IntroSection />

      <HealthTalkTopicsSection />

      <PresenterSection />

      <DoctorCardsSection />
    </Stack>
  );
}
