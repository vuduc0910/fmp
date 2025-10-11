"use client";

import { Box, Container, Flex, Text, SimpleGrid } from "@mantine/core";
import { Collapse } from "../common/Collapse";

const HEALTH_TOPICS = [
  {
    title: "Women's Health on Fertility and Cancer",
    content:
      "A basic understanding of women's health and fertility issues including breast, ovarian and cervical cancer, as well as HPV vaccinations.",
  },
  {
    title: "Making Healthy Choices",
    content:
      "Smoking, alcohol and drugs, puberty, safe sex, safety, nutrition, plants in medicine, the environment. How we make choices about our health, and what impact these decisions have.",
  },
  {
    title: "Teenage Mental Health",
    content:
      "Stress, anxiety, and depression in teens—how to recognize the signs and provide support. Also covers bullying, self-harm, and emergencies/crises.",
  },
  {
    title: "Sexual Health",
    content:
      "Overview of major sexual health issues and how to minimize risk, including information about sexually transmitted infections.",
  },
  {
    title: "Stress and Sleep Management",
    content:
      "Definition and impact of stress and sleep deprivation on our general health, and how to manage their effects.",
  },
  {
    title: "Diabetes and Cholesterol",
    content:
      "Understanding blood cholesterol and how to lower the risks of heart disease through dietary means.",
  },
  {
    title: "Cardiovascular Risk",
    content: "Understanding risks and prevention.",
  },
  {
    title: "Managing Hypertension",
    content: "Diagnosis, prevention, and treatment.",
  },
  {
    title: "Cancer",
    content: "Lifestyle choices to reduce the risk of cancer.",
  },
  {
    title: "Healthy Nutrition",
    content:
      "The impact of good eating habits on your health and general wellbeing.",
  },
  {
    title: "Office Ergonomics",
    content: "The art of fitting the work environment to the person.",
  },
  {
    title: "Making your Child Smarter",
    content: "A pediatric approach to stimulating childhood intelligence.",
  },
  {
    title: "CPR & First Aid Awareness",
    content:
      "Learning techniques to help you react to medical emergencies and perhaps even save a life.",
  },
  {
    title: "Travel and Health",
    content:
      "Know the risks and protect your health and wellbeing while traveling domestically and abroad.",
  },
  {
    title: "Hepatitis and Liver Diseases",
    content:
      "Learn how to prevent and manage serious conditions of the liver, including information on living with liver cancer.",
  },
  {
    title: "Respiratory Disease",
    content:
      "Steps toward understanding and preventing illnesses of the respiratory tract.",
  },
  {
    title: "The Environment",
    content:
      "Different types of pollution and their effects on our environment.",
  },
  {
    title: "Safety",
    content: "Safety at home, on the road, in sports, and on the internet.",
  },
  {
    title: "Puberty",
    content:
      "What is puberty, what happens to the body, hormones, sex, emotions and conflict, the internet.",
  },
  {
    title: "Coughs & Cold Medicines",
    content:
      "How to care for children with persistent cough, and which medicines are truly effective.",
  },
  {
    title: "Smoking",
    content:
      "The dangers of smoking, second and third hand smoking, e-cigarettes, and why people smoke.",
  },
  {
    title: "Substance Abuse",
    content:
      "Important information about drugs, alcohol, and the psychological causes and impact of substance dependency.",
  },
  {
    title: "Antibiotics",
    content:
      "Issues with using antibiotics in Vietnam, including overprescriptions and over-the-counter medicines.",
  },
  {
    title: "Acne: Why Should we Treat it Early?",
    content:
      "Early treatment prevents the main consequences of acne—hyperpigmentation and scarring.",
  },
  {
    title: "Allergies and Anaphylaxis",
    content:
      "What allergies are and how to recognize and deal with an allergic reaction.",
  },
  {
    title: "Primary School Topics",
    content:
      "Staying healthy, the body's systems, water, plants in medicine, health and nutrition.",
  },
  {
    title: "Sleep",
    content: "Sleeping patterns and common sleeping problems.",
  },
  {
    title: "Vaccinations",
    content:
      "The importance of vaccines and which vaccination schedule to follow—and why.",
  },
  {
    title: "Sex Education",
    content:
      "Important information about sexuality and sexual health for adolescent children.",
  },
  {
    title: "Safe Sex",
    content:
      "Avoiding pregnancy, STDs, different kinds of contraception, the emergency pill.",
  },
  {
    title: "Toddler Adventures: Rashes, Warts and Bites",
    content:
      "Insights into frequent toddler medical conditions caused by viruses, bacteria, fungi or worms.",
  },
  {
    title: "Bugged: The Colorful World of Insect Bites",
    content:
      "Scabies, bed bugs, Paederus fuscipes, centipedes, sandflies, mosquitoes, ticks and other little creatures.",
  },
  {
    title: "Snow White Did Not Travel to the Tropics",
    content:
      "White skin exposed to the tropical sun can develop or trigger a number of medical conditions.",
  },
  {
    title: "Healthy Living for Students",
    content:
      "Physical activity, sleep, managing stress, and managing mental health.",
  },
  {
    title: "Fever in Children",
    content:
      "What to worry about and what NOT to worry about when your child has a fever.",
  },
  {
    title: "HIV",
    content:
      "Current understanding of the risks and available precautions against HIV/AIDS.",
  },
  {
    title: "Pediatric Nutrition",
    content: "Feeding disorders in babies and children.",
  },
  {
    title: "Pediatric Respiratory Disease",
    content: "Asthma, anaphylaxis and allergies.",
  },
  {
    title: "Skin Cancer",
    content: "Prevention and detection of skin cancer—understanding the risks.",
  },
  {
    title: "Child Sexual Abuse and Early Detection",
    content:
      "How to recognize the signs of child abuse and learn the facts to protect children at risk.",
  },
];

export function HealthTalkTopicsSection() {
  return (
    <Box bg="white" px={160} py={20}>
      <Container size={1600} p={0}>
        <Flex direction="column" gap={20}>
          {/* Header */}
          <Box pb={20}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={500}
              fz="40px"
              lh={1.3}
              c="#114c38"
              mb={40}
            >
              HEALTH TALK TOPICS
            </Text>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={300}
              fz="20px"
              lh={1.5}
              c="#373737"
            >
              We deliver presentations that can cover issues in general health,
              women's health, pediatric care, STIs, diet & nutrition, fitness &
              exercise, and stress management, among many others. Sample topics
              that have been well-received in the past include:
            </Text>
          </Box>

          {/* Topics Grid */}
          <SimpleGrid cols={3} spacing={20} verticalSpacing={0}>
            {HEALTH_TOPICS.map((topic, index) => (
              <Collapse
                key={index}
                title={topic.title}
                content={topic.content}
                defaultOpen={true}
              />
            ))}
          </SimpleGrid>
        </Flex>
      </Container>
    </Box>
  );
}
