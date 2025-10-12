"use client";

import { Box, Flex, Select, Stack, Text, Textarea } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";

export function LocationDoctorSection() {
  const [location, setLocation] = useState<string | null>(null);
  const [specialty, setSpecialty] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState("");

  const locations = [
    { value: "district-1", label: "District 1 Medical Center" },
    { value: "district-2", label: "District 2 Medical Center" },
    { value: "district-7", label: "District 7 Medical Center" },
  ];

  const specialties = [
    { value: "cardiology", label: "Cardiology" },
    { value: "dermatology", label: "Dermatology" },
    { value: "general", label: "General Practice" },
  ];

  return (
    <Stack gap={20} w="100%">
      <Flex gap={20} w="100%">
        <Select
          placeholder="Location *"
          data={locations}
          value={location}
          onChange={setLocation}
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
          w="50%"
        />
        <Select
          placeholder="Specialty"
          data={specialties}
          value={specialty}
          onChange={setSpecialty}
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
          w="50%"
        />
      </Flex>
      <Stack gap={10} w="100%">
        <Text
          size="20px"
          fw={300}
          lh={1.5}
          c="#373737"
          ff="var(--font-alexandria-sans)"
        >
          Medical concern / symptoms *
        </Text>
        <Textarea
          placeholder="Please describe your medical concern or symptoms"
          value={symptoms}
          onChange={(e) => setSymptoms(e.currentTarget.value)}
          styles={{
            input: {
              height: 240,
              border: "1px solid #585858",
              fontSize: 20,
              fontFamily: "var(--font-alexandria-sans)",
              fontWeight: 300,
              color: "#373737",
              padding: 20,
              resize: "none",
            },
          }}
        />
      </Stack>
    </Stack>
  );
}
