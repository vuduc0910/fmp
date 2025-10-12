"use client";

import {
  Box,
  Button,
  Container,
  Flex,
  Stack,
  Text,
  TextInput,
  Select,
  SimpleGrid,
} from "@mantine/core";
import {
  IconSearch,
  IconArrowUpRight,
  IconChevronDown,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  location: string;
  languages: string;
  image: string;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Agnes R.Viay",
    specialty: "Pediatrics",
    location: "District 7 Medical Center",
    languages: "EN, TL",
    image: "/images/03b596b14cd817c17eca1e7b4a210c9d93d9e001.png",
  },
  {
    id: 2,
    name: "Dr. Alfredo Pugal Jr.",
    specialty: "General Practice",
    location: "Clinic No.1",
    languages: "EN, TL",
    image: "/images/4022661c7cae52b1c259c47449ee06181b1c7233.png",
  },
  {
    id: 3,
    name: "Dr. Allan Paras",
    specialty: "Emergency Medicine",
    location: "Clinic No.1",
    languages: "EN, TL",
    image: "/images/3f7bc762b9a83fd4449085950b3fad17396a77c4.png",
  },
  {
    id: 4,
    name: "Dr. Anna Donovan",
    specialty: "General Practice",
    location: "Clinic No.3",
    languages: "EN, TL",
    image: "/images/e2f4fd6bc37647f3d647827649b0300db04d4455.png",
  },
  {
    id: 5,
    name: "Dr. Ekaterina Naumova",
    specialty: "Pediatrics",
    location: "Clinic No.1",
    languages: "EN",
    image: "/images/c51d527af3a967e223cc587f5dfb441e2ee04bfb.png",
  },
  {
    id: 6,
    name: "Dr. Jane Shadwell-Li",
    specialty: "Internal Medicine",
    location: "Clinic No.1",
    languages: "EN, ZH",
    image: "/images/b001f9aff8c86aa7631b1724d2bcace3956eaad5.png",
  },
];

export function DoctorsSection() {
  const [searchText, setSearchText] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(
    null
  );

  return (
    <Box bg="white" py={80}>
      <Container size={1600}>
        <Stack gap={40} align="center">
          <Text c="#114c38" ff="Alexandria" fw={600} fz={60} lh={1.2}>
            DOCTORS
          </Text>

          <Stack gap={50} w="100%">
            <Flex gap={20} align="flex-start" w="100%">
              <Flex gap={20} style={{ flex: 1 }}>
                <TextInput
                  placeholder="Condition, treatment, or doctor"
                  leftSection={<IconSearch size={20} />}
                  styles={{
                    input: {
                      height: 54,
                      fontFamily: "Alexandria",
                      fontWeight: 300,
                      fontSize: 20,
                      lineHeight: 1.5,
                      border: "1px solid #585858",
                      borderRadius: 0,
                      "&::placeholder": {
                        opacity: 0.4,
                      },
                    },
                  }}
                  style={{ flex: 1 }}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <Button
                  h={54}
                  px={36}
                  bg="#114c38"
                  style={{
                    fontFamily: "Alexandria",
                    fontWeight: 400,
                    fontSize: 20,
                    textTransform: "capitalize",
                    borderRadius: 6,
                  }}
                >
                  SEARCH
                </Button>
              </Flex>

              <Select
                placeholder="Specialty"
                data={[
                  "Pediatrics",
                  "General Practice",
                  "Emergency Medicine",
                  "Internal Medicine",
                ]}
                rightSection={<IconChevronDown size={16} />}
                styles={{
                  input: {
                    height: 54,
                    fontFamily: "Alexandria",
                    fontWeight: 300,
                    fontSize: 20,
                    lineHeight: 1.5,
                    border: "1px solid #585858",
                    borderRadius: 0,
                  },
                  option: {
                    color: "black",
                  },
                }}
                value={selectedSpecialty}
                onChange={setSelectedSpecialty}
                w={280}
              />
            </Flex>

            <Box pos="relative">
              <SimpleGrid cols={3} spacing={30}>
                {doctors.map((doctor) => (
                  <Flex key={doctor.id} gap={30} align="flex-start">
                    <Box
                      w={200}
                      h={240}
                      pos="relative"
                      style={{
                        overflow: "hidden",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src={doctor.image}
                        alt={doctor.name}
                        fill
                        style={{
                          objectFit: "cover",
                        }}
                      />
                    </Box>

                    <Stack
                      gap={20}
                      justify="space-between"
                      style={{ flex: 1 }}
                      h={240}
                    >
                      <Stack gap={20}>
                        <Stack gap={0}>
                          <Text
                            c="#373737"
                            ff="Alexandria"
                            fw={600}
                            fz={20}
                            lh={1.5}
                          >
                            {doctor.name}
                          </Text>
                          <Text
                            c="#373737"
                            ff="Alexandria"
                            fw={300}
                            fz={16}
                            lh={1.5}
                          >
                            {doctor.specialty}
                          </Text>
                          <Box
                            component={Link}
                            href={`/location/${doctor.id}`}
                            style={{ textDecoration: "none" }}
                          >
                            <Text
                              c="#114c38"
                              ff="Alexandria"
                              fw={300}
                              fz={16}
                              lh={1.5}
                              style={{
                                borderBottom: "1px solid transparent",
                                transition: "border-color 0.3s ease",
                                display: "inline-block",
                              }}
                            >
                              {doctor.location}
                            </Text>
                          </Box>
                        </Stack>

                        <Flex gap={5} align="center">
                          <Text
                            c="#373737"
                            ff="Alexandria"
                            fw={300}
                            fz={16}
                            lh={1.5}
                          >
                            Languages:
                          </Text>
                          <Flex
                            w={24}
                            h={24}
                            bg="rgba(17, 76, 56, 0.1)"
                            align="center"
                            justify="center"
                            style={{ borderRadius: 200 }}
                          >
                            <Text c="#114c38" ff="Alexandria" fw={500} fz={16}>
                              i
                            </Text>
                          </Flex>
                          <Text
                            c="#373737"
                            ff="Alexandria"
                            fw={300}
                            fz={16}
                            lh={1.5}
                          >
                            {doctor.languages}
                          </Text>
                        </Flex>
                      </Stack>

                      <Stack gap={10}>
                        <Box
                          component={Link}
                          href={`/doctors/${doctor.id}`}
                          style={{ textDecoration: "none" }}
                        >
                          <Text
                            c="#114c38"
                            ff="Alexandria"
                            fw={500}
                            fz={16}
                            lh={1.5}
                            style={{
                              borderBottom: "1px solid #114c38",
                              display: "inline-block",
                            }}
                          >
                            Doctor Profile
                          </Text>
                        </Box>

                        <Button
                          h={44}
                          px={16}
                          bg="#f68d2b"
                          rightSection={<IconArrowUpRight size={24} />}
                          style={{
                            fontFamily: "Alexandria",
                            fontWeight: 500,
                            fontSize: 16,
                            borderRadius: 6,
                          }}
                          fullWidth
                        >
                          Appointment
                        </Button>
                      </Stack>
                    </Stack>
                  </Flex>
                ))}
              </SimpleGrid>
            </Box>

            <Flex justify="center">
              <Button
                h={54}
                px={20}
                component={Link}
                href="/doctors"
                variant="outline"
                style={{
                  border: "1px solid #f68d2b",
                  color: "#f68d2b",
                  fontFamily: "Alexandria",
                  fontWeight: 400,
                  fontSize: 20,
                  textTransform: "capitalize",
                  borderRadius: 6,
                  backgroundColor: "transparent",
                }}
                rightSection={<IconArrowUpRight size={24} color="#f68d2b" />}
              >
                VIEW ALL
              </Button>
            </Flex>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
