"use client";

import { Box, Button, Container, Flex, Stack, Text } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";

export function MedicalDirectorSection() {
  return (
    <Box bg="white" py={160}>
      <Container size={1600}>
        <Stack gap={40} align="center">
          <Text c="#114c38" ff="Alexandria" fw={600} fz={60} lh={1.2}>
            MEDICAL DIRECTOR
          </Text>

          <Flex
            align="center"
            style={{
              border: "1px solid rgba(17, 76, 56, 0.2)",
              borderRight: "none",
            }}
          >
            <Flex
              direction="column"
              gap={40}
              px={60}
              style={{
                borderRight: "1px solid rgba(17, 76, 56, 0.2)",
              }}
            >
              <Stack gap={10} w={420}>
                <Stack gap={0}>
                  <Text c="#114c38" ff="Alexandria" fw={500} fz={30} lh={1.4}>
                    Dr. Rafi Kot
                  </Text>
                  <Text c="#114c38" ff="Alexandria" fw={300} fz={24} lh={1.4}>
                    CEO and Founder
                  </Text>
                </Stack>
              </Stack>

              <Stack gap={10} w="100%">
                <Box w={53} h={50} pos="relative">
                  <Image
                    src="/svgs/patient-medical.svg"
                    alt="Practice License"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>
                <Stack gap={10}>
                  <Text c="#114c38" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                    Practice License
                  </Text>
                  <Text c="#114c38" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                    000019/BYT-CCHN
                  </Text>
                </Stack>
              </Stack>

              <Box
                h={0}
                style={{
                  borderBottom: "1px solid rgba(17, 76, 56, 0.2)",
                }}
              />

              <Button
                component={Link}
                href="/doctor/rafi-kot"
                h={54}
                px={20}
                bg="#114c38"
                w={220}
                leftSection={
                  <Box w={20} h={20} pos="relative">
                    <Image
                      src="/svgs/icon-doctor-profile.svg"
                      alt=""
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </Box>
                }
                style={{
                  fontFamily: "Alexandria",
                  fontWeight: 400,
                  fontSize: 20,
                  textTransform: "capitalize",
                  borderRadius: 6,
                }}
              >
                Doctor Profile
              </Button>
            </Flex>

            <Box w={385} h={480} pos="relative">
              <Image
                src="/images/6349a5af9187e69da11d4b53a8a1a6c556ff2294.png"
                alt="Dr. Rafi Kot"
                fill
                style={{ objectFit: "cover" }}
              />
            </Box>
          </Flex>
        </Stack>
      </Container>
    </Box>
  );
}
