"use client";

import { Box, Flex, Text } from "@mantine/core";

export function HeroBanner() {
  return (
    <Box pos="relative" h={720}>
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          backgroundImage:
            "url(/images/d518c3b1c34d981c91ae5c133d0a9a9344461902.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          pos="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </Box>

      <Flex
        pos="absolute"
        bottom={100}
        left={0}
        right={0}
        px={160}
        py={40}
        style={{ zIndex: 3 }}
      >
        <Text
          size="60px"
          fw={600}
          lh={1.2}
          c="white"
          ff="var(--font-alexandria-sans)"
          maw={800}
        >
          INSURANCE & CASHLESS
          <br />
          DIRECT BILLING SERVICES
        </Text>
      </Flex>
    </Box>
  );
}
