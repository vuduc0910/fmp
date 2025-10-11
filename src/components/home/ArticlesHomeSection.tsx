"use client";

import { Box, Container, Stack, Text, Button, SimpleGrid } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { ArticleCard } from "../blog/ArticleCard";

const articles = [
  {
    id: "1",
    image: "/images/16ca8ef80954849a204e0670c1f953baecf83b65.png",
    title: "Protect your children from smartphones and social media!",
    date: "May 10, 2024",
    href: "/blog/articles/protect-children-smartphones",
  },
  {
    id: "2",
    image: "/images/f565ed60789d5a88d57840b779148d949422cf1c.png",
    title: "Starving to death",
    date: "Mar 27, 2024",
    href: "/blog/articles/starving-to-death",
  },
  {
    id: "3",
    image: "/images/d4a95f17a08f362a3d8941e031f009df492f10fd.png",
    title: "Flat feet: Are They a Problem?",
    date: "Mar 9, 2024",
    href: "/blog/articles/flat-feet-problem",
  },
];

export default function ArticlesHomeSection() {
  return (
    <Box bg="white" py={160}>
      <Container size={1600} px={160}>
        <Stack gap={40} align="center">
          <Box w="100%" pb={40}>
            <Text
              size="60px"
              fw={600}
              lh={1.2}
              c="#114c38"
              ff="Alexandria, sans-serif"
              ta="center"
              w="100%"
            >
              ARTICLES
            </Text>
          </Box>

          <SimpleGrid cols={3} spacing={40} w="100%">
            {articles.map((article) => (
              <ArticleCard
                key={article.id}
                image={article.image}
                title={article.title}
                date={article.date}
                href={article.href}
                aspectRatio="landscape"
                layout="vertical"
              />
            ))}
          </SimpleGrid>

          <Button
            h={54}
            px={20}
            bg="white"
            c="#f68d2b"
            ff="Alexandria, sans-serif"
            fw={400}
            fz={20}
            variant="outline"
            className="view-all-button"
            style={{
              borderColor: "#f68d2b",
              textTransform: "uppercase",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
            styles={{
              root: {
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(246, 141, 43, 0.2)",
                  borderColor: "#f68d2b",
                },
                "&:active": {
                  transform: "translateY(0)",
                },
              },
            }}
            rightSection={<IconArrowUpRight size={24} className="arrow-icon" />}
            component={Link}
            href="/blog"
          >
            VIEW ALL
          </Button>

          <style jsx global>{`
            .view-all-button {
              position: relative;
            }
            .view-all-button::before {
              content: "";
              position: absolute;
              top: 0;
              left: 0;
              width: 0;
              height: 100%;
              background-color: rgba(246, 141, 43, 0.1);
              transition: width 0.4s ease;
              z-index: 0;
            }
            .view-all-button:hover::before {
              width: 100%;
            }
            .view-all-button > span {
              position: relative;
              z-index: 1;
              transition: all 0.3s ease;
            }
            .view-all-button:hover > span {
              letter-spacing: 1px;
            }
            .view-all-button .arrow-icon {
              transition: transform 0.3s ease;
              position: relative;
              z-index: 1;
            }
            .view-all-button:hover .arrow-icon {
              transform: translate(4px, -4px);
            }
          `}</style>
        </Stack>
      </Container>
    </Box>
  );
}
