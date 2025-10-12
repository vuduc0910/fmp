"use client";

import { Box, Text } from "@mantine/core";

export function WelcomeSection() {
  return (
    <Box bg="white" py={80} px={160} maw={1600} mx="auto">
      <Box
        style={{
          display: "flex",
          gap: 80,
          alignItems: "flex-start",
        }}
      >
        <Box style={{ flex: 1 }}>
          <Text fz={60} fw={600} lh={1.2} c="#114c38" ff="Alexandria">
            WELCOME TO FMP MEDICAL CENTERS
          </Text>
        </Box>
        <Box style={{ flex: 1, paddingTop: 16 }}>
          <Text fz={20} fw={300} lh={1.5} c="#373737" ff="Alexandria">
            Dr. Rafi Kot first came to Vietnam from Israel in 1988 to manage
            health care projects for minority tribespeople in the nation's
            remote northern areas. After years of dedication, he became the
            first foreigner to be granted a license to open a medical center in
            Vietnam under 100% foreign ownership. He then opened his first
            clinic in Hanoi in 1997.
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
