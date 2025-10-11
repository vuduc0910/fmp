"use client";

import { Box, Flex, Stack, Text, Divider } from "@mantine/core";

interface ValueItemProps {
  title: string;
  description: string;
}

function ValueItem({ title, description }: ValueItemProps) {
  return (
    <Stack align="center" gap={20} flex={1} pt={20} px={60}>
      <Box w={60} h={60} bg="#dedede" />
      <Stack align="center" gap={10}>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={500}
          fz="24px"
          lh={1.4}
          c="#114c38"
          ta="center"
        >
          {title}
        </Text>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={300}
          fz="20px"
          lh={1.5}
          c="#373737"
          ta="center"
        >
          {description}
        </Text>
      </Stack>
    </Stack>
  );
}

export function ValuesSection() {
  const values = [
    {
      title: "VALUE 1",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      title: "VALUE 2",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      title: "VALUE 3",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      title: "VALUE 4",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
  ];

  return (
    <Box w="100%" bg="white" px={160} pb={200}>
      <Stack gap={40} mb={-80}>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={600}
          fz="60px"
          lh={1.2}
          c="#114c38"
          ta="center"
        >
          VALUES
        </Text>

        <Flex align="center" justify="space-between">
          {values.map((value, index) => (
            <>
              <ValueItem
                key={value.title}
                title={value.title}
                description={value.description}
              />
              {index < values.length - 1 && (
                <Divider
                  orientation="vertical"
                  h={80}
                  color="rgba(17, 76, 56, 0.2)"
                />
              )}
            </>
          ))}
        </Flex>
      </Stack>
    </Box>
  );
}
