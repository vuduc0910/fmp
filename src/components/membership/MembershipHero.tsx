"use client";

import { Box, Container, Stack, Text } from "@mantine/core";

export function MembershipHero() {
  return (
    <Box
      h={720}
      pos="relative"
      style={{
        backgroundImage:
          "url(/images/0bcc9a771d974c2edf3b30faa6c6b07607be73a8.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%)",
        }}
      />

      <Container size={1600} px={160} h="100%" pos="relative">
        <Stack justify="flex-end" h="100%" pb={80}>
          <Text c="white" ff="Alexandria" fw={600} fz={60} lh={1.2}>
            MEMBERSHIP
          </Text>
        </Stack>
      </Container>
    </Box>
  );
}
