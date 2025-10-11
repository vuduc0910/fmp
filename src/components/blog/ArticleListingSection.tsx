"use client";

import { Box, Container, Flex, SimpleGrid, Stack } from "@mantine/core";
import { ArticleCard } from "./ArticleCard";

export function ArticleListingSection() {
  return (
    <Box bg="white" pb={0}>
      <Container size={1600}>
        <Flex gap={40} align="flex-start">
          <Box style={{ flex: 1 }}>
            <ArticleCard
              image="/images/16ca8ef80954849a204e0670c1f953baecf83b65.png"
              title="Protect your children from smartphones and social media!"
              date="May 10, 2024"
              href="/blog/1"
              aspectRatio="portrait"
            />
          </Box>

          <Stack gap={40} style={{ flex: 1 }}>
            <ArticleCard
              image="/images/b76ee0eece9a86b6e98a4e035830bf8ecbd9aef8.png"
              title="Dr. Serge Gradstein's report on the importance of vaccination against Influenza during the ongoing Covid-19 pandemic"
              date="Apr 5, 2024"
              href="/blog/2"
              layout="horizontal"
            />

            <SimpleGrid cols={2} spacing={40}>
              <ArticleCard
                image="/images/f565ed60789d5a88d57840b779148d949422cf1c.png"
                title="Starving to death"
                date="Mar 27, 2024"
                href="/blog/3"
                aspectRatio="landscape"
              />

              <ArticleCard
                image="/images/d4a95f17a08f362a3d8941e031f009df492f10fd.png"
                title="Flat feet: Are They a Problem?"
                date="Mar 9, 2024"
                href="/blog/4"
                aspectRatio="landscape"
              />
            </SimpleGrid>
          </Stack>
        </Flex>
      </Container>
    </Box>
  );
}
