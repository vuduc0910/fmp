"use client";

import {
  Box,
  Flex,
  Stack,
  Text,
  TextInput,
  Button,
  SimpleGrid,
} from "@mantine/core";
import { IconSearch, IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const medicalAreas = [
  {
    icon: "/svgs/medical-areas/brain.svg",
    label: "Brain, Nerves and Spine",
    href: "/conditions-treatments/brain-nerves-spine",
  },
  {
    icon: "/svgs/medical-areas/heart.svg",
    label: "Heart and vascular",
    href: "/conditions-treatments/heart-vascular",
  },
  {
    icon: "/svgs/medical-areas/stomach.svg",
    label: "Stomach and gut",
    href: "/conditions-treatments/stomach-gut",
  },
  {
    icon: "/svgs/medical-areas/prostate.svg",
    label: "Prostate",
    href: "/conditions-treatments/prostate",
  },
  {
    icon: "/svgs/medical-areas/neck.svg",
    label: "Head and neck",
    href: "/conditions-treatments/head-neck",
  },
  {
    icon: "/svgs/medical-areas/kidney.svg",
    label: "Kidney and bladder",
    href: "/conditions-treatments/kidney-bladder",
  },
  {
    icon: "/svgs/medical-areas/eyes.svg",
    label: "Eyes",
    href: "/conditions-treatments/eyes",
  },
  {
    icon: "/svgs/medical-areas/cancer.svg",
    label: "Cancer",
    href: "/conditions-treatments/cancer",
  },
];

export default function ConditionsTreatmentsSection() {
  const [searchKeyword, setSearchKeyword] = useState("");

  const handleSearch = () => {
    if (searchKeyword.trim()) {
      // Handle search logic
      console.log("Searching for:", searchKeyword);
    }
  };

  return (
    <Flex bg="rgba(241, 241, 241, 0.4)" mih={960}>
      <Box flex={1} pos="relative" mih={960}>
        <Image
          src="/images/c9b430a370fb9bdc7fa871523a8db1700a7fb8fb.png"
          alt="Doctor examining patient"
          fill
          style={{
            objectFit: "cover",
          }}
          priority
        />
      </Box>
      <Flex
        flex={1}
        direction="column"
        gap={40}
        align="center"
        px={120}
        py={80}
      >
        <Stack gap={40} w="100%" align="center">
          <Stack gap={20} w="100%" align="center" ta="center">
            <Text
              size="60px"
              fw={600}
              lh={1.2}
              c="#114c38"
              ff="Alexandria, sans-serif"
              w="100%"
            >
              CONDITIONS
              <br />& TREATMENTS
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="Alexandria, sans-serif"
              w="100%"
            >
              Looking for more information about a specific medical conditions
              or treatments offered at FMP? This is a great place to start.
            </Text>
          </Stack>
          <Flex gap={20} w="100%" align="center">
            <TextInput
              flex={1}
              placeholder="Search by keyword"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              leftSection={<IconSearch size={20} />}
              styles={{
                input: {
                  height: 54,
                  fontSize: "20px",
                  fontFamily: "Alexandria, sans-serif",
                  fontWeight: 300,
                  borderColor: "#585858",
                  "&::placeholder": {
                    color: "rgba(55, 55, 55, 0.5)",
                    opacity: 0.4,
                  },
                },
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />
            <Button
              h={54}
              px={30}
              bg="#f68d2b"
              c="white"
              ff="Alexandria, sans-serif"
              fw={400}
              fz={20}
              style={{
                textTransform: "uppercase",
              }}
              styles={{
                root: {
                  "&:hover": {
                    backgroundColor: "#e6740a",
                  },
                },
              }}
              onClick={handleSearch}
            >
              SEARCH
            </Button>
          </Flex>
        </Stack>

        <Flex gap={20} align="center">
          <Box h={1} w={120} bg="#114c38" />
          <Text
            size="30px"
            fw={500}
            lh={1.4}
            c="#114c38"
            ff="Alexandria, sans-serif"
            ta="center"
          >
            OR
          </Text>
          <Box h={1} w={120} bg="#114c38" />
        </Flex>

        <Stack gap={20} w="100%" align="center">
          <Text
            size="30px"
            fw={500}
            lh={1.4}
            c="#f68d2b"
            ff="Alexandria, sans-serif"
            ta="center"
            w="100%"
          >
            Search by area
          </Text>

          <SimpleGrid cols={2} spacing={20} w="100%">
            {medicalAreas.map((area) => (
              <Box
                key={area.label}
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
                    ff="Alexandria, sans-serif"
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
        </Stack>

        <Button
          h={54}
          px={20}
          bg="white"
          c="#f68d2b"
          ff="Alexandria, sans-serif"
          fw={400}
          fz={20}
          variant="outline"
          style={{
            borderColor: "#f68d2b",
            textTransform: "uppercase",
          }}
          styles={{
            root: {
              "&:hover": {
                backgroundColor: "rgba(246, 141, 43, 0.1)",
              },
            },
          }}
          rightSection={<IconArrowUpRight size={24} />}
          component={Link}
          href="/conditions-treatments"
        >
          VIEW ALL
        </Button>
      </Flex>
    </Flex>
  );
}
