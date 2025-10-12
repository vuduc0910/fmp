"use client";

import { Box, Button, Flex, Stack, Text, Select } from "@mantine/core";
import {
  IconArrowLeft,
  IconArrowUpRight,
  IconChevronDown,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface AppointmentData {
  date: string;
  time: string;
  location: string;
  specialty: string;
  symptoms: string;
  patient: {
    name: string;
    dob: string;
    gender: string;
    nationality: string;
    email: string;
    telephone: string;
    landline: string;
    needInterpreter: boolean;
    interpreterLanguage: string | null;
  };
}

export function AppointmentSummaryPage() {
  const appointmentData: AppointmentData = {
    date: "9 May 2024",
    time: "10:00 am",
    location: "Clinic No.3",
    specialty: "Pediatrics",
    symptoms: "Fever, runny nose and cough",
    patient: {
      name: "Abigail Tracey",
      dob: "19 Jan 2014",
      gender: "Female",
      nationality: "German",
      email: "abigail.tracey@gmail.com",
      telephone: "+84 123456789",
      landline: "-",
      needInterpreter: true,
      interpreterLanguage: "German",
    },
  };

  const [interpreterLanguage, setInterpreterLanguage] = useState<string | null>(
    appointmentData.patient.interpreterLanguage
  );

  const languageOptions = [
    { value: "english", label: "English" },
    { value: "vietnamese", label: "Vietnamese" },
    { value: "german", label: "German" },
    { value: "french", label: "French" },
  ];

  return (
    <Box w="100%" bg={"white"} pos="relative">
      <Box w="100%" h={100} bg="#114c38" />
      <style jsx>{`
        .phone-button:hover {
          background-color: #114c38;
          transform: scale(1.05);
        }
        .phone-button:hover .phone-text {
          color: white;
        }
        .back-to-edit {
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .back-to-edit:hover {
          transform: translateX(-4px);
        }
        .back-to-edit:hover .arrow-back {
          transform: scaleY(-1) translateX(-4px);
        }
        .back-to-edit:hover .back-text {
          color: #114c38;
        }
        .back-to-edit:active {
          transform: translateX(-2px);
        }
      `}</style>

      <Stack gap={40} w={1600} mx="auto" pt={40} pb={120}>
        <Flex
          gap={20}
          align="center"
          component={Link}
          href="/patient-services/appointments"
          className="back-to-edit"
        >
          <Box
            className="arrow-back"
            style={{
              transform: "scaleY(-1)",
              transition: "transform 0.3s ease",
            }}
          >
            <IconArrowLeft size={16} color="#373737" />
          </Box>
          <Box>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
              style={{
                transition: "color 0.3s ease",
              }}
              className="back-text"
            >
              Back to edit
            </Text>
          </Box>
        </Flex>

        <Text
          size="40px"
          fw={500}
          lh={1.3}
          c="#114c38"
          ff="var(--font-alexandria-sans)"
        >
          Summary
        </Text>

        <Box style={{ border: "1px solid #114c38" }}>
          <Flex
            bg="#114c38"
            h={120}
            align="center"
            justify="space-between"
            pr={60}
          >
            <Box w={212.8} h={120} pos="relative">
              <Image
                src="/svgs/form.svg"
                alt="FMP Medical Centers"
                fill
                style={{ objectFit: "contain" }}
              />
            </Box>
            <Text
              size="40px"
              fw={500}
              lh={1.3}
              c="white"
              ff="var(--font-alexandria-sans)"
              ta="right"
            >
              APPOINTMENT
            </Text>
          </Flex>

          <Flex>
            <Box style={{ flex: 1, backgroundColor: "#f3f6f5" }}>
              <Flex style={{ borderBottom: "1px solid #114c38" }}>
                <Box
                  p={20}
                  style={{ flex: 1, borderRight: "1px solid #114c38" }}
                >
                  <Stack gap={10}>
                    <Box w={50} h={50} pos="relative">
                      <Image
                        src="/svgs/appointment/date-available.svg"
                        alt="Date"
                        width={50}
                        height={50}
                      />
                    </Box>
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      Date
                    </Text>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      {appointmentData.date}
                    </Text>
                  </Stack>
                </Box>

                <Box
                  p={20}
                  style={{ flex: 1, borderRight: "1px solid #114c38" }}
                >
                  <Stack gap={10}>
                    <Box w={50} h={50} pos="relative">
                      <Image
                        src="/svgs/appointment/time-available.svg"
                        alt="Time"
                        width={50}
                        height={50}
                      />
                    </Box>
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      Time
                    </Text>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      {appointmentData.time}
                    </Text>
                  </Stack>
                </Box>

                <Box p={20} style={{ flex: 1 }}>
                  <Stack gap={10}>
                    <Box w={50} h={50} pos="relative">
                      <Image
                        src="/svgs/appointment/location-s.svg"
                        alt="Location"
                        width={50}
                        height={50}
                      />
                    </Box>
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      Location
                    </Text>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      {appointmentData.location}
                    </Text>
                  </Stack>
                </Box>
              </Flex>

              <Flex style={{ borderBottom: "1px solid #114c38" }}>
                <Box
                  px={40}
                  py={30}
                  w={266.67}
                  style={{ borderRight: "1px solid #114c38" }}
                >
                  <Stack gap={10}>
                    <Box w={50} h={50} pos="relative">
                      <Image
                        src="/svgs/appointment/specialty.svg"
                        alt="Specialty"
                        width={50}
                        height={50}
                      />
                    </Box>
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      Specialty
                    </Text>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      {appointmentData.specialty}
                    </Text>
                  </Stack>
                </Box>

                <Box px={40} py={30} style={{ flex: 1 }}>
                  <Stack gap={10}>
                    <Box w={50} h={50} pos="relative">
                      <Image
                        src="/svgs/appointment/symptom.svg"
                        alt="Symptoms"
                        width={50}
                        height={50}
                      />
                    </Box>
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      Medical concern / symptoms
                    </Text>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      {appointmentData.symptoms}
                    </Text>
                  </Stack>
                </Box>
              </Flex>

              <Box p={40}>
                <Stack gap={10}>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#114c38"
                    ff="var(--font-alexandria-sans)"
                  >
                    For same-day visit or emergency situation, please call
                  </Text>
                  <Flex gap={10} align="center">
                    <Text
                      size="20px"
                      fw={600}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      Emergency:
                    </Text>
                    <Box
                      component={Link}
                      href="tel:*9999"
                      className="phone-button"
                      style={{
                        border: "1px solid #114c38",
                        borderRadius: 100,
                        height: 36,
                        display: "flex",
                        alignItems: "center",
                        padding: "3px 10px",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        textDecoration: "none",
                      }}
                    >
                      <Flex align="center" gap={3}>
                        <Text
                          className="phone-text"
                          size="30px"
                          fw={500}
                          lh={1.4}
                          c="#114c38"
                          ff="var(--font-alexandria-sans)"
                          style={{
                            height: 29,
                            width: 11,
                            transition: "color 0.3s ease",
                          }}
                        >
                          *
                        </Text>
                        <Text
                          className="phone-text"
                          size="16px"
                          fw={300}
                          lh={1.5}
                          c="#114c38"
                          ff="var(--font-alexandria-sans)"
                          style={{ transition: "color 0.3s ease" }}
                        >
                          9999
                        </Text>
                      </Flex>
                    </Box>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      or
                    </Text>
                    <Box
                      component={Link}
                      href="tel:+842837449000"
                      className="phone-button"
                      style={{
                        border: "1px solid #114c38",
                        borderRadius: 100,
                        height: 36,
                        display: "flex",
                        alignItems: "center",
                        padding: "3px 10px",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        textDecoration: "none",
                      }}
                    >
                      <Text
                        className="phone-text"
                        size="16px"
                        fw={300}
                        lh={1.5}
                        c="#114c38"
                        ff="var(--font-alexandria-sans)"
                        style={{ transition: "color 0.3s ease" }}
                      >
                        (028) 3744 9000
                      </Text>
                    </Box>
                    <Text
                      size="20px"
                      fw={300}
                      lh={1.5}
                      c="#114c38"
                      ff="var(--font-alexandria-sans)"
                    >
                      (24/7)
                    </Text>
                  </Flex>
                </Stack>
              </Box>
            </Box>

            <Box w={1} style={{ backgroundColor: "#114c38" }} />

            <Box px={60} pb={40} style={{ flex: "0 0 auto", width: "auto" }}>
              <Box
                py={30}
                pb={20}
                style={{ borderBottom: "1px solid #114c38" }}
              >
                <Text
                  size="24px"
                  fw={500}
                  lh={1.4}
                  c="#114c38"
                  ff="var(--font-alexandria-sans)"
                >
                  Patient Information
                </Text>
              </Box>

              <Stack gap={0}>
                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Name
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.name}
                  </Text>
                </Flex>

                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Date of birth
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.dob}
                  </Text>
                </Flex>

                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Gender
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.gender}
                  </Text>
                </Flex>

                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Nationality
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.nationality}
                  </Text>
                </Flex>

                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Email
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.email}
                  </Text>
                </Flex>

                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Telephone
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.telephone}
                  </Text>
                </Flex>

                <Flex h={60} align="center" gap={8}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Landline No
                  </Text>
                  <Text
                    size="20px"
                    fw={300}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                  >
                    {appointmentData.patient.landline}
                  </Text>
                </Flex>

                <Flex align="center" gap={8} py={10}>
                  <Text
                    size="20px"
                    fw={600}
                    lh={1.5}
                    c="#373737"
                    ff="var(--font-alexandria-sans)"
                    w={240}
                  >
                    Need an interpreter
                  </Text>
                  <Select
                    value={interpreterLanguage}
                    onChange={setInterpreterLanguage}
                    data={languageOptions}
                    rightSection={<IconChevronDown size={14} color="#114c38" />}
                    styles={{
                      input: {
                        height: 54,
                        border: "1px solid #585858",
                        fontSize: 20,
                        fontFamily: "var(--font-alexandria-sans)",
                        fontWeight: 300,
                        color: "#373737",
                        padding: "0 20px",
                      },
                      option: {
                        color: "#000000",
                      },
                    }}
                    w={328}
                  />
                </Flex>
              </Stack>
            </Box>
          </Flex>
        </Box>

        <Flex justify="center">
          <Button
            component={Link}
            href="/patient-services/thankyou"
            w={160}
            h={60}
            bg="#114c38"
            style={{
              borderRadius: 6,
              border: "1px solid #010f1e",
              transition: "all 0.3s ease",
            }}
            styles={{
              root: {
                "&:hover": {
                  backgroundColor: "#0d3a2a",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(17, 76, 56, 0.3)",
                },
                "&:hover .arrow-icon": {
                  transform: "translate(4px, -4px)",
                },
                "&:active": {
                  transform: "translateY(0)",
                  boxShadow: "0 2px 6px rgba(17, 76, 56, 0.2)",
                },
              },
            }}
            rightSection={
              <Box
                className="arrow-icon"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "transform 0.3s ease",
                }}
              >
                <IconArrowUpRight size={24} />
              </Box>
            }
          >
            <Text
              size="20px"
              fw={400}
              lh={1.5}
              c="white"
              ff="var(--font-alexandria-sans)"
              tt="capitalize"
            >
              Submit
            </Text>
          </Button>
        </Flex>
      </Stack>
    </Box>
  );
}
