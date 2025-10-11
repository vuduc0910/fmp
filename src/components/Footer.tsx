"use client";

import { Box, Flex, Stack, Text, Divider } from "@mantine/core";
import Link from "next/link";
import "./footer.css";

const img = "/svgs/community.svg";

const img1 = "/svgs/talks.svg";
const img2 = "/svgs/station.svg";
const img3 = "/svgs/group.svg";
const img5 = "/svgs/_9999.svg";
const img7 = "/svgs/facebook.svg";

const img8 = "/svgs/instagram.svg";
const img9 = "/svgs/youtube.svg";
const img10 = "/svgs/linkedin.svg";

interface ContactInfo {
  location: string;
  phone: string;
}

interface MenuItem {
  label: string;
  href: string;
}

interface CommunityItem {
  icon: string;
  label: string;
  href: string;
}

interface FooterLink {
  label: string;
  href: string;
}

const FooterBottom = () => {
  const footerLinks: FooterLink[] = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Newsfeed", href: "/newsfeed" },
    { label: "Download", href: "/download" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Sitemap", href: "/sitemap" },
  ];

  return (
    <Box maw={1600} mx="auto" py={30}>
      <Flex justify="space-between" align="flex-start">
        {/* Copyright and Links */}
        <Flex gap={36}>
          <Text
            size="16px"
            fw={300}
            c="white"
            lh={1.5}
            ff="var(--font-alexandria-sans)"
          >
            © 2024 FMP Medical Group. All rights reserved.
          </Text>
          {footerLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              style={{ textDecoration: "none" }}
              className="footer-bottom-link"
            >
              <Text
                size="16px"
                fw={300}
                c="white"
                lh={1.5}
                ff="var(--font-alexandria-sans)"
                style={{ cursor: "pointer" }}
              >
                {link.label}
              </Text>
            </Link>
          ))}
        </Flex>

        {/* Social Media */}
        <Flex gap={16} align="center">
          <Text
            size="16px"
            fw={300}
            c="white"
            lh={1.5}
            ff="var(--font-alexandria-sans)"
          >
            Follow us
          </Text>
          <Link
            href="https://facebook.com"
            target="_blank"
            className="social-icon-link"
          >
            <Box w={24} h={24}>
              <img
                alt="Facebook"
                src={img7}
                style={{ width: "100%", height: "100%" }}
              />
            </Box>
          </Link>
          <Link
            href="https://instagram.com"
            target="_blank"
            className="social-icon-link"
          >
            <Box w={24} h={24}>
              <img
                alt="Instagram"
                src={img8}
                style={{ width: "100%", height: "100%" }}
              />
            </Box>
          </Link>
          <Link
            href="https://youtube.com"
            target="_blank"
            className="social-icon-link"
          >
            <Box w={24} h={24}>
              <img
                alt="YouTube"
                src={img9}
                style={{ width: "100%", height: "100%" }}
              />
            </Box>
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            className="social-icon-link"
          >
            <Box w={24} h={24}>
              <img
                alt="LinkedIn"
                src={img10}
                style={{ width: "100%", height: "100%" }}
              />
            </Box>
          </Link>
        </Flex>
      </Flex>
    </Box>
  );
};

const ContactSection = () => {
  const hoChiMinhContacts: ContactInfo[] = [
    { location: "District 1 Medical Center", phone: "+84 28 3822 7848" },
    { location: "District 2 Medical Center", phone: "+84 28 3744 2000" },
    { location: "District 7 Medical Center", phone: "+84 28 5448 4544" },
    { location: "Care 1", phone: "+84 28 3514 0757" },
  ];

  const otherCities = [
    { city: "FMP Hanoi", phone: "+84 24 3843 0748" },
    { city: "FMP Danang", phone: "+84 236 3582 699" },
  ];

  return (
    <Stack gap={80} py={60}>
      {/* Ho Chi Minh City Section */}
      <Stack gap={20}>
        <Text
          size="30px"
          fw={500}
          c="#23996f"
          lh={1.4}
          ff="var(--font-alexandria-sans)"
        >
          FMP Ho Chi Minh City
        </Text>
        <Stack gap={10}>
          {hoChiMinhContacts.map((contact, index) => (
            <Flex key={index} gap={20} align="center">
              <Text
                fz={18}
                fw={300}
                c="white"
                lh={1.5}
                w={252}
                ff="var(--font-alexandria-sans)"
              >
                {contact.location}
              </Text>
              <Flex
                align={"center"}
                justify={"center"}
                className="phone-button"
                style={{ border: "1px solid white", borderRadius: 100 }}
                w={165}
                h={36}
              >
                <Text
                  fz={16}
                  fw={300}
                  c="white"
                  component={Link}
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  lh={1.5}
                  ff="var(--font-alexandria-sans)"
                >
                  {contact.phone}
                </Text>
              </Flex>
            </Flex>
          ))}
        </Stack>
      </Stack>

      {/* Hanoi and Danang Section */}
      <Flex gap={60}>
        {otherCities.map((city, index) => (
          <Stack key={index} gap={20}>
            <Text
              size="30px"
              fw={500}
              c="#23996f"
              lh={1.4}
              ff="var(--font-alexandria-sans)"
            >
              {city.city}
            </Text>
            <Flex
              align={"center"}
              justify={"center"}
              className="phone-button"
              style={{ border: "1px solid white", borderRadius: 100 }}
              w={165}
              h={36}
            >
              <Text
                fz={16}
                fw={300}
                c="white"
                component={Link}
                href={`tel:${city.phone.replace(/\s+/g, "")}`}
                lh={1.5}
                ff="var(--font-alexandria-sans)"
              >
                {city.phone}
              </Text>
            </Flex>
          </Stack>
        ))}
      </Flex>
    </Stack>
  );
};

const MenuSection = () => {
  const menuItems: { column1: MenuItem[]; column2: MenuItem[] } = {
    column1: [
      { label: "ABOUT US", href: "/about" },
      { label: "OUR DOCTORS", href: "/doctors" },
      { label: "CLINICAL SERVICES", href: "/clinical-services" },
      { label: "PATIENT SERVICES", href: "/patient-services" },
    ],
    column2: [
      { label: "CONDITIONS & TREATMENTS", href: "/conditions-treatments" },
      { label: "MEMBERSHIP", href: "/membership" },
      { label: "BLOG", href: "/blog" },
      { label: "CONTACT US", href: "/contact" },
    ],
  };

  return (
    <Stack gap={80} py={60}>
      {/* Menu */}
      <Stack gap={10}>
        <Text
          size="30px"
          fw={500}
          c="#23996f"
          lh={1.4}
          ff="var(--font-alexandria-sans)"
        >
          Menu
        </Text>
        <Flex gap={10}>
          <Stack gap={20} pt={7} style={{ flex: 1 }}>
            {menuItems.column1.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                style={{ textDecoration: "none" }}
                className="footer-menu-link"
              >
                <Text
                  fz={18}
                  fw={600}
                  c="white"
                  lh={1.5}
                  ff="var(--font-alexandria-sans)"
                  style={{ cursor: "pointer" }}
                >
                  {item.label}
                </Text>
              </Link>
            ))}
          </Stack>
          <Stack gap={20} pt={7} style={{ flex: 1 }}>
            {menuItems.column2.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                style={{ textDecoration: "none" }}
                className="footer-menu-link"
              >
                <Text
                  fz={18}
                  fw={600}
                  c="white"
                  lh={1.5}
                  ff="var(--font-alexandria-sans)"
                  style={{ cursor: "pointer" }}
                >
                  {item.label}
                </Text>
              </Link>
            ))}
          </Stack>
        </Flex>
      </Stack>

      {/* FMP Community */}
      <Stack gap={20}>
        <Text
          size="30px"
          fw={500}
          c="#23996f"
          lh={1.4}
          ff="var(--font-alexandria-sans)"
        >
          FMP Community
        </Text>
        <Flex gap={20}>
          <Flex gap={20}>
            <Stack
              gap={10}
              w={120}
              h={112}
              align="center"
              justify="center"
              className="community-item"
            >
              <Box w={54} h={54}>
                <img
                  alt="Supporting Community"
                  src={img}
                  style={{ width: "100%", height: "100%" }}
                />
              </Box>
              <Text
                size="16px"
                fw={300}
                c="white"
                lh={1.5}
                ta="center"
                ff="var(--font-alexandria-sans)"
              >
                Supporting Community
              </Text>
            </Stack>
            <Stack
              gap={10}
              w={120}
              align="center"
              justify="center"
              className="community-item"
            >
              <Box w={54} h={54}>
                <img
                  alt="Medical Health Talks"
                  src={img1}
                  style={{ width: "100%", height: "100%" }}
                />
              </Box>
              <Text
                size="16px"
                fw={300}
                c="white"
                lh={1.5}
                ta="center"
                ff="var(--font-alexandria-sans)"
              >
                Medical Health
                <br />
                Talks & Courses
              </Text>
            </Stack>
          </Flex>
          <Flex gap={20}>
            <Stack
              gap={10}
              w={120}
              h={112}
              align="center"
              justify="center"
              className="community-item"
            >
              <Box w={64} h={54}>
                <img
                  alt="Medical Stations"
                  src={img2}
                  style={{ width: "100%", height: "100%" }}
                />
              </Box>
              <Text
                size="16px"
                fw={300}
                c="white"
                lh={1.5}
                ta="center"
                ff="var(--font-alexandria-sans)"
              >
                Medical Stations
              </Text>
            </Stack>
            <Stack
              gap={10}
              w={120}
              h={112}
              align="center"
              justify="center"
              className="community-item"
            >
              <Box w={50} h={54}>
                <img
                  alt="Careers at FMP Group"
                  src={img3}
                  style={{ width: "100%", height: "100%" }}
                />
              </Box>
              <Text
                size="16px"
                fw={300}
                c="white"
                lh={1.5}
                ta="center"
                ff="var(--font-alexandria-sans)"
              >
                Careers at FMP Group
              </Text>
            </Stack>
          </Flex>
        </Flex>
      </Stack>
    </Stack>
  );
};

const EmergencySection = () => {
  return (
    <Stack py={60} align="center" justify="space-between" h="100%">
      {/* Emergency Call Center */}
      <Stack gap={15} align="center">
        <Text
          ta="center"
          c="white"
          ff="var(--font-alexandria-sans)"
          style={{ lineHeight: 1.4 }}
        >
          <Text component="span" size="30px" fw={500} display="block">
            EMERGENCY
          </Text>
          <Text component="span" size="18px" fw={400} display="block">
            CALL CENTER
          </Text>
        </Text>
        <Box w={125} h={30}>
          <img
            alt="*9999"
            src={img5}
            style={{ width: "100%", height: "100%" }}
          />
        </Box>
      </Stack>

      {/* Business License */}
      <Stack gap={20} align="center">
        <Text
          size="16px"
          fw={300}
          c="white"
          lh={1.5}
          ta="center"
          ff="var(--font-alexandria-sans)"
        >
          Business Name
          <br />
          License Number: 411043000685
        </Text>
      </Stack>
    </Stack>
  );
};

export function Footer() {
  return (
    <Box bg="#114c38" w="100%">
      {/* Main Content */}
      <Box maw={1600} mx="auto" px={40}>
        <Flex w={"100%"} justify="space-between" align="flex-start">
          {/* Contact Numbers */}
          <ContactSection />

          {/* Vertical Divider */}
          <Divider
            orientation="vertical"
            color="rgba(255, 255, 255, 0.2)"
            style={{ alignSelf: "stretch" }}
          />

          {/* Menu and Community */}
          <MenuSection />

          {/* Vertical Divider */}
          <Divider
            orientation="vertical"
            color="rgba(255, 255, 255, 0.2)"
            style={{ alignSelf: "stretch" }}
          />

          {/* Emergency Call Center */}
          <EmergencySection />
        </Flex>
      </Box>

      {/* Horizontal Divider */}
      <Divider color="rgba(255, 255, 255, 0.2)" size={1} />

      {/* Footer Bottom */}
      <FooterBottom />

      <Divider color="rgba(255, 255, 255, 0.2)" size={1} />
    </Box>
  );
}
