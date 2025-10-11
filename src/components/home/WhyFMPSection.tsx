import { Box, Container, Flex, Stack, Text } from "@mantine/core";
import Image from "next/image";

export default function WhyFMPSection() {
  return (
    <Box bg="#f3f6f5" py={120}>
      <Container size={1600} px={40}>
        <Flex gap={80} align="center">
          <Stack gap={60} style={{ flex: "1 1 0", minWidth: 0 }}>
            <Text
              size="60px"
              fw={600}
              lh={1.2}
              c="#114c38"
              ff="Alexandria, sans-serif"
              w={460}
            >
              WHY FMP
            </Text>

            <Stack gap={40}>
              <Text
                size="30px"
                fw={500}
                lh={1.4}
                c="#f68d2b"
                ff="Alexandria, sans-serif"
              >
                From emergency services to specialty clinics to check-ups and
                wellness. We are Vietnam's preferred provider of international
                standard, quality healthcare.
              </Text>

              <Text
                size="20px"
                fw={300}
                lh={1.5}
                c="#585858"
                ff="Alexandria, sans-serif"
                style={{ whiteSpace: "pre-wrap" }}
              >
                For almost 30 years, FMP has been providing international
                standard healthcare to individuals, families, companies and
                organizations in Vietnam. People choose FMP, because they trust
                us to deliver consistent quality of care by international
                medical specialists using advanced diagnostic equipment. Our
                goal is to ensure every patient receives the best care possible
                with every visit.
              </Text>
            </Stack>
          </Stack>

          <Box
            w={800}
            h={520}
            style={{
              flexShrink: 0,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <Image
              src="/images/aafaaabeed385f23ba7f076891c836cb1640acb2.png"
              alt="FMP Medical Team"
              fill
              style={{
                objectFit: "cover",
              }}
            />
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
