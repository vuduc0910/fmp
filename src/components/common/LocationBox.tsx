"use client";

import { Box, Button, Flex, Stack, Text, Image } from "@mantine/core";
import { useState } from "react";

interface LocationHours {
  days: string;
  hours: string;
  isClosedDay?: boolean;
}

interface EmergencyContact {
  number: string;
  isShortCode?: boolean;
}

interface DistrictInfo {
  name: string;
  hours: LocationHours[];
  tel: string;
  emergency: EmergencyContact[];
  showEmergency247?: boolean;
}

interface LocationBoxProps {
  cityName: string;
  image: string;
  hours?: LocationHours[];
  tel?: string;
  emergency?: EmergencyContact[];
  showEmergency247?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  hasDistricts?: boolean;
  districts?: DistrictInfo[];
}

export function LocationBox({
  cityName,
  image,
  hours,
  tel,
  emergency,
  showEmergency247 = false,
  ctaLabel = "More information",
  ctaHref = "#",
  hasDistricts = false,
  districts = [],
}: LocationBoxProps) {
  const [selectedDistrict, setSelectedDistrict] = useState(
    districts.length > 0 ? districts[0].name : ""
  );
  const [isHovered, setIsHovered] = useState(false);

  const currentDistrictInfo = hasDistricts
    ? districts.find((d) => d.name === selectedDistrict)
    : null;

  const displayHours = currentDistrictInfo?.hours || hours || [];
  const displayTel = currentDistrictInfo?.tel || tel || "";
  const displayEmergency = currentDistrictInfo?.emergency || emergency || [];
  const displayEmergency247 =
    currentDistrictInfo?.showEmergency247 ?? showEmergency247;

  return (
    <Stack gap={30} style={{ flex: 1 }}>
      <Box ta="center" px={20}>
        <Text
          c="#114c38"
          ff="Alexandria"
          fw={500}
          fz={30}
          lh={1.4}
          style={{ whiteSpace: "nowrap" }}
        >
          {cityName}
        </Text>
      </Box>

      <Stack gap={0}>
        <Box pos="relative" h={240} style={{ overflow: "hidden" }}>
          <Image src={image} alt={cityName} h="100%" w="100%" fit="cover" />
        </Box>

        {hasDistricts && districts.length > 0 && (
          <Flex bg="white" h={50}>
            {districts.map((district, index) => (
              <Box
                key={district.name}
                style={{ flex: 1, position: "relative" }}
              >
                <Button
                  onClick={() => setSelectedDistrict(district.name)}
                  bg={
                    selectedDistrict === district.name
                      ? "#114c38"
                      : "transparent"
                  }
                  c={selectedDistrict === district.name ? "white" : "#114c38"}
                  ff="Alexandria"
                  fw={300}
                  fz={16}
                  lh={1.5}
                  h={50}
                  w="100%"
                  px={20}
                  py={10}
                  style={{
                    border: "none",
                    borderRadius: 0,
                    whiteSpace: "nowrap",
                  }}
                  styles={{
                    root: {
                      "&:hover": {
                        backgroundColor:
                          selectedDistrict === district.name
                            ? "#114c38"
                            : "rgba(17, 76, 56, 0.05)",
                      },
                    },
                  }}
                >
                  {district.name}
                </Button>
                {index < districts.length - 1 && (
                  <Box
                    pos="absolute"
                    right={0}
                    top="50%"
                    w={1}
                    h={20}
                    bg="rgba(17, 76, 56, 0.2)"
                    style={{ transform: "translateY(-50%)" }}
                  />
                )}
              </Box>
            ))}
          </Flex>
        )}

        <Stack gap={20} mt={hasDistricts ? 10 : 0}>
          <Stack gap={10}>
            <Text c="#114c38" ff="Alexandria" fw={600} fz={20} lh={1.5}>
              {hasDistricts ? "Operating Hours:" : "Appointment Hours"}
            </Text>

            {displayHours.map((hour, index) => (
              <Flex key={index} gap={10}>
                <Text
                  c={hour.isClosedDay ? "#c72121" : "#114c38"}
                  ff="Alexandria"
                  fw={hour.isClosedDay ? 600 : 300}
                  fz={20}
                  lh={1.5}
                  style={{ whiteSpace: "nowrap" }}
                >
                  {hour.days}
                </Text>
                {hour.hours && (
                  <Text
                    c={hour.isClosedDay ? "#c72121" : "#114c38"}
                    ff="Alexandria"
                    fw={300}
                    fz={20}
                    lh={1.5}
                    style={{ whiteSpace: "nowrap" }}
                  >
                    {hour.hours}
                  </Text>
                )}
              </Flex>
            ))}

            <Flex gap={10} align="center">
              <Text c="#114c38" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                Tel:
              </Text>
              <Button
                component="a"
                href={`tel:${displayTel}`}
                variant="outline"
                c="#114c38"
                ff="Alexandria"
                fw={300}
                fz={16}
                lh={1.5}
                h={36}
                px={10}
                py={3}
                radius={100}
                style={{
                  border: "1px solid #114c38",
                  whiteSpace: "nowrap",
                }}
                styles={{
                  root: {
                    "&:hover": {
                      backgroundColor: "rgba(17, 76, 56, 0.05)",
                    },
                  },
                }}
              >
                {displayTel}
              </Button>
            </Flex>

            <Flex gap={10} align="center">
              <Text c="#114c38" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                Emergency:
              </Text>
              <Flex gap={10} align="center" wrap="wrap">
                {displayEmergency.map((contact, index) => (
                  <Button
                    key={index}
                    component="a"
                    href={`tel:${contact.number}`}
                    variant="outline"
                    c="#114c38"
                    ff="Alexandria"
                    fz={16}
                    lh={1.5}
                    h={36}
                    px={10}
                    py={3}
                    radius={100}
                    style={{
                      border: "1px solid #114c38",
                      whiteSpace: "nowrap",
                    }}
                    styles={{
                      root: {
                        "&:hover": {
                          backgroundColor: "rgba(17, 76, 56, 0.05)",
                        },
                      },
                    }}
                  >
                    {contact.isShortCode && (
                      <Text
                        component="span"
                        ff="Alexandria"
                        fw={500}
                        fz={30}
                        lh={1.4}
                        mr={3}
                      >
                        *
                      </Text>
                    )}
                    <Text component="span" ff="Alexandria" fw={300}>
                      {contact.number}
                    </Text>
                  </Button>
                ))}
                {displayEmergency247 && (
                  <Text
                    c="#114c38"
                    ff="Alexandria"
                    fw={300}
                    fz={20}
                    lh={1.5}
                    style={{ whiteSpace: "nowrap" }}
                  >
                    (24/7)
                  </Text>
                )}
              </Flex>
            </Flex>
          </Stack>

          <Box
            component="a"
            href={ctaHref}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              textDecoration: "none",
              width: "fit-content",
              cursor: "pointer",
            }}
          >
            <Stack gap={0} h={31}>
              <Text
                c="#114c38"
                ff="Alexandria"
                fw={400}
                fz={20}
                lh={1.5}
                style={{
                  textTransform: "capitalize",
                  transition: "all 0.4s ease-in-out",
                  opacity: isHovered ? 0.7 : 1,
                  transform: isHovered ? "translateX(5px)" : "translateX(0)",
                }}
              >
                {ctaLabel}
              </Text>
              <Box
                h={1}
                w="100%"
                style={{
                  backgroundColor: "#114c38",
                  flexGrow: 1,
                  transform: isHovered ? "scaleX(1.1)" : "scaleX(1)",
                  transformOrigin: "left",
                  transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              />
            </Stack>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
}
