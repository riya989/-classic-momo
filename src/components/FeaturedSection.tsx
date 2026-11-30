import { ArrowUpRight } from 'lucide-react';
import { featuredDishes, type MenuFilterCategory } from '../config/stallConfig';
import { FoodImage } from './FoodImage';
import { RevealSection } from './RevealSection';

interface FeaturedSectionProps {
  onSelectCategory: (category: MenuFilterCategory) => void;
}

export function FeaturedSection({ onSelectCategory }: FeaturedSectionProps) {
  const handleSelect = (category: MenuFilterCategory) => {
    onSelectCategory(category);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="featured-heading"
      className="py-12 sm:py-16 border-t border-[#F7F3E9]/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              id="featured-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F7F3E9]"
            >
              Made Fresh. Served Hot.
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#B8B0A2]">
              Three distinct styles prepared right at the stall.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {featuredDishes.map((dish, index) => (
            <RevealSection key={dish.id} delayMs={index * 70}>
              <button
                type="button"
                onClick={() => handleSelect(dish.categoryTarget)}
                aria-label={`Explore ${dish.title} in Our Menu`}
                className="group relative w-full text-left rounded-2xl overflow-hidden bg-[#171512] border border-[#F7F3E9]/[0.08] aspect-[4/3] block transition-all duration-300 hover:-translate-y-1 hover:border-[#D4E426]/35 hover:shadow-[0_18px_40px_rgba(0,0,0,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426]"
              >
                <FoodImage
                  src={dish.image}
                  alt={dish.alt}
                  loading="lazy"
                  fallbackTitle={dish.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0E0D0B]/92 via-[#0E0D0B]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F7F3E9] group-hover:text-[#D4E426] transition-colors">
                      {dish.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#D6CFC3] line-clamp-2">
                      {dish.subtitle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-9 h-9 rounded-full bg-[#F7F3E9]/10 backdrop-blur-sm flex items-center justify-center text-[#F7F3E9] group-hover:bg-[#D4E426] group-hover:text-[#0E0D0B] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
