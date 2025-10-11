"use client";

import { Box, Flex, Text } from "@mantine/core";

export function ContentSection() {
  return (
    <Box w="100%" bg="white" py={40} pb={120}>
      <Flex
        direction="column"
        gap={40}
        align="center"
        maw={1600}
        mx="auto"
        px={160}
      >
        <Text
          size="30px"
          fw={500}
          c="#f68d2b"
          lh={1.4}
          ta="center"
          ff="var(--font-alexandria-sans)"
          maw={1600}
        >
          Following our commitment to healthy living beyond medical care, FMP is
          proud to sponsor medical stations at popular outdoor sporting events
          for adults and children, ensuring the safety of those who compete and
          challenge their physical limits in order to embrace an athletic
          lifestyle.
        </Text>

        <Box maw={1024}>
          <Text
            size="20px"
            fw={300}
            c="#373737"
            lh={1.5}
            ff="var(--font-alexandria-sans)"
          >
            We have sponsored events for children such as the British
            International School Sports Day and the Konnit Fast n' Fun
            Tournament—as well as sports events for adults such as the HCMC Run,
            the Champion Dash, and the Balanced Bike Run.
          </Text>
        </Box>
      </Flex>
    </Box>
  );
}
