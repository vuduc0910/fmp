"use client";

import { Box, Button, Container, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export function AppointmentSection() {
  return (
    <Box bg="white" pb={160}>
      <Container size={1600}>
        <Flex bg="#f3f6f5" align="center">
          <Box
            pos="relative"
            style={{
              flex: 1,
              height: 308,
              overflow: "hidden",
            }}
          >
            <Box
              pos="absolute"
              style={{
                inset: 0,
                background:
                  "radial-gradient(ellipse 75.15px 21.3px at 50% 30.84%, rgba(55,55,55,0) 0%, rgba(27,27,27,0.5) 50%, rgba(14,14,14,0.75) 75%, rgba(7,7,7,0.875) 87.5%, rgba(0,0,0,1) 100%)",
                opacity: 0.2,
                zIndex: 1,
              }}
            />
            <Image
              src="/images/b5598b3ae891c47b2f7baf6f34a1e7168ada584b.png"
              alt="Make appointment"
              fill
              style={{
                objectFit: "cover",
                objectPosition: "50% 50%",
              }}
            />
          </Box>

          <Stack gap={20} px={80} py={40} w={513.33}>
            <Box w={60} h={60} pos="relative">
              <Image
                src="/svgs/appointment.svg"
                alt="Appointment"
                fill
                style={{ objectFit: "contain" }}
              />
            </Box>

            <Stack gap={10}>
              <Text c="#114c38" ff="Alexandria" fw={500} fz={24} lh={1.4}>
                APPOINTMENTS
              </Text>
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                Make your appointment here
              </Text>
            </Stack>

            <Button
              component={Link}
              href="/appointment"
              h={54}
              px={20}
              bg="#f68d2b"
              rightSection={<IconArrowUpRight size={24} />}
              style={{
                fontFamily: "Alexandria",
                fontWeight: 400,
                fontSize: 20,
                textTransform: "capitalize",
                borderRadius: 6,
              }}
            >
              Appointment
            </Button>
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}
