"use client";

import { Box, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import { useState } from "react";

interface ArticleCardProps {
  image: string;
  title: string;
  date: string;
  href?: string;
  aspectRatio?: "landscape" | "portrait" | "square";
  layout?: "vertical" | "horizontal";
}

export function ArticleCard({
  image,
  title,
  date,
  href = "#",
  aspectRatio = "landscape",
  layout = "vertical",
}: ArticleCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const heightMap = {
    landscape: 240,
    portrait: 522,
    square: 240,
  };

  const imageHeight = heightMap[aspectRatio];

  if (layout === "horizontal") {
    return (
      <Box
        style={{
          display: "flex",
          gap: 40,
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        <Box
          component="a"
          href={href}
          pos="relative"
          h={240}
          w={370}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            overflow: "hidden",
            cursor: "pointer",
            borderRadius: 20,
            flexShrink: 0,
          }}
        >
          <Image
            src={image}
            alt={title}
            fill
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />

          <Box
            pos="absolute"
            top={0}
            left={0}
            right={0}
            bottom={0}
            bg="rgba(0, 0, 0, 0.5)"
            style={{
              opacity: isHovered ? 1 : 0,
              transition: "opacity 0.3s ease-in-out",
              borderRadius: 20,
            }}
          />

          <Box
            pos="absolute"
            top="50%"
            left="50%"
            style={{
              transform: `translate(-50%, -50%) scale(${isHovered ? 1 : 0.8})`,
              opacity: isHovered ? 1 : 0,
              transition: "all 0.3s ease-in-out",
            }}
          >
            <Box
              px={5}
              h={54}
              style={{
                border: "1px solid white",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                gap: 3,
              }}
            >
              <Text
                c="white"
                ff="Alexandria"
                fw={400}
                fz={18}
                lh={1.5}
                style={{ textTransform: "capitalize" }}
              >
                Read More
              </Text>
              <IconArrowUpRight size={24} color="white" />
            </Box>
          </Box>
        </Box>

        <Stack gap={10} style={{ flex: 1 }}>
          <Text
            component="a"
            href={href}
            c="#114c38"
            ff="Alexandria"
            fw={500}
            fz={24}
            lh={1.4}
            style={{
              textDecoration: "none",
              cursor: "pointer",
              transition: "opacity 0.3s ease-in-out",
              "&:hover": {
                opacity: 0.7,
              },
            }}
          >
            {title}
          </Text>

          <Text c="#373737" ff="Alexandria" fw={300} fz={16} lh={1.5}>
            {date}
          </Text>
        </Stack>
      </Box>
    );
  }

  return (
    <Stack
      gap={20}
      style={{
        width: "100%",
        height: "100%",
      }}
    >
      <Box
        component="a"
        href={href}
        pos="relative"
        h={imageHeight}
        w="100%"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          overflow: "hidden",
          cursor: "pointer",
          borderRadius: 20,
        }}
      >
        <Image
          src={image}
          alt={title}
          fill
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        <Box
          pos="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          bg="rgba(0, 0, 0, 0.5)"
          style={{
            opacity: isHovered ? 1 : 0,
            transition: "opacity 0.3s ease-in-out",
            borderRadius: 20,
          }}
        />

        <Box
          pos="absolute"
          top="50%"
          left="50%"
          style={{
            transform: `translate(-50%, -50%) scale(${isHovered ? 1 : 0.8})`,
            opacity: isHovered ? 1 : 0,
            transition: "all 0.3s ease-in-out",
          }}
        >
          <Box
            px={5}
            h={54}
            style={{
              border: "1px solid white",
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Text
              c="white"
              ff="Alexandria"
              fw={400}
              fz={18}
              lh={1.5}
              style={{ textTransform: "capitalize" }}
            >
              Read More
            </Text>
            <IconArrowUpRight size={24} color="white" />
          </Box>
        </Box>
      </Box>

      <Stack gap={10} w="100%">
        <Text
          component="a"
          href={href}
          c="#114c38"
          ff="Alexandria"
          fw={500}
          fz={24}
          lh={1.4}
          style={{
            textDecoration: "none",
            cursor: "pointer",
            transition: "opacity 0.3s ease-in-out",
            "&:hover": {
              opacity: 0.7,
            },
          }}
        >
          {title}
        </Text>

        <Text c="#373737" ff="Alexandria" fw={300} fz={16} lh={1.5}>
          {date}
        </Text>
      </Stack>
    </Stack>
  );
}
