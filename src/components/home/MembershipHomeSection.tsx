"use client";

import { Box, Flex, Stack, Text, Button, Anchor } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export default function MembershipHomeSection() {
  return (
    <Box bg="#114c38" py={160} pos="relative">
      <Box
        w={1600}
        mx="auto"
        style={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Flex align="stretch">
          <Box flex={1} bg="white" px={80} py={80} pr={40}>
            <Stack gap={40} h="100%">
              <Stack gap={30}>
                <Stack gap={20}>
                  <Text
                    size="60px"
                    fw={600}
                    lh={1.2}
                    c="#114c38"
                    ff="Alexandria, sans-serif"
                  >
                    JOIN THE FMP
                    <br />
                    FAMILY TODAY
                  </Text>
                  <Text
                    size="24px"
                    fw={500}
                    lh={1.4}
                    c="#373737"
                    ff="Alexandria, sans-serif"
                  >
                    Members are covered for unlimited emergency calls and
                    ambulance dispatch services within HCMC, with no extra
                    charges for in-ambulance treatment during the subscription
                    period.
                  </Text>
                </Stack>

                <Flex gap={30}>
                  <Stack gap={20} flex={1}>
                    <Box w={60} h={60} pos="relative">
                      <Image
                        src="/svgs/membership/rapid-time.svg"
                        alt="24/7 Emergency"
                        width={60}
                        height={60}
                      />
                    </Box>
                    <Text
                      size="16px"
                      fw={300}
                      lh={1.5}
                      c="#585858"
                      ff="Alexandria, sans-serif"
                    >
                      24/7 EMERGENCY CALL SERVICE from anywhere in HCMC with
                      lifesaving support in English and Vietnamese.
                    </Text>
                  </Stack>

                  <Stack gap={20} flex={1}>
                    <Box w={73.42} h={60} pos="relative">
                      <Image
                        src="/svgs/membership/ambulance.svg"
                        alt="Ambulance"
                        width={73.42}
                        height={60}
                      />
                    </Box>
                    <Text
                      size="16px"
                      fw={300}
                      lh={1.5}
                      c="#585858"
                      ff="Alexandria, sans-serif"
                    >
                      Unlimited and free ambulance transportation and emergency
                      medical care en route within the coverage zone
                    </Text>
                  </Stack>
                </Flex>

                <Text
                  size="20px"
                  fw={300}
                  lh={1.5}
                  c="#373737"
                  ff="Alexandria, sans-serif"
                >
                  For more information on coverage plans for businesses and
                  institutions, please contact our customer service
                  representatives by
                </Text>

                <Stack gap={10}>
                  <Flex gap={10} align="center" wrap="wrap">
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#373737"
                      ff="Alexandria, sans-serif"
                      style={{ whiteSpace: "nowrap" }}
                    >
                      Hotline number:
                    </Text>
                    <Box
                      px={10}
                      py={3}
                      h={36}
                      style={{
                        border: "1px solid #114c38",
                        borderRadius: 100,
                        display: "inline-flex",
                        alignItems: "center",
                      }}
                    >
                      <Text
                        size="18px"
                        fw={300}
                        lh={1.4}
                        c="#114c38"
                        ff="Alexandria, sans-serif"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        0932 776 971
                      </Text>
                    </Box>
                    <Flex gap={10} align="center">
                      <Text
                        size="20px"
                        fw={300}
                        lh={1.5}
                        c="#373737"
                        ff="Alexandria, sans-serif"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        Monday to Friday
                      </Text>
                      <Text
                        size="20px"
                        fw={300}
                        lh={1.5}
                        c="#373737"
                        ff="Alexandria, sans-serif"
                        style={{ whiteSpace: "nowrap" }}
                      >
                        9:00 am–6:00 pm
                      </Text>
                    </Flex>
                  </Flex>

                  <Flex gap={10} align="center">
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#373737"
                      ff="Alexandria, sans-serif"
                      style={{ whiteSpace: "nowrap" }}
                    >
                      Email:
                    </Text>
                    <Anchor
                      href="mailto:emr@star9999.vn"
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="Alexandria, sans-serif"
                      style={{
                        whiteSpace: "nowrap",
                        textDecoration: "none",
                        position: "relative",
                      }}
                      className="email-link"
                    >
                      emr@star9999.vn
                    </Anchor>
                  </Flex>
                </Stack>
              </Stack>

              <Button
                h={60}
                px={30}
                bg="#f68d2b"
                c="white"
                ff="Alexandria, sans-serif"
                fw={400}
                fz={20}
                style={{
                  textTransform: "uppercase",
                  alignSelf: "flex-start",
                }}
                styles={{
                  root: {
                    "&:hover": {
                      backgroundColor: "#e6740a",
                    },
                  },
                }}
                rightSection={<IconArrowUpRight size={24} />}
                component={Link}
                href="/membership"
              >
                JOIN OUR PROGRAM
              </Button>
            </Stack>
          </Box>

          <Box flex={1} pos="relative">
            <Image
              src="/images/3a5aeee57db171a6cf603a46322bd265fef8eaa3.png"
              alt="Happy family"
              fill
              style={{
                objectFit: "cover",
              }}
              priority
            />
          </Box>
        </Flex>
      </Box>

      <style jsx global>{`
        .email-link::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: #114c38;
          transition: width 0.3s ease;
        }
        .email-link:hover::after {
          width: 100%;
        }
      `}</style>
    </Box>
  );
}
