import { useMemo } from 'react';
import { ChefHat, Flame } from 'lucide-react';
import {
  menuItems,
  type MenuBadge,
  type MenuFilterCategory,
  type MenuItem,
} from '../config/stallConfig';
import {
  MENU_CATEGORIES,
  filterMenuItems,
  formatPriceDisplay,
  getCategoryCounts,
} from '../utils/menuLogic';
import { FoodImage } from './FoodImage';
import { RevealSection } from './RevealSection';

interface MenuSectionProps {
  activeCategory: MenuFilterCategory;
  onCategoryChange: (category: MenuFilterCategory) => void;
}

function ItemHighlightBadge({ badge }: { badge: MenuBadge }) {
  const isChefsChoice = badge === "Chef's Choice";

  return (
    <span
      className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-tight whitespace-nowrap shadow-[0_6px_18px_rgba(0,0,0,0.45)] ${
        isChefsChoice
          ? 'bg-[#D4E426] text-[#0E0D0B]'
          : 'bg-[#0E0D0B]/88 text-[#F7F3E9] border border-[#D4E426]/45 backdrop-blur-md'
      }`}
    >
      {isChefsChoice ? (
        <ChefHat className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Flame className="w-3.5 h-3.5 shrink-0 text-[#D4E426]" aria-hidden="true" />
      )}
      <span>{badge}</span>
    </span>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <article
      style={{ animationDelay: `${Math.min(index * 35, 240)}ms` }}
      className="animate-card-enter group flex flex-col h-full rounded-2xl overflow-hidden bg-[#171512] border border-[#F7F3E9]/[0.08] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4E426]/30 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1E1B16]">
        {item.badge && <ItemHighlightBadge badge={item.badge} />}
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <FoodImage
            src={item.image}
            alt={item.alt}
            loading="lazy"
            fallbackTitle={item.name}
            className={`w-full h-full object-cover ${item.imageCropClass ?? 'scale-100'}`}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#171512]/70 to-transparent"
        />
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-[#B8B0A2]">
          <span>{item.category}</span>
          {item.isNew ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#D4E426]">New on Menu</span>
            </>
          ) : item.styleLabel ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#CFC7B9]">{item.styleLabel}</span>
            </>
          ) : null}
        </div>

        <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-[#F7F3E9] group-hover:text-[#D4E426] transition-colors">
          {item.name}
        </h3>

        <p className="mt-1.5 text-sm text-[#B8B0A2] leading-relaxed">
          {item.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="pt-3.5 border-t border-[#F7F3E9]/[0.08] flex items-end justify-between gap-3">
            {item.prices.length === 2 && item.portionLabels ? (
              <div
                aria-label={`${item.name} price ${formatPriceDisplay(item.prices, item.portionLabels)}`}
                className="w-full flex items-end justify-between gap-4"
              >
                <div className="flex flex-col">
                  <span className="text-[11px] font-medium text-[#9C9486]">
                    {item.portionLabels[0]}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#D4E426] tabular-nums leading-tight mt-0.5">
                    {item.prices[0]}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="h-7 w-px bg-[#F7F3E9]/12 shrink-0 self-center"
                />
                <div className="flex flex-col items-end">
                  <span className="text-[11px] font-medium text-[#9C9486]">
                    {item.portionLabels[1]}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#D4E426] tabular-nums leading-tight mt-0.5">
                    {item.prices[1]}
                  </span>
                </div>
              </div>
            ) : (
              <>
                <span className="text-xs text-[#9C9486]">Price</span>
                <p
                  aria-label={`${item.name} price ${formatPriceDisplay(item.prices)}`}
                  className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#D4E426] tabular-nums whitespace-nowrap"
                >
                  {item.prices[0]}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function MenuSection({
  activeCategory,
  onCategoryChange,
}: MenuSectionProps) {
  const counts = useMemo(() => getCategoryCounts(menuItems), []);
  const visibleItems = useMemo(
    () => filterMenuItems(menuItems, activeCategory),
    [activeCategory],
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="py-16 sm:py-24 border-t border-[#F7F3E9]/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#D4E426] mb-1.5">
              Fresh off the steamer &amp; wok
            </p>
            <h2
              id="menu-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F3E9]"
            >
              Our Menu
            </h2>
            <p className="mt-2 text-base text-[#B8B0A2]">
              Freshly prepared. Full of flavour.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#171512] border border-[#F7F3E9]/[0.08] overflow-x-auto max-w-full"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(category)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4E426] ${
                    isSelected
                      ? 'bg-[#D4E426] text-[#0E0D0B] shadow-sm'
                      : 'text-[#C7BFB1] hover:text-[#F7F3E9] hover:bg-[#F7F3E9]/[0.05]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-1.5 text-xs tabular-nums ${
                      isSelected ? 'text-[#0E0D0B]/75' : 'text-[#8F877B]'
                    }`}
                  >
                    ({counts[category]})
                  </span>
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Menu Cards Grid */}
        <div
          key={activeCategory}
          data-testid="menu-grid"
          aria-live="polite"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
