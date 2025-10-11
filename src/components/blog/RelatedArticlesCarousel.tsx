"use client";

import { Box, Container, Text } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { ArticleCard } from "./ArticleCard";
import "@mantine/carousel/styles.css";

interface Article {
  image: string;
  title: string;
  date: string;
  href: string;
}

interface RelatedArticlesCarouselProps {
  articles: Article[];
}

export function RelatedArticlesCarousel({
  articles,
}: RelatedArticlesCarouselProps) {
  return (
    <Box bg="#f3f6f5" py={80}>
      <Container size={1600} px={0}>
        <Text
          c="#114c38"
          ff="Alexandria"
          fw={500}
          fz={40}
          lh={1.3}
          mb={40}
          ta="left"
        >
          OTHER ARTICLES
        </Text>

        <Carousel
          slideSize="33.333%"
          slideGap={40}
          withControls
          styles={{
            control: {
              border: "none",
              backgroundColor: "white",
              color: "#114c38",
              width: 40,
              height: 40,
              borderRadius: 40,
              "&[data-inactive]": {
                opacity: 0.3,
                cursor: "default",
              },
            },
            controls: {
              top: "calc(50% - 60px)",
            },
          }}
        >
          {articles.map((article, index) => (
            <Carousel.Slide key={index}>
              <Box w="100%">
                <ArticleCard
                  image={article.image}
                  title={article.title}
                  date={article.date}
                  href={article.href}
                  aspectRatio="landscape"
                />
              </Box>
            </Carousel.Slide>
          ))}
        </Carousel>
      </Container>
    </Box>
  );
}
