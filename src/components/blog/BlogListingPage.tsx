"use client";
import { Box, Container, Stack, Text } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { BlogListingGridSection } from "./BlogListingGridSection";
import { LoadMoreButton } from "./LoadMoreButton";

export function BlogListingPage() {
  const articles = [
    {
      image: "/images/16ca8ef80954849a204e0670c1f953baecf83b65.png",
      title: "Protect your children from smartphones and social media!",
      date: "May 10, 2024",
      href: "/blog/1",
    },
    {
      image: "/images/b76ee0eece9a86b6e98a4e035830bf8ecbd9aef8.png",
      title:
        "Dr. Serge Gradstein's report highlights the importance of flu vaccination during the Covid-19 pandemic.",
      date: "Jan 19, 2024",
      href: "/blog/2",
    },
    {
      image: "/images/f565ed60789d5a88d57840b779148d949422cf1c.png",
      title: "Starving to death",
      date: "Jan 19, 2024",
      href: "/blog/3",
    },
    {
      image: "/images/d4a95f17a08f362a3d8941e031f009df492f10fd.png",
      title: "Flat feet: Are They a Problem?",
      date: "Jan 19, 2024",
      href: "/blog/4",
    },
    {
      image: "/images/f401225d509fb5d8b9f6a2c936186052f494e80d.png",
      title: 'The Dangerous Illusions of "Natural"',
      date: "Jan 19, 2024",
      href: "/blog/5",
    },
    {
      image: "/images/3b5dfb0e2a2154c289d704ea236424dc9e91dd24.png",
      title: "Immunity in Children",
      date: "Jan 19, 2024",
      href: "/blog/6",
    },
    {
      image: "/images/f552c76423e2fd64cae496536726b551bd83ef36.png",
      title: "Vaccinations While Traveling in Vietnam",
      date: "Jan 19, 2024",
      href: "/blog/7",
    },
    {
      image: "/images/4db6e1ab021e1ef4a56303f5c3278edd8e19dcde.png",
      title: "Bathwater Quality and Your Baby's Skin",
      date: "Jan 19, 2024",
      href: "/blog/8",
    },
    {
      image: "/images/18ff2984c5693162d67e00b0f4c564d40fb2fd29.png",
      title: "Feeding Time",
      date: "Jan 19, 2024",
      href: "/blog/9",
    },
    {
      image: "/images/53d8be33e41331e433ce3c10b2d0c58f00a24bf7.png",
      title: "A Ticking Bomb",
      date: "Jan 19, 2024",
      href: "/blog/10",
    },
    {
      image: "/images/301497faa5cad782fc3edc294c7da453829d5ba4.png",
      title: '"Stay and Play" and "Scoop and Run"',
      date: "Jan 19, 2024",
      href: "/blog/11",
    },
    {
      image: "/images/7187bb08b4aaed243d059f3a7bece8f7c202178d.png",
      title: "Lend Me Your Ear",
      date: "Jan 19, 2024",
      href: "/blog/12",
    },
  ];

  return (
    <Stack gap={0} bg="white">
      {/* Header Spacer */}
      <Box w="100%" h={100} bg="#114c38" />

      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Articles By Our Doctors" },
        ]}
      />

      <Box bg="white" py={40}>
        <Container size={1600}>
          <Text c="#114c38" ff="Alexandria" fw={600} fz={60} lh={1.2}>
            ARTICLES BY OUR DOCTORS
          </Text>
        </Container>
      </Box>

      <BlogListingGridSection articles={articles} />

      <LoadMoreButton />
    </Stack>
  );
}
