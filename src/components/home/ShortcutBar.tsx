"use client";

import { Box, Container, Divider, Flex, Text } from "@mantine/core";
import Image from "next/image";
import { useState } from "react";

interface ShortcutItem {
  id: string;
  icon: string;
  label: string;
  href?: string;
}

const shortcuts: ShortcutItem[] = [
  {
    id: "specialties",
    icon: "/svgs/home/specialties.svg",
    label: "OUR SPECIALTIES",
  },
  {
    id: "doctors",
    icon: "/svgs/home/doctors.svg",
    label: "FIND A DOCTOR",
  },
  {
    id: "appointment",
    icon: "/svgs/home/appointment.svg",
    label: "REQUEST AN APPOINTMENT",
    href: "/appointment",
  },
  {
    id: "locations",
    icon: "/svgs/home/find-location.svg",
    label: "CHOOSE LOCATION",
  },
];

export function ShortcutBar() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const handleClick = (shortcut: ShortcutItem) => {
    if (shortcut.href) {
      window.location.href = shortcut.href;
    } else {
      setActiveTab(shortcut.id);
      const element = document.getElementById(shortcut.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <Box bg="white" py={20}>
      <Container size={1600}>
        <Flex
          gap={20}
          align="center"
          justify="center"
          style={{
            borderBottom: "1px solid rgba(17, 76, 56, 0.2)",
            paddingBottom: 20,
          }}
        >
          <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5} w={175}>
            Select Service :
          </Text>

          {shortcuts.map((shortcut, index) => (
            <Flex key={shortcut.id} align="center" gap={0}>
              <Box
                component="button"
                onClick={() => handleClick(shortcut)}
                bg="transparent"
                style={{
                  border: "none",
                  cursor: "pointer",
                  transition: "opacity 0.2s",
                }}
              >
                <Flex align="center" gap={10} pr={20} h={60}>
                  <Flex
                    w={60}
                    h={60}
                    align="center"
                    justify="center"
                    style={{
                      borderRadius: 8,
                    }}
                  >
                    <Box w={40} h={40} pos="relative">
                      <Image
                        src={shortcut.icon}
                        alt={shortcut.label}
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </Box>
                  </Flex>
                  <Text
                    c="#114c38"
                    ff="Alexandria"
                    fw={300}
                    fz={16}
                    lh={1.5}
                    ta="center"
                  >
                    {shortcut.label}
                  </Text>
                </Flex>
              </Box>

              {index < shortcuts.length - 1 && (
                <Divider
                  orientation="vertical"
                  h={40}
                  color="rgba(17, 76, 56, 0.2)"
                  size={1}
                />
              )}
            </Flex>
          ))}
        </Flex>
      </Container>
    </Box>
  );
}
