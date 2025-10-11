"use client";

import { Box, Container, Stack, Text } from "@mantine/core";
import Image from "next/image";

export function HeroBanner() {
  return (
    <Box
      h={720}
      pos="relative"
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
          src="/images/3b06c2d313a50e25fe12ad988f78ac1f1daa1fa4.jpg"
          alt="Ho Chi Minh City - District 1"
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
        <Stack justify="flex-end" h="100%" pb={140}>
          <Text c="white" ff="Alexandria" fw={600} fz={60} lh={1.2}>
            HO CHI MINH CITY - District 1
          </Text>
        </Stack>
      </Container>
    </Box>
  );
}
