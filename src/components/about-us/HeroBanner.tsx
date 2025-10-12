"use client";

import { Box, Text } from "@mantine/core";
import Image from "next/image";

export function HeroBanner() {
  return (
    <Box
      pos="relative"
      h={720}
      w="100%"
      style={{
        isolation: "isolate",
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
          src="/images/61fcb2efcbfe4878141dbd6465e4684a9d421af9.jpg"
          alt="About Us"
          fill
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
          priority
        />
        <Box
          pos="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          style={{
            background: "rgba(0,0,0,0.2)",
          }}
        />
      </Box>

      <Box
        pos="relative"
        h="100%"
        maw={1600}
        mx="auto"
        px={160}
        py={40}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          zIndex: 2,
        }}
      >
        <Text
          fz={60}
          fw={600}
          lh={1.2}
          c="white"
          ff="Alexandria"
          style={{
            letterSpacing: "0.02em",
          }}
        >
          ABOUT US
        </Text>
      </Box>
    </Box>
  );
}
