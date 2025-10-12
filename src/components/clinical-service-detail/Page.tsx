import { ServiceDetailPage } from "./ServiceDetailPage";

// This would typically fetch data based on the id
const getServiceData = (id: string) => {
  // Placeholder data - replace with actual API call
  return {
    id,
    title: "PEDIATRICS",
    bannerImage: "/images/clinical-services/pediatrics.svg",
    description:
      "At HCMC Family Medical Practice (FMP) we understand this, and that's why we've exclusively trained our services to our primary focus more than 50% of our highly skilled pediatric specialists and practitioners work together to provide the expert care that your children deserve in a warm and child-friendly environment.",
    highlightText:
      "In our medical centers, we have colorful pediatric rooms and play areas with children's books and toys for the comfort of children.",
    servicesTitle: "PEDIATRIC SERVICES",
    services: {
      "Outpatient Services": [
        "Routine developmental assessments",
        "Full vaccination services, including vaccination advice",
        "Preschool check-ups",
        "Respiratory disease assessments",
        "Gastroenterology",
        "Nutritional and feeding advice",
      ],
      "Emergency Services": [
        "Primary pediatric emergency response",
        "24h observation facilities",
      ],
      "Baby Health Care": [
        "The decision to have a child is one of life's most meaningful experiences. Our medical centers offer comprehensive prenatal and postnatal support to parents of young babies.",
      ],
      "Important Note": [
        "As a matter of policy, our doctors cannot examine or treat minors under the age of 16 without the presence of at least one parent or authorized guardian. Parents are invited to use the standard consent form provided at our medical centers.",
      ],
    },
    appointmentImage: "/images/clinical-services-detail/appointment.svg",
    doctors: [
      {
        id: "1",
        name: "Dr. Rafi Kot",
        specialty: "General Practice, CEO and Founder",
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
    ],
    healthExaminations: {
      title: "GENERAL PRESCHOOL HEALTH EXAMINATIONS",
      description:
        "Family Medical Practice provides health examinations for students at our medical centers in Ho Chi Minh City.",
      sections: [
        {
          title: "What to bring to your appointment",
          items: [
            "School Application Form",
            "Vaccination Record",
            "Prescription eyeglasses or contact lenses",
          ],
        },
        {
          title: "Preparing for your examination",
          items: [
            "The examination takes approximately 60 minutes",
            "Please eat and drink as normal prior to your appointment",
            "Urine or stool sample may be taken depending on the school application",
          ],
        },
        {
          title: "After check-Up",
          items: [
            "The report will be completed after the check-up",
            "Some schools require a PPD skin test. Patients will have to come back to see the nurse for the result",
          ],
        },
      ],
    },
  };
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const serviceData = getServiceData(id);

  return <ServiceDetailPage serviceData={serviceData} />;
}
