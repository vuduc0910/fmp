"use client";

import { Box, Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import Image from "next/image";
import { Collapse } from "../common/Collapse";

const features = [
  {
    title: "Automatic CPR machine (DR. LUCAS)",
    content: "",
  },
  {
    title: "Monitored defibrillator",
    content: "",
  },
  {
    title: "Stair chair",
    content: "",
  },
  {
    title: "Both large-capacity and portable oxygen tanks",
    content: "",
  },
  {
    title:
      "Long-distance capacity with extra seat for accompanying family member",
    content: "",
  },
  {
    title: "Independent 'bazooka' floodlight",
    content: "",
  },
  {
    title: "Fast-vacuum splints",
    content: "",
  },
  {
    title: "Trauma kit",
    content: "",
  },
  {
    title:
      "Full communications link between medical dispatch & ambulance for rapid exchange of info on patient status",
    content: "",
  },
];

export function CareUnits() {
  return (
    <Box id="care-units" bg="white" py={77}>
      <Flex gap={80} align="center">
        <Box w={700} h={600} pos="relative">
          <Image
            src="/images/65c5be38ccac991e4d048c789823a2989bcf84f0.png"
            alt="Care Units"
            fill
            style={{ objectFit: "cover" }}
          />
        </Box>

        <Box style={{ flex: 1 }} pr={40}>
          <Stack gap={60}>
            <Stack gap={10} align="center">
              <Text
                c="#114c38"
                ff="Alexandria"
                fw={600}
                fz={60}
                lh={1.2}
                ta="center"
              >
                CARE UNITS
              </Text>
              <Text
                c="#373737"
                ff="Alexandria"
                fw={500}
                fz={30}
                lh={1.4}
                ta="center"
              >
                The *9999 ambulances function as
                <br />
                mobile intensive care units
              </Text>
            </Stack>

            <SimpleGrid cols={2} spacing={20}>
              {features.map((feature, index) => (
                <Collapse
                  key={index}
                  title={feature.title}
                  content={feature.content}
                />
              ))}
            </SimpleGrid>
          </Stack>
        </Box>
      </Flex>
    </Box>
  );
}
