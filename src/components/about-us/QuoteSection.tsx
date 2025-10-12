"use client";

import { Box, Text } from "@mantine/core";

export function QuoteSection() {
  return (
    <Box bg="#f2f2f2" py={120} px={40} mx="auto">
      <Text
        fz={40}
        fw={500}
        maw={1600}
        lh={1.3}
        c="#114c38"
        ff="Alexandria"
        ta="center"
      >
        We care about your health, and through our check-up and wellness
        programs, encourage and advise our patients to maintain a healthy, happy
        lifestyle.
      </Text>
    </Box>
  );
}
