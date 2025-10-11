"use client";

import { Box, Divider, Flex, Stack, Text, ActionIcon } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import type { EmblaCarouselType } from "embla-carousel";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useRef } from "react";
import { DownloadCard } from "./DownloadCard";

const PAMPHLETS = [
  { image: "/images/f370078192b63fd343b8be04a4c6b204bc1c0d12.png" },
  { image: "/images/d8f44c133a2d5556728e40f3b6649f18553785f8.png" },
  { image: "/images/f471a425079a0acc04ed15e65ca675d36759127a.png" },
  { image: "/images/90e3cd9e3e295bca89d59cbbc1c7548efa0ee02c.png" },
  { image: "/images/796cb043f32d890eea03fcf465e38decc4cae187.png" },
];

export function BrochurePamphletsSection() {
  const emblaRef = useRef<EmblaCarouselType | null>(null);

  return (
    <Box bg="white" px={160} pb={80}>
      <Flex align="flex-start" gap={40}>
        <Stack gap={0} w={370}>
          <Divider color="#114c38" opacity={0.2} />
          <Box py={40}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={500}
              fz="40px"
              lh={1.3}
              c="#114c38"
            >
              BROCHURE
            </Text>
          </Box>
          <DownloadCard
            image="/images/dba75df7ffd1dfb54f0c031977a7bd6c89e63df2.png"
            href="https://drive.google.com/file/d/1OXxm5tqtMZvREXuxc4jDearJLE7gD_Jt/view"
          />
        </Stack>

        <Stack gap={0} flex={1}>
          <Divider color="#114c38" opacity={0.2} />
          <Flex justify="space-between" align="center" py={40}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={500}
              fz="40px"
              lh={1.3}
              c="#114c38"
            >
              PAMPHLETS
            </Text>
            <Flex gap={80} align="center">
              <ActionIcon
                variant="transparent"
                onClick={() => emblaRef.current?.scrollPrev()}
                style={{ cursor: "pointer" }}
              >
                <IconChevronLeft size={24} color="#114c38" />
              </ActionIcon>
              <ActionIcon
                variant="transparent"
                onClick={() => emblaRef.current?.scrollNext()}
                style={{ cursor: "pointer" }}
              >
                <IconChevronRight size={24} color="#114c38" />
              </ActionIcon>
            </Flex>
          </Flex>
          <Carousel
            getEmblaApi={(embla) => {
              emblaRef.current = embla;
            }}
            h={460}
            w={1000}
            withControls={false}
            slideSize={370}
            slideGap={40}
          >
            {PAMPHLETS.map((pamphlet, index) => (
              <Carousel.Slide key={index}>
                <DownloadCard image={pamphlet.image} />
              </Carousel.Slide>
            ))}
          </Carousel>
        </Stack>
      </Flex>
    </Box>
  );
}
