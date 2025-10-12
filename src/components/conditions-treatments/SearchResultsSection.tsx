import Link from "next/link"

interface SearchResult {
  id: string
  title: string
  description: string
  link: string
}

interface SearchResultsSectionProps {
  keyword: string
  results: SearchResult[]
}

export function SearchResultsSection({ keyword, results }: SearchResultsSectionProps) {
  return (
    <div className="relative">
      <h2 className="absolute top-[-50px] text-[20px] font-normal text-[#373737]">
        <span className="font-semibold">{results.length}</span> results of{" "}
        <span className="font-semibold">{keyword}</span> in Conditions & treatments
      </h2>

      <div className="border-t-[2px] border-[#114C38] pt-[20px]">
        {results.map((result) => (
          <Link
            key={result.id}
            href={result.link}
            className="block border-b border-[#114C38] pt-[20px] pb-[40px] transition-colors cursor-pointer"
          >
            <h3 className="mb-[10px] text-2xl font-medium leading-[34px] text-[#114C38] hover:underline">
              {result.title}
            </h3>
            <p className="text-[#37373780] text-base font-light leading-[24px]">{result.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

