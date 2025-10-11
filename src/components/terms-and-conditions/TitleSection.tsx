"use client";

import { Box, Flex, Text } from "@mantine/core";

export function TitleSection() {
  return (
    <Box w="100%" bg="white" pt={40} pb={20}>
      <Flex
        direction="column"
        gap={20}
        align="center"
        justify="center"
        maw={1600}
        mx="auto"
        px={360}
      >
        <Text
          size="40px"
          fw={500}
          c="#114c38"
          lh={1.3}
          ta="center"
          ff="var(--font-alexandria-sans)"
        >
          TERMS & CONDITIONS
        </Text>
      </Flex>
    </Box>
  );
}
