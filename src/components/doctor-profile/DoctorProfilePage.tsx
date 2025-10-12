"use client";

import { Breadcrumb } from "@/components/Breadcrumb";
import { DoctorInfoSection } from "@/components/doctor-profile/DoctorInfoSection";
import { BiographySection } from "@/components/doctor-profile/BiographySection";
import { RelatedArticlesSection } from "@/components/doctor-profile/RelatedArticlesSection";
import { Box } from "@mantine/core";

export interface Article {
  id: string;
  title: string;
  date: string;
  image: string;
}

export interface DoctorData {
  id: string;
  name: string;
  title: string;
  specialty: string;
  practiceNumber: string;
  workLocation: string;
  nationality: string;
  languages: string[];
  image: string;
  biography: string[];
  relatedArticles: Article[];
}

interface DoctorProfilePageProps {
  doctorData: DoctorData;
}

export function DoctorProfilePage({ doctorData }: DoctorProfilePageProps) {
  return (
    <div className="bg-white">
      <Box w="100%" h={100} bg="#114c38" />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Doctors", href: "/doctors" },
          { label: doctorData.name },
        ]}
      />

      <div className="py-20">
        <DoctorInfoSection doctorData={doctorData} />
        <BiographySection biography={doctorData.biography} />
        <RelatedArticlesSection
          articles={doctorData.relatedArticles}
          doctorName={doctorData.name}
        />
      </div>
    </div>
  );
}
