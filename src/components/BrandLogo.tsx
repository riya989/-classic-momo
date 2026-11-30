interface BrandLogoProps {
  variant?: 'hero' | 'nav' | 'footer';
}

export function BrandLogo({ variant = 'hero' }: BrandLogoProps) {
  if (variant === 'nav') {
    return (
      <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap shrink-0">
        <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#F7F3E9]">
          Classic
        </span>
        <span
          className="text-xl sm:text-2xl text-[#D4E426] leading-none"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Momo&apos;s
        </span>
        <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F7F3E9]/90">
          Corner
        </span>
      </span>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="inline-flex flex-col items-start">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-base font-semibold text-[#F7F3E9]">Classic</span>
          <span
            className="text-3xl text-[#D4E426] leading-none"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Momo&apos;s
          </span>
        </div>
        <div className="flex items-center gap-2.5 mt-0.5 w-full">
          <span className="h-px flex-1 bg-[#F7F3E9]/25" aria-hidden="true" />
          <span className="font-display text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F7F3E9]">
            Corner
          </span>
          <span className="h-px flex-1 bg-[#F7F3E9]/25" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <h1 className="inline-flex flex-col items-start max-w-full">
      <span
        className="text-2xl sm:text-3xl text-[#E8E4D8] leading-none pl-1 sm:pl-2 mb-[-4px]"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Classic{' '}
      </span>
      <span
        className="text-[clamp(3.25rem,8.5vw,5.5rem)] leading-[0.95] text-[#D4E426] drop-shadow-[0_6px_24px_rgba(212,228,38,0.16)]"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Momo&apos;s{' '}
      </span>
      <span className="flex items-center gap-3 mt-2 w-full max-w-[270px] sm:max-w-[330px]">
        <span className="h-[1.5px] flex-1 bg-[#F7F3E9]/40" aria-hidden="true" />
        <span className="font-display text-sm sm:text-base font-bold tracking-[0.28em] uppercase text-[#F7F3E9]">
          Corner
        </span>
        <span className="h-[1.5px] flex-1 bg-[#F7F3E9]/40" aria-hidden="true" />
      </span>
    </h1>
  );
}
