"use client";

import { Box, Divider, Flex, Stack, Text } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  href: string;
}

interface SearchResultsSectionProps {
  keyword: string;
  results: SearchResult[];
}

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

export function SearchResultsSection({
  keyword,
  results,
}: SearchResultsSectionProps) {
  return (
    <Flex gap={80} px={160} py={0} align="flex-start" justify="center">
      <Box style={{ flex: 1 }} pt={30} pb={80}>
        <Stack gap={20}>
          <Box>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              <Text component="span" fw={600}>
                {results.length}
              </Text>
              {" results of "}
              <Text component="span" fw={600}>
                {keyword}
              </Text>
              {" in Conditions & treatments"}
            </Text>
          </Box>

          <Divider size={2} color="#114c38" />

          <Stack gap={0}>
            {results.map((result) => (
              <Box
                key={result.id}
                style={{
                  borderBottom: "1px solid #585858",
                }}
                pt={20}
                pb={40}
              >
                <Stack gap={10}>
                  <Box
                    component={Link}
                    href={result.href}
                    style={{ textDecoration: "none" }}
                  >
                    <Text
                      size="24px"
                      fw={500}
                      lh={1.4}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                      className="result-title"
                    >
                      {result.title}
                    </Text>
                  </Box>
                  <Text
                    size="16px"
                    fw={300}
                    lh={1.5}
                    ff="var(--font-alexandria-sans)"
                    style={{ color: "rgba(55, 55, 55, 0.5)" }}
                  >
                    {result.description}
                  </Text>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Box>

      <Box w={560} pt={80} pb={120}>
        <Stack gap={20}>
          <Divider size={2} color="#114c38" />

          <Text
            size="30px"
            fw={500}
            lh={1.4}
            c="#114c38"
            ff="var(--font-alexandria-sans)"
          >
            Top 20 Conditions We Treat
          </Text>

          <Stack gap={0}>
            {topConditions.map((condition) => (
              <Box
                key={condition.id}
                component={Link}
                href={condition.href}
                style={{ textDecoration: "none" }}
                py={10}
              >
                <Flex gap={20} align="center">
                  <Box w={16} h={16} style={{ flexShrink: 0 }}>
                    <IconPlus size={16} color="#114c38" />
                  </Box>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#114c38"
                    ff="var(--font-alexandria-sans)"
                    className="condition-link"
                  >
                    {condition.title}
                  </Text>
                </Flex>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Box>

      <style jsx global>{`
        .result-title {
          position: relative;
        }
        .result-title::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #114c38;
          transition: width 0.3s ease;
        }
        .result-title:hover::after {
          width: 100%;
        }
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
    </Flex>
  );
}
