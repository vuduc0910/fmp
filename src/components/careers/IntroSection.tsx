"use client";

import { Box, Flex, Text, Stack } from "@mantine/core";

export function IntroSection() {
  return (
    <Box w="100%" bg="white" py={80} px={160}>
      <Flex gap={80} align="flex-start">
        <Stack flex={1} gap={50}>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={500}
            fz="30px"
            lh={1.4}
            c="#114c38"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis.
          </Text>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={500}
            fz="30px"
            lh={1.4}
            c="#114c38"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos. Curabitur tempus urna at turpis condimentum
            lobortis.
          </Text>
        </Stack>

        <Stack flex={1} gap={80}>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={300}
            fz="20px"
            lh={1.5}
            c="#373737"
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
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
            vulputate libero et velit interdum, ac aliquet odio mattis. Class
            aptent taciti sociosqu ad litora torquent per conubia nostra, per
            inceptos himenaeos. Curabitur tempus urna at turpis condimentum
            lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis
            condimentum ac, vestibulum eu nisl.
          </Text>
        </Stack>
      </Flex>
    </Box>
  );
}
