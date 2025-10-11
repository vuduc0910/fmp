"use client";

import { useState } from "react";
import { Box, Stack, Text, Flex, Button } from "@mantine/core";
import { IconArrowUpRight, IconChevronDown } from "@tabler/icons-react";
import "./jobOpenings.css";

interface JobItemProps {
  title: string;
  location: string;
  isNew?: boolean;
}

function JobItem({ title, location, isNew }: JobItemProps) {
  return (
    <Box
      w="100%"
      py={10}
      className={isNew ? "job-item-new" : ""}
      style={{
        borderBottom: "1px solid #373737",
      }}
    >
      <Flex align="center" justify="space-between" py={8}>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={500}
          fz="24px"
          lh={1.4}
          c="#373737"
          flex={1}
        >
          {title}
        </Text>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={300}
          fz="20px"
          lh={1.5}
          c="#373737"
          w={420}
        >
          {location}
        </Text>
        <Button
          bg="#114c38"
          h={54}
          px={20}
          style={{ borderRadius: 6 }}
          rightSection={<IconArrowUpRight size={24} />}
          styles={{
            root: {
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "#0d3a2a",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 12px rgba(17, 76, 56, 0.3)",
              },
            },
            section: {
              transition: "transform 0.3s ease",
            },
          }}
        >
          <Text
            ff="var(--font-alexandria-sans)"
            fw={400}
            fz="20px"
            lh={1.5}
            c="white"
            tt="capitalize"
          >
            More
          </Text>
        </Button>
      </Flex>
    </Box>
  );
}

const ALL_JOBS = [
  { title: "Korean Marketing Manager", location: "Ho Chi Minh City" },
  { title: "Korean Client Liaison", location: "Ho Chi Minh City" },
  { title: "Digital Marketing Specialist", location: "Ho Chi Minh City" },
  { title: "Marketing Assistant Executive", location: "Ho Chi Minh City" },
  {
    title: "Sales, Marketing & Communications Manager",
    location: "Danang",
  },
  { title: "Dot net development Manager", location: "Ho Chi Minh City" },
  { title: "Emergency Dispatcher Position", location: "Ho Chi Minh City" },
  {
    title: "Internal Medicine Doctor - Ambulance Doctor",
    location: "Ho Chi Minh City",
  },
  { title: "System Administration Supervisor", location: "Hanoi" },
  { title: "Nurse", location: "Hanoi" },
  { title: "Graphic Designer", location: "Ho Chi Minh City" },
  { title: "Receptionist – Night Shift", location: "Hanoi" },
  { title: "Customer Care Representative", location: "Ho Chi Minh City" },
  { title: "Dentist", location: "Hanoi" },
  { title: "HR and Admin Recruitment", location: "Hanoi" },
  { title: "Senior Software Engineer", location: "Ho Chi Minh City" },
  { title: "Product Manager", location: "Hanoi" },
  { title: "Data Analyst", location: "Ho Chi Minh City" },
  { title: "UI/UX Designer", location: "Danang" },
  { title: "Business Development Manager", location: "Ho Chi Minh City" },
];

const INITIAL_DISPLAY_COUNT = 10;
const LOAD_MORE_COUNT = 5;

export function JobOpeningsSection() {
  const [displayCount, setDisplayCount] = useState(INITIAL_DISPLAY_COUNT);
  const [lastLoadedIndex, setLastLoadedIndex] = useState(INITIAL_DISPLAY_COUNT);

  const visibleJobs = ALL_JOBS.slice(0, displayCount);
  const hasMore = displayCount < ALL_JOBS.length;

  const handleLoadMore = () => {
    const newCount = Math.min(displayCount + LOAD_MORE_COUNT, ALL_JOBS.length);
    setLastLoadedIndex(displayCount);
    setDisplayCount(newCount);
  };

  return (
    <Box w="100%" bg="white" pt={120} px={160}>
      <Stack gap={40}>
        <Text
          ff="var(--font-alexandria-sans)"
          fw={600}
          fz="60px"
          lh={1.2}
          c="#114c38"
          ta="center"
        >
          JOB OPENINGS
        </Text>

        <Flex align="flex-start" gap={40}>
          <Stack w={400} pt={10} pr={40}>
            <Stack gap={20}>
              <Text
                ff="var(--font-alexandria-sans)"
                fw={500}
                fz="30px"
                lh={1.4}
                c="#373737"
              >
                We are hiring
              </Text>
              <Text
                ff="var(--font-alexandria-sans)"
                fw={300}
                fz="16px"
                lh={1.5}
                c="#585858"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
                vulputate libero et velit interdum, ac aliquet odio mattis.
              </Text>
            </Stack>
          </Stack>

          <Stack flex={1}>
            {visibleJobs.map((job, index) => (
              <JobItem
                key={index}
                title={job.title}
                location={job.location}
                isNew={index >= lastLoadedIndex}
              />
            ))}

            {hasMore && (
              <Flex justify="center" py={80}>
                <Button
                  variant="outline"
                  h={54}
                  px={20}
                  onClick={handleLoadMore}
                  style={{
                    borderRadius: 6,
                  }}
                  styles={{
                    root: {
                      borderColor: "#114c38",
                      color: "#114c38",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        backgroundColor: "#114c38",
                        borderColor: "#114c38",
                        color: "white",
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 8px rgba(17, 76, 56, 0.2)",
                      },
                    },
                    section: {
                      transition: "color 0.3s ease",
                    },
                  }}
                  rightSection={<IconChevronDown size={24} />}
                >
                  <Text
                    ff="var(--font-alexandria-sans)"
                    fw={400}
                    fz="20px"
                    lh={1.5}
                    tt="uppercase"
                  >
                    LOAD MORE
                  </Text>
                </Button>
              </Flex>
            )}
          </Stack>
        </Flex>
      </Stack>
    </Box>
  );
}
