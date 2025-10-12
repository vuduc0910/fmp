"use client";

import { Box, Button, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  clinic: string;
  languages: string[];
  image: string;
}

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <Flex w="100%" style={{ overflow: "hidden" }}>
      <Box w={200} h={240} pos="relative" style={{ flexShrink: 0 }}>
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          style={{ objectFit: "cover" }}
        />
      </Box>

      <Stack pl={30} w="calc(100% - 200px)" justify="space-between" gap={0}>
        <Stack gap={0}>
          <Text
            size="20px"
            fw={600}
            lh={1.5}
            c="#373737"
            ff="var(--font-alexandria-sans)"
          >
            {doctor.name}
          </Text>

          <Text
            size="16px"
            fw={300}
            lh={1.5}
            c="#373737"
            ff="var(--font-alexandria-sans)"
          >
            {doctor.specialty}
          </Text>

          <Text
            size="16px"
            fw={300}
            lh={1.5}
            c="#114C38"
            ff="var(--font-alexandria-sans)"
          >
            {doctor.clinic}
          </Text>

          <Flex align="center" gap={6} mt={20}>
            <Text
              size="16px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Languages:
            </Text>
            <Flex align="center" gap={6}>
              {doctor.languages.map((lang, index) => (
                <Text
                  key={index}
                  size="14px"
                  fw={600}
                  lh={1.5}
                  c="#114c38"
                  ff="var(--font-alexandria-sans)"
                >
                  {lang}
                  {index < doctor.languages.length - 1 && ","}
                </Text>
              ))}
            </Flex>
          </Flex>
        </Stack>

        <Stack gap={0}>
          <Box
            component={Link}
            href={`/doctors/${doctor.id}`}
            mb={16}
            style={{ textDecoration: "none" }}
          >
            <Flex align="center" gap={8} style={{ cursor: "pointer" }}>
              <Image
                src="/images/our-doctor/vector-doctor.svg"
                width={20}
                height={20}
                alt="vector-doctor"
              />
              <Text
                size="16px"
                fw={500}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
                style={{
                  borderBottom: "2px solid #114C38",
                }}
              >
                Doctor Profile
              </Text>
            </Flex>
          </Box>

          <Button
            w={170}
            h={44}
            bg="#F68D2B"
            style={{ borderRadius: 4 }}
            styles={{
              root: {
                "&:hover": {
                  backgroundColor: "#E57310",
                },
              },
            }}
            rightSection={<IconArrowUpRight size={16} />}
          >
            <Text
              size="16px"
              fw={600}
              c="white"
              ff="var(--font-alexandria-sans)"
            >
              Appointment
            </Text>
          </Button>
        </Stack>
      </Stack>
    </Flex>
  );
}
