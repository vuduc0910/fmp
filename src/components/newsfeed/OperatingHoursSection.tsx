"use client";

import { Box, Divider, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

const notices = [
  {
    id: 1,
    title: "Holiday Schedule: Reunification Day & Labor Day Holiday 2024",
    date: "Jan 19, 2024",
    image: "/images/397a606d7504ddc76c0ac65c0d247bb9ff86e946.png",
    href: "#",
  },
  {
    id: 2,
    title: "Our New Pediatric Center Opening Soon in District 7",
    date: "Jan 19, 2024",
    image: "/images/043ecd45e092f77b3e4754e1247cf7d9c5e8d4e0.png",
    href: "#",
  },
];

export default function OperatingHoursSection() {
  return (
    <Box px={160} pt={40} pb={80}>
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
            OPERATING HOURS & NOTICES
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
        {notices.map((item) => (
          <Stack key={item.id} gap={0} w={506.667}>
            <Link href={item.href} style={{ textDecoration: "none" }}>
              <Box
                pos="relative"
                h={326}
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
            <Stack gap={20} pt={20} pb={40}>
              <Stack gap={10}>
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
                <Text
                  fz={16}
                  fw={300}
                  lh={1.5}
                  c="#373737"
                  ff="Alexandria, sans-serif"
                >
                  {item.date}
                </Text>
              </Stack>
            </Stack>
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
