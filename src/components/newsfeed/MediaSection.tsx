"use client";

import { Box, Divider, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

const media = [
  {
    id: 1,
    title: "Who would you call in a medical emergency?",
    image: "/images/9c5d33c296207b777dc25f79c07283a52fd196f9.png",
    href: "#",
  },
  {
    id: 2,
    title: "Family Medical Practice, Vietnam",
    image: "/images/a1b9dfb352424b5db6070eadb4e2ecaf5c1daa0f.png",
    href: "#",
  },
];

export default function MediaSection() {
  return (
    <Box px={160} py={0}>
      <Divider size={2} color="#114c38" mb={40} />

      <Box pb={40}>
        <Flex justify="space-between" align="flex-end" w="100%">
          <Text
            fz={40}
            fw={500}
            lh={1.3}
            c="#114c38"
            ff="Alexandria, sans-serif"
          >
            MEDIA
          </Text>
          <Link href="#" style={{ textDecoration: "none" }}>
            <Box py={8}>
              <Box className="view-all-link">
                <Text
                  fz={20}
                  fw={300}
                  lh={1.5}
                  c="#114c38"
                  ff="Alexandria, sans-serif"
                >
                  VIEW ALL
                </Text>
              </Box>
            </Box>
          </Link>
        </Flex>
      </Box>

      <Flex gap={40}>
        {media.map((item) => (
          <Stack key={item.id} gap={30} style={{ flex: 1 }}>
            <Link href={item.href} style={{ textDecoration: "none" }}>
              <Box
                pos="relative"
                h={460}
                style={{ overflow: "hidden", cursor: "pointer" }}
                className="image-hover-container"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <Box
                  className="overlay"
                  pos="absolute"
                  top={0}
                  left={0}
                  right={0}
                  bottom={0}
                  bg="black"
                  style={{ opacity: 0, transition: "opacity 0.3s ease" }}
                />
                <Flex
                  className="read-more-btn"
                  pos="absolute"
                  top="50%"
                  left="50%"
                  style={{
                    transform: "translate(-50%, -50%)",
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                    borderRadius: 6,
                    border: "1px solid white",
                  }}
                  align="center"
                  gap={3}
                  px={20}
                  h={54}
                  c="white"
                >
                  <Text
                    fz={20}
                    fw={400}
                    lh={1.5}
                    ff="Alexandria, sans-serif"
                    tt="capitalize"
                  >
                    Read More
                  </Text>
                  <IconArrowUpRight size={24} />
                </Flex>
              </Box>
            </Link>
            <Link href={item.href} style={{ textDecoration: "none" }}>
              <Text
                fz={24}
                fw={500}
                lh={1.4}
                c="#114c38"
                ff="Alexandria, sans-serif"
              >
                {item.title}
              </Text>
            </Link>
          </Stack>
        ))}
      </Flex>

      <style jsx global>{`
        .image-hover-container:hover .overlay {
          opacity: 0.5;
        }
        .image-hover-container:hover .read-more-btn {
          opacity: 1;
        }
        .view-all-link {
          position: relative;
        }
        .view-all-link::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #114c38;
          transition: width 0.3s ease;
        }
        .view-all-link:hover::after {
          width: 100%;
        }
      `}</style>
    </Box>
  );
}
