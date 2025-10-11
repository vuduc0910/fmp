"use client";

import { Box, Stack } from "@mantine/core";
import { Breadcrumb } from "../Breadcrumb";
import { TitleSection } from "./TitleSection";
import { ArticleListingSection } from "./ArticleListingSection";
import { CategorySection } from "./CategorySection";

export function BlogPage() {
  return (
    <Stack gap={0} bg={"white"}>
      <Box w="100%" h={100} bg="#114c38" />

      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <TitleSection
        title="ARTICLES BY OUR DOCTORS"
        viewAllHref="/blog/articles"
      />

      <ArticleListingSection />

      <CategorySection
        title="POPULAR ARTICLES"
        columns={4}
        viewAllHref="#popular"
        articles={[
          {
            image: "/images/c8e7319e5a6ac78e5b24e9db0064824fad70f3ac.png",
            title: "Seborrheic Dermatitis",
            date: "Apr 13, 2024",
            href: "/blog/13",
          },
          {
            image: "/images/e1e40ca522cc0b690054997ddb772f56d1b30077.png",
            title: "Understanding Skin Conditions",
            date: "Apr 12, 2024",
            href: "/blog/14",
          },
          {
            image: "/images/7a533dbf6cf267245c5871c05a4340cb14ea19bf.png",
            title: "Healthy Living Tips",
            date: "Apr 11, 2024",
            href: "/blog/15",
          },
          {
            image: "/images/83529d10804d021b63b96fe37d5bdd182a182ac6.png",
            title: "Nutrition and Wellness",
            date: "Apr 10, 2024",
            href: "/blog/16",
          },
        ]}
      />

      <CategorySection
        title="HEALTH & WELLNESS"
        columns={3}
        viewAllHref="#health-wellness"
        articles={[
          {
            image: "/images/6c3639f71d8f3f831bf3503ceada7daf97701bb3.png",
            title: "Exercise and Mental Health",
            date: "Apr 8, 2024",
            href: "/blog/17",
          },
          {
            image: "/images/da80431a56727db8fbab17e1f0332ea204e890bc.png",
            title: "Stress Management Techniques",
            date: "Apr 7, 2024",
            href: "/blog/18",
          },
          {
            image: "/images/f281eae9bbf9072d4aacca67eb778883a11970fc.png",
            title: "Sleep Hygiene Best Practices",
            date: "Apr 6, 2024",
            href: "/blog/19",
          },
        ]}
      />

      <CategorySection
        title="PEDIATRICS"
        columns={3}
        viewAllHref="#pediatrics"
        articles={[
          {
            image: "/images/ade84e3425387f191a5a45c8e4d813546187726b.png",
            title: "Child Development Milestones",
            date: "Apr 4, 2024",
            href: "/blog/20",
          },
          {
            image: "/images/cf4a98fac359e47ad7048a6e0c9af3e6c9fa52b3.png",
            title: "Vaccination Schedule for Children",
            date: "Apr 3, 2024",
            href: "/blog/21",
          },
        ]}
      />

      <CategorySection
        title="NUTRITION"
        columns={3}
        viewAllHref="#nutrition"
        articles={[
          {
            image: "/images/e0721f96d364a03e290bc08e4a57f1f566c26cfa.png",
            title: "Balanced Diet Essentials",
            date: "Apr 1, 2024",
            href: "/blog/22",
          },
        ]}
      />
    </Stack>
  );
}
