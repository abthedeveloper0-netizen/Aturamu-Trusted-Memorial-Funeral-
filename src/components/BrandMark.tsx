interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-10 w-10" }: BrandMarkProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-sm border border-[#C5A059]/70 bg-[#EFE5D1] shadow-sm ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/optimized/logo-emblem.webp"
        alt="Aturamu Trusted Memorial Funeral Home dove emblem"
        width={192}
        height={192}
        className="h-full w-full object-cover object-center"
      />
    </span>
  );
}
