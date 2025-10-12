"use client";

import { Box, Text } from "@mantine/core";
import Image from "next/image";

interface TimelineItem {
  year: string;
  description: string;
  position: "top" | "bottom";
  isOrange?: boolean;
}

const timelineData: TimelineItem[] = [
  {
    year: "1997",
    description: "Dr.Rafi Kot opened the first clinic in HN",
    position: "bottom",
  },
  {
    year: "2000",
    description: "First clinic in Diamond Plaza HCMC",
    position: "top",
  },
  {
    year: "2004",
    description: "Danang clinic",
    position: "bottom",
  },
  {
    year: "2007",
    description: "Care1 Check up Center in HCMC",
    position: "top",
  },
  {
    year: "2016",
    description: "First Certified Emergency Service in VN *9999",
    position: "bottom",
  },
  {
    year: "2021",
    description: "D7 clinic  Check up Center in HCMC",
    position: "top",
  },
  {
    year: "Now",
    description:
      "FMP continues to spear head with new technology & serve wider patients needs with multi specialties doctors",
    position: "bottom",
    isOrange: true,
  },
];

export function TimelineSection() {
  return (
    <Box bg="white" py={80} maw={1600} mx="auto" style={{ overflow: "hidden" }}>
      <Box
        style={{
          position: "relative",
          display: "flex",
          alignItems: "stretch",
          justifyContent: "center",
          minHeight: 420,
        }}
      >
        <Box
          style={{
            position: "absolute",
            top: "50%",
            left: 0,

            width: "100%",

            height: 2,
            background: "#114c38",
            zIndex: 1,
          }}
        />

        {/* Arrow at the end */}
        <Box
          style={{
            position: "absolute",
            top: "50%",
            right: 31,
            transform: "translateY(-50%)",
            zIndex: 2,
          }}
        >
          <Image
            src="/svgs/about-us/timeline-arrow.svg"
            alt=""
            width={11}
            height={24}
          />
        </Box>

        <Box
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: 0,
            position: "relative",
            zIndex: 2,
          }}
        >
          {timelineData.map((item, index) => (
            <Box
              key={item.year}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: item.year === "Now" ? 320 : 240,
                position: "relative",
                ...(item.position === "bottom"
                  ? { paddingTop: 150 }
                  : { paddingBottom: 150 }),
              }}
            >
              {item.position === "top" ? (
                <>
                  <Box
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                      marginBottom: 60,
                    }}
                  >
                    <Text
                      fz={20}
                      fw={300}
                      lh={1.5}
                      c="#373737"
                      ff="Alexandria"
                      ta="center"
                      style={{ width: "100%" }}
                    >
                      {item.description}
                    </Text>
                    <Image
                      src="/svgs/about-us/timeline-dot-orange.svg"
                      alt=""
                      width={10}
                      height={10}
                    />
                    <Image
                      src="/svgs/about-us/timeline-line-dashed.svg"
                      alt=""
                      width={2}
                      height={90}
                    />
                  </Box>

                  <Text
                    fz={30}
                    fw={500}
                    lh={1.4}
                    c="#114c38"
                    ff="Alexandria"
                    style={{ textAlign: "center" }}
                  >
                    {item.year}
                  </Text>
                </>
              ) : (
                <>
                  {/* Year at top */}
                  <Text
                    fz={30}
                    fw={500}
                    lh={1.4}
                    c={item.isOrange ? "#f68d2b" : "#114c38"}
                    ff="Alexandria"
                    style={{ textAlign: "center", marginBottom: 30 }}
                  >
                    {item.year}
                  </Text>
                  {/* Content at bottom */}
                  <Box
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      width: "100%",
                    }}
                  >
                    <Image
                      src="/svgs/about-us/timeline-line-dashed.svg"
                      alt=""
                      width={2}
                      height={90}
                    />
                    <Image
                      src="/svgs/about-us/timeline-dot-orange.svg"
                      alt=""
                      width={10}
                      height={10}
                    />
                    <Text
                      fz={20}
                      fw={300}
                      lh={1.5}
                      c="#373737"
                      ff="Alexandria"
                      ta="center"
                      style={{ width: "100%" }}
                    >
                      {item.description}
                    </Text>
                  </Box>
                </>
              )}

              {/* Main dot on the line */}
              <Box
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  zIndex: 3,
                }}
              >
                {item.isOrange ? (
                  <Box
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "#F68D2B",
                    }}
                  />
                ) : (
                  <Image
                    src="/svgs/about-us/timeline-dot.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
