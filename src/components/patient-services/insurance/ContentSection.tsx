import { Box, Flex, Stack, Text } from "@mantine/core";

export function ContentSection() {
  return (
    <Box px={160} pb={120} bg="white">
      <Stack gap={80}>
        <Flex gap={80}>
          <Box style={{ flex: 1 }}>
            <Text
              size="40px"
              fw={500}
              lh={1.3}
              c="#114c38"
              ff="var(--font-alexandria-sans)"
            >
              At Family Medical Practice,
              <br />
              our utmost priority is to take care of our patients' health and
              wellbeing
            </Text>
          </Box>

          <Stack style={{ flex: 1 }} gap={40}>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              We pride ourselves in providing world-class medical care and
              services, including cashless direct billing through our extensive
              global network of partners. We also offer support and assistance
              in pay & claim processes and paperwork to patients when needed for
              a worry-free experience.
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Whether you plan to live, work or travel in Vietnam, it's vital to
              have a reliable health insurance plan that covers inpatient and/or
              outpatient services including emergency evacuation and
              repatriation to give you peace of mind during your stay.
            </Text>
          </Stack>
        </Flex>

        <Text
          size="20px"
          fw={300}
          lh={1.5}
          c="#373737"
          ff="var(--font-alexandria-sans)"
        >
          Access to appropriate medical and emergency facilities can be
          challenging in this country. When the needs of injured or ill patients
          exceed what local clinics and hospitals can provide, an urgent medical
          evacuation by air to the nearest appropriate medical facility in
          Thailand or Singapore or to the patient's home country becomes the key
          to preserving function and saving lives.
          <br />
          <br />
          Family Medical Practice has extensive experience in facilitating
          convenient and hassle-free arrangements with international and local
          insurers.
        </Text>
      </Stack>
    </Box>
  );
}
