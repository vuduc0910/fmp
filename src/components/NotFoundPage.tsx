"use client";

import { Box, Stack, Text } from "@mantine/core";

export function NotFoundPage() {
  return (
    <>
      <Box w="100%" h={100} bg="#114c38" />

      <Box w="100%" bg="white" py={160}>
        <Stack
          align="center"
          justify="center"
          gap={20}
          maw={960}
          mx="auto"
          py={60}
        >
          <Stack align="center" justify="center" gap={0}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={600}
              fz="200px"
              lh={1}
              c="#f68d2b"
              ta="center"
            >
              404
            </Text>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={600}
              fz="60px"
              lh={1.2}
              c="#373737"
              ta="center"
            >
              Page not found
            </Text>
          </Stack>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
            ta="center"
            maw={960}
          >
            The page you are looking for might have been removed had its name
            changed temporarily unavailable
          </Text>
        </Stack>
      </Box>
    </>
  );
}
