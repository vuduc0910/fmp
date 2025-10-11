"use client";

import { Box, Divider, Flex, Text } from "@mantine/core";
import { useState } from "react";

const tabs = [
  { id: "overview", label: "OVERVIEW" },
  { id: "benefit", label: "BENEFIT" },
  { id: "care-units", label: "CARE UNITS" },
  { id: "coverage-zone", label: "COVERAGE ZONE" },
  { id: "medical-system", label: "MEDICAL SYSTEM" },
  { id: "pricing", label: "PRICING" },
];

export function MembershipTabs() {
  const [activeTab, setActiveTab] = useState("overview");

  const handleScroll = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box bg="#e7edeb" h={80}>
      <Flex h="100%" justify="center" align="center" px={160}>
        {tabs.map((tab, index) => (
          <Flex key={tab.id} align="center" style={{ flex: 1 }}>
            <Box
              component="button"
              onClick={() => handleScroll(tab.id)}
              w="100%"
              h={80}
              bg={"transparent"}
              style={{
                border: "none",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
            >
              <Text
                c="#373737"
                ff="Alexandria"
                fw={300}
                fz={20}
                lh={1.5}
                ta="center"
              >
                {tab.label}
              </Text>
            </Box>
            {index < tabs.length - 1 && (
              <Divider
                mt={30}
                orientation="vertical"
                h={20}
                color="#114c38"
                size={1}
              />
            )}
          </Flex>
        ))}
      </Flex>
    </Box>
  );
}
