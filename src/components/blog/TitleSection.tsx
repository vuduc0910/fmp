"use client";

import { Box, Container, Flex, Stack, Text } from "@mantine/core";

interface TitleSectionProps {
  title: string;
  viewAllHref?: string;
}

export function TitleSection({ title, viewAllHref }: TitleSectionProps) {
  return (
    <Box bg="white" py={20} pb={40}>
      <Container size={1600}>
        <Flex justify="space-between" align="flex-end">
          <Text c="#114c38" ff="Alexandria" fw={500} fz={40} lh={1.3}>
            {title}
          </Text>

          {viewAllHref && (
            <Box component="a" href={viewAllHref} py={8}>
              <Stack gap={0} style={{ height: 31 }}>
                <Text c="#114c38" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                  VIEW ALL
                </Text>
                <Box
                  h={0}
                  w="100%"
                  style={{ borderBottom: "1px solid #114c38" }}
                />
              </Stack>
            </Box>
          )}
        </Flex>
      </Container>
    </Box>
  );
}
