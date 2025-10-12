import { Box, Stack, Text } from "@mantine/core";
import { DateTimeSection } from "./DateTimeSection";
import { HeroBanner } from "./HeroBanner";
import { LocationDoctorSection } from "./LocationDoctorSection";
import { PatientInfoSection } from "./PatientInfoSection";
import { TermsSection } from "./TermsSection";

export function AppointmentsPage() {
  return (
    <Box bg={"white"}>
      <Box w="100%" h={100} bg="#114c38" />
      <HeroBanner />

      <Box
        px={160}
        py={80}
        w="100%"
        style={{ maxWidth: 1920, margin: "0 auto" }}
      >
        <Stack gap={40} w={1024} mx="auto">
          <Text
            size="30px"
            fw={500}
            lh={1.4}
            c="#114c38"
            ff="var(--font-alexandria-sans)"
          >
            Location & Doctor
          </Text>

          <LocationDoctorSection />

          <Text
            size="30px"
            fw={500}
            lh={1.4}
            c="#114c38"
            ff="var(--font-alexandria-sans)"
          >
            Date & Time
          </Text>

          <DateTimeSection />

          <Text
            size="30px"
            fw={500}
            lh={1.4}
            c="#114c38"
            ff="var(--font-alexandria-sans)"
          >
            Patient information
          </Text>

          <PatientInfoSection />

          <TermsSection />
        </Stack>
      </Box>
    </Box>
  );
}
