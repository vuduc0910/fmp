"use client";

import { Box, Flex, Stack, Text } from "@mantine/core";
import Link from "next/link";

export function HeroBanner() {
  return (
    <Box bg="#f2f2f2" px={160} py={40} w="100%">
      <style jsx>{`
        .phone-button:hover {
          background-color: #114c38;
          transform: scale(1.05);
        }
        .phone-button:hover .phone-text {
          color: white;
        }
      `}</style>
      <Stack align="center" gap={10}>
        <Text
          size="60px"
          fw={600}
          lh={1.2}
          c="#114c38"
          ff="var(--font-alexandria-sans)"
          ta="center"
        >
          Make an Appointment
        </Text>
        <Text
          size="20px"
          fw={300}
          lh={1.5}
          c="#114c38"
          ff="var(--font-alexandria-sans)"
          ta="center"
          w={720}
        >
          For same-day visit or emergency situation, please call
        </Text>
        <Flex gap={10} align="center">
          <Text
            size="20px"
            fw={600}
            lh={1.5}
            c="#114c38"
            ff="var(--font-alexandria-sans)"
          >
            Emergency:
          </Text>
          <Flex gap={10} align="center">
            <Box
              component={Link}
              href="tel:*9999"
              className="phone-button"
              style={{
                border: "1px solid #114c38",
                borderRadius: 100,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "3px 10px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
            >
              <Flex align="center" gap={3}>
                <Text
                  className="phone-text"
                  size="30px"
                  fw={500}
                  lh={1.4}
                  c="#114c38"
                  ff="var(--font-alexandria-sans)"
                  style={{
                    height: 29,
                    width: 11,
                    transition: "color 0.3s ease",
                  }}
                >
                  *
                </Text>
                <Text
                  className="phone-text"
                  size="16px"
                  fw={300}
                  lh={1.5}
                  c="#114c38"
                  ff="var(--font-alexandria-sans)"
                  style={{ transition: "color 0.3s ease" }}
                >
                  9999
                </Text>
              </Flex>
            </Box>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#114c38"
              ff="var(--font-alexandria-sans)"
            >
              or
            </Text>
            <Box
              component={Link}
              href="tel:+842837449000"
              className="phone-button"
              style={{
                border: "1px solid #114c38",
                borderRadius: 100,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "3px 10px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                textDecoration: "none",
              }}
            >
              <Text
                className="phone-text"
                size="16px"
                fw={300}
                lh={1.5}
                c="#114c38"
                ff="var(--font-alexandria-sans)"
                style={{ transition: "color 0.3s ease" }}
              >
                (028) 3744 9000
              </Text>
            </Box>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#114c38"
              ff="var(--font-alexandria-sans)"
            >
              (24/7)
            </Text>
          </Flex>
        </Flex>
      </Stack>
    </Box>
  );
}
