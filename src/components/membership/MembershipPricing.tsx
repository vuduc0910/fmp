"use client";

import {
  Box,
  Button,
  Checkbox,
  Flex,
  ScrollArea,
  Stack,
  Text,
} from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function MembershipPricing() {
  const [agreed, setAgreed] = useState(false);

  return (
    <Box id="pricing" bg="white" py={120} mx={"auto"} maw={1600} px={40}>
      <Stack gap={80}>
        <Flex gap={80} align="flex-start">
          <Stack gap={40} style={{ flex: 1 }}>
            <Stack gap={20}>
              <Text c="#373737" ff="Alexandria" fw={600} fz={60} lh={1.2}>
                PRICING
              </Text>
              <Text c="#373737" ff="Alexandria" fw={500} fz={30} lh={1.4}>
                Members are covered for unlimited emergency calls and ambulance
                dispatch services within HCMC, with no extra charges for
                in-ambulance treatment during the subscription period.
              </Text>
            </Stack>

            <Flex gap={40}>
              <Stack gap={20} style={{ flex: 1 }}>
                <Box w={60} h={60} pos="relative">
                  <Image
                    src="/svgs/benifits/svg2916.svg"
                    alt="Rapid Time"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>
                <Text c="#585858" ff="Alexandria" fw={300} fz={16} lh={1.5}>
                  Emergency call service is available 24/7 from anywhere in HCMC
                  with life-saving support available in English and Vietnamese.
                </Text>
              </Stack>

              <Stack gap={20} style={{ flex: 1 }}>
                <Box w={73.42} h={60} pos="relative">
                  <Image
                    src="/svgs/ambulance.svg"
                    alt="Ambulance"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </Box>
                <Text c="#585858" ff="Alexandria" fw={300} fz={16} lh={1.5}>
                  Unlimited, free ambulance transportation and emergency medical
                  care en route within the HCMC coverage zone (subject to terms
                  and conditions)
                </Text>
              </Stack>
            </Flex>

            <Stack gap={20}>
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                For more information on coverage plans for businesses and
                institutions, please contact our customer service
                representatives by:
              </Text>

              <Stack gap={10}>
                <Flex gap={10} align="center">
                  <Text c="#373737" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                    Hotline Number:
                  </Text>
                  <Box
                    px={10}
                    py={3}
                    component={Link}
                    href="tel:0932776971"
                    style={{ border: "1px solid #114c38", borderRadius: 100 }}
                  >
                    <Text c="#114c38" ff="Alexandria" fw={300} fz={16} lh={1.5}>
                      0932 776 971
                    </Text>
                  </Box>
                  <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                    Monday to Friday
                  </Text>
                  <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                    9:00 am–6:00 pm
                  </Text>
                </Flex>

                <Flex
                  gap={10}
                  align="center"
                  component="a"
                  href="mailto:emr@star9999.vn"
                >
                  <Text c="#373737" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                    Email:
                  </Text>
                  <Text
                    c="#114c38"
                    ff="Alexandria"
                    fw={300}
                    fz={20}
                    lh={1.5}
                    td="underline"
                    style={{ cursor: "pointer" }}
                  >
                    emr@star9999.vn
                  </Text>
                </Flex>
              </Stack>
            </Stack>
          </Stack>

          <Box w={720} h={647} pos="relative" style={{ flexShrink: 0 }}>
            <Box
              pos="relative"
              w="100%"
              h="100%"
              style={{ borderRadius: 20, overflow: "hidden" }}
            >
              <Image
                src="/images/3a5aeee57db171a6cf603a46322bd265fef8eaa3.jpg"
                alt="Family"
                fill
                style={{ objectFit: "cover" }}
              />
              <Box
                pos="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)",
                }}
              />

              <Box pos="absolute" bottom={0} left={0} right={0} py={40} px={80}>
                <Stack gap={0} align="center">
                  <Text
                    c="white"
                    ff="Alexandria"
                    fw={500}
                    fz={24}
                    lh={1.4}
                    ta="center"
                  >
                    FMP MEMBERSHIP
                  </Text>
                  <Text
                    c="white"
                    ff="Alexandria"
                    fw={600}
                    fz={60}
                    lh={1.2}
                    ta="center"
                  >
                    1,200,000{" "}
                    <Text component="span" fw={500} fz={40} lh={1.3}>
                      VND
                    </Text>
                  </Text>
                  <Text
                    c="white"
                    ff="Alexandria"
                    fw={300}
                    fz={20}
                    lh={1.5}
                    ta="center"
                  >
                    per person / year
                  </Text>
                </Stack>
              </Box>
            </Box>
          </Box>
        </Flex>

        <Stack gap={40}>
          <ScrollArea
            h={340}
            style={{ border: "1px solid #585858" }}
            styles={{
              scrollbar: {
                backgroundColor: "#f2f2f2",
                width: 8,
                borderRadius: 10,
                "&[data-orientation='vertical'] .mantine-ScrollArea-thumb": {
                  backgroundColor: "#dedede",
                  borderRadius: 10,
                },
              },
            }}
          >
            <Box p={40} pr={60}>
              <Stack gap={20}>
                <Text c="#373737" ff="Alexandria" fw={500} fz={24} lh={1.4}>
                  Terms of Service: Emergency Ambulance Service
                </Text>
                <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                  These Terms of Service govern your use of the Emergency
                  Ambulance Service provided by Family Medical Practice. By
                  using our Emergency Ambulance Service, you agree to comply
                  with these terms and conditions.
                </Text>
                <Text c="#373737" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                  1. Emergency Ambulance Service
                </Text>
                <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                  Our Emergency Ambulance Service is designed to provide timely
                  medical assistance and transportation to individuals
                  experiencing medical emergencies. This service is available
                  24/7 and is staffed by trained medical professionals.
                </Text>
                <Text c="#373737" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                  2. Eligibility
                </Text>
                <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                  Our Emergency Ambulance Service is available to individuals
                  who require emergency medical assistance within the coverage
                  area of Family Medical Practice. You must provide accurate and
                  complete information when requesting our services.
                </Text>
              </Stack>
            </Box>
          </ScrollArea>

          <Flex justify="space-between" align="center">
            <Flex gap={20} align="center">
              <Checkbox
                checked={agreed}
                onChange={(e) => setAgreed(e.currentTarget.checked)}
                size="lg"
                color="#114c38"
              />
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                I have read and agreed with the{" "}
                <Text
                  component="span"
                  fw={400}
                  fz={22}
                  lh={1.4}
                  td="underline"
                  style={{ cursor: "pointer" }}
                >
                  Terms and Conditions
                </Text>
              </Text>
            </Flex>

            <Button
              c="white"
              bg="#f68d2b"
              h={54}
              px={20}
              fz={20}
              fw={400}
              style={{ borderRadius: 6, textTransform: "uppercase" }}
              rightSection={<IconArrowUpRight size={24} />}
              disabled={!agreed}
            >
              JOIN OUR PROGRAM
            </Button>
          </Flex>
        </Stack>
      </Stack>
    </Box>
  );
}
