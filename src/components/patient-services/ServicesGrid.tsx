"use client";

import { Box, Container, SimpleGrid } from "@mantine/core";
import { ServiceCard } from "./ServiceCard";

const services = [
  {
    id: "appointments",
    icon: "/svgs/patient_support/appointment.svg",
    title: "APPOINTMENTS",
    description: "Make your next appointment here",
    href: "/patient-services/appointments",
  },
  {
    id: "insurance",
    icon: "/svgs/patient_support/insurance.svg",
    title: "INSURANCE",
    description: "See our list of insurance partners",
    href: "/patient-services/insurance",
  },
  {
    id: "pharmacy",
    icon: "/svgs/patient_support/pharmacy.svg",
    title: "PHARMACY",
    description: "Get answers about prescription",
    href: "/patient-services/pharmacy",
  },
  {
    id: "help",
    icon: "/svgs/patient_support/help.svg",
    title: "GENERAL HELP",
    description: "Get help from one of our assistants",
    href: "/patient-services/help",
  },
];

export function ServicesGrid() {
  return (
    <Box bg="white" py={120} pb={120}>
      <Container size={1600} px={160}>
        <SimpleGrid cols={4} spacing={40}>
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
              href={service.href}
            />
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
