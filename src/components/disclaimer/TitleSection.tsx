"use client";

import { Box, Flex } from "@mantine/core";

export function TitleSection() {
  return (
    <Box w="100%" bg="white" py={40} px={360}>
      <Flex w="100%" align="flex-end" justify="space-between">
        <Box
          component="h1"
          ff="var(--font-alexandria-sans)"
          fw={500}
          fz="40px"
          lh={1.3}
          c="#114c38"
          m={0}
          style={{ flexGrow: 1 }}
        >
          DISCLAIMER
        </Box>
      </Flex>
    </Box>
  );
}
