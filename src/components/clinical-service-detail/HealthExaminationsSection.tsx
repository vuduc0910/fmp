interface HealthExaminationData {
  title: string
  description: string
  sections: {
    title: string
    items: string[]
  }[]
}

interface HealthExaminationsSectionProps {
  data: HealthExaminationData
}

export function HealthExaminationsSection({ data }: HealthExaminationsSectionProps) {
  return (
    <div className="py-20 mx-auto max-w-[1600px]">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-[60px] font-semibold leading-[72px] text-[#114C38]">{data.title}</h2>
        <p className="mt-[10px] mb-[40px] text-xl font-light leading-[28px] text-[#373737]">{data.description}</p>

        <div className="space-y-8">
          {data.sections.map((section, index) => (
            <div key={index} className="self-stretch inline-flex justify-center items-start gap-10">
              <h3 className="w-[320px] text-3xl font-medium leading-[42px] text-[#114C38]">{section.title}</h3>
              <div className="w-[840px]">
                <ul className="space-y-2">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#114C38]" />
                      <span className="text-xl font-light leading-[30px] text-[#373737]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

