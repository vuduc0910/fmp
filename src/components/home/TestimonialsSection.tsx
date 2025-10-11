"use client";

import { Box, Container, Flex, Stack, Text } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import Image from "next/image";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

const testimonials = [
  {
    image: "/images/0448cf7a5700ab65ade890b0767eeb4e8a85ce4e.png",
    quote:
      "Visited for a check-up; amazing place with professional, friendly staff and great service.",
    author: "Carlos Norena (Australia)",
  },
  {
    image: "/images/d1d3269af63bce64f5f97088525b5a4d5b6e0d82.png",
    quote:
      "Doctors, nurses, assistant, atmosphere cannot complain, they care by heart, sympathize,",
    author: "Lily Nguyen (Vietnam)",
  },
  {
    image: "/images/39d755ef9b9b7f62ee6fa177124b97dabe8883c0.png",
    quote:
      "In Vietnam, I fell ill and my girlfriend was hit by car. Dr. Masato and team provided exceptional care.",
    author: "Jonathan Larner (USA)",
  },
  {
    image: "/images/d1d3269af63bce64f5f97088525b5a4d5b6e0d82.png",
    quote:
      "Outstanding medical care and attention. The team made us feel safe and well cared for.",
    author: "Sarah Mitchell (UK)",
  },
  {
    image: "/images/0448cf7a5700ab65ade890b0767eeb4e8a85ce4e.png",
    quote:
      "Professional service, modern facilities, and caring staff. Highly recommend FMP.",
    author: "Minh Tran (Vietnam)",
  },
];

export default function TestimonialsSection() {
  const allTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <Box bg="white" py={160}>
      <Container size={1600} px={160}>
        <Stack gap={40} align="center">
          <Text
            size="60px"
            fw={600}
            lh={1.2}
            c="#114c38"
            ff="Alexandria, sans-serif"
            ta="center"
          >
            PATIENT ENDORSEMENT
          </Text>

          <Box w="100%" pos="relative">
            <Carousel
              slideSize="33.333%"
              slideGap={40}
              controlsOffset="xl"
              styles={{
                control: {
                  backgroundColor: "white",
                  border: "none",
                  color: "#114c38",
                  width: 60,
                  height: 60,
                  borderRadius: 60,
                  "&:hover": {
                    backgroundColor: "rgba(17, 76, 56, 0.1)",
                  },
                },
              }}
              nextControlIcon={<IconChevronRight size={40} stroke={1.5} />}
              previousControlIcon={<IconChevronLeft size={40} stroke={1.5} />}
            >
              {allTestimonials.map((testimonial, index) => (
                <Carousel.Slide key={`${testimonial.author}-${index}`}>
                  <Stack gap={0}>
                    <Box
                      h={326}
                      pos="relative"
                      style={{
                        overflow: "hidden",
                      }}
                    >
                      <Image
                        src={testimonial.image}
                        alt={testimonial.author}
                        fill
                        style={{
                          objectFit: "cover",
                        }}
                      />
                    </Box>

                    <Box bg="#f3f6f5" p={40} pb={60}>
                      <Stack gap={20}>
                        <Box w={42} h={30} pos="relative">
                          <Image
                            src="/svgs/quotation-mark.svg"
                            alt="Quote"
                            width={42}
                            height={30}
                          />
                        </Box>

                        <Stack gap={50}>
                          <Text
                            size="20px"
                            fw={300}
                            lh={1.5}
                            c="#373737"
                            ff="Alexandria, sans-serif"
                            h={90}
                            style={{
                              display: "-webkit-box",
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {testimonial.quote}
                          </Text>

                          <Text
                            size="20px"
                            fw={400}
                            lh={1.5}
                            c="#373737"
                            ff="Alexandria, sans-serif"
                            tt="capitalize"
                          >
                            {testimonial.author}
                          </Text>
                        </Stack>
                      </Stack>
                    </Box>
                  </Stack>
                </Carousel.Slide>
              ))}
            </Carousel>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
