"use client";

import { Box, Divider, SimpleGrid, Text } from "@mantine/core";
import { Collapse } from "../common/Collapse";

const PAMPHLETS = [
  "*9999 Emergency Ambulance Services",
  "Acne treatment",
  "Actinic Keratosis",
  "Breast Cancer Awareness",
  "Cardiology",
  "Cervical Cancer",
  "Corona visus",
  "CT Scanner",
  "D7 Opening",
  "Diabetes Infographic",
  "Fatty Liver Disease",
  "Fractures",
  "Gynecology",
  "Hepatits B",
  "Home Medicine Delivery",
  "Measles the dreaded disease",
  "Medical Center Tour",
  "Melanoma Detection",
  "Minor Cuts, Scratches",
  "Nutrition",
  "Orthopedic",
  "Pediatrics medical care, prevention & treatment",
  "Psychiatric care",
  "Rosacea",
  "Safeguarding patients",
  "Salt therapy full version",
  "Salt therapy",
  "Severe bleeding",
  "Telemedicine service",
];

export function ServicePamphletsSection() {
  return (
    <Box bg="white" px={160} pb={120}>
      <Divider color="#114c38" opacity={0.2} />
      <Box py={40}>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={500}
          fz="40px"
          lh={1.3}
          c="#114c38"
        >
          SERVICE PAMPHLETS
        </Text>
      </Box>

      <SimpleGrid cols={3} spacing={20} verticalSpacing={0}>
        {PAMPHLETS.map((pamphlet, index) => (
          <Collapse
            key={index}
            title={pamphlet}
            content=""
            defaultOpen={false}
          />
        ))}
      </SimpleGrid>
    </Box>
  );
}
