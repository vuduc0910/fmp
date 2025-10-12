"use client"

export interface CredentialItem {
  title: string
  description: string
}

interface CredentialsSectionProps {
  credentials: CredentialItem[]
}

export function CredentialsSection({ credentials }: CredentialsSectionProps) {
  return (
    <section className="bg-[#F2F2F2] py-20">
      <div className="container mx-auto max-w-[1600px] px-4">
        {/* Heading */}
        <h2 className="mb-16 text-center justify-start text-[#114C38] text-6xl font-semibold leading-[72px]">
          CREDENTIALS
        </h2>

        {/* Credentials grid */}
        <div className="grid grid-cols-1 gap-[40px] md:grid-cols-2 lg:grid-cols-3">
          {credentials.map((credential, index) => (
            <div key={index} className="bg-white p-[40px]">
              {/* Title with underline */}
              <div className="py-[20px] border-t-2 border-[#114C38] flex justify-center">
                <h3 className="text-3xl font-medium leading-10 text-[#114C38]">{credential.title}</h3>
              </div>

              {/* Description */}
              <p className="text-center justify-start text-[#373737] text-xl font-light">{credential.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

