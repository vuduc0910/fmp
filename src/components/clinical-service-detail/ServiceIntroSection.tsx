interface ServiceIntroSectionProps {
  description: string
  highlightText: string
}

export function ServiceIntroSection({ description, highlightText }: ServiceIntroSectionProps) {
  return (
    <div className="py-20 mx-auto max-w-[1600px]">
      <div className="pb-[60px] flex flex-row gap-[80px]">
        <h2 className="w-[calc(50%-40px)] text-6xl font-semibold leading-tight text-[#114C38]">
          Children have special requirements when it comes to health care.
        </h2>
        <p className="w-[calc(50%-40px)] text-xl font-light leading-[30px] text-[#373737]">{description}</p>
      </div>
      <div className="flex justify-center">
        <p className="max-w-[1440px] text-center text-4xl font-medium leading-[52px] text-[#F68D2B]">{highlightText}</p>
      </div>
    </div>
  )
}

