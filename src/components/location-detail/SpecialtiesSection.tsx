"use client";

import { Box, Container, Flex, SimpleGrid, Stack, Text } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";

const specialties = [
  {
    image: "/images/c26d51e8eb5ea6d1a523c23ea1ebf1b50714ffd2.jpg",
    title: "EMERGENCY MEDICINE",
  },
  {
    image: "/images/b6e6cd392ecd1519b1080545c77e13241da8a662.png",
    title: "PEDIATRICS",
  },
  {
    image: "/images/114ac6f145bea23834280e6a3cb4444c6789cf0a.png",
    title: "EAR, NOSE, THROAT",
  },
  {
    image: "/images/ef231df1146eb868938840bc776c81fee662db95.png",
    title: "INTERNAL MEDICINE",
  },
  {
    image: "/images/8e07d2b15eead932b7cc3af4df5f271e392c9d7d.png",
    title: "DAY SURGICAL SERVICES",
  },
  {
    image: "/images/8ef4195a29cc041ca6fe6ab69e71f229c23ece3e.png",
    title: "ORTHOPEDICS & TRAUMA",
  },
  {
    image: "/images/b1441de6fdf3361687fade24532c3fa80641f742.png",
    title: "COLONOSCOPY",
  },
  {
    image: "/images/8ef4195a29cc041ca6fe6ab69e71f229c23ece3e.png",
    title: "GYNECOLOGY",
  },
  {
    image: "/images/b1441de6fdf3361687fade24532c3fa80641f742.png",
    title: "PSYCHIATRY",
  },
  {
    image: "/images/b6699c66022ef31efa0eeeebd0171bb6fc0da345.jpg",
    title: "REHABILITATION",
  },
  {
    image: "/images/b6699c66022ef31efa0eeeebd0171bb6fc0da345.jpg",
    title: "VACCINATIONS",
  },
  {
    image: "/images/b6699c66022ef31efa0eeeebd0171bb6fc0da345.jpg",
    title: "DERMATOLOGY",
  },
];

export function SpecialtiesSection() {
  return (
    <Box bg="white" py={80}>
      <Container size={1600}>
        <Stack gap={40} align="center">
          <Stack gap={20} align="center" w="100%">
            <Text
              c="#114c38"
              ff="Alexandria"
              fw={600}
              fz={60}
              lh={1.2}
              ta="center"
            >
              SPECIALTIES
            </Text>
            <Text
              c="#373737"
              ff="Alexandria"
              fw={300}
              fz={20}
              lh={1.5}
              ta="center"
              maw={1920}
            >
              FMP Medical Centers offer a full range of clinical services to
              ensure you get the right care when you need it.
            </Text>
          </Stack>

          <SimpleGrid cols={4} spacing={30} w="100%">
            {specialties.map((specialty, index) => (
              <Box
                key={index}
                component={Link}
                href={`/specialty/${index + 1}`}
                style={{ textDecoration: "none", cursor: "pointer" }}
              >
                <Stack gap={30} align="center">
                  <Box
                    w="100%"
                    h={460}
                    pos="relative"
                    style={{
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={specialty.image}
                      alt={specialty.title}
                      fill
                      style={{
                        objectFit: "cover",
                        objectPosition: "50% 50%",
                      }}
                    />
                  </Box>

                  <Flex gap={8} align="baseline" justify="center">
                    <Text
                      c="#114c38"
                      ff="Alexandria"
                      fw={500}
                      fz={24}
                      lh={1.4}
                      ta="center"
                      style={{
                        transition: "color 0.3s ease",
                      }}
                    >
                      {specialty.title}
                    </Text>
                  </Flex>

                  <Box w="100%" h={1} bg="#114c38" />
                </Stack>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  );
}
