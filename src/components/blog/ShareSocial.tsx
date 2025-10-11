"use client";

import { Box, Divider, Flex, Text } from "@mantine/core";
import {
  IconBrandFacebook,
  IconBrandWhatsapp,
  IconPhone,
} from "@tabler/icons-react";

export function ShareSocial() {
  return (
    <Box w="100%">
      <Divider color="#d9d9d9" size={1} mb={40} />
      <Flex gap={10} align="center" justify="center">
        <Text c="#373737" ff="Alexandria" fw={300} fz={20} lh={1.5}>
          Share
        </Text>
        <Box
          component="a"
          href="#"
          style={{
            width: 30,
            height: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            border: "1px solid #114c38",
            color: "#114c38",
          }}
        >
          <IconBrandFacebook size={18} />
        </Box>
        <Box
          component="a"
          href="#"
          style={{
            width: 30,
            height: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            border: "1px solid #114c38",
            color: "#114c38",
          }}
        >
          <IconPhone size={18} />
        </Box>
        <Box
          component="a"
          href="#"
          style={{
            width: 30,
            height: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            border: "1px solid #114c38",
            color: "#114c38",
          }}
        >
          <IconBrandWhatsapp size={18} />
        </Box>
        <Box
          component="a"
          href="#"
          style={{
            width: 30,
            height: 30,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            border: "1px solid #114c38",
            color: "#114c38",
          }}
        >
          <IconPhone size={18} />
        </Box>
      </Flex>
    </Box>
  );
}
