"use client";

import { Box, Button, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";

export function ProceduresSection() {
  return (
    <Box bg="white" px={160} py={0}>
      <Flex gap={80} align="flex-start" mx="auto">
        <Box bg="#f3f6f5" style={{ flex: 1 }}>
          <Flex align="flex-start">
            <Box p={40} style={{ flex: 1 }} h={244}>
              <Text
                c="#114c38"
                ff="Alexandria"
                fw={600}
                fz={60}
                lh={1.2}
                w={460}
              >
                PROCEDURES
              </Text>
            </Box>

            <Stack gap={40} py={40}>
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
                vulputate libero et velit interdum, ac aliquet odio mattis.
                Class aptent taciti sociosqu ad litora torquent per conubia
                nostra, per inceptos himenaeos. Curabitur tempus urna at turpis
                condimentum lobortis.
              </Text>

              <Button
                h={54}
                px={20}
                bg="#f68d2b"
                style={{
                  fontFamily: "Alexandria",
                  fontWeight: 400,
                  fontSize: 20,
                  textTransform: "capitalize",
                  borderRadius: 6,
                  transition: "all 0.3s ease",
                }}
                rightSection={<IconArrowUpRight size={24} />}
                styles={{
                  root: {
                    "&:hover": {
                      backgroundColor: "#e57d1f",
                      transform: "translateY(-2px)",
                    },
                  },
                }}
                w="fit-content"
              >
                DOWNLOAD
              </Button>
            </Stack>
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
}
