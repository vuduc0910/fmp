"use client";

import { useState } from "react";
import { Box, Flex, Text } from "@mantine/core";
import { IconMinus, IconPlus } from "@tabler/icons-react";

interface CollapseProps {
  title: string;
  content: string;
  defaultOpen?: boolean;
  titleSize?: number | string;
  contentSize?: number | string;
  hideBorder?: boolean;
}

export function Collapse({
  title,
  content,
  defaultOpen = false,
  titleSize = "24px",
  contentSize = "20px",
  hideBorder = false,
}: CollapseProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Box
      w="100%"
      style={{
        borderBottom: hideBorder ? "none" : "1px solid #373737",
        cursor: "pointer",
      }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <Flex align="flex-start" gap={20} py={20}>
        <Box
          w={16}
          h={16}
          mt={10}
          style={{
            flexShrink: 0,
          }}
        >
          {isOpen ? (
            <IconMinus size={16} color="#114c38" stroke={4} />
          ) : (
            <IconPlus size={16} color="#114c38" stroke={4} />
          )}
        </Box>

        <Flex direction="column" gap={20} style={{ flex: 1 }}>
          <Text
            ff="var(--font-alexandria-sans)"
            fw={500}
            fz={titleSize}
            lh={1.4}
            c="#373737"
          >
            {title}
          </Text>

          {isOpen && (
            <Text
              ff="var(--font-alexandria-sans)"
              fw={300}
              fz={contentSize}
              lh={1.5}
              c="#373737"
            >
              {content}
            </Text>
          )}
        </Flex>
      </Flex>
    </Box>
  );
}
