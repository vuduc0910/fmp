"use client";

import { Box, Container, Flex, Stack, Text } from "@mantine/core";
import { LocationBox } from "../common/LocationBox";

export function FMPLocationsSection() {
  return (
    <Box bg="white" py={40} pb={120}>
      <Container size={1600} px={160}>
        <Stack gap={60}>
          <Text
            c="#114c38"
            ff="Alexandria"
            fw={600}
            fz={60}
            lh={1.2}
            ta="center"
            style={{ whiteSpace: "nowrap" }}
          >
            FMP LOCATIONS
          </Text>

          <Flex gap={40} align="flex-start">
            <LocationBox
              cityName="HO CHI MINH CITY"
              image="/images/3b06c2d313a50e25fe12ad988f78ac1f1daa1fa4.jpg"
              hasDistricts
              districts={[
                {
                  name: "District 1",
                  hours: [
                    {
                      days: "Monday – Sunday:",
                      hours: "24/7",
                    },
                  ],
                  tel: "+84 28 3822 7848",
                  emergency: [
                    { number: "9999", isShortCode: true },
                    { number: "(028) 3744 9000" },
                  ],
                  showEmergency247: true,
                },
                {
                  name: "District 2",
                  hours: [
                    {
                      days: "Monday – Friday:",
                      hours: "8:00 am - 6:00 pm",
                    },
                    {
                      days: "Saturday:",
                      hours: "8:00 am - 12:00 pm",
                    },
                    {
                      days: "Closed on Sunday",
                      hours: "",
                      isClosedDay: true,
                    },
                  ],
                  tel: "+84 28 3744 2000",
                  emergency: [
                    { number: "9999", isShortCode: true },
                    { number: "(028) 3744 2000" },
                  ],
                  showEmergency247: true,
                },
                {
                  name: "District 7",
                  hours: [
                    {
                      days: "Monday – Friday:",
                      hours: "7:30 am - 5:00 pm",
                    },
                    {
                      days: "Saturday:",
                      hours: "7:30 am - 12:00 pm",
                    },
                    {
                      days: "Closed on Sunday",
                      hours: "",
                      isClosedDay: true,
                    },
                  ],
                  tel: "+84 28 5413 0000",
                  emergency: [
                    { number: "9999", isShortCode: true },
                    { number: "(028) 5413 0000" },
                  ],
                  showEmergency247: true,
                },
                {
                  name: "Care 1",
                  hours: [
                    {
                      days: "Monday – Sunday:",
                      hours: "24/7",
                    },
                  ],
                  tel: "+84 28 3827 2000",
                  emergency: [
                    { number: "9999", isShortCode: true },
                    { number: "(028) 3827 2000" },
                  ],
                  showEmergency247: true,
                },
              ]}
              ctaLabel="More information"
              ctaHref="/locations/1"
            />

            <LocationBox
              cityName="HANOI"
              image="/images/01bacd665bf6eededb06581e686cfb965077abda.png"
              hours={[
                {
                  days: "Monday to Friday",
                  hours: "8:30 am–5:30 pm",
                },
                {
                  days: "Saturday",
                  hours: "8:30 am–12:30 pm",
                },
                {
                  days: "Closed on Sunday",
                  hours: "",
                  isClosedDay: true,
                },
              ]}
              tel="+84 24 3843 0748"
              emergency={[
                { number: "9999", isShortCode: true },
                { number: "(024) 3843 0748" },
              ]}
              showEmergency247
              ctaLabel="More information"
              ctaHref="/locations/1"
            />

            <LocationBox
              cityName="DANANG"
              image="/images/19966ce1120223c4ce0542cd7879c84a0a912df8.png"
              hours={[
                {
                  days: "Monday to Friday",
                  hours: "8:00 am - 5:00 pm",
                },
                {
                  days: "Saturday",
                  hours: "8:00 am - 12:00 pm",
                },
                {
                  days: "Closed on Sunday",
                  hours: "",
                  isClosedDay: true,
                },
              ]}
              tel="+84 236 3582 699"
              emergency={[
                { number: "9999", isShortCode: true },
                { number: "+84 913 917 303" },
                { number: "0913917303" },
              ]}
              ctaLabel="More information"
              ctaHref="/locations/1"
            />
          </Flex>
        </Stack>
      </Container>
    </Box>
  );
}
