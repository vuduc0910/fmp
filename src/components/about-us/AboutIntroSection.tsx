"use client";

import { Box, Text } from "@mantine/core";
import Image from "next/image";

export function AboutIntroSection() {
  return (
    <Box bg="white" pb={120} px={160} maw={1600} mx="auto">
      <Box
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 80,
        }}
      >
        <Box pos="relative" w="100%" h={640}>
          <Image
            src="/images/914c6a480652c56c3c1e8b61e20ac34067d3af85.jpg"
            alt="About FMP"
            fill
            style={{
              objectFit: "cover",
              borderRadius: 8,
            }}
          />
          <Box
            pos="absolute"
            top={0}
            left={0}
            right={0}
            bottom={0}
            style={{
              background: "rgba(0,0,0,0.2)",
              borderRadius: 8,
            }}
          />
        </Box>

        <Box
          style={{
            display: "flex",
            gap: 80,
          }}
        >
          <Text
            fz={20}
            fw={300}
            lh={1.5}
            c="#373737"
            ff="Alexandria"
            style={{ flex: 1 }}
          >
            Realizing a strong demand for international-standard medical care
            among expat families, Dr. Rafi opened his first family clinic with a
            focus on pediatric care. He later expanded from this core to offer
            extensive specialty services for the communities of families and
            schools within Vietnam, as well as serving the growing needs of
            local Vietnamese people seeking quality health care. As the industry
            developed, Dr. Rafi's vision became the driving force behind private
            medicine in Vietnam.
          </Text>
          <Text
            fz={20}
            fw={300}
            lh={1.5}
            c="#373737"
            ff="Alexandria"
            style={{ flex: 1 }}
          >
            Over the years, Dr. Rafi has built a team of qualified international
            medical practitioners, technicians and other personnel to staff our
            medical centers throughout Vietnam, now serving the wider community
            of locals as well as resident expats. His commitment of time and
            energy, along with that of his team members, has worked toward
            providing quality services in medical diagnosis, care, and treatment
            to patients.
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
