"use client";

import { Box, Button, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  href,
}: ServiceCardProps) {
  return (
    <Box
      p={40}
      h={391}
      style={{
        border: "1px solid #114c38",
        borderRadius: 0,
      }}
    >
      <Flex direction="column" gap={40} h="100%">
        <Box w={60} h={60} pos="relative" style={{ flexShrink: 0 }}>
          <Image src={icon} alt={title} fill style={{ objectFit: "contain" }} />
        </Box>

        <Stack gap={20} style={{ flex: 1 }}>
          <Stack gap={10}>
            <Text
              size="24px"
              fw={500}
              c="#114c38"
              lh={1.4}
              ff="var(--font-alexandria-sans)"
            >
              {title}
            </Text>
            <Text
              size="20px"
              fw={300}
              c="#373737"
              lh={1.5}
              ff="var(--font-alexandria-sans)"
            >
              {description}
            </Text>
          </Stack>

          <Link href={href} style={{ textDecoration: "none" }}>
            <Button
              h={54}
              px={20}
              bg="#114c38"
              style={{
                borderRadius: 6,
                border: "none",
              }}
              styles={{
                root: {
                  "&:hover": {
                    backgroundColor: "#0d3a2a",
                  },
                },
              }}
            >
              <Flex gap={3} align="center">
                <Text
                  size="20px"
                  fw={400}
                  c="white"
                  lh={1.5}
                  ff="var(--font-alexandria-sans)"
                  tt="capitalize"
                >
                  Book Now
                </Text>
                <IconArrowUpRight size={24} stroke={2} color="white" />
              </Flex>
            </Button>
          </Link>
        </Stack>
      </Flex>
    </Box>
  );
}
