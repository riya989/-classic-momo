import { useState } from 'react';
import type { MenuFilterCategory } from './config/stallConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedSection } from './components/FeaturedSection';
import { MenuSection } from './components/MenuSection';
import { ChefSection } from './components/ChefSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuFilterCategory>('All');

  return (
    <div className="min-h-screen bg-[#0E0D0B] text-[#F7F3E9] flex flex-col">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#D4E426] focus:text-[#0E0D0B] focus:font-semibold focus:rounded-lg"
      >
        Skip to menu
      </a>

      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <FeaturedSection onSelectCategory={setActiveCategory} />
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <ChefSection />
        <LocationSection />
        <ContactSection />
      </main>

      <Footer />
      <MobileBottomBar />
    </div>
  );
}
