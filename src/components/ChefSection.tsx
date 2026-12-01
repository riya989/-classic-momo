import { stallConfig } from '../config/stallConfig';
import { FoodImage } from './FoodImage';
import { RevealSection } from './RevealSection';

export function ChefSection() {
  return (
    <section
      id="chef"
      aria-labelledby="chef-heading"
      className="py-16 sm:py-24 border-t border-[#F7F3E9]/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch rounded-3xl bg-[#171512] border border-[#F7F3E9]/[0.08] overflow-hidden">
            {/* Representative Chef Portrait — easily replaceable in stallConfig.chefImage */}
            <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[380px] lg:min-h-full bg-[#1E1B16]">
              <FoodImage
                src={stallConfig.chefImage}
                alt={stallConfig.chefImageAlt}
                loading="lazy"
                fallbackTitle="Owner & Chef"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#171512]/35"
              />
            </div>

            {/* Chef Story */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#D4E426]">
                Owner &amp; Chef
              </p>

              <h2
                id="chef-heading"
                className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F3E9]"
              >
                Meet the Chef
              </h2>

              <p className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#F7F3E9]/95">
                {stallConfig.chefName}
              </p>

              <p className="mt-4 text-base sm:text-lg text-[#D6CFC3] leading-relaxed max-w-xl">
                Behind every plate at Classic Momo&apos;s Corner is the person who prepares it
                with care. Our stall owner is also the chef, making your food fresh and serving
                it with a personal touch.
              </p>

              <div className="mt-8 pt-6 border-t border-[#F7F3E9]/[0.08] flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#B8B0A2]">
                <span className="font-semibold text-[#F7F3E9]">{stallConfig.name}</span>
                <span aria-hidden="true">·</span>
                <span>{stallConfig.businessType}</span>
                <span aria-hidden="true">·</span>
                <span
                  className="text-base text-[#D4E426]"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {stallConfig.tagline}
                </span>
              </div>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
