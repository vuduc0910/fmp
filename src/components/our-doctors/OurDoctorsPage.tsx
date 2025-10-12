"use client"

import { useState } from "react"
import { Breadcrumb } from "@/components/Breadcrumb"
import { Banner } from "@/components/common/Banner"
import { SearchSection } from "./SearchSection"
import { DoctorCard, type Doctor } from "./DoctorCard"

export interface BannerData {
  title: string
  backgroundImage: string
}

export interface SearchData {
  specialties: string[]
  locations: string[]
}

export interface OurDoctorsPageProps {
  bannerData: BannerData
  searchData: SearchData
  doctorsData: Doctor[]
}

export function OurDoctorsPage({ bannerData, searchData, doctorsData }: OurDoctorsPageProps) {
  const [visibleCount, setVisibleCount] = useState(12)
  const [filteredDoctors] = useState<Doctor[]>(doctorsData)

  const visibleDoctors = filteredDoctors.slice(0, visibleCount)
  // const hasMore = visibleCount < filteredDoctors.length
  const hasMore = true

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12)
  }

  const handleSearch = (search: string, specialty: string | null, location: string | null) => {
    console.log("Search:", { search, specialty, location })
    // Implement search logic here
  }

  return (
    <div className="bg-white">
      <Banner title={bannerData.title} backgroundImage={bannerData.backgroundImage} />

      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Doctors" }]} />

      <SearchSection onSearch={handleSearch} specialties={searchData.specialties} locations={searchData.locations} />

      {/* Doctors Grid */}
      <div className="px-40 py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="mt-[60px] flex justify-center">
              <button
                onClick={handleLoadMore}
                className="flex h-[50px] items-center justify-center gap-2 rounded border-2 border-[#114C38] bg-white px-[20px] text-xl font-normal text-[#114C38] transition-colors hover:bg-[#f5f5f5]"
              >
                LOAD MORE
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="rotate-90"
                >
                  <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="#114C38" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

