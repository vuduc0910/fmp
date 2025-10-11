"use client";

import { Box, Container, Flex, Text } from "@mantine/core";
import Image from "next/image";

export function HeroBanner() {
  return (
    <Box
      pos="relative"
      h={720}
      style={{
        isolation: "isolate",
      }}
    >
      <Box
        pos="absolute"
        top={0}
        left={0}
        w="100%"
        h="100%"
        style={{ zIndex: 1 }}
      >
        <Image
          src="/images/23eb2bbfaaa8ebffcacf3604d0da33084a92651e.jpg"
          alt="Patient Services"
          fill
          style={{ objectFit: "cover" }}
          priority
        />

        <Box
          pos="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </Box>

      <Container
        size={1600}
        px={160}
        h="100%"
        pos="relative"
        style={{ zIndex: 3 }}
      >
        <Flex
          direction="column"
          justify="flex-end"
          h="100%"
          pb={140}
          pt={40}
          gap={20}
        >
          <Text
            size="60px"
            fw={600}
            c="white"
            lh={1.2}
            ff="var(--font-alexandria-sans)"
          >
            PATIENT SERVICES
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
