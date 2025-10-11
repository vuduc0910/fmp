"use client";

import { Box, Container, Flex, Text } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <Box bg="white" py={20}>
      <Container size={1600} px={160}>
        <Flex gap={10} align="center">
          {items.map((item, index) => (
            <Flex key={index} gap={10} align="center">
              {index > 0 && (
                <Box
                  style={{
                    transform: "rotate(-90deg)",
                  }}
                >
                  <IconChevronDown size={16} color="#114c38" />
                </Box>
              )}
              <Text
                component={item.href ? "a" : "span"}
                href={item.href}
                c="#114c38"
                ff="Alexandria"
                fw={300}
                fz={16}
                lh={1.5}
                style={{
                  textDecoration: "none",
                  cursor: item.href ? "pointer" : "default",
                }}
              >
                {item.label}
              </Text>
            </Flex>
          ))}
        </Flex>
      </Container>
    </Box>
  );
}
