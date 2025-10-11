"use client";

import { Box, Container, SimpleGrid } from "@mantine/core";
import { ArticleCard } from "./ArticleCard";

interface Article {
  image: string;
  title: string;
  date: string;
  href: string;
}

interface BlogListingGridSectionProps {
  articles: Article[];
}

export function BlogListingGridSection({
  articles,
}: BlogListingGridSectionProps) {
  return (
    <Box bg="white" pb={0}>
      <Container size={1600}>
        <SimpleGrid cols={3} spacing={40}>
          {articles.map((article, index) => (
            <Box key={index} pb={40}>
              <ArticleCard
                image={article.image}
                title={article.title}
                date={article.date}
                href={article.href}
                aspectRatio="landscape"
              />
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
