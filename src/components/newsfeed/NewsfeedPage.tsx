"use client";

import { Box, Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import TitleSection from "./TitleSection";
import AnnouncementBoardSection from "./AnnouncementBoardSection";
import MedicalAlertsSection from "./MedicalAlertsSection";
import EventsActivitiesSection from "./EventsActivitiesSection";
import PressSection from "./PressSection";
import MediaSection from "./MediaSection";
import CovidSection from "./CovidSection";
import OperatingHoursSection from "./OperatingHoursSection";

export default function NewsfeedPage() {
  const breadcrumbItems = [{ label: "Home", href: "/" }, { label: "Newsfeed" }];

  return (
    <Stack gap={0} bg={"white"}>
      <Box w="100%" h={100} bg="#114c38" />
      <Breadcrumb items={breadcrumbItems} />
      <TitleSection />
      <AnnouncementBoardSection />
      <MedicalAlertsSection />
      <EventsActivitiesSection />
      <PressSection />
      <MediaSection />
      <CovidSection />
      <OperatingHoursSection />
    </Stack>
  );
}
