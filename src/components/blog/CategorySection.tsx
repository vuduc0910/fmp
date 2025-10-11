"use client";

import {
  Box,
  Container,
  Divider,
  Flex,
  SimpleGrid,
  Stack,
  Text,
} from "@mantine/core";
import { ArticleCard } from "./ArticleCard";

interface Article {
  image: string;
  title: string;
  date: string;
  href?: string;
}

interface CategorySectionProps {
  title: string;
  articles: Article[];
  columns?: 3 | 4;
  viewAllHref?: string;
}

export function CategorySection({
  title,
  articles,
  columns = 4,
  viewAllHref,
}: CategorySectionProps) {
  return (
    <Box bg="white" py={40}>
      <Container size={1600}>
        <Stack gap={0}>
          <Divider color="#114c38" opacity={0.2} size={1} mb={40} />

          <Stack gap={40}>
            <Flex justify="space-between" align="flex-end">
              <Text c="#114c38" ff="Alexandria" fw={500} fz={40} lh={1.3}>
                {title}
              </Text>

              {viewAllHref && (
                <Box
                  component="a"
                  href={viewAllHref}
                  py={8}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <Stack gap={0} style={{ height: 31 }}>
                    <Text
                      c="#114c38"
                      ff="Alexandria"
                      fw={300}
                      fz={20}
                      lh={1.5}
                      style={{ whiteSpace: "nowrap" }}
                    >
                      VIEW ALL
                    </Text>
                    <Box
                      h={0}
                      w="100%"
                      style={{
                        borderBottom: "1px solid #114c38",
                      }}
                    />
                  </Stack>
                </Box>
              )}
            </Flex>

            <SimpleGrid cols={columns} spacing={40}>
              {articles.map((article, index) => (
                <ArticleCard
                  key={index}
                  image={article.image}
                  title={article.title}
                  date={article.date}
                  href={article.href}
                  aspectRatio="landscape"
                />
              ))}
            </SimpleGrid>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
