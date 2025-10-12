import { DoctorProfilePage } from "./DoctorProfilePage";

const getDoctorData = (id: string) => {
  // Placeholder data - replace with actual API call
  return {
    id,
    name: "Dr. Rafi Kot",
    title: "CEO and Founder",
    specialty: "Internal Medicine",
    practiceNumber: "000015/BYT-CCHN",
    workLocation: "Clinic No.1",
    nationality: "Israeli",
    languages: [
      "Polish",
      "German",
      "Hebrew",
      "English",
      "Vietnamese",
      "Russian",
    ],
    image: "/images/our-doctor/RafiKot.svg",
    biography: [
      "FMP's Founder and CEO Dr. Rafi leads a growing team of dedicated physicians specializing in Emergency & Evacuation Medicine, Internal Medicine, Pediatrics and a host of other medical fields. He has developed FMP into a premier primary healthcare provider within Vietnam. He is also the medical coordinator for Vietnam Airlines' foreign-employed crews.",
      "Continuing to work towards improving the lives of the nation's underprivileged communities, Dr. Rafi has on several occasions closed all facilities to lead his administrative staff and medical team on charitable missions to impoverished mountainous areas, in order to supply remote village communities with supplies and essential treatments.",
    ],
    relatedArticles: [
      {
        id: "1",
        title: "Internal Medicine",
        date: "Jan 19, 2024",
        image: "/images/doctor-profile/internal-medicine.svg",
      },
      {
        id: "2",
        title: "Food Poisoning",
        date: "Jan 19, 2024",
        image: "/images/doctor-profile/food-poisoning.svg",
      },
      {
        id: "3",
        title: "The Doctors Who Face Death",
        date: "Jan 19, 2024",
        image: "/images/doctor-profile/the-doctor-who-face-death.svg",
      },
    ],
  };
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const doctorData = getDoctorData(id);

  return <DoctorProfilePage doctorData={doctorData} />;
}
