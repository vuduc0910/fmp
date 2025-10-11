"use client";

import { Box, Container, Flex, Stack, Text } from "@mantine/core";
import Image from "next/image";

export function HeroBanner() {
  return (
    <Box
      pos="relative"
      h={720}
      style={{
        overflow: "hidden",
      }}
    >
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
        <Image
          src="/images/97d20831c7a3fe5c699d9b032860568f9d90d73f.png"
          alt="Contact Us"
          fill
          style={{
            objectFit: "cover",
            objectPosition: "50% 50%",
          }}
          priority
        />
      </Box>

      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 100%)",
          zIndex: 2,
        }}
      />

      <Container
        size={1600}
        px={160}
        h="100%"
        pos="relative"
        style={{ zIndex: 3 }}
      >
        <Flex
          h="100%"
          align="flex-end"
          pb={40}
          pt={140}
          direction="column"
          justify="flex-end"
        >
          <Stack gap={20} w="100%">
            <Text
              c="white"
              ff="Alexandria"
              fw={600}
              fz={60}
              lh={1.2}
              style={{
                textShadow: "0 2px 4px rgba(0,0,0,0.3)",
              }}
            >
              CONTACT US
            </Text>
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}
