interface FilterSectionProps {
  locations: string[]
  selectedLocation: string
  onLocationChange: (location: string) => void
}

export function FilterSection({ locations, selectedLocation, onLocationChange }: FilterSectionProps) {
  return (
    <div className="mb-12 flex items-center gap-[20px]">
      <p className="text-xl font-light leading-[30px] text-[#373737]">Filter by Location:</p>
      <div className="flex gap-3">
        {locations.map((location) => (
          <button
            key={location}
            onClick={() => onLocationChange(location)}
            className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors ${
              selectedLocation === location
                ? "bg-[#114C38] text-white"
                : "border border-[#114C38] bg-white text-[#114C38] hover:bg-[#114C38]/10"
            }`}
          >
            {location}
          </button>
        ))}
      </div>
    </div>
  )
}

