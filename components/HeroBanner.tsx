'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
  Wrench,
  Package,
} from 'lucide-react';
import { Banner } from '@/lib/types';
import { getBanners } from '@/lib/db';

const DEFAULT_BANNERS: Banner[] = [
  {
    id: 'default-hero-products',
    title: 'Our Products',
    desktop_image_url: '/images/banners/banner-1.svg',
    mobile_image_url: '/images/banners/banner-1.svg',
    link_url: '/shop',
    button_text: 'Explore Our Products',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'default-hero-services',
    title: 'Our Services',
    desktop_image_url: '/images/banners/banner-2.svg',
    mobile_image_url: '/images/banners/banner-2.svg',
    link_url: '/services',
    button_text: 'Explore Our Services',
    display_order: 2,
    is_active: true,
  },
  {
    id: 'default-hero-repair',
    title: 'Our Repair Services',
    desktop_image_url: '/images/banners/banner-3.svg',
    mobile_image_url: '/images/banners/banner-3.svg',
    link_url: '/services#repair-services',
    button_text: 'Book Appliance Repair',
    display_order: 3,
    is_active: true,
  },
];

interface TileItem {
  label: string;
  href: string;
  img: string;
  imgClass?: string;
  spanWide?: boolean;
}

const PRODUCT_TILES: TileItem[] = [
  {
    label: '21V Cordless Drills',
    href: '/shop/cordless-power-tools',
    img: '/images/products/21v-bnktop.webp',
  },
  {
    label: '13mm Hammer Drills',
    href: '/shop/drill-machines',
    img: '/images/products/bb0e10ce.webp',
  },
  {
    label: '26mm Rotary Hilti',
    href: '/shop/drill-machines',
    img: '/images/products/26mm-rotary-tile.webp',
  },
  {
    label: '10mm Copper Drills',
    href: '/shop/drill-machines',
    img: '/images/products/10mm-drill.webp',
  },
  {
    label: 'Saw & Grinder Adapters',
    href: '/shop/tool-converters',
    img: '/images/products/saw-adapter.webp',
  },
  {
    label: 'Car Polishers & Buffers',
    href: '/shop/polishers-grinders',
    img: '/images/products/car-polisher.webp',
  },
  {
    label: 'Electrician Pliers',
    href: '/shop/pliers-cutters',
    img: '/images/products/plier-1000671311.webp',
  },
  {
    label: 'Miter Shear Cutters',
    href: '/shop/pipe-miter-shears',
    img: '/images/products/miter-shear-tile.webp',
  },
  {
    label: 'Used Branded Tools',
    href: '/shop/used-branded-tools',
    img: '/images/products/used-branded-tile.webp',
  },
  {
    label: 'Electrical & Trending',
    href: '/shop/tranding-items',
    img: '/images/products/electrical-trending-tile.webp',
  },
];

// 10 Services from client sticker (distinct WebP photos, clickable labels)
const SERVICE_TILES: TileItem[] = [
  {
    label: 'Solar System',
    href: '/services#service-solar',
    img: '/images/services/solar-installation.webp',
  },
  {
    label: 'Electrician',
    href: '/services#service-electrical',
    img: '/images/services/electrical-services.webp',
  },
  {
    label: 'Air Conditioning',
    href: '/services#service-ac',
    img: '/images/services/air-conditioning.webp',
  },
  {
    label: 'Plumbing',
    href: '/services#service-plumbing',
    img: '/images/services/plumbing.webp',
  },
  {
    label: 'CCTV',
    href: '/services#service-cctv',
    img: '/images/services/cctv.webp',
  },
  {
    label: 'Networking',
    href: '/services#service-networking',
    img: '/images/services/networking.webp',
  },
  {
    label: 'Biometric',
    href: '/services#service-cctv',
    img: '/images/services/biometric.webp',
  },
  {
    label: 'Core Cutting',
    href: '/services#service-plumbing',
    img: '/images/services/core-cutting.webp',
  },
  {
    label: 'PABX',
    href: '/services#service-networking',
    img: '/images/services/pabx.webp',
  },
  {
    label: 'Fire Alarm System',
    href: '/services#service-firealarm',
    img: '/images/services/fire-alarm-system.webp',
  },
];

// 11 Repair Items from WE REPAIR sticker — clickable directly into booking form
const REPAIR_TILES: TileItem[] = [
  {
    label: 'Home Appliances Repair',
    href: '/services#repair-services',
    img: '/images/repairs/home-appliances.webp',
    spanWide: true,
  },
  {
    label: 'AC Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Air Conditioner (Inverter/Split)')}#book-service`,
    img: '/images/repairs/ac-repair.webp',
  },
  {
    label: 'Cloth Iron Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Cloth Iron (Electric & Steam)')}#book-service`,
    img: '/images/repairs/cloth-iron.webp',
  },
  {
    label: 'Fridge Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Refrigerator & Deep Freezer')}#book-service`,
    img: '/images/repairs/fridge.webp',
  },
  {
    label: 'Cooler Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Ceiling & Pedestal Fan')}#book-service`,
    img: '/images/repairs/cooler.webp',
  },
  {
    label: 'Fan Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Ceiling & Pedestal Fan')}#book-service`,
    img: '/images/repairs/fan.webp',
  },
  {
    label: 'Washing Machine Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Automatic Washing Machine')}#book-service`,
    img: '/images/repairs/washing-machine.webp',
  },
  {
    label: 'Dryer Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Clothes Dryer / Spinner')}#book-service`,
    img: '/images/repairs/dryer.webp',
  },
  {
    label: 'Oven Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Microwave Oven')}#book-service`,
    img: '/images/repairs/oven.webp',
  },
  {
    label: 'Geyser Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Gas & Electric Geyser')}#book-service`,
    img: '/images/repairs/geyser.webp',
  },
  {
    label: 'Vacuum Repair',
    href: `/services?repair=${encodeURIComponent('Repair: Vacuum Cleaner')}#book-service`,
    img: '/images/repairs/vacuum.webp',
  },
];

function isBuiltInBannerUrl(url?: string | null): boolean {
  if (!url) return true;
  return (
    url.includes('/images/banners/banner-1.svg') ||
    url.includes('/images/banners/banner-2.svg') ||
    url.includes('/images/banners/banner-3.svg')
  );
}

const FALLBACK_PRODUCT_THUMB = '/images/products/10mm-drill.webp';

export default function HeroBanner() {
  const [banners, setBanners] = useState<Banner[]>(DEFAULT_BANNERS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const fetchBanners = () => {
    getBanners().then((data) => {
      if (data && data.length > 0) {
        setBanners(data);
      }
    });
  };

  useEffect(() => {
    fetchBanners();

    const handleBannerUpdate = () => {
      fetchBanners();
    };
    window.addEventListener('tp_banners_updated', handleBannerUpdate);
    return () => {
      window.removeEventListener('tp_banners_updated', handleBannerUpdate);
    };
  }, []);

  // Auto-slide every 6.5 seconds (pauses on hover/touch)
  useEffect(() => {
    if (banners.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [banners.length, isPaused]);

  const displayBanners: Banner[] = banners.length > 0 ? banners : DEFAULT_BANNERS;
  const safeIndex = currentIndex % displayBanners.length;
  const currentBanner = displayBanners[safeIndex] || displayBanners[0];

  const isBuiltIn = isBuiltInBannerUrl(currentBanner.desktop_image_url);
  const slideType: 'products' | 'services' | 'repair' | 'custom' = !isBuiltIn
    ? 'custom'
    : currentBanner.desktop_image_url.includes('banner-2') ||
        currentBanner.link_url === '/services'
      ? 'services'
      : currentBanner.desktop_image_url.includes('banner-3') ||
          currentBanner.link_url?.includes('repair')
        ? 'repair'
        : safeIndex === 1
          ? 'services'
          : safeIndex === 2
            ? 'repair'
            : 'products';

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-lg my-2 md:my-4 bg-slate-950 border border-slate-800/90 group"
    >
      {/* SLIDE 1: OUR PRODUCTS — Clickable Picture Grid with Text Overlay */}
      {slideType === 'products' && (
        <div className="relative w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-3.5 sm:px-10 sm:py-5 md:px-12 md:py-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-brand-500 text-slate-950 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider">
                <Package className="w-3.5 h-3.5" />
                <span>Our Products</span>
              </span>
              <h2 className="text-sm sm:text-lg md:text-xl font-black text-white tracking-tight hidden sm:block">
                Heavy Duty Power Tools, Converters &amp; Hand Tools
              </h2>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-brand-500 hover:text-slate-950 text-white border border-white/15 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors"
            >
              <span>Explore All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
            {PRODUCT_TILES.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group/tile relative h-24 sm:h-28 md:h-32 rounded-xl md:rounded-2xl overflow-hidden bg-white border border-slate-700/80 hover:border-brand-400 shadow-sm hover:shadow-md transition-all block"
              >
                <img
                  src={item.img}
                  alt={item.label}
                  loading="eager"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.src.endsWith(FALLBACK_PRODUCT_THUMB)) {
                      img.src = FALLBACK_PRODUCT_THUMB;
                    }
                  }}
                  className="w-full h-full object-contain p-2 pb-7 transition-transform duration-300 group-hover/tile:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent pt-4 pb-1.5 px-2 text-center">
                  <span className="text-[11px] sm:text-xs font-black text-white group-hover/tile:text-brand-400 transition-colors line-clamp-1 drop-shadow-xs">
                    {item.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* SLIDE 2: OUR SERVICES — 10 Clickable Picture Cards (No Center Filler) */}
      {slideType === 'services' && (
        <div className="relative w-full bg-gradient-to-br from-slate-950 via-emerald-950/40 to-slate-950 text-white p-3.5 sm:px-10 sm:py-5 md:px-12 md:py-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Our Services</span>
              </span>
              <h2 className="text-sm sm:text-lg md:text-xl font-black text-white tracking-tight hidden sm:block">
                Click Any Service to View Details &amp; Book Technician
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-emerald-500 hover:text-slate-950 text-white border border-white/15 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors"
            >
              <span>All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
            {SERVICE_TILES.map((srv) => (
              <Link
                key={srv.label}
                href={srv.href}
                className="group/tile relative h-24 sm:h-28 md:h-32 rounded-xl md:rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/90 hover:border-emerald-400 shadow-sm hover:shadow-md transition-all block"
              >
                <img
                  src={srv.img}
                  alt={srv.label}
                  loading="eager"
                  className={`w-full h-full object-cover ${srv.imgClass || 'object-center'} transition-transform duration-500 group-hover/tile:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2 text-center">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-slate-950/70 text-[11px] sm:text-xs md:text-[13px] font-black text-white group-hover/tile:text-brand-400 transition-colors drop-shadow-sm">
                    {srv.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* SLIDE 3: OUR REPAIR SERVICES — 11 Clickable Appliance Repair Picture Cards */}
      {slideType === 'repair' && (
        <div className="relative w-full bg-gradient-to-br from-slate-950 via-amber-950/30 to-slate-950 text-white p-3.5 sm:px-10 sm:py-5 md:px-12 md:py-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 md:mb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-brand-500 text-slate-950 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider">
                <Wrench className="w-3.5 h-3.5" />
                <span>We Repair</span>
              </span>
              <h2 className="text-sm sm:text-lg md:text-xl font-black text-white tracking-tight hidden sm:block">
                Click Any Appliance to Book Doorstep Repair
              </h2>
            </div>

            <Link
              href="/services#repair-services"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-brand-500 hover:text-slate-950 text-white border border-white/15 rounded-lg text-[11px] sm:text-xs font-extrabold transition-colors"
            >
              <span>All Repair Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 md:gap-3">
            {REPAIR_TILES.map((rep) => (
              <Link
                key={rep.label}
                href={rep.href}
                className={`group/tile relative h-24 sm:h-28 md:h-32 rounded-xl md:rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/90 hover:border-brand-400 shadow-sm hover:shadow-md transition-all block ${
                  rep.spanWide ? 'col-span-2' : ''
                }`}
              >
                <img
                  src={rep.img}
                  alt={rep.label}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/tile:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-1.5 sm:p-2 text-center">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-slate-950/75 text-[11px] sm:text-xs font-black text-white group-hover/tile:text-brand-400 transition-colors drop-shadow-sm leading-tight">
                    {rep.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* CUSTOM UPLOADED IMAGE BANNER FALLBACK (from Admin Panel) */}
      {slideType === 'custom' && (
        <Link
          href={currentBanner.link_url || '/shop'}
          className="block relative w-full aspect-[1920/640] overflow-hidden"
        >
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet={currentBanner.mobile_image_url || currentBanner.desktop_image_url}
            />
            <img
              src={currentBanner.desktop_image_url}
              alt={
                currentBanner.title
                  ? `${currentBanner.title} - Techplus.pk Heavy Duty Tools`
                  : 'Techplus.pk - Heavy Duty Power Tools, Chainsaw Converters & Repair Services in Pakistan'
              }
              width={1920}
              height={640}
              style={{ aspectRatio: '1920 / 640' }}
              decoding="async"
              className="w-full h-full object-contain md:object-cover transition-all duration-700 select-none"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
        </Link>
      )}

      {/* Navigation Arrows */}
      {displayBanners.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex(
                (prev) => (prev - 1 + displayBanners.length) % displayBanners.length
              );
            }}
            className="hidden sm:flex absolute left-2 md:left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 bg-slate-950/80 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition-all border border-white/15 opacity-75 group-hover:opacity-100"
            aria-label="Previous Banner"
          >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex((prev) => (prev + 1) % displayBanners.length);
            }}
            className="hidden sm:flex absolute right-2 md:right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 bg-slate-950/80 hover:bg-slate-900 text-white rounded-full backdrop-blur-xs transition-all border border-white/15 opacity-75 group-hover:opacity-100"
            aria-label="Next Banner"
          >
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </>
      )}

      {/* Bottom Slide Switcher Pills */}
      {displayBanners.length > 1 && (
        <div className="bg-slate-950/95 border-t border-slate-800/80 px-2.5 sm:px-3 py-2 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {displayBanners.map((bnr, i) => {
            const label =
              i === 0 && isBuiltInBannerUrl(bnr.desktop_image_url)
                ? '01. Products'
                : i === 1 && isBuiltInBannerUrl(bnr.desktop_image_url)
                  ? '02. Services'
                  : i === 2 && isBuiltInBannerUrl(bnr.desktop_image_url)
                    ? '03. Repairs'
                    : bnr.title || `Slide ${i + 1}`;
            const desktopLabel =
              i === 0 && isBuiltInBannerUrl(bnr.desktop_image_url)
                ? '01. Our Products'
                : i === 1 && isBuiltInBannerUrl(bnr.desktop_image_url)
                  ? '02. Our Services'
                  : i === 2 && isBuiltInBannerUrl(bnr.desktop_image_url)
                    ? '03. Repair Services'
                    : bnr.title || `Slide ${i + 1}`;
            return (
              <button
                key={bnr.id || i}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(i);
                }}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold transition-all shrink-0 ${
                  i === safeIndex
                    ? 'bg-brand-500 text-slate-950 shadow-xs'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
                aria-label={`Switch to ${desktopLabel}`}
              >
                <span className="sm:hidden">{label}</span>
                <span className="hidden sm:inline">{desktopLabel}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
