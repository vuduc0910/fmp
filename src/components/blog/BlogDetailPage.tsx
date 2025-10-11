"use client";

import {
  Box,
  Button,
  Container,
  Divider,
  Flex,
  Stack,
  Text,
} from "@mantine/core";
import Image from "next/image";
import { Breadcrumb } from "../Breadcrumb";
import { ShareSocial } from "./ShareSocial";
import { RelatedArticlesCarousel } from "./RelatedArticlesCarousel";
import { NewsletterSection } from "./NewsletterSection";
import { Footer } from "../Footer";

interface BlogDetailPageProps {
  id: string;
}

export function BlogDetailPage({ id }: BlogDetailPageProps) {
  // Mock data - replace with real data from API/CMS
  const article = {
    title: "Protect your children from smartphones and social media!",
    date: "May 10, 2024",
    image: "/images/16ca8ef80954849a204e0670c1f953baecf83b65.png",
    author: "Dr. Jonathan Halevy",
    specialty: "Pediatrics",
    tags: [
      "Dr. Jonathan Halevy",
      "Social media",
      "Children protection",
      "Family",
    ],
    content: {
      intro: {
        heading:
          "Smartphones and Social media have been associated with serious developmental, behavioral, and psychological disorders in children",
        subheading:
          "Dr. Jonathan from FMP has provided an insightful list of recommended actions for parents to protect their kids from the negative effects of smart devices and ensure healthy development for them",
        text: "Despite the undeniable benefits that technology has brought, smartphones and social media have been detrimental to the well-being and development of our young generation.",
      },
      sections: [
        {
          heading: "Mental and physical health of your children are at risk",
          text: "The use of smartphones and social media has been strongly associated with the dramatic rise in serious developmental, behavioral, and psychological disorders in children and adolescents. ADHD, aggressive and impulsive behavior, learning difficulties, sleeping disorders and sleep deprivation, feelings of loneliness, worthlessness, anxiety, depression, and even a rise in suicide attempts have all been significantly affected by this pervasive technology.\n\nThe use of smartphones and social media is as addictive as drug use! The tech companies know that and purposefully design their algorithms to manipulate and capture children's and adolescents' attention to continuously use them and increase their profits at the expense of their physical and mental health!",
        },
      ],
      infoBox: {
        title: "Protecting Our Children",
        content: [
          "A panel of experts of pediatric neurologists and psychiatrists in France have researched the effects of smartphones and social media use and have submitted their recommendations and guidelines to protect our children against their detrimental effects on our young ones. Dr. Jonathan Halevy, our Head of Pediatrics at Family Medical Practice, has reviewed the following recommendations of the panel:",
          "• Children under three should have no exposure to screens – television included – and no child should have a phone before the age of 11.",
          '• For children up to the age of six, screens of all kinds should be "strongly limited" and only very rarely used for educational content when sitting with an adult.',
          "• Screens should be banned from nursery schools for children under six. In primary schools, children should not be provided individual tablets or digital devices to work on, unless it is for a specific disability.",
          "• Any phone given to a child aged between 11 and 13 should be a handset without access to the internet. The minimum age at which they should be allowed a smartphone connected to the internet is 13.",
          "• Children should not be allowed to use smartphones until they are 13 and should be banned from accessing conventional social media such as TikTok, Instagram, and Snapchat until they are 18.",
        ],
      },
      conclusion:
        "The panel went on to emphasize that parents themselves are also the victims of addiction to smartphone and social media use and should be guided as well to reduce their own use. Parents should put away their phones (e.g. in a box or a drawer) and turn off the TV when spending time and interacting with their children, and give all their attention to their child.\n\nAs a father of a 9-year-old daughter Dr Jonathan acknowledges that it may be hard to limit a child's use of smartphones, tablets, or social media, but it is an absolute must! As a parent, you need to be strong and consistent to ensure your child's happiness, and physical and mental well-being!",
    },
  };

  const relatedArticles = [
    {
      image: "/images/b76ee0eece9a86b6e98a4e035830bf8ecbd9aef8.png",
      title: "A report highlights influenza vaccination",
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
      title: "Flat feet: are they a problem?",
      date: "Jan 19, 2024",
      href: "/blog/4",
    },
  ];

  return (
    <Stack gap={0} bg="white">
      <Box w="100%" h={100} bg="#114c38" />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blog" },
          { label: "Articles by Doctors", href: "/blog/articles" },
          { label: article.title },
        ]}
      />
      <Box bg="white" py={20} pb={40}>
        <Container size={1600}>
          <Text c="#114c38" ff="Alexandria" fw={600} fz={60} lh={1.2} mb={10}>
            {article.title}
          </Text>
          <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
            {article.date}
          </Text>
        </Container>
      </Box>

      <Box pb={120}>
        <Container size={1600} px={0}>
          <Box pos="relative" h={640} w="100%" style={{ overflow: "hidden" }}>
            <Image
              src={article.image}
              alt={article.title}
              fill
              style={{ objectFit: "cover" }}
            />
          </Box>
        </Container>
      </Box>
      <Box pb={120}>
        <Container size={1200} px={0}>
          <Stack gap={60}>
            <Stack gap={40}>
              <Text c="#114c38" ff="Alexandria" fw={500} fz={40} lh={1.3}>
                {article.content.intro.heading}
                <br />
                <br />
                {article.content.intro.subheading}
              </Text>
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                {article.content.intro.text}
              </Text>
            </Stack>

            {article.content.sections.map((section, index) => (
              <Stack key={index} gap={40}>
                <Box>
                  <Divider color="#d9d9d9" size={1} mb={40} />
                  <Text c="#114c38" ff="Alexandria" fw={500} fz={40} lh={1.3}>
                    {section.heading}
                  </Text>
                </Box>
                <Text
                  c="#373737"
                  ff="Alexandria"
                  fw={300}
                  fz={20}
                  lh={1.5}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {section.text}
                </Text>
              </Stack>
            ))}

            <Flex gap={40}>
              <Box w={320}>
                <Text c="#114c38" ff="Alexandria" fw={500} fz={30} lh={1.4}>
                  {article.content.infoBox.title}
                </Text>
              </Box>
              <Stack gap={10} style={{ flex: 1 }}>
                {article.content.infoBox.content.map((text, index) => (
                  <Text
                    key={index}
                    c="#373737"
                    ff="Alexandria"
                    fw={300}
                    fz={20}
                    lh={1.5}
                  >
                    {text}
                  </Text>
                ))}
              </Stack>
            </Flex>

            <Text
              c="#373737"
              ff="Alexandria"
              fw={300}
              fz={20}
              lh={1.5}
              style={{ whiteSpace: "pre-line" }}
            >
              {article.content.conclusion}
            </Text>

            <Flex gap={20} align="center" wrap="wrap">
              <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
                Tag:
              </Text>
              {article.tags.map((tag, index) => (
                <Box
                  key={index}
                  px={20}
                  py={6}
                  style={{
                    border: "1px solid #114c38",
                    borderRadius: 100,
                  }}
                >
                  <Text c="#114c38" ff="Alexandria" fw={300} fz={16} lh={1.5}>
                    {tag}
                  </Text>
                </Box>
              ))}
            </Flex>

            <ShareSocial />
          </Stack>
        </Container>
      </Box>
      <Box pb={80}>
        <Container
          size={1600}
          px={80}
          py={40}
          style={{ border: "1px solid #114c38" }}
        >
          <Text c="#114c38" ff="Alexandria" fw={500} fz={40} lh={1.3} mb={20}>
            Author
          </Text>
          <Flex justify="space-between" align="center">
            <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
              This article was written by{" "}
              <Text component="span" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                {article.author}
              </Text>
              , who specializes in{" "}
              <Text component="span" ff="Alexandria" fw={600} fz={20} lh={1.5}>
                {article.specialty}.
              </Text>
            </Text>
            <Button
              h={54}
              px={20}
              style={{
                border: "1px solid #114c38",
                backgroundColor: "transparent",
                color: "#114c38",
                fontFamily: "Alexandria",
                fontWeight: 400,
                fontSize: 20,
                textTransform: "capitalize",
                borderRadius: 6,
              }}
            >
              View Profile
            </Button>
          </Flex>
        </Container>
      </Box>
      <RelatedArticlesCarousel articles={relatedArticles} />
      <NewsletterSection />
    </Stack>
  );
}
