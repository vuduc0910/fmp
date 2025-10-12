"use client";

import { Box, Button, Checkbox, Flex, Stack, Text } from "@mantine/core";
import { IconArrowUpRight } from "@tabler/icons-react";
import Link from "next/link";
import { useState } from "react";

export function TermsSection() {
  const [agreedToTerms, setAgreedToTerms] = useState(true);

  return (
    <Stack gap={40} w="100%">
      <Box
        style={{
          border: "1px solid #585858",
          backgroundColor: "white",
          height: 340,
          position: "relative",
        }}
      >
        <Box
          style={{
            height: "100%",
            overflow: "auto",
            padding: "40px 40px 20px 40px",
          }}
        >
          <Stack gap={20}>
            <Text
              size="24px"
              fw={500}
              lh={1.4}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Terms of Service: Emergency Ambulance Service
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              These Terms of Service govern your use of the Emergency Ambulance
              Service provided by Family Medical Practice. By using our
              Emergency Ambulance Service, you agree to comply with these terms
              and conditions.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              1. Emergency Ambulance Service
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Our Emergency Ambulance Service is designed to provide timely
              medical assistance and transportation to individuals experiencing
              medical emergencies. This service is available 24/7 and is staffed
              by trained medical professionals.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              2. Eligibility
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Our Emergency Ambulance Service is available to individuals who
              require emergency medical assistance within the coverage area of
              Family Medical Practice. You must provide accurate and complete
              information when requesting our services.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              3. Service Limitations
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              While we strive to provide prompt and effective emergency medical
              assistance, there may be circumstances beyond our control that
              affect our ability to deliver services. These circumstances may
              include but are not limited to adverse weather conditions, traffic
              congestion, or other emergencies requiring prioritization of
              resources.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              4. Fees and Charges
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              As a *9999 member, you enjoy the following benefits: Unlimited
              emergency calls and ambulance dispatch services within Ho Chi Minh
              City (HCMC) during the validity of your coverage plan.
              Subscription fee: VND 575,000 per person per year. All emergency
              response services provided by *9999 are covered by your
              subscription. Fees will only be charged for medical evacuation
              services outside of HCMC. Additionally, please note that the
              facility to which you are transported may charge additional fees
              for medical attention.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              5. Consent to Treatment
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              By using our Emergency Ambulance Service, you consent to receive
              medical treatment as deemed necessary by our medical
              professionals. This may include but is not limited to emergency
              medical procedures, transportation to medical facilities, and
              administration of medication.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              6. Liability
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              Family Medical Practice and its affiliates shall not be liable for
              any damages, injuries, or losses arising from the use of our
              Emergency Ambulance Service, except to the extent caused by our
              gross negligence or willful misconduct.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              7. Indemnification
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              You agree to indemnify and hold harmless Family Medical Practice
              and its affiliates from any claims, damages, liabilities, or
              expenses arising from your use of our Emergency Ambulance Service.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              8. Amendments
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              We reserve the right to amend these Terms of Service at any time
              without prior notice. Any changes to these terms will be effective
              immediately upon posting on our website. Your continued use of our
              Emergency Ambulance Service after the posting of amended terms
              constitutes your acceptance of such changes.
            </Text>
            <Text
              size="20px"
              fw={600}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              9. Contact Us
            </Text>
            <Text
              size="20px"
              fw={300}
              lh={1.5}
              c="#373737"
              ff="var(--font-alexandria-sans)"
            >
              If you have any questions, concerns, or feedback regarding these
              Terms of Service or our Emergency Ambulance Service, please
              contact us at: [contact information]
            </Text>
          </Stack>
        </Box>
      </Box>

      <Flex gap={20} align="center">
        <Checkbox
          checked={agreedToTerms}
          onChange={(e) => setAgreedToTerms(e.currentTarget.checked)}
          styles={{
            root: {
              display: "flex",
              alignItems: "flex-start",
            },
            input: {
              borderRadius: 6,
              border: "1px solid #dedede",
              backgroundColor: agreedToTerms ? "#114c38" : "#dedede",
              cursor: "pointer",
              marginTop: 0,
            },
          }}
        />
        <Text
          size="20px"
          fw={300}
          lh={1.5}
          c="#373737"
          ff="var(--font-alexandria-sans)"
        >
          I have read and agreed with the{" "}
          <Text
            component={Link}
            href="/terms-and-conditions"
            size="22px"
            fw={400}
            lh={1.4}
            c="#373737"
            ff="var(--font-alexandria-sans)"
            td="underline"
            style={{ display: "inline" }}
          >
            Terms and Conditions
          </Text>
        </Text>
      </Flex>

      <Flex justify={"center"}>
        <Button
          component={Link}
          href="/patient-services/appointments-summary"
          w={160}
          h={60}
          bg="#114c38"
          style={{
            borderRadius: 6,
            border: "1px solid #010f1e",
            transition: "all 0.3s ease",
          }}
          styles={{
            root: {
              "&:hover": {
                backgroundColor: "#0d3a2a",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 12px rgba(17, 76, 56, 0.3)",
              },
              "&:hover .arrow-icon": {
                transform: "translate(4px, -4px)",
              },
              "&:active": {
                transform: "translateY(0)",
                boxShadow: "0 2px 6px rgba(17, 76, 56, 0.2)",
              },
            },
          }}
          rightSection={
            <Box
              className="arrow-icon"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.3s ease",
              }}
            >
              <IconArrowUpRight size={24} />
            </Box>
          }
        >
          <Text
            size="20px"
            fw={400}
            lh={1.5}
            c="white"
            ff="var(--font-alexandria-sans)"
            tt="capitalize"
          >
            Next
          </Text>
        </Button>
      </Flex>
    </Stack>
  );
}
