import { OurDoctorsPage, type Doctor } from "./index";

const bannerData = {
  title: "DOCTORS",
  backgroundImage: "/images/f370078192b63fd343b8be04a4c6b204bc1c0d12.png",
};

const searchData = {
  specialties: [
    "Pediatrics",
    "General Practice",
    "Internal Medicine",
    "Emergency Medicine",
    "Cardiology",
    "Dermatology",
    "Orthopedics",
    "Gynecology",
  ],
  locations: [
    "Clinic No.1 - Hanoi",
    "Clinic No.2 - HCMC",
    "Clinic No.3 - Danang",
    "District 7 Medical Center",
  ],
};

const doctorsData: Doctor[] = [
  {
    id: "1",
    name: "Dr. Rafi Kot",
    specialty: "General Practice and Founder",
    clinic: "Clinic No.1",
    languages: ["RU", "PL", "DE", "IW", "EN", "VI"],
    image: "/images/our-doctor/RafiKot.svg",
  },
  {
    id: "2",
    name: "Dr. Agnes R.Viay",
    specialty: "Pediatrics",
    clinic: "District 7 Medical Center",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/AgnesRViay.svg",
  },
  {
    id: "3",
    name: "Dr. Alfredo Pugal Jr.",
    specialty: "General Practice",
    clinic: "Clinic No.1",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/AlfredoPugalJr.svg",
  },
  {
    id: "4",
    name: "Dr. Allan Paras",
    specialty: "Emergency Medicine",
    clinic: "Clinic No.1",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/AllanParas.svg",
  },
  {
    id: "5",
    name: "Dr. Anna Donovan",
    specialty: "General Practice",
    clinic: "Clinic No.3",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/AnnaDonovan.svg",
  },
  {
    id: "6",
    name: "Dr. Ekaterina Naumova",
    specialty: "Pediatrics",
    clinic: "Clinic No.1",
    languages: ["EN"],
    image: "/images/our-doctor/EkaterinaNaumova.svg",
  },
  {
    id: "7",
    name: "Dr. Jane Shadwell-Li",
    specialty: "Internal Medicine",
    clinic: "Clinic No.1",
    languages: ["EN", "ZH"],
    image: "/images/our-doctor/Jane Shadwell-Li.svg",
  },
  {
    id: "8",
    name: "Dr. Jonathan Halevy",
    specialty: "Pediatrics",
    clinic: "Clinic No.1",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/JonathanHalevy.svg",
  },
  {
    id: "9",
    name: "Dr. Linh Ngo",
    specialty: "Emergency Medicine",
    clinic: "Clinic No.1",
    languages: ["EN"],
    image: "/images/our-doctor/LinhNgo.svg",
  },
  {
    id: "10",
    name: "Dr. Miguel de Seixas",
    specialty: "Emergency Medicine",
    clinic: "Clinic No.1",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/MigueldeSeixas.svg",
  },
  {
    id: "11",
    name: "Dr. Pedro L. Trigo",
    specialty: "Internal Medicine",
    clinic: "Clinic No.1",
    languages: ["EN", "TL"],
    image: "/images/our-doctor/PedroLTrigo.svg",
  },
  {
    id: "12",
    name: "Dr. Truong Hoang Quy",
    specialty: "Pediatrics",
    clinic: "Clinic No.1",
    languages: ["EN"],
    image: "/images/our-doctor/TruongHoangQuy.svg",
  },
];

export default function Page() {
  return (
    <OurDoctorsPage
      bannerData={bannerData}
      searchData={searchData}
      doctorsData={doctorsData}
    />
  );
}
