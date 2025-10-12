import { Box, Container, Divider, Flex, Stack, Text } from "@mantine/core";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    icon: "/svgs/patient-support/appointment.svg",
    title: "APPOINTMENTS",
    description: "Make your next appointment here",
    href: "/patient-services/appointments",
  },
  {
    icon: "/svgs/patient-support/insurance.svg",
    title: "INSURANCE AND DIRECT BILLING",
    description: "See our list of insurance partners",
    href: "/patient-services/insurance",
  },
  {
    icon: "/svgs/patient-support/pharmacy.svg",
    title: "PHARMACY",
    description: "Get answers about prescription",
    href: "/patient-services/pharmacy",
  },
  {
    icon: "/svgs/patient-support/help.svg",
    title: "GENERAL HELP",
    description: "Get help from one of our assistants",
    href: "/patient-services/help",
  },
];

export default function PatientServicesSection() {
  return (
    <Box bg="white" pt={160} pb={80}>
      <Container size={1600} px={160}>
        <Stack gap={40}>
          <Text
            size="60px"
            fw={600}
            lh={1.2}
            c="#114c38"
            ff="Alexandria, sans-serif"
            ta="center"
          >
            PATIENT SUPPORT SERVICES
          </Text>

          <Flex align="center" justify="center" gap={0}>
            {services.map((service, index) => (
              <Flex key={service.title} align="center">
                <Link
                  href={service.href}
                  style={{ textDecoration: "none" }}
                  className="service-link"
                >
                  <Stack
                    gap={20}
                    align="center"
                    w={400}
                    h={202}
                    px={60}
                    pt={20}
                    pb={0}
                    style={{
                      cursor: "pointer",
                      transition:
                        "transform 0.3s ease, background-color 0.3s ease",
                    }}
                    className="service-item"
                  >
                    <Box
                      w={60}
                      h={60}
                      style={{
                        position: "relative",
                        flexShrink: 0,
                      }}
                    >
                      <Image
                        src={service.icon}
                        alt={service.title}
                        width={60}
                        height={60}
                        style={{ display: "block" }}
                      />
                    </Box>

                    <Stack gap={10} align="center" ta="center">
                      <Text
                        size="24px"
                        fw={500}
                        lh={1.4}
                        c="#114c38"
                        ff="Alexandria, sans-serif"
                      >
                        {service.title}
                      </Text>
                      <Text
                        size="16px"
                        fw={300}
                        lh={1.5}
                        c="#373737"
                        ff="Alexandria, sans-serif"
                      >
                        {service.description}
                      </Text>
                    </Stack>
                  </Stack>
                </Link>

                {index < services.length - 1 && (
                  <Divider orientation="vertical" h={80} color="#373737" />
                )}
              </Flex>
            ))}
          </Flex>

          <style jsx global>{`
            .service-item:hover {
              transform: translateY(-5px);
              background-color: rgba(17, 76, 56, 0.05);
            }
          `}</style>
        </Stack>
      </Container>
    </Box>
  );
}
