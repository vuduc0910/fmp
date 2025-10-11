"use client";

import { Box, Flex, Text } from "@mantine/core";

const HERO_IMAGE = "/images/careers-hero-bg.png";

export function HeroBanner() {
  return (
    <Box
      pos="relative"
      h={720}
      w="100%"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%), url(${HERO_IMAGE})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Flex
        w="100%"
        h="100%"
        align="flex-end"
        justify="flex-start"
        px={160}
        pb={140}
      >
        <Text
          ff="var(--font-alexandria-sans)"
          fw={600}
          fz="60px"
          lh={1.2}
          c="white"
          maw={800}
        >
          CAREERS AT FMP GROUP
        </Text>
      </Flex>
    </Box>
  );
}
