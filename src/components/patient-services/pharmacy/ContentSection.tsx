"use client";

import { Box, Flex, Stack, Text } from "@mantine/core";

export function ContentSection() {
  return (
    <Box px={160} pb={120} bg="white">
      <Stack gap={80}>
        <Flex gap={80}>
          <Box style={{ flex: 1 }}>
            <Text
              size="40px"
              fw={500}
              lh={1.3}
              c="#114c38"
              ff="var(--font-alexandria-sans)"
            >
              A comprehensive range of local and international-quality
              medications are available for your needs at our medical center
              pharmacies.
            </Text>
          </Box>

          <Stack style={{ flex: 1 }} gap={40}>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              If you are taking a particular medication and thinking of
              traveling or relocating to Vietnam, we strongly suggest that you
              seek advice from our pharmacy in advance to inquire about the
              availability of your medication in Vietnam before traveling.
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Family Medical Practice strictly follows Ministry of Health
              Regulations in Vietnam.
            </Text>
          </Stack>
        </Flex>

        <Box>
          <Text
            size="20px"
            fw={300}
            lh={1.5}
            c="#373737"
            ff="var(--font-alexandria-sans)"
          >
            In order to purchase your medication at our pharmacies, you will
            first be required to register and consult with a doctor to receive a
            prescription for your medication. When traveling to Vietnam, we
            always recommend you carry a letter from your doctor regarding
            continuing medication and treatment.
          </Text>
          <Text
            size="20px"
            fw={600}
            lh={1.5}
            c="#373737"
            ff="var(--font-alexandria-sans)"
            mt={40}
          >
            Please note that first aid kits are also available at our
            pharmacies.
          </Text>
        </Box>
      </Stack>
    </Box>
  );
}
