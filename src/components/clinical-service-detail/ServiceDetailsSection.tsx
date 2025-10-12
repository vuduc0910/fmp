import Image from "next/image"
import Link from "next/link"

interface ServiceDetailsSectionProps {
  title: string
  services: Record<string, string[]>
  appointmentImage: string
}

export function ServiceDetailsSection({ title, services, appointmentImage }: ServiceDetailsSectionProps) {
  return (
    <div className="py-20 mx-auto max-w-[1600px]">
      <h2 className="max-w-[1200px] mx-auto mb-12 text-center text-[60px] font-bold text-[#114C38] leading-[72px]">
        {title}
      </h2>

      <div className="flex flex-col">
        {/* Left Column - Services List */}
        <div className="space-y-8 pb-20 max-w-[1200px] mx-auto">
          {Object.entries(services).map(([category, items], index) => (
            <div key={index} className="flex flex-row gap-[40px]">
              <h3 className="mb-4 text-xl font-semibold text-[#114C38] w-[320px]">{category}</h3>
              <ul className="space-y-2 w-[840px]">
                {items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#114C38]" />
                    <span className="text-base font-normal leading-[24px] text-[#373737]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right Column - Appointment Card */}
        <div>
          <div className="sticky top-20">
            <div className="overflow-hidden flex flex-row">
              <Image
                src={appointmentImage}
                alt="Appointment"
                width={500}
                height={300}
                className="h-[300px] w-full object-cover"
              />
              <div className="bg-[#F9F9F9] px-[80px] py-[40px] w-[514px] flex flex-col gap-[20px]">
                <Image
                  src="/images/clinical-services-detail/apppointment-icon.svg"
                  alt={"appointment-icon"}
                  width={60}
                  height={60}
                />

                <h3 className="text-2xl font-bold text-[#114C38]">APPOINTMENTS</h3>

                <p className="text-base font-normal text-[#373737]">Make your appointment here</p>
                <Link href="/contact-us" className="w-[203px]">
                  <button className="flex h-[50px] w-full items-center justify-center gap-2 rounded bg-[#F68D2B] text-base font-semibold text-white transition-colors hover:bg-[#E57310]">
                    Appointment
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="rotate-[-45deg]"
                    >
                      <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="white" />
                    </svg>
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

