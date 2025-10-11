import { Box, Container, Flex, Text } from "@mantine/core";

export function PresenterSection() {
  return (
    <Box bg="white" py={80} px={160}>
      <Container size={1600} p={0}>
        <Flex gap={80} align="flex-start">
          <Box flex={1}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={600}
              fz="60px"
              lh={1.2}
              c="#114c38"
            >
              PRESENTERS
            </Text>
          </Box>

          <Box flex={1} pt={16}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={300}
              fz="20px"
              lh={1.5}
              c="#373737"
            >
              Family Medical Practice's health talks are conducted by some of
              our most experienced and personable doctors on staff. These talks
              are well-presented, highly engaging, and supported by credible
              medical information to provide effective and useful instruction.
              Popular presenters on our staff include:
            </Text>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
