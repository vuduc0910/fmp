import { ClinicalServicesPage } from "./ClinicalServicesPage";

const bannerData = {
  title: "CLINICAL SERVICES",
  backgroundImage: "/images/clinical-services/banner.svg",
};

const services = [
  {
    id: "1",
    title: "EMERGENCY MEDICINE",
    image: "/images/clinical-services/emergency-medicine.svg",
    location: "ALL",
  },
  {
    id: "2",
    title: "PEDIATRICS",
    image: "/images/clinical-services/pediatrics.svg",
    location: "HO CHI MINH CITY",
  },
  {
    id: "3",
    title: "EAR, NOSE, THROAT",
    image: "/images/clinical-services/ear-nose-throat.svg",
    location: "HANOI",
  },
  {
    id: "4",
    title: "INTERNAL MEDICINE",
    image: "/images/clinical-services/internal-medicine.svg",
    location: "DANANG",
  },
  {
    id: "5",
    title: "DAY SURGICAL SERVICES",
    image: "/images/clinical-services/day-surgical-services.svg",
    location: "HO CHI MINH CITY",
  },
  {
    id: "6",
    title: "ORTHOPEDICS & TRAUMA",
    image: "/images/clinical-services/orthopedics&trauma.svg",
    location: "HANOI",
  },
  {
    id: "7",
    title: "COLONOSCOPY",
    image: "/images/clinical-services/colonosscopy.svg",
    location: "DANANG",
  },
  {
    id: "8",
    title: "GYNECOLOGY",
    image: "/images/clinical-services/internal-medicine.svg",
    location: "DANANG",
  },
  {
    id: "9",
    title: "PSYCHIATRY",
    image: "/images/clinical-services/internal-medicine.svg",
    location: "DANANG",
  },
  {
    id: "10",
    title: "REHABILITATION",
    image: "/images/clinical-services/internal-medicine.svg",
    location: "DANANG",
  },
  {
    id: "11",
    title: "PSYCHIATRY",
    image: "/images/clinical-services/internal-medicine.svg",
    location: "DANANG",
  },
  {
    id: "12",
    title: "DERMATOLOGY",
    image: "/images/clinical-services/dermatology.svg",
    location: "HO CHI MINH CITY",
  },
];

const locations = ["ALL", "HO CHI MINH CITY", "HANOI", "DANANG"];

export default function Page() {
  return (
    <ClinicalServicesPage
      bannerData={bannerData}
      services={services}
      locations={locations}
    />
  );
}
