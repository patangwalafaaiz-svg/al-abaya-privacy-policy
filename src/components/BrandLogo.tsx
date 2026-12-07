interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'sm' }: BrandLogoProps) {
  const dimensions = size === 'md' ? 'h-12 w-12 p-1' : 'h-9 w-9 p-0.5 sm:h-10 sm:w-10';

  return (
    <span
      className={`inline-flex shrink-0 aspect-square items-center justify-center overflow-hidden rounded-sm border border-[#C6A15B]/45 bg-[#FFFFFF] ${dimensions}`}
    >
      <img
        src="/assets/aistudio/AL-ABAYA-Customer-Logo_3c50b06b.png"
        alt="AL ABAYA logo"
        className="h-full w-full object-contain"
        decoding="async"
      />
    </span>
  );
}
