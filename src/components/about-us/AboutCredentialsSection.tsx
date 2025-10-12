"use client";

import { Box, Text, SimpleGrid } from "@mantine/core";

interface CredentialItem {
  title: string;
  description: string;
}

const credentialsData: CredentialItem[] = [
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  },
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  },
  {
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  },
];

export function AboutCredentialsSection() {
  return (
    <Box bg="#f2f2f2" py={120} px={160} maw={1600} mx="auto">
      <Box mb={40}>
        <Text fz={60} fw={600} lh={1.2} c="#114c38" ff="Alexandria">
          CREDENTIALS
        </Text>
      </Box>

      <SimpleGrid cols={3} spacing={40}>
        {credentialsData.map((credential, index) => (
          <Box
            key={index}
            bg="white"
            p={40}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <Box w="100%" h={2} bg="#114c38" />
            <Text fz={30} fw={500} lh={1.4} c="#114c38" ff="Alexandria">
              {credential.title}
            </Text>
            <Text fz={20} fw={300} lh={1.5} c="#373737" ff="Alexandria">
              {credential.description}
            </Text>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}
