"use client";

import { Box, Text } from "@mantine/core";

export default function TitleSection() {
  return (
    <Box bg="white" px={160} py={20} w="100%">
      <Box w="100%">
        <Text fz={60} fw={600} lh={1.2} c="#114c38" ff="Alexandria, sans-serif">
          NEWSFEED
        </Text>
      </Box>
    </Box>
  );
}
