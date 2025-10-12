"use client";

import { Box, Button, SimpleGrid, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

const otherServices = [
  {
    icon: "/svgs/patient_support/appointment.svg",
    title: "APPOINTMENTS",
    description: "Make your next appointment here",
    link: "/patient-services/appointments",
  },
  {
    icon: "/svgs/patient_support/insurance.svg",
    title: "INSURANCE DIRECT BILLING",
    description: "See our list of insurance partners",
    link: "/patient-services/insurance",
  },
  {
    icon: "/svgs/patient_support/help.svg",
    title: "GENERAL HELP",
    description: "Get help  our assistants",
    link: "#",
  },
];

export function OtherServicesSection() {
  return (
    <Box px={160} py={120}>
      <Stack gap={40}>
        <Text
          size="40px"
          fw={500}
          lh={1.3}
          c="#114c38"
          ff="var(--font-alexandria-sans)"
        >
          OTHER SERVICES
        </Text>

        <SimpleGrid cols={3} spacing={40}>
          {otherServices.map((service, index) => (
            <Box
              key={index}
              p={40}
              style={{
                border: "1px solid #114c38",
                display: "flex",
                flexDirection: "column",
                minHeight: 328,
              }}
            >
              <Box w={60} h={60} pos="relative" mb={40}>
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={60}
                  height={60}
                />
              </Box>

              <Stack
                gap={20}
                style={{ flex: 1, justifyContent: "space-between" }}
              >
                <Stack gap={10}>
                  <Text
                    size="24px"
                    fw={500}
                    lh={1.4}
                    c="#114c38"
                    ff="var(--font-alexandria-sans)"
                  >
                    {service.title}
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {service.description}
                  </Text>
                </Stack>

                <Button
                  component={Link}
                  href={service.link}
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
                    Book Now
                  </Text>
                </Button>
              </Stack>
            </Box>
          ))}
        </SimpleGrid>
      </Stack>
    </Box>
  );
}
