"use client";

import { Box, Text, SimpleGrid, Divider } from "@mantine/core";

interface ValueItem {
  title: string;
  description: string;
}

const valuesData: ValueItem[] = [
  {
    title: "VALUE 1",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "VALUE 2",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "VALUE 3",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "VALUE 4",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

export function AboutValuesSection() {
  return (
    <Box bg="white" pb={120} px={160} maw={1600} mx="auto">
      <Box mb={40}>
        <Text fz={60} fw={600} lh={1.2} c="#114c38" ff="Alexandria" ta="center">
          VALUES
        </Text>
      </Box>

      <Box
        style={{
          display: "flex",
          alignItems: "center",
          gap: 0,
        }}
      >
        {valuesData.map((value, index) => (
          <Box key={index} style={{ display: "flex", flex: 1 }}>
            <Box
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                paddingTop: 20,
                paddingLeft: 60,
                paddingRight: 60,
              }}
            >
              <Box
                w={60}
                h={60}
                bg="#dedede"
                style={{
                  borderRadius: 8,
                }}
              />
              <Box
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <Text fz={24} fw={500} lh={1.4} c="#114c38" ff="Alexandria">
                  {value.title}
                </Text>
                <Text fz={20} fw={300} lh={1.5} c="#373737" ff="Alexandria">
                  {value.description}
                </Text>
              </Box>
            </Box>

            {index < valuesData.length - 1 && (
              <Divider
                orientation="vertical"
                size={1}
                color="rgba(17, 76, 56, 0.2)"
                h={80}
                style={{
                  alignSelf: "center",
                }}
              />
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
