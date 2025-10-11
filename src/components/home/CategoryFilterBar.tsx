"use client";

import { Box, Button, Flex } from "@mantine/core";

const categories = [
  { id: "all", label: "ALL" },
  { id: "district-1", label: "DISTRICT 1" },
  { id: "district-2", label: "DISTRICT 2" },
  { id: "district-7", label: "DISTRICT 7" },
  { id: "hcmc", label: "HO CHI MINH CITY" },
  { id: "hanoi", label: "HANOI" },
  { id: "danang", label: "DANANG" },
];

interface CategoryFilterBarProps {
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export default function CategoryFilterBar({
  activeCategory,
  onCategoryChange,
}: CategoryFilterBarProps) {
  return (
    <Box py={20} bg="white">
      <Flex justify="center" align="center" gap={0} wrap="wrap">
        {categories.map((category) => (
          <Button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            variant="filled"
            bg={activeCategory === category.id ? "#114c38" : "white"}
            c={activeCategory === category.id ? "white" : "#191919"}
            px={25}
            py={15}
            h="auto"
            ff="Alexandria, sans-serif"
            fw={300}
            fz={16}
            lh={1.5}
            styles={{
              root: {
                borderRadius: 0,
                border: "none",
                "&:hover": {
                  backgroundColor:
                    activeCategory === category.id ? "#114c38" : "#f3f6f5",
                },
              },
            }}
          >
            {category.label}
          </Button>
        ))}
      </Flex>
    </Box>
  );
}
