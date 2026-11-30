import { ArrowDownRight, MapPin } from 'lucide-react';
import { stallConfig } from '../config/stallConfig';
import { BrandLogo } from './BrandLogo';
import { FoodImage } from './FoodImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 stall-grain"
    >
      {/* Subtle warm ambient food-stall glow behind the food photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#D4E426]/[0.06] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#E35D33]/[0.07] blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Brand, Tagline & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="animate-hero-up text-sm font-medium text-[#C7BFB1] mb-3.5">
              {stallConfig.businessType}
            </p>

            <div className="animate-hero-delay-1">
              <BrandLogo variant="hero" />
            </div>

            <p
              className="animate-hero-delay-2 mt-5 text-2xl sm:text-3xl text-[#F7F3E9]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {stallConfig.tagline}
            </p>

            <p className="animate-hero-delay-2 mt-3 text-base sm:text-lg text-[#C7BFB1] leading-relaxed max-w-md">
              {stallConfig.heroSubtitle}
            </p>

            <div className="animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#menu"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#0E0D0B] bg-[#D4E426] hover:bg-[#E3F145] rounded-xl shadow-[0_8px_28px_rgba(212,228,38,0.18)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0D0B] focus-visible:ring-[#D4E426]"
              >
                <span>View Menu</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#location"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-[#F7F3E9] bg-[#1B1814] hover:bg-[#25211C] border border-[#F7F3E9]/16 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0D0B] focus-visible:ring-[#D4E426]"
              >
                <MapPin className="w-4 h-4 text-[#D4E426]" aria-hidden="true" />
                <span>Find Us</span>
              </a>
            </div>
          </div>

          {/* Hero Appetizing Momo Showcase */}
          <div className="lg:col-span-6 animate-hero-image">
            <div className="relative animate-gentle-float">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[30px] bg-gradient-to-tr from-[#D4E426]/12 via-transparent to-[#E35D33]/12 blur-xl"
              />

              <div className="relative rounded-3xl overflow-hidden bg-[#171512] border border-[#F7F3E9]/10 shadow-[0_24px_64px_rgba(0,0,0,0.65)] aspect-[4/3]">
                <FoodImage
                  src={stallConfig.heroImage}
                  alt={stallConfig.heroImageAlt}
                  loading="eager"
                  fetchPriority="high"
                  fallbackTitle={stallConfig.name}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/70 via-transparent to-[#0E0D0B]/10"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#F7F3E9]">
                  <span className="font-medium tracking-wide">
                    Steamed · Fried · Kurkure · Afghani
                  </span>
                  <span className="tabular-nums font-semibold text-[#D4E426] whitespace-nowrap shrink-0">
                    From ₹60
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
