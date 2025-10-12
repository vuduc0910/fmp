"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

interface SearchSectionProps {
  specialties: string[];
  locations: string[];
  onSearch?: (
    search: string,
    specialty: string | null,
    location: string | null
  ) => void;
}

export function SearchSection({
  specialties,
  locations,
  onSearch,
}: SearchSectionProps) {
  const [searchText, setSearchText] = useState("");
  const [specialty, setSpecialty] = useState<string | null>(null);
  const [location, setLocation] = useState<string | null>(null);
  const [errors, setErrors] = useState({ specialty: false, location: false });

  const handleSearch = () => {
    const newErrors = {
      specialty: !specialty,
      location: !location,
    };
    setErrors(newErrors);

    if (!newErrors.specialty && !newErrors.location) {
      onSearch?.(searchText, specialty, location);
    }
  };

  return (
    <Box bg="#F2F2F2" px={160} py={80}>
      <Box maw={1600} mx="auto">
        <Text
          size="40px"
          fw={600}
          lh={1.4}
          c="#114c38"
          ff="var(--font-alexandria-sans)"
          mb={40}
          style={{ letterSpacing: "0.02em" }}
        >
          FIND A DOCTOR
        </Text>

        <Flex align="flex-start" gap={16} style={{ flex: 1 }}>
          <Flex gap={20} w="60%" pos="relative">
            <TextInput
              placeholder="Condition, treatment, or doctor"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              leftSection={<IconSearch size={20} color="#373737" />}
              styles={{
                input: {
                  height: 50,
                  fontSize: 16,
                  fontFamily: "var(--font-alexandria-sans)",
                  color: "#373737",
                  border: "1px solid #D1D1D1",
                  backgroundColor: "white",
                  "&::placeholder": {
                    color: "rgba(55, 55, 55, 0.4)",
                  },
                  "&:focus": {
                    borderColor: "#114c38",
                  },
                },
                root: {
                  flex: 1,
                },
              }}
            />
            <Button
              onClick={handleSearch}
              h={50}
              px={40}
              bg="#114c38"
              style={{ borderRadius: 4 }}
              styles={{
                root: {
                  "&:hover": {
                    backgroundColor: "#0d3a2a",
                  },
                },
              }}
            >
              <Text
                size="16px"
                fw={600}
                c="white"
                ff="var(--font-alexandria-sans)"
              >
                SEARCH
              </Text>
            </Button>
          </Flex>

          <Flex gap={20} w="40%">
            <Stack gap={4} w="calc(50% - 10px)">
              <Select
                placeholder="Specialty"
                value={specialty}
                onChange={(value) => {
                  setSpecialty(value);
                  setErrors({ ...errors, specialty: false });
                }}
                data={specialties}
                styles={{
                  input: {
                    height: 50,
                    fontSize: 16,
                    fontFamily: "var(--font-alexandria-sans)",
                    border: errors.specialty
                      ? "1px solid #FF0000"
                      : "1px solid #D1D1D1",
                    backgroundColor: "white",
                    color: specialty ? "#000000" : "#999999",
                    "&:focus": {
                      borderColor: "#114c38",
                    },
                  },
                  options: {
                    color: "#000000",
                  },
                }}
              />
              {errors.specialty && (
                <Text size="12px" c="#FF0000" ff="var(--font-alexandria-sans)">
                  This is an error message
                </Text>
              )}
            </Stack>

            <Stack gap={4} w="calc(50% - 10px)">
              <Select
                placeholder="Location *"
                value={location}
                onChange={(value) => {
                  setLocation(value);
                  setErrors({ ...errors, location: false });
                }}
                data={locations}
                styles={{
                  input: {
                    height: 50,
                    fontSize: 16,
                    fontFamily: "var(--font-alexandria-sans)",
                    border: errors.location
                      ? "1px solid #FF0000"
                      : "1px solid #D1D1D1",
                    backgroundColor: "white",
                    color: location ? "#000000" : "#999999",
                    "&:focus": {
                      borderColor: "#114c38",
                    },
                  },
                  options: {
                    color: "#000000",
                  },
                }}
              />
              {errors.location && (
                <Text size="12px" c="#FF0000" ff="var(--font-alexandria-sans)">
                  This is an error message
                </Text>
              )}
            </Stack>
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
}
