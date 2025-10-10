interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div
      className="box-border content-stretch flex gap-[8px] items-center pb-0 pt-[20px] px-[160px] relative size-full"
      data-name="Breadcrumb"
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="content-stretch flex gap-[8px] items-center"
        >
          {index > 0 && (
            <p className="font-['Alexandria:Light',_sans-serif] font-light leading-[1.5] relative shrink-0 text-[#373737] text-[16px] text-nowrap whitespace-pre">
              /
            </p>
          )}

          {item.href && !item.isActive ? (
            <button
              className="box-border content-stretch cursor-pointer flex gap-[8px] items-center overflow-visible p-0 relative shrink-0"
              onClick={() => item.href && (window.location.href = item.href)}
            >
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
                <div className="content-stretch flex flex-col items-start relative shrink-0">
                  <p
                    className={`font-['Alexandria:${
                      index === 0 ? "Bold" : "Light"
                    }',_sans-serif] font-${
                      index === 0 ? "bold" : "light"
                    } leading-[1.5] relative shrink-0 text-[#114c38] text-[16px] text-nowrap whitespace-pre`}
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            </button>
          ) : (
            <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0">
              <p className="font-['Alexandria:Light',_sans-serif] font-light leading-[1.5] relative shrink-0 text-[#373737] text-[16px] text-nowrap whitespace-pre">
                {item.label}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
