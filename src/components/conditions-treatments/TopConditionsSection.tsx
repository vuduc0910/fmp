"use client";

import {
  Box,
  Container,
  Divider,
  Flex,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";

const topConditions = [
  {
    id: "coronary-artery",
    title: "Coronary Artery Disease",
    href: "/conditions-treatments/coronary-artery-disease",
  },
  {
    id: "heart-failure",
    title: "Heart Failure",
    href: "/conditions-treatments/heart-failure",
  },
  {
    id: "stroke",
    title: "Stroke",
    href: "/conditions-treatments/stroke",
  },
  {
    id: "heart-attack",
    title: "Heart Attack (Myocardial Infarction)",
    href: "/conditions-treatments/heart-attack",
  },
  {
    id: "trigeminal",
    title: "Trigeminal Neuralgia",
    href: "/conditions-treatments/trigeminal-neuralgia",
  },
  {
    id: "ovarian-cancer",
    title: "Ovarian Cancer",
    href: "/conditions-treatments/ovarian-cancer",
  },
  {
    id: "high-risk-pregnancy",
    title: "High-Risk Pregnancy",
    href: "/conditions-treatments/high-risk-pregnancy",
  },
  {
    id: "congenital-heart",
    title: "Congenital Heart Defects",
    href: "/conditions-treatments/congenital-heart-defects",
  },
  {
    id: "spinal-cord",
    title: "Spinal Cord Injuries (Spinal fractures)",
    href: "/conditions-treatments/spinal-cord-injuries",
  },
  {
    id: "bladder-cancer",
    title: "Bladder Cancer",
    href: "/conditions-treatments/bladder-cancer",
  },
  {
    id: "cervical-cancer",
    title: "Cervical Cancer",
    href: "/conditions-treatments/cervical-cancer",
  },
  {
    id: "atrial-fibrillation",
    title: "Atrial Fibrillation (A-Fib)",
    href: "/conditions-treatments/atrial-fibrillation",
  },
  {
    id: "arrhythmia",
    title: "Arrhythmia",
    href: "/conditions-treatments/arrhythmia",
  },
  {
    id: "parkinsons",
    title: "Parkinson's Disease",
    href: "/conditions-treatments/parkinsons-disease",
  },
  {
    id: "breastfeeding",
    title: "Breastfeeding",
    href: "/conditions-treatments/breastfeeding",
  },
  {
    id: "prostate-cancer",
    title: "Prostate Cancer",
    href: "/conditions-treatments/prostate-cancer",
  },
  {
    id: "pneumonitis",
    title: "Pneumonitis and Pneumonia",
    href: "/conditions-treatments/pneumonitis-pneumonia",
  },
  {
    id: "kidney-stones",
    title: "Kidney Stones",
    href: "/conditions-treatments/kidney-stones",
  },
  {
    id: "glaucoma",
    title: "Glaucoma",
    href: "/conditions-treatments/glaucoma",
  },
  {
    id: "bladder-stones",
    title: "Bladder Stones",
    href: "/conditions-treatments/bladder-stones",
  },
];

export function TopConditionsSection() {
  return (
    <Box bg="white" py={80}>
      <Container size={1600} px={40}>
        <Stack gap={30}>
          <Divider size={2} color="#114c38" />

          <Text
            size="40px"
            fw={500}
            c="#114c38"
            lh={1.3}
            ff="var(--font-alexandria-sans)"
          >
            Top 20 Conditions We Treat
          </Text>

          <SimpleGrid cols={3} spacing={40}>
            {topConditions.map((condition) => (
              <Box
                key={condition.id}
                component={Link}
                href={condition.href}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <Flex gap={20} align="center" py={10}>
                  <Box w={16} h={16} style={{ flexShrink: 0 }}>
                    <IconPlus size={16} color="#114c38" />
                  </Box>
                  <Text
                    size="20px"
                    fw={300}
                    c="#114c38"
                    lh={1.5}
                    ff="var(--font-alexandria-sans)"
                    style={{
                      position: "relative",
                    }}
                    className="condition-link"
                  >
                    {condition.title}
                  </Text>
                </Flex>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>

      <style jsx global>{`
        .condition-link {
          position: relative;
        }
        .condition-link::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #114c38;
          transition: width 0.3s ease;
        }
        .condition-link:hover::after {
          width: 100%;
        }
      `}</style>
    </Box>
  );
}
