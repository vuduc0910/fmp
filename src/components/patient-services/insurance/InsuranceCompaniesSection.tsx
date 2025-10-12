"use client";

import { Box, SimpleGrid, Stack, Text } from "@mantine/core";

const insuranceCompanies = Array(15).fill("COMPANY");

export function InsuranceCompaniesSection() {
  return (
    <Box bg="#f2f2f2" py={120}>
      <Stack gap={40} align="center">
        <Text
          size="60px"
          fw={600}
          lh={1.2}
          c="#114c38"
          ff="var(--font-alexandria-sans)"
          ta="center"
        >
          INSURANCE COMPANIES ALLOWED
        </Text>

        <Box w={1200} pos="relative">
          <SimpleGrid cols={5} spacing={30}>
            {insuranceCompanies.map((company, index) => (
              <Box
                key={index}
                h={128}
                bg="#d9d9d9"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  size="20px"
                  fw={300}
                  lh={1.5}
                  c="#373737"
                  ff="var(--font-alexandria-sans)"
                  ta="center"
                >
                  {company}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Box>
      </Stack>
    </Box>
  );
}
