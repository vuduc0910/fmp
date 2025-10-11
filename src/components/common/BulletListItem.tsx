"use client";

import { Anchor, Box, Flex } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";

interface BulletListItemProps {
  title: string;
  href: string;
}

export function BulletListItem({ title, href }: BulletListItemProps) {
  return (
    <Box py={10}>
      <Flex gap={20} align="center">
        <Box
          w={16}
          h={16}
          style={{
            flexShrink: 0,
          }}
        >
          <IconPlus size={16} color="#114c38" stroke={1.5} />
        </Box>

        <Anchor
          component={Link}
          href={href}
          underline="never"
          c="#114c38"
          ff="Alexandria, sans-serif"
          fw={300}
          fz={20}
          lh={1.5}
          style={{
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = "0.7";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = "1";
          }}
        >
          {title}
        </Anchor>
      </Flex>
    </Box>
  );
}
