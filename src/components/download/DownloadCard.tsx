"use client";
import { Box, Button } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import { useState } from "react";

interface DownloadCardProps {
  image: string;
  href?: string;
}

export function DownloadCard({ image, href }: DownloadCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      pos="relative"
      h={460}
      w={370}
      style={{
        border: "1px solid #dedede",
        overflow: "hidden",
        cursor: "pointer",
        textDecoration: "none",
      }}
      onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={image}
        alt="Download"
        objectFit="contain"
        fill
        style={{ objectFit: "contain" }}
      />

      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bg="rgba(0,0,0,0.8)"
        style={{
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s ease-in-out",
        }}
      />

      <Button
        pos="absolute"
        top="50%"
        left="50%"
        style={{
          transform: "translate(-50%, -50%)",
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s ease-in-out",
        }}
        variant="outline"
        c="white"
        ff="var(--font-alexandria-sans)"
        fw={400}
        fz="20px"
        h={54}
        px={20}
        styles={{
          root: {
            borderColor: "white",
            "&:hover": {
              backgroundColor: "transparent",
            },
          },
        }}
        rightSection={<IconArrowUpRight size={24} />}
      >
        Read More
      </Button>
    </Box>
  );
}
