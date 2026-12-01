import { stallConfig } from '../config/stallConfig';
import { getTelHref } from '../utils/menuLogic';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const telHref = getTelHref(stallConfig.phone);

  return (
    <footer className="border-t border-[#F7F3E9]/[0.08] bg-[#0B0A08] pt-12 pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#F7F3E9]/[0.07]">
          <div>
            <BrandLogo variant="footer" />
            <p
              className="mt-2.5 text-xl text-[#F7F3E9]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {stallConfig.tagline}
            </p>
            <p className="mt-3 text-sm text-[#B8B0A2] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{stallConfig.businessType}</span>
              <span aria-hidden="true">·</span>
              {stallConfig.callEnabled ? (
                <a
                  href={telHref}
                  className="text-[#F7F3E9] hover:text-[#D4E426] transition-colors tabular-nums"
                >
                  {stallConfig.phoneDisplay}
                </a>
              ) : (
                <span className="text-[#D6CFC3] tabular-nums">{stallConfig.phoneDisplay}</span>
              )}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex items-center gap-6 text-sm font-medium">
            <a
              href="#menu"
              className="text-[#D6CFC3] hover:text-[#D4E426] transition-colors py-2 whitespace-nowrap shrink-0"
            >
              Menu
            </a>
            <a
              href="#chef"
              className="text-[#D6CFC3] hover:text-[#D4E426] transition-colors py-2 whitespace-nowrap shrink-0"
            >
              Chef
            </a>
            <a
              href="#location"
              className="text-[#D6CFC3] hover:text-[#D4E426] transition-colors py-2 whitespace-nowrap shrink-0"
            >
              Location
            </a>
            {stallConfig.callEnabled && (
              <a
                href={telHref}
                className="text-[#D6CFC3] hover:text-[#D4E426] transition-colors py-2 whitespace-nowrap shrink-0"
              >
                Call
              </a>
            )}
          </nav>
        </div>

        <p className="mt-6 text-xs text-[#9C9486]">
          &copy; 2026 {stallConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
