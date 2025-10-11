"use client";

import { Box, Flex, Text } from "@mantine/core";
import Link from "next/link";
import "./breadcrumb.css";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * Breadcrumb component for navigation
 * @param items - Array of breadcrumb items with label and optional href
 * @example
 * <Breadcrumb items={[
 *   { label: "Home", href: "/" },
 *   { label: "Medical Stations" }
 * ]} />
 */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <Box
      bg="white"
      w="100%"
      style={{ borderBottom: "1px solid rgba(17, 76, 56, 0.2)" }}
    >
      <Flex gap={8} align="center" maw={1600} mx="auto" px={160} py={20}>
        {items.map((item, index) => (
          <Flex key={index} gap={8} align="center">
            {item.href ? (
              <Link
                href={item.href}
                style={{ textDecoration: "none" }}
                className="breadcrumb-link"
              >
                <Text
                  size="16px"
                  fw={700}
                  c="#114c38"
                  lh={1.5}
                  ff="var(--font-alexandria-sans)"
                  style={{ cursor: "pointer" }}
                >
                  {item.label}
                </Text>
              </Link>
            ) : (
              <Text
                size="16px"
                fw={300}
                c="#373737"
                lh={1.5}
                ff="var(--font-alexandria-sans)"
              >
                {item.label}
              </Text>
            )}
            {index < items.length - 1 && (
              <Text
                size="16px"
                fw={300}
                c="#373737"
                lh={1.5}
                ff="var(--font-alexandria-sans)"
              >
                /
              </Text>
            )}
          </Flex>
        ))}
      </Flex>
    </Box>
  );
}
