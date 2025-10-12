"use client";

import { Checkbox, Flex, Select, Stack, Text, TextInput } from "@mantine/core";
import { IconCalendar, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";

export function PatientInfoSection() {
  const [title, setTitle] = useState<string | null>("Mr");
  const [familyName, setFamilyName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [dob, setDob] = useState("Date of birth *");
  const [gender, setGender] = useState<string | null>(null);
  const [nationality, setNationality] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState<string | null>("+84");
  const [landline, setLandline] = useState("");
  const [needInterpreter, setNeedInterpreter] = useState(true);
  const [language, setLanguage] = useState<string | null>(null);

  const titleOptions = [
    { value: "Mr", label: "Mr" },
    { value: "Mrs", label: "Mrs" },
    { value: "Ms", label: "Ms" },
    { value: "Dr", label: "Dr" },
  ];

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "other", label: "Other" },
  ];

  const nationalityOptions = [
    { value: "vietnamese", label: "Vietnamese" },
    { value: "american", label: "American" },
    { value: "british", label: "British" },
  ];

  const countryCodeOptions = [
    { value: "+84", label: "+84" },
    { value: "+1", label: "+1" },
    { value: "+44", label: "+44" },
  ];

  const languageOptions = [
    { value: "english", label: "English" },
    { value: "vietnamese", label: "Vietnamese" },
    { value: "french", label: "French" },
  ];

  return (
    <Stack gap={40} w="100%">
      <Flex gap={20} w="100%">
        <Select
          value={title}
          onChange={setTitle}
          data={titleOptions}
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
          w={160}
        />
        <TextInput
          placeholder="Family name *"
          value={familyName}
          onChange={(e) => setFamilyName(e.currentTarget.value)}
          styles={{
            input: {
              height: 54,
              border: "1px solid #585858",
              fontSize: 20,
              fontFamily: "var(--font-alexandria-sans)",
              fontWeight: 300,
              color: "#373737",
              padding: "0 20px",
              "::placeholder": {
                opacity: 0.4,
              },
            },
          }}
          w={412}
        />
        <TextInput
          placeholder="First name *"
          value={firstName}
          onChange={(e) => setFirstName(e.currentTarget.value)}
          styles={{
            input: {
              height: 54,
              border: "1px solid #585858",
              fontSize: 20,
              fontFamily: "var(--font-alexandria-sans)",
              fontWeight: 300,
              color: "#373737",
              padding: "0 20px",
              "::placeholder": {
                opacity: 0.4,
              },
            },
          }}
          w={412}
        />
      </Flex>

      <Flex gap={20} w="100%">
        <TextInput
          value={dob}
          onChange={(e) => setDob(e.currentTarget.value)}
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
          placeholder="Gender *"
          value={gender}
          onChange={setGender}
          data={genderOptions}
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
          style={{ flex: 1 }}
        />
        <Select
          placeholder="Nationality *"
          value={nationality}
          onChange={setNationality}
          data={nationalityOptions}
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
          style={{ flex: 1 }}
        />
      </Flex>

      <Flex gap={20} w="100%">
        <TextInput
          placeholder="Email *"
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
          styles={{
            input: {
              height: 54,
              border: "1px solid #585858",
              fontSize: 20,
              fontFamily: "var(--font-alexandria-sans)",
              fontWeight: 300,
              color: "#373737",
              padding: "0 20px",
              "::placeholder": {
                opacity: 0.4,
              },
            },
          }}
          style={{ flex: 1 }}
        />
        <Flex gap={0} style={{ flex: 1, border: "1px solid #585858" }}>
          <Select
            value={countryCode}
            onChange={setCountryCode}
            data={countryCodeOptions}
            rightSection={<IconChevronDown size={14} color="#373737" />}
            styles={{
              input: {
                height: 52,
                border: "none",
                fontSize: 20,
                fontFamily: "var(--font-alexandria-sans)",
                fontWeight: 300,
                color: "#373737",
                padding: "0 20px",
                borderRight: "1px solid #373737",
              },
              option: {
                color: "#000000",
              },
            }}
            w={120}
          />
        </Flex>
        <TextInput
          placeholder="Landline No"
          value={landline}
          onChange={(e) => setLandline(e.currentTarget.value)}
          styles={{
            input: {
              height: 54,
              border: "1px solid #585858",
              fontSize: 20,
              fontFamily: "var(--font-alexandria-sans)",
              fontWeight: 300,
              color: "#373737",
              padding: "0 20px",
              "::placeholder": {
                opacity: 0.4,
              },
            },
          }}
          style={{ flex: 1 }}
        />
      </Flex>

      <Flex gap={20} align="center" h={54}>
        <Checkbox
          checked={needInterpreter}
          onChange={(e) => setNeedInterpreter(e.currentTarget.checked)}
          label="I need an interpreter"
          styles={{
            root: {
              display: "flex",
              alignItems: "center",
            },
            input: {
              borderRadius: 6,
              border: "1px solid #dedede",
              backgroundColor: needInterpreter ? "#114c38" : "#dedede",
              cursor: "pointer",
            },
            label: {
              fontSize: 20,
              fontFamily: "var(--font-alexandria-sans)",
              fontWeight: 300,
              color: "#373737",
              paddingLeft: 20,
            },
          }}
        />
        {needInterpreter && (
          <Select
            placeholder="Select language"
            value={language}
            onChange={setLanguage}
            data={languageOptions}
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
            w={328}
          />
        )}
      </Flex>
    </Stack>
  );
}
