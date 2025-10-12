"use client"

import Image from "next/image"

export interface PhilosophySectionProps {
  subtitle: string
  title: string
  content: string
  image: {
    src: string
    alt: string
  }
}

export function PhilosophySection({ subtitle, title, content, image }: PhilosophySectionProps) {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto max-w-[1600px] px-4">
        {/* Top text */}
        <div className="my-[120px] text-center">
          <p className="mx-auto max-w-[1600px] text-4xl font-medium leading-[52px] text-[#114C38]">{subtitle}</p>
        </div>

        {/* Philosophy heading */}
        <h2 className="mt-[120px] mb-[60px] text-center text-4xl font-bold text-[#114C38]">PHILOSOPHY</h2>

        {/* Content grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            <Image src={image.src} alt={image.alt} fill className="object-cover" />
          </div>

          {/* Text content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#F68D2B]">{title}</h3>
            <p className="text-base leading-relaxed text-[#5A5A5A]">{content}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

