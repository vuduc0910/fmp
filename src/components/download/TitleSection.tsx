import { Box, Text } from "@mantine/core";

export function TitleSection() {
  return (
    <Box bg="white" py={20} pb={40} px={160}>
      <Text
        ff="var(--font-alexandria-sans)"
        fw={600}
        fz="60px"
        lh={1.2}
        c="#114c38"
      >
        DOWNLOAD
      </Text>
    </Box>
  );
}
