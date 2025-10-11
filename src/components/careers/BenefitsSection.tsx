"use client";

import { Box, Stack, Text, Flex, Divider } from "@mantine/core";

interface BenefitCardProps {
  title: string;
  description: string;
}

function BenefitCard({ title, description }: BenefitCardProps) {
  return (
    <Stack flex={1} gap={20} bg="white" p={40}>
      <Divider color="#114c38" size={2} />
      <Text
        ff="var(--font-alexandria-sans)"
        fw={500}
        fz="30px"
        lh={1.4}
        c="#114c38"
      >
        {title}
      </Text>
      <Text
        ff="var(--font-alexandria-sans)"
        fw={300}
        fz="20px"
        lh={1.5}
        c="#373737"
      >
        {description}
      </Text>
    </Stack>
  );
}

export function BenefitsSection() {
  const benefits = [
    {
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
    {
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos",
    },
    {
      title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
  ];

  return (
    <Box w="100%" bg="#f3f6f5" py={120} px={160}>
      <Stack gap={40} align="center">
        <Text
          ff="var(--font-alexandria-sans)"
          fw={600}
          fz="60px"
          lh={1.2}
          c="#114c38"
          ta="center"
        >
          BENEFITS
        </Text>

        <Flex gap={40} w="100%">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </Flex>
      </Stack>
    </Box>
  );
}
