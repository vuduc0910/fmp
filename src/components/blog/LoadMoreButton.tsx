"use client";

import { Box, Text } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";

interface LoadMoreButtonProps {
  onClick?: () => void;
}

export function LoadMoreButton({ onClick }: LoadMoreButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      pb={80}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        component="button"
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        h={54}
        style={{
          border: "1px solid #114c38",
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          padding: "0 20px",
          cursor: "pointer",
          backgroundColor: isHovered ? "#114c38" : "transparent",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <Text
          c={isHovered ? "white" : "#114c38"}
          ff="Alexandria"
          fw={400}
          fz={20}
          lh={1.5}
          style={{ textTransform: "capitalize" }}
        >
          LOAD MORE
        </Text>
        <IconChevronDown size={24} color={isHovered ? "white" : "#114c38"} />
      </Box>
    </Box>
  );
}
