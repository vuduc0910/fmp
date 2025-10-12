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
  width: number;
  height: number;
}

interface FooterLink {
  label: string;
  href: string;
}

const FooterBottom = () => {
  const footerLinks: FooterLink[] = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Newsfeed", href: "/newsfeed" },
    { label: "Download", href: "/download" },
    { label: "Disclaimer", href: "/disclaimer" },
    // { label: "Sitemap", href: "/sitemap" },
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
      { label: "ABOUT US", href: "/about-us" },
      { label: "OUR DOCTORS", href: "/doctors" },
      { label: "CLINICAL SERVICES", href: "/clinical-services" },
      { label: "PATIENT SERVICES", href: "/patient-services" },
    ],
    column2: [
      { label: "CONDITIONS & TREATMENTS", href: "/conditions-treatments" },
      { label: "MEMBERSHIP", href: "/membership" },
      { label: "BLOG", href: "/blog" },
      { label: "CONTACT US", href: "/contact-us" },
    ],
  };

  const communityItems: CommunityItem[] = [
    {
      icon: img,
      label: "Supporting Community",
      href: "/supporting-community",
      width: 54,
      height: 54,
    },
    {
      icon: img1,
      label: "Medical Health\nTalks & Courses",
      href: "/talks-courses",
      width: 54,
      height: 54,
    },
    {
      icon: img2,
      label: "Medical Stations",
      href: "/medical-station",
      width: 64,
      height: 54,
    },
    {
      icon: img3,
      label: "Careers at FMP Group",
      href: "/careers",
      width: 50,
      height: 54,
    },
  ];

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
        <Flex gap={20} wrap="wrap">
          {communityItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              style={{ textDecoration: "none" }}
              className="community-item-link"
            >
              <Stack
                gap={10}
                w={120}
                h={112}
                align="center"
                justify="center"
                className="community-item"
              >
                <Box w={item.width} h={item.height}>
                  <img
                    alt={item.label}
                    src={item.icon}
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
                  style={{ whiteSpace: "pre-line" }}
                >
                  {item.label}
                </Text>
              </Stack>
            </Link>
          ))}
        </Flex>
      </Stack>
    </Stack>
  );
};

const EmergencySection = () => {
  return (
    <Stack py={60} align="center" justify="space-between" h="100%">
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
      <Box maw={1600} mx="auto" px={40}>
        <Flex w={"100%"} justify="space-between" align="flex-start">
          <ContactSection />

          <Divider
            orientation="vertical"
            color="rgba(255, 255, 255, 0.2)"
            style={{ alignSelf: "stretch" }}
          />

          <MenuSection />

          <Divider
            orientation="vertical"
            color="rgba(255, 255, 255, 0.2)"
            style={{ alignSelf: "stretch" }}
          />

          <EmergencySection />
        </Flex>
      </Box>

      <Divider color="rgba(255, 255, 255, 0.2)" size={1} />

      <FooterBottom />

      <Divider color="rgba(255, 255, 255, 0.2)" size={1} />
    </Box>
  );
}
