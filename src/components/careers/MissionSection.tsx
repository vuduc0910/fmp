"use client";

import { Box, Stack, Text } from "@mantine/core";

export function MissionSection() {
  return (
    <Box w="100%" bg="white" px={160}>
      <Stack align="center" gap={40}>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={300}
          fz="20px"
          lh={1.5}
          c="#373737"
          maw={1024}
          ta="center"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis. Class
          aptent taciti sociosqu ad litora torquent per conubia nostra, per
          inceptos himenaeos. Curabitur tempus urna at turpis condimentum
          lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis
          condimentum ac, vestibulum eu nisl.
        </Text>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={300}
          fz="20px"
          lh={1.5}
          c="#373737"
          maw={1024}
          ta="center"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis. Class
          aptent taciti sociosqu ad litora torquent per conubia nostra, per
          inceptos himenaeos. Curabitur tempus urna at turpis condimentum
          lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis
          condimentum ac, vestibulum eu nisl.
        </Text>
      </Stack>

      <Text
        ff="var(--font-alexandria-sans)"
        fw={500}
        fz="40px"
        lh={1.3}
        c="#114c38"
        ta="center"
        mt={80}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
        libero et velit interdum, ac aliquet odio mattis. Class aptent taciti
        sociosqu
      </Text>
    </Box>
  );
}
