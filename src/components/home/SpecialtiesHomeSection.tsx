"use client";

import { useState } from "react";
import { Box, Container, SimpleGrid, Stack, Text } from "@mantine/core";
import { Collapse } from "@/components/common/Collapse";
import CategoryFilterBar from "./CategoryFilterBar";

interface Specialty {
  title: string;
  content: string;
}

const specialtiesByDistrict: Record<string, Specialty[]> = {
  all: [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Gastroenterology (Endoscopies and Pillcam)",
      content:
        "Advanced diagnostic and therapeutic procedures for digestive system disorders, including endoscopy and PillCam technology.",
    },
    {
      title: "Hepatology",
      content:
        "Specialized care for liver diseases, including hepatitis, cirrhosis, and fatty liver disease.",
    },
    {
      title: "Psychiatry",
      content:
        "Mental health services including diagnosis, treatment, and counseling for various psychiatric conditions.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Dermatology",
      content:
        "Expert care for skin, hair, and nail conditions with both medical and cosmetic dermatology services.",
    },
    {
      title: "Obstetrics and Gynecology",
      content:
        "Complete women's health services including prenatal care, gynecological exams, and reproductive health.",
    },
    {
      title: "Imaging",
      content:
        "State-of-the-art diagnostic imaging including X-ray, ultrasound, CT scan, and MRI services.",
    },
    {
      title: "Physiotherapy",
      content:
        "Rehabilitation and physical therapy services to restore movement and function after injury or illness.",
    },
    {
      title: "Vaccinations",
      content:
        "Comprehensive vaccination services for all ages, including routine immunizations and travel vaccines.",
    },
    {
      title: "Laboratory Services",
      content:
        "Full-service laboratory providing accurate and timely diagnostic testing with international quality standards.",
    },
  ],
  "district-1": [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Cardiology",
      content:
        "Specialized heart care including ECG, echocardiogram, and cardiovascular disease management.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Dermatology",
      content:
        "Expert care for skin, hair, and nail conditions with both medical and cosmetic dermatology services.",
    },
    {
      title: "Vaccinations",
      content:
        "Comprehensive vaccination services for all ages, including routine immunizations and travel vaccines.",
    },
  ],
  "district-2": [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Gastroenterology (Endoscopies and Pillcam)",
      content:
        "Advanced diagnostic and therapeutic procedures for digestive system disorders, including endoscopy and PillCam technology.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Obstetrics and Gynecology",
      content:
        "Complete women's health services including prenatal care, gynecological exams, and reproductive health.",
    },
    {
      title: "Imaging",
      content:
        "State-of-the-art diagnostic imaging including X-ray, ultrasound, CT scan, and MRI services.",
    },
    {
      title: "Laboratory Services",
      content:
        "Full-service laboratory providing accurate and timely diagnostic testing with international quality standards.",
    },
  ],
  "district-7": [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Vaccinations",
      content:
        "Comprehensive vaccination services for all ages, including routine immunizations and travel vaccines.",
    },
    {
      title: "Laboratory Services",
      content:
        "Full-service laboratory providing accurate and timely diagnostic testing with international quality standards.",
    },
  ],
  hcmc: [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Gastroenterology (Endoscopies and Pillcam)",
      content:
        "Advanced diagnostic and therapeutic procedures for digestive system disorders, including endoscopy and PillCam technology.",
    },
    {
      title: "Psychiatry",
      content:
        "Mental health services including diagnosis, treatment, and counseling for various psychiatric conditions.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Dermatology",
      content:
        "Expert care for skin, hair, and nail conditions with both medical and cosmetic dermatology services.",
    },
  ],
  hanoi: [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Obstetrics and Gynecology",
      content:
        "Complete women's health services including prenatal care, gynecological exams, and reproductive health.",
    },
    {
      title: "Vaccinations",
      content:
        "Comprehensive vaccination services for all ages, including routine immunizations and travel vaccines.",
    },
  ],
  danang: [
    {
      title: "Emergency medicine 24/7 services",
      content:
        "Our 24/7 emergency medicine services provide immediate care for urgent medical conditions with experienced emergency physicians.",
    },
    {
      title: "General Internal Medicine",
      content:
        "Comprehensive primary care services for adults, including preventive care, diagnosis, and treatment of various medical conditions.",
    },
    {
      title: "Pediatrics",
      content:
        "Comprehensive healthcare services for infants, children, and adolescents from newborn to 18 years.",
    },
    {
      title: "Laboratory Services",
      content:
        "Full-service laboratory providing accurate and timely diagnostic testing with international quality standards.",
    },
  ],
};

export default function SpecialtiesHomeSection() {
  const [activeCategory, setActiveCategory] = useState("district-2");
  const specialties = specialtiesByDistrict[activeCategory] || [];

  return (
    <Box bg="white" py={80}>
      <Container size={1600} px={40}>
        <Stack gap={40}>
          <Stack gap={20} ta="center">
            <Text
              size="60px"
              fw={600}
              lh={1.2}
              c="#114c38"
              ff="Alexandria, sans-serif"
            >
              FMP SPECIALTIES
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="Alexandria, sans-serif"
            >
              FMP Medical Centers offer a full range of clinical services to
              ensure you get the right care when you need it.
            </Text>
          </Stack>

          <Stack>
            <CategoryFilterBar
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <SimpleGrid
              bg={"#f3f6f5"}
              p={20}
              cols={3}
              spacing={0}
              verticalSpacing={0}
            >
              {specialties.map((specialty) => (
                <Collapse
                  key={specialty.title}
                  title={specialty.title}
                  content={specialty.content}
                  defaultOpen={false}
                  titleSize="20px"
                  contentSize="16px"
                  hideBorder={true}
                />
              ))}
            </SimpleGrid>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
