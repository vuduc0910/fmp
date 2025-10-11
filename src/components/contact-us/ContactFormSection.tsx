"use client";

import {
  Box,
  Button,
  Container,
  Stack,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconArrowUpRight } from "@tabler/icons-react";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export function ContactFormSection() {
  const form = useForm<ContactFormValues>({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validate: {
      name: (value) => (value.trim().length > 0 ? null : "Name is required"),
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email address",
      message: (value) =>
        value.trim().length > 0 ? null : "Message is required",
    },
  });

  const handleSubmit = (values: ContactFormValues) => {
    console.log("Form submitted:", values);
  };

  return (
    <Box pb={120}>
      <Container size={1600} px={160}>
        <Stack gap={40} align="center">
          <Stack gap={40} align="center" w="100%">
            <Text
              c="#114c38"
              ff="Alexandria"
              fw={600}
              fz={60}
              lh={1.2}
              ta="center"
              style={{ whiteSpace: "nowrap" }}
            >
              GET IN TOUCH
            </Text>

            <Text
              c="#373737"
              ff="Alexandria"
              fw={300}
              fz={20}
              lh={1.5}
              ta="center"
              maw={1024}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis.
            </Text>
          </Stack>

          <Box
            component="form"
            onSubmit={form.onSubmit(handleSubmit)}
            w="100%"
            maw={1024}
          >
            <Stack gap={20}>
              <TextInput
                placeholder="Name"
                {...form.getInputProps("name")}
                h={54}
                styles={{
                  input: {
                    height: 54,
                    backgroundColor: "white",
                    border: "1px solid rgba(17, 76, 56, 0.4)",
                    borderRadius: 0,
                    padding: 20,
                    fontFamily: "Alexandria",
                    fontWeight: 300,
                    fontSize: 20,
                    lineHeight: 1.5,
                    color: "#373737",
                    "&::placeholder": {
                      color: "rgba(55, 55, 55, 0.4)",
                      fontFamily: "Alexandria",
                      fontWeight: 300,
                      fontSize: 20,
                      lineHeight: 1.5,
                    },
                    "&:focus": {
                      borderColor: "#114c38",
                    },
                  },
                }}
              />

              <TextInput
                placeholder="Email"
                {...form.getInputProps("email")}
                h={54}
                styles={{
                  input: {
                    height: 54,
                    backgroundColor: "white",
                    border: "1px solid rgba(17, 76, 56, 0.4)",
                    borderRadius: 0,
                    padding: 20,
                    fontFamily: "Alexandria",
                    fontWeight: 300,
                    fontSize: 20,
                    lineHeight: 1.5,
                    color: "#373737",
                    "&::placeholder": {
                      color: "rgba(55, 55, 55, 0.4)",
                      fontFamily: "Alexandria",
                      fontWeight: 300,
                      fontSize: 20,
                      lineHeight: 1.5,
                    },
                    "&:focus": {
                      borderColor: "#114c38",
                    },
                  },
                }}
              />

              <Textarea
                placeholder="Message"
                {...form.getInputProps("message")}
                h={240}
                minRows={8}
                styles={{
                  input: {
                    height: 240,
                    backgroundColor: "white",
                    border: "1px solid rgba(17, 76, 56, 0.4)",
                    borderRadius: 0,
                    padding: 20,
                    fontFamily: "Alexandria",
                    fontWeight: 300,
                    fontSize: 20,
                    lineHeight: 1.5,
                    color: "#373737",
                    resize: "none",
                    "&::placeholder": {
                      color: "rgba(55, 55, 55, 0.4)",
                      fontFamily: "Alexandria",
                      fontWeight: 300,
                      fontSize: 20,
                      lineHeight: 1.5,
                    },
                    "&:focus": {
                      borderColor: "#114c38",
                    },
                  },
                }}
              />

              <Box ta="center" mt={20}>
                <Button
                  type="submit"
                  bg="#114c38"
                  c="white"
                  ff="Alexandria"
                  fw={400}
                  fz={20}
                  lh={1.5}
                  h={60}
                  w={200}
                  radius={6}
                  px={20}
                  rightSection={<IconArrowUpRight size={24} />}
                  style={{
                    border: "1px solid #010f1e",
                    textTransform: "capitalize",
                  }}
                  styles={{
                    root: {
                      "&:hover": {
                        backgroundColor: "#0d3a2a",
                      },
                    },
                  }}
                >
                  Send
                </Button>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
