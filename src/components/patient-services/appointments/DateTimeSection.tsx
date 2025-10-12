"use client";

import { Flex, Select, TextInput } from "@mantine/core";
import { IconCalendar, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";

export function DateTimeSection() {
  const [date, setDate] = useState("9 May 2024");
  const [time, setTime] = useState<string | null>("10:00 am");

  const timeOptions = [
    { value: "09:00 am", label: "09:00 am" },
    { value: "10:00 am", label: "10:00 am" },
    { value: "11:00 am", label: "11:00 am" },
    { value: "02:00 pm", label: "02:00 pm" },
    { value: "03:00 pm", label: "03:00 pm" },
    { value: "04:00 pm", label: "04:00 pm" },
  ];

  return (
    <Flex gap={20} w="100%">
      <TextInput
        value={date}
        onChange={(e) => setDate(e.currentTarget.value)}
        rightSection={<IconCalendar size={20} color="#114c38" />}
        styles={{
          input: {
            height: 54,
            border: "1px solid #585858",
            fontSize: 20,
            fontFamily: "var(--font-alexandria-sans)",
            fontWeight: 300,
            color: "#373737",
            padding: "0 20px",
          },
        }}
        style={{ flex: 1 }}
      />
      <Select
        value={time}
        onChange={setTime}
        data={timeOptions}
        rightSection={<IconChevronDown size={14} color="#114c38" />}
        styles={{
          input: {
            height: 54,
            border: "1px solid #585858",
            fontSize: 20,
            fontFamily: "var(--font-alexandria-sans)",
            fontWeight: 300,
            color: "#373737",
            padding: "0 20px",
          },
          option: {
            color: "#000000",
          },
        }}
        w={367}
      />
    </Flex>
  );
}
