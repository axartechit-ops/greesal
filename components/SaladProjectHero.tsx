'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SaladProjectHeroProps {
  onExploreMenu?: () => void;
  onSubscribeClick?: () => void;
  cityName?: string;
  tableVideoUrl?: string;
  tableVideoPoster?: string;
  howToOrderBadge?: string;
  howToOrderHeading?: string;
  howToOrderCardNumber?: string;
  howToOrderCardTitle?: string;
  howToOrderCardDesc?: string;
  howToOrderVideoUrl?: string;
  howToOrderVideoPoster?: string;
  howToOrderHighlight1?: string;
  howToOrderHighlight2?: string;
  howToOrderHighlight3?: string;
  howToOrderBtnText?: string;
  howToOrderBtnLink?: string;
}

export const SaladProjectHero: React.FC<SaladProjectHeroProps> = ({
  onExploreMenu,
  onSubscribeClick,
  cityName = 'Surat',
  tableVideoUrl = '/videos/hero-table-salad.mp4',
  tableVideoPoster = '',
  howToOrderBadge = 'How We Craft Your Salad',
  howToOrderHeading = 'Get more from your lunch and dinner.',
  howToOrderCardNumber = '01',
  howToOrderCardTitle = 'How to Order Fresh Salad at Greesal',
  howToOrderCardDesc = '1. Select your favorite nutrient-packed salad bowl.\n2. Choose portion size (250g / 350g) and custom artisan dressing.\n3. Order via WhatsApp or instant online checkout for 30–45 min express delivery!',
  howToOrderVideoUrl = 'https://www.saladproject.co.uk/cdn/shop/videos/c/vp/ac39289fd8c543e9a83c9a7f8fcb0ad6/ac39289fd8c543e9a83c9a7f8fcb0ad6.HD-1080p-7.2Mbps-90049490.mp4?v=0',
  howToOrderVideoPoster = 'https://www.saladproject.co.uk/cdn/shop/files/preview_images/ac39289fd8c543e9a83c9a7f8fcb0ad6.thumbnail.0000000000.jpg?v=1785184737&width=1200',
  howToOrderHighlight1 = '⚡ 30–45 Min Express Delivery',
  howToOrderHighlight2 = '🥗 100% Satvik • No Onion Garlic',
  howToOrderHighlight3 = '✨ Free Delivery in Surat',
  howToOrderBtnText = 'Order Fresh Salad Now',
  howToOrderBtnLink = '/salads',
}) => {
  const secondVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (secondVideoRef.current) {
      secondVideoRef.current.muted = true;
      secondVideoRef.current.volume = 0;
    }
  }, []);

    const isGifOrImage = (url?: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return (
      lower.includes('.gif') ||
      lower.startsWith('data:image/') ||
      lower.endsWith('.webp') ||
      lower.endsWith('.png') ||
      lower.endsWith('.jpg') ||
      lower.endsWith('.jpeg')
    );
  };

  const handleOrderClick = (e: React.MouseEvent) => {
    if (onExploreMenu) {
      e.preventDefault();
      onExploreMenu();
    }
  };

  return (
    <div className="w-full bg-[#F1ECDE] font-dmsans text-[#123B2B] selection:bg-[#E5F97A] selection:text-[#123B2B]">
      
      {/* =========================================================================
          SECTION 1: DUAL-SPLIT HERO BANNER (Salad Eating Scene + Corn Sizzle Video)
          ========================================================================= */}
      <section className="relative w-full h-[85vh] min-h-[560px] max-h-[850px] overflow-hidden bg-[#0A1F18]">
        
        {/* Top Floating Floating Pill Navigation - Salad Project Aesthetic */}
        <div className="absolute top-5 left-4 right-4 sm:top-6 sm:left-8 sm:right-8 z-30 flex items-center justify-between pointer-events-auto">
          {/* Left Pill: Brand & Quick Links */}
          <div className="bg-white/95 backdrop-blur-md px-4 py-2 sm:px-5 sm:py-2.5 rounded-full shadow-lg border border-black/5 flex items-center gap-3 sm:gap-5 text-xs sm:text-sm font-bold text-[#123B2B] transition-transform hover:scale-[1.02]">
            <Link href="/" className="flex items-center gap-1.5 font-montserrat font-extrabold tracking-tight">
              <span className="w-6 h-6 rounded-full bg-[#123B2B] text-[#E5F97A] flex items-center justify-center text-xs font-black">
                G
              </span>
              <span className="hidden sm:inline uppercase">GREESAL</span>
            </Link>
            <span className="text-gray-300 font-normal">|</span>
            <Link
              href="/salads"
              onClick={handleOrderClick}
              className="hover:text-[#25A87D] transition-colors uppercase tracking-wider text-[11px] sm:text-xs"
            >
              Order
            </Link>
            <Link
              href="/salads"
              onClick={handleOrderClick}
              className="hover:text-[#25A87D] transition-colors uppercase tracking-wider text-[11px] sm:text-xs hidden xs:inline"
            >
              Menu
            </Link>
            <a
              href="#story"
              className="hover:text-[#25A87D] transition-colors uppercase tracking-wider text-[11px] sm:text-xs hidden md:inline"
            >
              Story
            </a>
          </div>
        </div>

        {/* The 50/50 Split Canvas */}
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full">
          
          {/* Left Panel: High Fashion Salad Eating Scene */}
          <div className="relative w-full h-full overflow-hidden bg-[#123B2B]">
            <img
              src="https://www.saladproject.co.uk/cdn/shop/files/HeroSalad.jpg?v=1777326186&width=1200"
              alt="Fresh Gourmet Salad at Greesal Kitchen"
              className="w-full h-full object-cover object-center filter brightness-[0.96]"
            />
            {/* Subtle Gradient Veil */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/25 pointer-events-none" />
          </div>

          {/* Right Panel: Golden Grilled Sweet Corn Video */}
          <div className="relative w-full h-full overflow-hidden bg-[#19140E]">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="https://www.saladproject.co.uk/cdn/shop/files/preview_images/0a1ad6bc1a6c4be898e0df00208dbb4e.thumbnail.0000000000.jpg?v=1777326233&width=1200"
              className="w-full h-full object-cover object-center filter brightness-[0.96]"
            >
              <source
                src="https://www.saladproject.co.uk/cdn/shop/videos/c/vp/0a1ad6bc1a6c4be898e0df00208dbb4e/0a1ad6bc1a6c4be898e0df00208dbb4e.HD-1080p-3.3Mbps-82813362.mp4?v=0"
                type="video/mp4"
              />
            </video>
            {/* Subtle Gradient Veil */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/25 pointer-events-none" />
          </div>

        </div>

        {/* Center Overlay Heading (Identical to Salad Project Reference) */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pointer-events-none select-none">
          <h1 className="font-montserrat font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] max-w-4xl mx-auto">
            Your new habit, made
            <br />
            fresh at Greesal Kitchen.
          </h1>
          <p className="mt-4 text-xs sm:text-sm md:text-base text-white/90 font-medium tracking-wide drop-shadow-md max-w-lg">
            Hydroponic greens • Cold-blended dressings • 30–45 min express delivery
          </p>
        </div>

        {/* Bottom Scroll Indicator Pill */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
          <div className="w-6 h-10 rounded-full border-2 border-white/60 flex items-start justify-center p-1.5 backdrop-blur-xs">
            <div className="w-1.5 h-2.5 bg-white rounded-full animate-bounce" />
          </div>
        </div>

      </section>

      {/* =========================================================================
          SECTION 2: FULL-WIDTH CINEMATIC TABLE SCENE (London/Paris Style Hero)
          ========================================================================= */}
      <section className="relative w-full p-3 sm:p-6 md:p-8 bg-[#F1ECDE]">
        <div className="relative w-full h-[70vh] sm:h-[80vh] min-h-[500px] max-h-[780px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-black">
          
          {/* Flatlay Table Video / GIF */}
          {isGifOrImage(tableVideoUrl) ? (
            <img
              src={tableVideoUrl}
              alt="Fresh Gourmet Salad Table at Greesal Kitchen"
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <video
              ref={secondVideoRef}
              autoPlay
              muted
              loop
              playsInline
              poster={tableVideoPoster || undefined}
              className="w-full h-full object-cover object-center"
            >
              <source
                src={tableVideoUrl}
                type="video/mp4"
              />
            </video>
          )}

          {/* Dark Cinematic Tint for Text Contrast */}
          <div className="absolute inset-0 bg-black/35 backdrop-brightness-95 pointer-events-none" />

          {/* Center Content Overlay */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
            <h2 className="font-montserrat font-extrabold text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] max-w-2xl mx-auto mb-6 sm:mb-8">
              {cityName}&apos;s new
              <br />
              favourite salad bar.
            </h2>

            {/* Signature Lime Pill Button - Salad Project Style */}
            <Link
              href="/salads"
              onClick={handleOrderClick}
              className="group bg-[#E5F97A] hover:bg-[#d9f257] active:scale-95 text-[#123B2B] font-montserrat font-extrabold text-xs sm:text-sm uppercase tracking-widest px-8 sm:px-10 py-3.5 sm:py-4 rounded-full shadow-[0_10px_30px_rgba(229,249,122,0.35)] transition-all duration-300 hover:shadow-[0_15px_35px_rgba(229,249,122,0.5)] hover:scale-105 flex items-center gap-2 cursor-pointer"
            >
              <span>ORDER NOW</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#123B2B]" />
            </Link>
          </div>

          
        </div>
      </section>

    </div>
  );
};
