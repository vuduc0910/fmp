"use client";

import { Box, Button, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";

export function ThankYouPage() {
  return (
    <Box w="100%" bg="white" pos="relative">
      <Box w="100%" h={100} bg="#114c38" />
      <Header />

      <Box bg="#f2f2f2" py={80} px={160}>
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
      </Box>
      <Stack gap={40} align="center" py={120}>
        <Text
          size="40px"
          fw={500}
          lh={1.3}
          c="#373737"
          ff="var(--font-alexandria-sans)"
          ta="center"
          w={540}
        >
          Thank you!
        </Text>

        <Text
          size="20px"
          fw={300}
          lh={1.5}
          c="#373737"
          ff="var(--font-alexandria-sans)"
          ta="center"
          w={960}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
          vulputate libero et velit interdum, ac aliquet odio mattis. Class
          aptent taciti sociosqu ad litora torquent per conubia nostra.
        </Text>

        {/* Return Home Button */}
        <Button
          component={Link}
          href="/"
          h={54}
          px={20}
          bg="#114c38"
          style={{
            borderRadius: 6,
            transition: "all 0.3s ease",
          }}
          styles={{
            root: {
              "&:hover": {
                backgroundColor: "#0d3a2a",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 12px rgba(17, 76, 56, 0.3)",
              },
              "&:hover .arrow-icon": {
                transform: "translate(4px, -4px)",
              },
              "&:active": {
                transform: "translateY(0)",
                boxShadow: "0 2px 6px rgba(17, 76, 56, 0.2)",
              },
            },
          }}
          rightSection={
            <Box
              className="arrow-icon"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.3s ease",
              }}
            >
              <IconArrowUpRight size={24} />
            </Box>
          }
        >
          <Text
            size="20px"
            fw={400}
            lh={1.5}
            c="white"
            ff="var(--font-alexandria-sans)"
            tt="capitalize"
          >
            Return Home
          </Text>
        </Button>
      </Stack>

      <Footer />
    </Box>
  );
}
