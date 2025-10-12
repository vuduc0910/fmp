"use client"

import Image from "next/image"

export interface TeamMember {
  name: string
  position: string
  image: string
}

interface ManagementTeamSectionProps {
  members: TeamMember[]
}

export function ManagementTeamSection({ members }: ManagementTeamSectionProps) {
  return (
    <section className="bg-white py-[120px]">
      <div className="container mx-auto max-w-[1600px] px-4">
        {/* Heading */}
        <h2 className="mb-16 text-center justify-start text-[#114C38] text-6xl font-semibold leading-[72px]">
          MANAGEMENT TEAM
        </h2>

        {/* Team members grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-[40px] md:grid-cols-2">
          {members.map((member, index) => (
            <div key={index} className="relative overflow-hidden">
              {/* Member image */}
              <div className="relative aspect-[3/4] w-full">
                <Image src={member.image} alt={member.name} className="object-cover" width={600} height={800} />
              </div>

              {/* Member info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-[30px] text-white flex flex-col justify-start items-start gap-2.5">
                <h3 className="text-2xl font-medium">{member.name}</h3>
                <p className="text-xl font-light">{member.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

