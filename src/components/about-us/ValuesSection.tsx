"use client"

export interface ValueItem {
  icon: string
  title: string
  description: string
}

interface ValuesSectionProps {
  values: ValueItem[]
}

export function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-[1600px] px-4">
        {/* Heading */}
        <h2 className="mb-16 text-center justify-start text-[#114C38] text-6xl font-semibold leading-[72px]">VALUES</h2>

        {/* Values grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col items-center text-center gap-[10px]">
              {/* Icon placeholder */}
              <div className="mb-[10px] h-16 w-16 rounded-lg bg-[#D9D9D9]" />

              {/* Title */}
              <h3 className="text-center justify-start text-2xl font-medium text-[#114C38]">{value.title}</h3>

              {/* Description */}
              <p className="text-center justify-start text-[#373737] text-xl font-light">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

