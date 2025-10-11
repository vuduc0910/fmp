"use client";

import { Box, Flex, Text } from "@mantine/core";

export function HeroBanner() {
  return (
    <Box
      pos="relative"
      h={720}
      w="100%"
      style={{
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      {/* Background Images */}
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          zIndex: 1,
        }}
      >
        <Box
          component="img"
          src="/images/medical-station-bg-1.png"
          alt="Medical Station Background"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </Box>

      {/* Gradient Overlay */}
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          zIndex: 2,
          background:
            "linear-gradient(180deg, rgba(17, 76, 56, 0) 0%, rgba(17, 76, 56, 0.8) 100%)",
        }}
      />

      {/* Title Content */}
      <Flex
        pos="absolute"
        bottom={0}
        left={0}
        right={0}
        direction="column"
        justify="flex-end"
        px={160}
        py={40}
        pb={100}
        style={{ zIndex: 3 }}
        maw={1920}
        mx="auto"
      >
        <Text
          size="60px"
          fw={600}
          c="white"
          lh={1.2}
          ff="var(--font-alexandria-sans)"
        >
          MEDICAL STATIONS
        </Text>
      </Flex>
    </Box>
  );
}
