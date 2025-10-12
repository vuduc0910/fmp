"use client";

import {
  Box,
  Button,
  Flex,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const medicalAreas = [
  {
    id: "brain",
    icon: "/svgs/medical-areas/brain.svg",
    label: "Brain, Nerves and Spine",
    href: "/conditions-treatments/brain",
  },
  {
    id: "heart",
    icon: "/svgs/medical-areas/heart.svg",
    label: "Heart and vascular",
    href: "/conditions-treatments/heart",
  },
  {
    id: "stomach",
    icon: "/svgs/medical-areas/stomach.svg",
    label: "Stomach and gut",
    href: "/conditions-treatments/stomach",
  },
  {
    id: "prostate",
    icon: "/svgs/medical-areas/prostate.svg",
    label: "Prostate",
    href: "/conditions-treatments/prostate",
  },
  {
    id: "neck",
    icon: "/svgs/medical-areas/neck.svg",
    label: "Head and neck",
    href: "/conditions-treatments/neck",
  },
  {
    id: "kidney",
    icon: "/svgs/medical-areas/kidney.svg",
    label: "Kidney and bladder",
    href: "/conditions-treatments/kidney",
  },
  {
    id: "eyes",
    icon: "/svgs/medical-areas/eyes.svg",
    label: "Eyes",
    href: "/conditions-treatments/eyes",
  },
  {
    id: "cancer",
    icon: "/svgs/medical-areas/cancer.svg",
    label: "Cancer",
    href: "/conditions-treatments/cancer",
  },
];

interface SearchSectionProps {
  onSearch: (keyword: string) => void;
}

export function SearchSection({ onSearch }: SearchSectionProps) {
  const [searchKeyword, setSearchKeyword] = useState("");

  return (
    <Box bg="#f2f2f2" py={80} px={160}>
      <Flex gap={80} align="flex-start">
        <Stack gap={40} style={{ flex: 1, minWidth: 0 }}>
          <Text
            size="60px"
            fw={600}
            c="#114c38"
            lh={1.2}
            ff="var(--font-alexandria-sans)"
          >
            Search Conditions & Treatments
          </Text>

          <Flex gap={20} w="100%" align="center">
            <TextInput
              placeholder="Search by keyword"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              style={{ flex: 1 }}
              styles={{
                input: {
                  height: 54,
                  fontSize: "20px",
                  fontFamily: "var(--font-alexandria-sans)",
                  fontWeight: 300,
                  border: "1px solid #585858",
                  "&::placeholder": {
                    color: "#373737",
                    opacity: 0.4,
                  },
                },
              }}
            />
            <Button
              h={54}
              px={20}
              w={160}
              bg="#f68d2b"
              style={{
                borderRadius: 6,
                border: "none",
                flexShrink: 0,
              }}
              styles={{
                root: {
                  "&:hover": {
                    backgroundColor: "#e6740a",
                  },
                },
              }}
              onClick={() => onSearch(searchKeyword)}
            >
              <Text
                size="20px"
                fw={400}
                c="white"
                lh={1.5}
                ff="var(--font-alexandria-sans)"
                tt="uppercase"
              >
                SEARCH
              </Text>
            </Button>
          </Flex>
        </Stack>

        <Stack gap={10} style={{ flexShrink: 0 }}>
          <Text
            size="30px"
            fw={500}
            c="#114c38"
            lh={1.4}
            ff="var(--font-alexandria-sans)"
            w={320}
          >
            Search by area
          </Text>

          <Box py={10}>
            <SimpleGrid cols={2} spacing={20} w="100%">
              {medicalAreas.map((area) => (
                <Box
                  key={area.id}
                  component={Link}
                  href={area.href}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <Flex gap={10} align="center" h={31}>
                    <Box w={24} h={24} pos="relative" style={{ flexShrink: 0 }}>
                      <Image
                        src={area.icon}
                        alt={area.label}
                        width={24}
                        height={24}
                      />
                    </Box>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                      style={{
                        whiteSpace: "nowrap",
                        position: "relative",
                      }}
                      className="area-link"
                    >
                      {area.label}
                    </Text>
                  </Flex>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        </Stack>
      </Flex>

      <style jsx global>{`
        .area-link {
          position: relative;
        }
        .area-link::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #114c38;
          transition: width 0.3s ease;
        }
        .area-link:hover::after {
          width: 100%;
        }
      `}</style>
    </Box>
  );
}
