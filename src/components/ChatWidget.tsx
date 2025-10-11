"use client";

import { Box, Flex, Stack, Text } from "@mantine/core";
import Link from "next/link";

export function ChatWidget() {
  return (
    <Box
      pos="fixed"
      right={80}
      bottom={100}
      style={{
        zIndex: 50,
      }}
    >
      <Link href="/contact" style={{ textDecoration: "none" }}>
        <Stack gap={10} align="center" style={{ cursor: "pointer" }}>
          {/* Chat Icon */}
          <Box w={80} h={80}>
            <img
              src="/svgs/chat.svg"
              alt="Chat"
              style={{ width: "100%", height: "100%" }}
            />
          </Box>

          {/* Need Help Text */}
          <Flex
            bg="#114c38"
            px={10}
            py={5}
            align="center"
            justify="center"
            style={{ borderRadius: 6 }}
          >
            <Text
              size="16px"
              fw={300}
              c="white"
              lh={1.5}
              ta="center"
              ff="var(--font-alexandria-sans)"
              style={{ whiteSpace: "nowrap" }}
            >
              NEED HELP?
            </Text>
          </Flex>
        </Stack>
      </Link>
    </Box>
  );
}
