"use client";

import { Box, Text } from "@mantine/core";
import Image from "next/image";

export function AboutPhilosophySection() {
  return (
    <Box bg="white" py={120}>
      <Box maw={1600} mx="auto">
        <Box mb={60}>
          <Text
            fz={60}
            fw={600}
            lh={1.2}
            c="#114c38"
            ff="Alexandria"
            ta="center"
          >
            PHILOSOPHY
          </Text>
        </Box>

        <Box
          style={{
            display: "flex",
            gap: 80,
            alignItems: "center",
          }}
        >
          <Box style={{ flex: 1, position: "relative", height: 654 }}>
            <Image
              src="/images/785e9fd78178250d58d1c0b4338f8e17a4168120.png"
              alt="Philosophy"
              fill
              style={{
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
          </Box>

          <Box
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 40,
              paddingRight: 160,
            }}
          >
            <Text fz={40} fw={500} lh={1.3} c="#f68d2b" ff="Alexandria">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum,
            </Text>

            <Text fz={20} fw={300} lh={1.5} c="#585858" ff="Alexandria">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis. Class
              aptent taciti sociosqu ad litora torquent per conubia nostra, per
              inceptos himenaeos. Curabitur tempus urna at turpis condimentum
              lobortis. Ut commodo efficitur neque. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Nunc vulputate libero et velit
              interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad
              litora torquent per conubia nostra, per inceptos himenaeos.
              Curabitur tempus urna at turpis condimentum lobortis. Ut commodo
              efficitur neque.
            </Text>
          </Box>
        </Box>
      </Box>

      <Box
        pos="absolute"
        right={0}
        top="50%"
        w={443}
        h={497}
        style={{
          transform: "translateY(-50%)",
          zIndex: -1,
        }}
      >
        <Image
          src="/images/about-us/decoration.svg"
          alt=""
          fill
          style={{
            objectFit: "contain",
          }}
        />
      </Box>
    </Box>
  );
}
