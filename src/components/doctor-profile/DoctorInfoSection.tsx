"use client";

import { Box, Button, Flex, Grid, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import type { DoctorData } from "./DoctorProfilePage";

interface DoctorInfoSectionProps {
  doctorData: DoctorData;
}

export function DoctorInfoSection({ doctorData }: DoctorInfoSectionProps) {
  return (
    <Flex gap={60} maw={1600} mx="auto">
      <Stack gap={0} style={{ flex: 1 }}>
        <Text
          size="40px"
          fw={700}
          lh={1.2}
          c="#114C38"
          ff="var(--font-alexandria-sans)"
          mb={8}
        >
          {doctorData.name}
        </Text>
        <Text
          size="20px"
          fw={400}
          lh={1.5}
          c="#114C38"
          ff="var(--font-alexandria-sans)"
          mb={32}
        >
          {doctorData.title}
        </Text>

        <Grid gutter={0} style={{ border: "1px solid rgba(17, 76, 56, 0.2)" }}>
          <Grid.Col
            span={4}
            style={{ borderRight: "1px solid rgba(17, 76, 56, 0.2)" }}
          >
            <Stack gap={10} p={30}>
              <Box
                w={48}
                h={48}
                bg="white"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 8,
                }}
              >
                <Image
                  src="/images/doctor-profile/specialty.svg"
                  alt="Specialty"
                  width={24}
                  height={24}
                />
              </Box>
              <Text
                size="20px"
                fw={600}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                Specialty
              </Text>
              <Text
                size="16px"
                fw={400}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                {doctorData.specialty}
              </Text>
            </Stack>
          </Grid.Col>

          <Grid.Col span={4}>
            <Stack gap={10} p={30}>
              <Box
                w={48}
                h={48}
                bg="white"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 8,
                }}
              >
                <Image
                  src="/images/doctor-profile/practice-license.svg"
                  alt="Practice License"
                  width={24}
                  height={24}
                />
              </Box>
              <Text
                size="20px"
                fw={600}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                Practice License
              </Text>
              <Text
                size="16px"
                fw={400}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                {doctorData.practiceNumber}
              </Text>
            </Stack>
          </Grid.Col>

          <Grid.Col
            span={4}
            style={{ borderLeft: "1px solid rgba(17, 76, 56, 0.2)" }}
          >
            <Stack gap={10} p={30}>
              <Box
                w={48}
                h={48}
                bg="white"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 8,
                }}
              >
                <Image
                  src="/images/doctor-profile/work-location.svg"
                  alt="Work Location"
                  width={24}
                  height={24}
                />
              </Box>
              <Text
                size="20px"
                fw={600}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                Work Location
              </Text>
              <Text
                size="16px"
                fw={400}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                {doctorData.workLocation}
              </Text>
            </Stack>
          </Grid.Col>
        </Grid>

        <Stack
          gap={10}
          p={30}
          style={{
            borderLeft: "1px solid rgba(17, 76, 56, 0.2)",
            borderRight: "1px solid rgba(17, 76, 56, 0.2)",
            borderBottom: "1px solid rgba(17, 76, 56, 0.2)",
          }}
        >
          <Flex align="center" gap={12} mb={16}>
            <Flex align="center" gap={12} w={320}>
              <Box
                w={32}
                h={32}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src="/images/doctor-profile/nationality.svg"
                  alt="Nationality"
                  width={20}
                  height={20}
                />
              </Box>
              <Text
                size="20px"
                fw={600}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                Nationality
              </Text>
            </Flex>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#114C38"
              ff="var(--font-alexandria-sans)"
            >
              {doctorData.nationality}
            </Text>
          </Flex>

          <Flex align="center" gap={12}>
            <Flex align="center" gap={12} w={320}>
              <Box
                w={32}
                h={32}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src="/images/doctor-profile/languages.svg"
                  alt="Languages"
                  width={20}
                  height={20}
                />
              </Box>
              <Text
                size="20px"
                fw={600}
                lh={1.5}
                c="#114C38"
                ff="var(--font-alexandria-sans)"
              >
                Languages
              </Text>
            </Flex>
            <Flex wrap="wrap" gap={8}>
              {doctorData.languages.map((lang, index) => (
                <Text
                  key={index}
                  size="20px"
                  fw={300}
                  lh={1.5}
                  c="#114C38"
                  ff="var(--font-alexandria-sans)"
                >
                  {lang}
                  {index < doctorData.languages.length - 1 && ","}
                </Text>
              ))}
            </Flex>
          </Flex>
        </Stack>
      </Stack>

      <Stack gap={0} w={460} align="center" justify="center">
        <Box pos="relative" w={460} h={460}>
          <Image
            src={doctorData.image}
            alt={doctorData.name}
            fill
            style={{ objectFit: "cover", borderRadius: 8 }}
          />
        </Box>

        <Box p={30}>
          <Button
            component={Link}
            href="/contact-us"
            h={56}
            px={32}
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
              Make An Appointment
            </Text>
          </Button>
        </Box>
      </Stack>
    </Flex>
  );
}
