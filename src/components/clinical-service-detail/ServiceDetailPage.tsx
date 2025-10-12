"use client"

import { Breadcrumb } from "@/components/Breadcrumb"
import { Banner } from "@/components/common/Banner"
import { ServiceIntroSection } from "@/components/clinical-service-detail/ServiceIntroSection"
import { ServiceDetailsSection } from "@/components/clinical-service-detail/ServiceDetailsSection"
import { SpecializedDoctorsSection } from "@/components/clinical-service-detail/SpecializedDoctorsSection"
import { HealthExaminationsSection } from "@/components/clinical-service-detail/HealthExaminationsSection"

export interface Doctor {
  id: string
  name: string
  specialty: string
  clinic: string
  languages: string[]
  image: string
}

export interface ServiceData {
  id: string
  title: string
  bannerImage: string
  description: string
  highlightText: string
  servicesTitle: string
  services: Record<string, string[]>
  appointmentImage: string
  doctors: Doctor[]
  healthExaminations: {
    title: string
    description: string
    sections: {
      title: string
      items: string[]
    }[]
  }
}

interface ServiceDetailPageProps {
  serviceData: ServiceData
}

export function ServiceDetailPage({ serviceData }: ServiceDetailPageProps) {
  return (
    <div className="bg-white">
      <Banner title={serviceData.title} backgroundImage={serviceData.bannerImage} />

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Clinical Services", href: "/clinical-services" },
          { label: serviceData.title }
        ]}
      />

      <div>
        <ServiceIntroSection description={serviceData.description} highlightText={serviceData.highlightText} />

        <ServiceDetailsSection
          title={serviceData.servicesTitle}
          services={serviceData.services}
          appointmentImage={serviceData.appointmentImage}
        />

        <SpecializedDoctorsSection doctors={serviceData.doctors} />

        <HealthExaminationsSection data={serviceData.healthExaminations} />
      </div>
    </div>
  )
}

