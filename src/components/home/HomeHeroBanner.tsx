"use client";

import { Box, Container, Stack, Text } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import Image from "next/image";
import Link from "next/link";

interface ServiceCard {
  title: string;
  image: string;
  href: string;
}

const services: ServiceCard[] = [
  {
    title: "EMERGENCY MEDICAL SERVICES",
    image: "/images/416ad965278386963e5867d5cec474bf2ee6e4dc.jpg",
    href: "/emergency",
  },
  {
    title: "MEDICAL CENTERS",
    image: "/images/f9f40f3b02c0d7ab7d314eb3b6cf483ec7b3ebf6.jpg",
    href: "/medical-station",
  },
  {
    title: "CHECKUPS & WELLNESS",
    image: "/images/0026dda166a3332c5f307095ef8188f816ea80c3.jpg",
    href: "/wellness",
  },
];

const infiniteServices = [...services, ...services, ...services];

export function HomeHeroBanner() {
  return (
    <Box
      bg="#114c38"
      pos="relative"
      pb={40}
      style={{
        overflow: "hidden",
      }}
      pt={100}
    >
      <Box
        pos="absolute"
        right={-10}
        top={124}
        w={400}
        h={449}
        style={{
          opacity: 0.3,
        }}
      >
        <Image
          src="/svgs/fmp-motif.svg"
          alt=""
          fill
          style={{ objectFit: "contain" }}
        />
      </Box>

      <Container size={1600} h="100%">
        <Stack gap={30} align="center" justify="center" h="100%">
          <Stack gap={10} align="center">
            <Text
              c="white"
              ff="Alexandria"
              fw={600}
              fz={60}
              lh={1.2}
              ta="center"
            >
              FAMILY MEDICAL PRACTICE
            </Text>
            <Text
              c="white"
              ff="Alexandria"
              fw={300}
              fz={24}
              lh={1.4}
              ta="center"
              w={1200}
            >
              Our coverage ranges from HCM, Hanoi, and Danang
            </Text>
          </Stack>

          <Carousel
            withControls
            w={1600}
            slideSize="33.333%"
            slideGap={20}
            controlsOffset="xl"
            emblaOptions={{
              loop: true,
            }}
            styles={{
              control: {
                backgroundColor: "white",
                border: "none",
                color: "var(--mantine-color-hunter-green-9",
                width: 60,
                height: 60,
                borderRadius: 60,

                "&[data-inactive]": {
                  opacity: 0,
                  cursor: "default",
                },
              },
              controls: {
                top: "calc(50% - 60px)",
              },
            }}
          >
            {infiniteServices.map((service, index) => (
              <Carousel.Slide key={index}>
                <Box
                  component={Link}
                  href={service.href}
                  style={{
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  <Stack gap={20} align="center">
                    <Box
                      w={520}
                      h={420}
                      pos="relative"
                      style={{
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        style={{
                          objectFit: "cover",
                        }}
                      />
                    </Box>
                    <Text
                      c="white"
                      ff="Alexandria"
                      fw={500}
                      fz={24}
                      lh={1.4}
                      ta="center"
                      px={40}
                    >
                      {service.title}
                    </Text>
                  </Stack>
                </Box>
              </Carousel.Slide>
            ))}
          </Carousel>
        </Stack>
      </Container>
    </Box>
  );
}
