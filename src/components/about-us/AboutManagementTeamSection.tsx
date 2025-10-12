"use client";
import { Box, Text, SimpleGrid } from "@mantine/core";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

interface TeamMember {
  name: string;
  position: string;
  image: string;
  profileUrl: string;
}

const teamData: TeamMember[] = [
  {
    name: "Dr. Rafi Kot",
    position: "CEO and Founder",
    image: "/images/7e4da1e858ecd217c381275e54d3844560ac583f.png",
    profileUrl: "/doctors/1",
  },
  {
    name: "Dr. Bui Nghia Thinh",
    position: "Head of Emergency Medicine",
    image: "/images/ab3f20ec449c1f93d5bf08d4971fedec810a12bd.png",
    profileUrl: "/doctors/2",
  },
];

export function AboutManagementTeamSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <Box bg="white" py={120}>
      <Box maw={1600} mx="auto">
        <Box mb={60}>
          <Text
            fz={60}
            fw={600}
            lh={1.2}
            c="#114c38"
            ff="Alexandria"
            ta="center"
          >
            MANAGEMENT TEAM
          </Text>
        </Box>

        <SimpleGrid cols={2} spacing={40} maw={1200} mx="auto">
          {teamData.map((member, index) => (
            <Box
              key={index}
              pos="relative"
              h={800}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <Box pos="relative" w="100%" h="100%">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  style={{
                    objectFit: "cover",
                  }}
                />
                <Box
                  pos="absolute"
                  bottom={0}
                  left={0}
                  right={0}
                  h="100%"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0) 60.76%, rgba(0,0,0,0.7) 100%)",
                  }}
                />
              </Box>

              <Box
                pos="absolute"
                bottom={0}
                left={0}
                right={0}
                p={30}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <Text fz={24} fw={500} lh={1.4} c="white" ff="Alexandria">
                  {member.name}
                </Text>
                <Text fz={20} fw={300} lh={1.5} c="white" ff="Alexandria">
                  {member.position}
                </Text>

                {/* View Profile button - shown on hover */}
                <Box
                  style={{
                    background: "rgba(128, 128, 128, 0.8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px 44px",
                    marginTop: 0,
                    opacity: hoveredIndex === index ? 1 : 0,
                    transition: "opacity 0.3s ease-in-out",
                  }}
                  component={Link}
                  href={member.profileUrl}
                >
                  <Text
                    fz={20}
                    fw={400}
                    lh={1.5}
                    c="white"
                    ff="Alexandria"
                    style={{ textTransform: "capitalize" }}
                  >
                    View Profile
                  </Text>
                </Box>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
