"use client"

interface BannerProps {
  title: string
  backgroundImage: string
}

export function Banner({ title, backgroundImage }: BannerProps) {
  return (
    <div
      className="relative h-[720px] w-full bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%), url(${backgroundImage})`
      }}
    >
      <div className="flex h-full w-full items-end justify-start px-40 pb-[40px]">
        <h1 className="max-w-[800px] text-[60px] font-semibold leading-tight text-white">{title}</h1>
      </div>
    </div>
  )
}

