"use client";

import { Box, Divider, Flex, Stack, Text } from "@mantine/core";

const features = [
  {
    number: "01",
    title: "State of the art procedures",
    description:
      "Based on the most advanced medically-managed EMD system available",
  },
  {
    number: "02",
    title: "Continuous assistance",
    description: "Care provided throughout the duration of the emergency",
  },
  {
    number: "03",
    title: "Time-tested methods for instant care",
    description:
      "Established response protocols ensure immediate and effective medical attention from the moment you call",
  },
];

export function MedicalSystem() {
  return (
    <Box id="medical-system" bg="#f2f2f2" py={120} px={160}>
      <Stack gap={40} align="center">
        <Stack gap={20} align="center" w="100%">
          <Text
            c="#114c38"
            ff="Alexandria"
            fw={600}
            fz={60}
            lh={1.2}
            ta="center"
            w={1600}
          >
            MEDICAL PRIORITY DISPATCH SYSTEM
          </Text>
          <Text
            c="#373737"
            ff="Alexandria"
            fw={500}
            fz={30}
            lh={1.4}
            ta="center"
            w="100%"
          >
            Our training and protocol system, with the backing of the
            International Academies of Emergency Medical Dispatch, makes us
            incomparable in the world of emergency medical services.
          </Text>
        </Stack>

        <Flex gap={40} align="stretch" w="100%">
          {features.map((feature) => (
            <Stack
              key={feature.number}
              gap={30}
              p={40}
              bg="white"
              style={{ flex: 1 }}
            >
              <Divider color="#114c38" size={1} />

              <Flex gap={20} align="flex-start">
                <Text c="#114c38" ff="Alexandria" fw={600} fz={60} lh={1.2}>
                  {feature.number}
                </Text>
                <Box pt={6} style={{ flex: 1 }}>
                  <Text c="#373737" ff="Alexandria" fw={500} fz={30} lh={1.4}>
                    {feature.title}
                  </Text>
                </Box>
              </Flex>

              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                {feature.description}
              </Text>
            </Stack>
          ))}
        </Flex>
      </Stack>
    </Box>
  );
}
