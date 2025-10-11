"use client";

import { Box, Flex, Stack, Text } from "@mantine/core";
import Image from "next/image";

export function CoverageZone() {
  return (
    <Box id="coverage-zone" bg="white" py={120} pl={40}>
      <Stack gap={60} align="center">
        <Stack gap={10} align="center" w={1200}>
          <Text
            c="#114c38"
            ff="Alexandria"
            fw={600}
            fz={60}
            lh={1.2}
            ta="center"
          >
            COVERAGE ZONE
          </Text>
          <Text
            c="#373737"
            ff="Alexandria"
            fw={500}
            fz={30}
            lh={1.4}
            ta="center"
          >
            Our coverage zone includes the whole HCMC metropolitan area
            <br />
            and is available 24/7 to all callers.
          </Text>
        </Stack>

        <Flex gap={80} align="center" w="100%">
          <Stack gap={40} style={{ flex: 1 }}>
            <Box pos="relative">
              <Text c="#373737" ff="Alexandria" fw={500} fz={24} lh={1.4}>
                Ambulance response is available to all callers within HCMC.
                *9999 subscribers who experience a life-threatening emergency
                are covered for unlimited and free ambulance transportation and
                emergency medical care en route within the HCMC coverage zone
                (subject to terms and conditions). Non-subscribers and
                out-of-zone subscribers will be charged a fee per callout.
              </Text>
            </Box>

            <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
              Within the coverage zone, the ambulance dispatched for
              non-subscribers will be charge per usage for a day call (between
              the hours of 8am to 7pm) at VND 3,820,000 and for a night call
              (between the hours of 7pm to 8am) at VND 8,065,000. Ambulance cost
              are exclusive of medications used on board and are only applicable
              when the trip falls within our coverage zone.
            </Text>

            <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
              For subscribers and non subscribers, pickups outside of coverage
              zone in HCMC are classed as medical evacuations and are charged at
              our normal ambulance evacuation rates starting at VND 8,304,000.
              Please dial *9999 for more information.
            </Text>
          </Stack>

          <Box w={920} h={640} pos="relative">
            <Image
              src="/images/589850e0b7c149788fb9214f416f768e693ce393.png"
              alt="Coverage Zone HCMC"
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Flex>
      </Stack>
    </Box>
  );
}
