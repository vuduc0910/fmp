"use client"

import { useState } from "react"
import { Breadcrumb } from "@/components/Breadcrumb"
import { Banner } from "@/components/common/Banner"
import { FilterSection } from "@/components/clinical-services/FilterSection"
import { ServicesGrid } from "@/components/clinical-services/ServicesGrid"

export interface Service {
  id: string
  title: string
  image: string
  location: string
}

interface BannerData {
  title: string
  backgroundImage: string
}

interface ClinicalServicesPageProps {
  bannerData: BannerData
  services: Service[]
  locations: string[]
}

export function ClinicalServicesPage({ bannerData, services, locations }: ClinicalServicesPageProps) {
  const [selectedLocation, setSelectedLocation] = useState("ALL")

  const filteredServices =
    selectedLocation === "ALL"
      ? services
      : services.filter((service) => service.location === selectedLocation || service.location === "ALL")

  return (
    <div className="bg-white">
      <Banner title={bannerData.title} backgroundImage={bannerData.backgroundImage} />

      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Clinical Services" }]} />

      <div className="mx-auto max-w-[1600px] py-20">
        {/* Title and Description */}
        <div className="mb-[60px] flex flex-row gap-[80px] justify-center">
          <h1 className="w-[calc(50%-40px)] mb-6 text-6xl font-semibold leading-[72px] text-[#114C38]">
            FAMILY MEDICAL PRACTICE
          </h1>
          <p className="w-[calc(50%-40px)] text-xl font-light leading-[30px] text-[#373737]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet
            odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque.
          </p>
        </div>

        {/* Filter Section */}
        <FilterSection
          locations={locations}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />

        {/* Services Grid */}
        <ServicesGrid services={filteredServices} />
      </div>
    </div>
  )
}

