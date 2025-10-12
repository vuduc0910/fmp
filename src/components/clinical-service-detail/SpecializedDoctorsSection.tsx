"use client"

import { useState } from "react"
import { DoctorCard } from "@/components/our-doctors/DoctorCard"
import type { Doctor } from "./ServiceDetailPage"

interface SpecializedDoctorsSectionProps {
  doctors: Doctor[]
}

export function SpecializedDoctorsSection({ doctors }: SpecializedDoctorsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(doctors.length - itemsPerPage, prev + 1))
  }

  const visibleDoctors = doctors.slice(currentIndex, currentIndex + itemsPerPage)
  const canGoPrevious = currentIndex > 0
  const canGoNext = currentIndex + itemsPerPage < doctors.length

  return (
    <div className="bg-[#F2F2F2]">
      <div className="mx-auto max-w-[1600px] py-20 flex flex-col gap-[40px]">
        <h2 className="text-[60px] leading-[72px] font-bold text-[#114C38]">Specialized Doctors</h2>

        {/* Doctors Carousel */}
        <div className="relative">
          {/* Previous Button */}
          <button
            onClick={handlePrevious}
            disabled={!canGoPrevious}
            className="absolute left-[-60px] top-1/2 z-10 flex h-[48px] w-[48px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E5E5E5] bg-white transition-colors hover:border-[#114C38] disabled:opacity-30"
            aria-label="Previous"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="#373737"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Doctors Grid */}
          <div className="grid grid-cols-3 gap-6">
            {visibleDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={handleNext}
            disabled={!canGoNext}
            className="absolute right-[-60px] top-1/2 z-10 flex h-[48px] w-[48px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E5E5E5] bg-white transition-colors hover:border-[#114C38] disabled:opacity-30"
            aria-label="Next"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18L15 12L9 6" stroke="#373737" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

