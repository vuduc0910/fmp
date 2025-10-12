import { ServiceCard } from "./ServiceCard";
import type { Service } from "./ClinicalServicesPage";

interface ServicesGridProps {
  services: Service[];
}

export function ServicesGrid({ services }: ServicesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-[30px] md:grid-cols-2 lg:grid-cols-4">
      {services.map((service) => (
        <div key={service.id}>
          <ServiceCard service={service} />
          <div className="w-full h-[30px]"></div>
        </div>
      ))}
    </div>
  );
}
