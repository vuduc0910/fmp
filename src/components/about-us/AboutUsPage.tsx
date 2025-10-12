"use client";

import { Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { WelcomeSection } from "./WelcomeSection";
import { AboutIntroSection } from "./AboutIntroSection";
import { TimelineSection } from "./TimelineSection";
import { QuoteSection } from "./QuoteSection";
import { AboutPhilosophySection } from "./AboutPhilosophySection";
import { AboutValuesSection } from "./AboutValuesSection";
import { AboutCredentialsSection } from "./AboutCredentialsSection";
import { AboutManagementTeamSection } from "./AboutManagementTeamSection";

const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "About Us" }];

export function AboutUsPage() {
  return (
    <Stack gap={0} bg="white">
      <HeroBanner />
      <Breadcrumb items={breadcrumbItems} />
      <WelcomeSection />
      <AboutIntroSection />
      <TimelineSection />
      <QuoteSection />
      <AboutPhilosophySection />
      <AboutValuesSection />
      <AboutCredentialsSection />
      <AboutManagementTeamSection />
    </Stack>
  );
}
