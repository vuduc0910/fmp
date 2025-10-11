"use client";

import { Box, Container, Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import Image from "next/image";

const benefits = [
  {
    icon: "/svgs/benifits/medical bag.svg",
    text: "Produces meaningful health outcomes for patients by saving time in delivering critical treatment.",
  },
  {
    icon: "/svgs/benifits/diagnostic.svg",
    text: "Enables the use of diagnostic tools to efficiently evaluate patients and determine whether emergency medical attention is needed.",
  },
  {
    icon: "/svgs/benifits/patient medical.svg",
    text: "Allows treatment of some patients without the need for transport, improving patient satisfaction and decreasing health care costs.",
  },
  {
    icon: "/svgs/benifits/ambulance.svg",
    text: "Provides rapid assessment, early notification to trauma centers and prompt triage and transport.",
  },
  {
    icon: "/svgs/benifits/document.svg",
    text: "Supplies pre-arrival instructions, which can improve patient outcome.",
  },
  {
    icon: "/svgs/benifits/heartbeat.svg",
    text: "Capable of CPR instruction at critical moments, which has been shown to double or triple a patient's chances of surviving cardiac arrest.",
  },
  {
    icon: "/svgs/benifits/callcenter.svg",
    text: "Calms people at the emergency scene, improving conditions for optimal medical personnel performance.",
  },
  {
    icon: "/svgs/benifits/cpr.svg",
    text: "Relays patient information to medical personnel en route",
  },
  {
    icon: "/svgs/benifits/ambulance.svg",
    text: "Reduces ambulance response times to maximize patient survival rate",
  },
];

export function MembershipBenefits() {
  return (
    <Box id="benefit" bg="#f2f2f2" py={120}>
      <Container size={1600} px={40}>
        <Flex gap={40} align="flex-start">
          <Box w={576}>
            <Text c="#114c38" ff="Alexandria" fw={600} fz={60} lh={1.2}>
              MEMBERSHIP
            </Text>
            <Text c="#114c38" ff="Alexandria" fw={500} fz={40} lh={1.3}>
              BENEFITS
            </Text>
          </Box>

          <SimpleGrid
            cols={3}
            spacing={30}
            w={1024}
            style={{ gridAutoRows: "1fr" }}
          >
            {benefits.map((benefit, index) => (
              <Box
                key={index}
                bg="white"
                p={40}
                h={348}
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Stack gap={40} h="100%" justify="space-between">
                  <Box w={60} h={60} pos="relative">
                    <Image
                      src={benefit.icon}
                      alt=""
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                  <Text
                    c="#373737"
                    ff="Alexandria"
                    fw={300}
                    fz={16}
                    lh={1.5}
                    style={{ flex: 1 }}
                  >
                    {benefit.text}
                  </Text>
                </Stack>
              </Box>
            ))}
          </SimpleGrid>
        </Flex>
      </Container>
    </Box>
  );
}
