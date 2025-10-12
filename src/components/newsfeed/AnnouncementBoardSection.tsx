"use client";

import { Box, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

const announcements = [
  {
    id: 1,
    title: "Covid19 Notification",
    image: "/images/5a151f06a23371a9fab7ea9da232a24c83b90a75.png",
    href: "#",
  },
  {
    id: 2,
    title: "Vaccine in Vietnam - availability. By Dr. Rafi Kot",
    image: "/images/64a74564ed6db3d2dec45b795a088df2cd68370e.png",
    href: "#",
  },
];

export default function AnnouncementBoardSection() {
  return (
    <Box px={160} pb={20}>
      <Box py={40} pb={40}>
        <Flex justify="space-between" align="flex-end" w="100%">
          <Text
            fz={40}
            fw={500}
            lh={1.3}
            c="#114c38"
            ff="Alexandria, sans-serif"
          >
            ANNOUNCEMENT BOARD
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
        {announcements.map((item) => (
          <Stack key={item.id} gap={30} style={{ flex: 1 }}>
            <Link href={item.href} style={{ textDecoration: "none" }}>
              <Box
                pos="relative"
                h={460}
                style={{
                  overflow: "hidden",
                  cursor: "pointer",
                }}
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
