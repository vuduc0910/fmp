import { Box } from "@mantine/core";
import Image from "next/image";

export function ImageSection() {
  return (
    <Box bg="white" px={160}>
      <Box pos="relative" h={700} w="100%" style={{ overflow: "hidden" }}>
        <Image
          src="/images/spci.png"
          alt="Supporting Community"
          width={1600}
          height={700}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      </Box>
    </Box>
  );
}
