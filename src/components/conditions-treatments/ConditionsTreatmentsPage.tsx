"use client";

import { Stack } from "@mantine/core";
import { useState } from "react";
import { Breadcrumb } from "../Breadcrumb";
import { HeroBanner } from "./HeroBanner";
import { SearchSection } from "./SearchSection";
import { TopConditionsSection } from "./TopConditionsSection";
import { SearchResultsSection } from "./SearchResultsSection";

const mockSearchResults = [
  {
    id: "heart-attack",
    title: "Heart attack",
    description:
      "A blockage of blood flow to the heart can damage or destroy heart muscle.",
    href: "/conditions-treatments/heart-attack",
  },
  {
    id: "heart-failure",
    title: "Heart failure",
    description:
      "Learn about this chronic disease that needs lifelong management. Find out what treatments help you live longer and may even strengthen your heart.",
    href: "/conditions-treatments/heart-failure",
  },
  {
    id: "congenital-heart",
    title: "Congenital heart disease in adults",
    description:
      "A heart problem present at birth may not cause symptoms until adulthood. Learn how adult congenital heart disease is treated and what complications may occur.",
    href: "/conditions-treatments/congenital-heart-disease",
  },
  {
    id: "enlarged-heart",
    title: "Enlarged heart",
    description:
      "Cardiomegaly is another word for this sign or symptom that may be caused by certain heart conditions or even pregnancy. Know how it's treated.",
    href: "/conditions-treatments/enlarged-heart",
  },
  {
    id: "heart-disease",
    title: "Heart disease",
    description:
      "Learn about symptoms, causes and treatment of cardiovascular disease, a term describing a wide range of conditions that can affect the heart.",
    href: "/conditions-treatments/heart-disease",
  },
  {
    id: "broken-heart",
    title: "Broken heart syndrome",
    description:
      "Learn more about this temporary heart muscle condition that can mimic a heart attack. It may be triggered by stressful events, such as a loved one's death.",
    href: "/conditions-treatments/broken-heart-syndrome",
  },
  {
    id: "pulmonary-atresia",
    title: "Pulmonary atresia",
    description:
      "This life-threatening heart condition that's present at birth changes the way blood travels from the heart to the rest of the body.",
    href: "/conditions-treatments/pulmonary-atresia",
  },
];

export function ConditionsTreatmentsPage() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (keyword: string) => {
    setSearchKeyword(keyword);
    setHasSearched(true);
  };

  return (
    <Stack gap={0} bg="white">
      <HeroBanner />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Conditions & Treatments" },
        ]}
      />
      <SearchSection onSearch={handleSearch} />
      {hasSearched ? (
        <SearchResultsSection
          keyword={searchKeyword}
          results={mockSearchResults}
        />
      ) : (
        <TopConditionsSection />
      )}
    </Stack>
  );
}
