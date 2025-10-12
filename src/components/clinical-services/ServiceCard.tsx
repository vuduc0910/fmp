import Image from "next/image"
import Link from "next/link"
import type { Service } from "./ClinicalServicesPage"

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={`/clinical-services/${service.id}`} className="group">
      <div className="overflow-hidden border-b border-[#E5E5E5] transition-shadow hover:shadow-lg">
        {/* Service Image */}
        <div className="relative w-[377px] h-[460px] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Service Title */}
        <div className="bg-white py-[30px]">
          <h3 className="text-center text-[24px] leading-[34px] font-semibold text-[#114C38]">{service.title}</h3>
        </div>
      </div>
    </Link>
  )
}

