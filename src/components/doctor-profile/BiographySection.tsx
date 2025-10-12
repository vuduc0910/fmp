interface BiographySectionProps {
  biography: string[]
}

export function BiographySection({ biography }: BiographySectionProps) {
  return (
    <div className="mb-[80px] mt-[60px] max-w-[1600px] mx-auto">
      <h2 className="mb-6 text-[40px] font-bold text-[#114C38]">Biography</h2>
      <div className="space-y-4">
        {biography.map((paragraph, index) => (
          <p key={index} className="text-base font-normal leading-[28px] text-[#373737]">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  )
}

