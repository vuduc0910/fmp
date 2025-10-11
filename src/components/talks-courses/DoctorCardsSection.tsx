"use client";

import { Box, Container, Flex, Stack, Text, Divider } from "@mantine/core";
import Image from "next/image";
import { useState } from "react";

interface DoctorCardProps {
  image: string;
  name: string;
  specialty: string;
  description: string;
}

function DoctorCard({ image, name, specialty, description }: DoctorCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      w={385}
      h={480}
      pos="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        overflow: "hidden",
        borderRadius: 0,
        cursor: "pointer",
      }}
    >
      {/* Background Image */}
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          zIndex: 1,
        }}
      >
        <Image
          src={image}
          alt={name}
          fill
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </Box>

      {/* Gradient Overlay */}
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 60.76%, rgba(0,0,0,1) 100%)",
          zIndex: 2,
        }}
      />

      {/* Doctor Info - Normal State */}
      {!isHovered && (
        <Box
          pos="absolute"
          bottom={0}
          left={0}
          right={0}
          p={30}
          style={{
            zIndex: 3,
          }}
        >
          <Stack gap={10}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={500}
              fz="24px"
              lh={1.4}
              c="white"
            >
              {name}
            </Text>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={300}
              fz="20px"
              lh={1.5}
              c="white"
            >
              {specialty}
            </Text>
          </Stack>
        </Box>
      )}

      {/* Doctor Info - Hover State */}
      <Box
        pos="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        p={30}
        style={{
          background: "rgba(0,0,0,0.8)",
          zIndex: 3,
          transform: isHovered ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.4s ease-in-out",
        }}
      >
        <Flex direction="column" h="100%" justify="space-between">
          <Stack gap={10}>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={500}
              fz="24px"
              lh={1.4}
              c="white"
            >
              {name}
            </Text>
            <Text
              ff="var(--font-alexandria-sans)"
              fw={300}
              fz="20px"
              lh={1.5}
              c="white"
            >
              {specialty}
            </Text>

            <Box py={10} pt={10}>
              <Divider color="white" opacity={0.3} mb={20} />
              <Text
                ff="var(--font-alexandria-sans)"
                fw={300}
                fz="16px"
                lh={1.5}
                c="white"
              >
                {description}
              </Text>
            </Box>
          </Stack>

          {/* View Profile Button */}
          <Box
            bg="grey"
            py={10}
            px={44}
            style={{
              textAlign: "center",
            }}
          >
            <Text
              ff="var(--font-alexandria-sans)"
              fw={500}
              fz="16px"
              lh={1.5}
              c="white"
            >
              View Profile
            </Text>
          </Box>
        </Flex>
      </Box>
    </Box>
  );
}

const DOCTORS = [
  {
    image: "/images/doctors/1.png",
    name: "Dr. Jane Li Shadwell",
    specialty: "Internal Medicine",
    description:
      "Experienced in comprehensive internal medicine with a focus on preventive care and chronic disease management.",
  },
  {
    image: "/images/doctors/2.png",
    name: "Dr. Kate Naumova",
    specialty: "Internist (Nutrition Subspecialty)",
    description:
      "Specializes in nutritional counseling and dietary management for optimal health and disease prevention.",
  },
  {
    image: "/images/doctors/3.png",
    name: "Dr. Pedro L. Trigo",
    specialty: "Internist (Nutrition Subspecialty)",
    description:
      "Expert in integrating nutrition science with internal medicine for holistic patient care.",
  },
  {
    image: "/images/doctors/4.png",
    name: "Dr. Nguyen Forton Guillaume Ngoc Kim",
    specialty: "Cardiologist",
    description:
      "Dedicated to heart health with expertise in cardiovascular disease prevention and treatment.",
  },
  {
    image: "/images/doctors/5.png",
    name: "Dr. Serge Gradstein",
    specialty: "Pediatrics and Infectious Disease",
    description:
      "Specializes in pediatric infectious diseases with extensive experience in child healthcare.",
  },
  {
    image: "/images/doctors/6.png",
    name: "Dr. Jonathan Halevy",
    specialty: "Pediatrician",
    description:
      "Committed to providing comprehensive healthcare for children from infancy through adolescence.",
  },
  {
    image: "/images/doctors/7.png",
    name: "Dr. Bui Nghia Thinh",
    specialty: "Emergency Medical Director",
    description:
      "Leads emergency care services with expertise in acute medical conditions and trauma management.",
  },
  {
    image: "/images/doctors/8.png",
    name: "Dr. Tran Thi Kim Nguyet",
    specialty: "Obstetrics, Gynecology and Women's Health",
    description:
      "Specializes in women's health throughout all life stages with compassionate care.",
  },
  {
    image: "/images/doctors/9.png",
    name: "Dr. Miguel de Seixas",
    specialty: "Psychiatrist",
    description:
      "Expert in mental health care with a holistic approach to psychiatric treatment and therapy.",
  },
  {
    image: "/images/doctors/10.png",
    name: "Dr. Truong Hoang Quy",
    specialty: "Pediatrician",
    description:
      "Dedicated to child health and development with a gentle, family-centered approach.",
  },
  {
    image: "/images/doctors/11.png",
    name: "Dr. Ruben Martinez-Castejon",
    specialty: "Internist (Dermatology Subspecialty)",
    description:
      "Combines internal medicine with dermatological expertise for comprehensive skin health care.",
  },
];

export function DoctorCardsSection() {
  return (
    <Box bg="white" px={160} pb={120}>
      <Container size={1600} p={0}>
        <Flex wrap="wrap" gap={20} justify="center">
          {DOCTORS.map((doctor, index) => (
            <DoctorCard
              key={index}
              image={doctor.image}
              name={doctor.name}
              specialty={doctor.specialty}
              description={doctor.description}
            />
          ))}
        </Flex>
      </Container>
    </Box>
  );
}
