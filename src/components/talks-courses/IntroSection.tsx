import { Box, Container, Flex, Text } from "@mantine/core";

export function IntroSection() {
  return (
    <Box bg="white" py={40} px={160}>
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
              Medical
              <br />
              Health Talks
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
              Family Medical Practice conducts a broad range of specialized
              health talks on a number of various topics for individuals and
              groups. The information delivered can be adapted to suit the
              particular needs of target audiences, including schools, staff,
              home help, and parents seeking to learn more about how to protect
              the health of their families.
            </Text>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
