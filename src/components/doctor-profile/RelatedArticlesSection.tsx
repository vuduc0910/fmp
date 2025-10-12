"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import type { Article } from "./DoctorProfilePage"

interface RelatedArticlesSectionProps {
  articles: Article[]
  doctorName: string
}

export function RelatedArticlesSection({ articles, doctorName }: RelatedArticlesSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const itemsPerPage = 3

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - itemsPerPage))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(articles.length - itemsPerPage, prev + itemsPerPage))
  }

  const visibleArticles = articles.slice(currentIndex, currentIndex + itemsPerPage)
  const canGoPrevious = currentIndex > 0
  const canGoNext = currentIndex + itemsPerPage < articles.length

  return (
    <div className="my-[80px] py-[80px] bg-[#F2F2F2]">
      {/* Header */}
      <div className="max-w-[1600px] mx-auto">
        <div className=" mb-8 flex items-center justify-between">
          <h2 className="text-[40px] font-bold text-[#114C38]">
            Related Articles by {doctorName.replace("Dr. ", "Dr. ")}
          </h2>
          <Link href="/talks-courses" className="text-base font-normal text-[#114C38] underline">
            VIEW ALL
          </Link>
        </div>

        {/* Articles Carousel */}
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

          {/* Articles Grid */}
          <div className="grid grid-cols-3 gap-6">
            {visibleArticles.map((article) => (
              <Link
                key={article.id}
                href={`/talks-courses/${article.id}`}
                className="group overflow-hidden transition-shadow"
              >
                {/* Article Image */}
                <div className="relative h-[240px] w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Article Info */}
                <div className="py-6">
                  <h3 className="mb-2 text-2xl font-medium text-[#114C38]">{article.title}</h3>
                  <p className="text-base font-light text-[#373737]">{article.date}</p>
                </div>
              </Link>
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

