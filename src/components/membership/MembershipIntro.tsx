"use client";

import {
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Stack,
  Text,
} from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Image from "next/image";

export function MembershipIntro() {
  return (
    <Box id="overview" bg="white" pb={120}>
      <Container size={1600} px={160}>
        <Stack gap={40}>
          <Box py={80}>
            <Flex gap={80} align="flex-start">
              <Stack gap={20}>
                <Flex align="center" gap={20}>
                  <Text c="#373737" ff="Alexandria" fw={600} fz={60} lh={1.2}>
                    JOIN
                  </Text>
                  <Box px={20} py={16} bg="#f68d2b">
                    <Image
                      src="/svgs/svg2916.svg"
                      alt="*9999"
                      width={176}
                      height={42}
                    />
                  </Box>
                </Flex>
                <Text
                  c="#114c38"
                  ff="Alexandria"
                  fw={500}
                  fz={40}
                  lh={1.3}
                  w={540}
                >
                  SUBSCRIBE TO SAVE YOUR LIFE - CALL FOR IMMEDIATE ASSISTANCE
                </Text>
              </Stack>

              <Box pt={36} flex={1}>
                <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                  Every second counts in a medical emergency. Delayed treatment
                  can lead to devastating – even fatal – outcomes. Immediate
                  intervention is critical to survival.
                </Text>
              </Box>
            </Flex>
          </Box>

          <Stack gap={40} align="center">
            <Text
              c="#f68d2b"
              ff="Alexandria"
              fw={500}
              fz={30}
              lh={1.4}
              px={160}
              ta="center"
              w={1600}
            >
              Your peace of mind is just a phone call away. Whenever a life is
              at risk, *9999 is ready to respond, quickly dispatching a medical
              response team to the scene.
            </Text>

            <Text
              c="#373737"
              ff="Alexandria"
              fw={300}
              fz={20}
              lh={1.5}
              w={1024}
            >
              Our trained emergency dispatch operators provide immediate,
              lifesaving medical advice based on internationally proven
              guidelines. From the moment you call, our well-established
              question and answer protocols determine the fastest response to
              any emergency. The ProQA system assesses the severity of the
              situation and triggers an ambulance dispatch if needed, anywhere
              within Ho Chi Minh City, ensuring the earliest possible
              life-sustaining care and the best chance of recovery. Our
              ambulances are like mobile intensive care units, manned by
              professional teams who maintain a constant telemedical link with
              the alarm center and the emergency teams in the medical centers.
            </Text>

            <Flex align="center" gap={40} w={1024}>
              <Box w={196} h={59} pos="relative">
                <Image
                  src="/images/889b2bf0deff9418cfb752e901eb5fbbc2777b75.png"
                  alt="IAED"
                  fill
                  style={{ objectFit: "contain" }}
                />
              </Box>

              <Divider orientation="vertical" h={40} color="#585858" />

              <Text
                c="#373737"
                ff="Alexandria"
                fw={300}
                fz={16}
                lh={1.5}
                style={{ flex: 1 }}
              >
                Accredited by{" "}
                <Text component="span" fw={700}>
                  IAED
                </Text>{" "}
                (International Academies of Emergency Dispatch){"\n"}
                The world's leading standards setter in first responders
                research and protocols
              </Text>
            </Flex>

            <Box pos="relative" w={1024}>
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                The first and only internationally accredited ambulance response
                service in Vietnam, *9999 stands as a pillar of excellence.
                Founded on ProQA technology – a proven emergency response system
                implemented in 48 countries and almost 2900 call centers in more
                than 3,000 cities worldwide. Staff members are certified under
                the International Academies of Emergency Dispatch, the largest,
                world-leading standards-setter operating around the globe in
                first-responder research and protocols.
                {"\n\n"}
                Available 24/7 in English and Vietnamese, *9999 offers families,
                institutions, and individuals an immediate solution to any
                crisis situation where advanced medical attention is crucial to
                survival. Assistance begins the second you call.
              </Text>
            </Box>

            <Button
              c="white"
              bg="#114c38"
              h={60}
              px={20}
              fz={20}
              fw={400}
              style={{ borderRadius: 6 }}
              rightSection={<IconArrowUpRight size={24} />}
            >
              JOIN OUR PROGRAM
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
