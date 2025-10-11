import { Box } from "@mantine/core";
import Image from "next/image";

export function HeroBanner() {
  return (
    <Box pos="relative" h={720} style={{ overflow: "hidden" }}>
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{ zIndex: 1 }}
      >
        <Image
          src="/images/supporting-community-hero-bg.png"
          alt="Supporting Community"
          fill
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
      </Box>

      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 100%)",
          zIndex: 2,
        }}
      />

      <Box
        pos="absolute"
        bottom={40}
        left={160}
        right={160}
        style={{ zIndex: 3 }}
      >
        <Box
          ff="var(--font-alexandria-sans)"
          fw={600}
          fz="60px"
          lh={1.2}
          c="white"
          component="h1"
        >
          SUPPORTING COMMUNITY
        </Box>
      </Box>
    </Box>
  );
}
