'use client";';

import { ActionIcon, Box, Container, Flex, Group, Select } from "@mantine/core";
import { LogoHeader } from "./icon/LogoHeader";
import { IconSearch, IconChevronDown } from "@tabler/icons-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="w-full h-[100px] bg-transparent absolute top-0 left-0 z-50">
      <Container
        size={1600}
        display={"flex"}
        h={100}
        style={{
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box component={Link} href="/" style={{ textDecoration: "none" }}>
          <LogoHeader />
        </Box>
        <Flex align="center" gap={30}>
          <ActionIcon variant="white" radius="xl" c={"#114c38"}>
            <IconSearch size={16} />
          </ActionIcon>
          <Select
            styles={{
              input: {
                background: "transparent",
                color: "white",
                border: "none",
              },
              option: {
                color: "black",
              },
            }}
            checkIconPosition="right"
            data={["EN", "FR", "ES", "DE", "VI"]}
            defaultValue="EN"
            rightSection={<IconChevronDown size={16} color="white" />}
            w={80}
          />
        </Flex>
      </Container>
    </header>
  );
}
