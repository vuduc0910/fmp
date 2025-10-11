"use client";

import { Box, Button, Flex, Stack, Text, TextInput } from "@mantine/core";

export function NewsletterSection() {
  return (
    <Box
      bg="rgba(17, 76, 56, 0.95)"
      py={80}
      px={40}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Flex w="100%" maw={1600} justify="space-between" align="center" gap={60}>
        <Stack gap={0} style={{ flex: 1 }}>
          <Text c="white" ff="Alexandria" fw={500} fz={40} lh={1.3}>
            SUBSCRIBE TO OUR NEWSLETTER
          </Text>
          <Text c="white" ff="Alexandria" fw={300} fz={20} lh={1.5}>
            Get notified about the latest news and stay update.
          </Text>
        </Stack>

        <Flex gap={20} align="start" style={{ flex: 1 }}>
          <TextInput
            placeholder="Enter your email"
            styles={{
              input: {
                height: 54,
                fontFamily: "Alexandria",
                fontWeight: 300,
                fontSize: 20,
                lineHeight: 1.5,
                borderColor: "#585858",
                "&::placeholder": {
                  opacity: 0.4,
                },
              },
            }}
            style={{ flex: 1 }}
          />
          <Button
            h={54}
            px={20}
            bg="#f68d2b"
            style={{
              fontFamily: "Alexandria",
              fontWeight: 400,
              fontSize: 20,
              textTransform: "capitalize",
              borderRadius: 6,
            }}
          >
            SUBMIT
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
}
