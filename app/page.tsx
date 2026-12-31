'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Wrench,
  Zap,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Flame,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Clock,
  PhoneCall,
} from 'lucide-react';
import HeroBanner from '@/components/HeroBanner';
import ProductCard from '@/components/ProductCard';
import GoogleReviews from '@/components/GoogleReviews';
import { ProductCardSkeleton } from '@/components/SkeletonLoader';
import { getProducts, getCategories } from '@/lib/db';
import { resolveImageUrl } from '@/lib/image-utils';
import { Product, Category } from '@/lib/types';
import { useSettings } from '@/lib/settings-context';

// Robust continuous auto-scroll hook with pause-on-interaction and background-tab pause
function useContinuousScroll(
  ref: React.RefObject<HTMLDivElement | null>,
  speed: number = 0.8,
  isActive: boolean = true
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !isActive) return;

    let isInteracting = false;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;
    let animId: number;
    let accumulator = 0;

    // Force instant programmatic scroll updates without CSS easing conflicts
    el.style.scrollBehavior = 'auto';

    const pause = () => {
      isInteracting = true;
      if (resumeTimer) clearTimeout(resumeTimer);
    };

    const resume = (delay = 1800) => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        isInteracting = false;
      }, delay);
    };

    const handleMouseEnter = () => pause();
    const handleMouseLeave = () => resume(500);
    const handleTouchStart = () => pause();
    const handleTouchEnd = () => resume(1800);

    el.addEventListener('mouseenter', handleMouseEnter);
    el.addEventListener('mouseleave', handleMouseLeave);
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });

    const tick = () => {
      if (!isInteracting && !document.hidden && el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && halfWidth > el.clientWidth) {
          accumulator += speed;
          if (accumulator >= 1) {
            const step = Math.floor(accumulator);
            accumulator -= step;
            el.scrollLeft += step;
            if (el.scrollLeft >= halfWidth) {
              el.scrollLeft -= halfWidth;
            } else if (el.scrollLeft <= 0) {
              el.scrollLeft += halfWidth;
            }
          }
        }
      }
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      if (resumeTimer) clearTimeout(resumeTimer);
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', handleMouseLeave);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchend', handleTouchEnd);
    };
  }, [ref, speed, isActive]);
}

export default function HomePage() {
  const { settings } = useSettings();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [discountProducts, setDiscountProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Active Category Filter for Home Products Grid
  const [selectedCatSlug, setSelectedCatSlug] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Ref for smooth horizontal scrolling
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  // Fetch initial data in parallel (deduplicated & cached via lib/db.ts)
  useEffect(() => {
    async function loadInitial() {
      try {
        const [cats, productsRes, featuredRes] = await Promise.all([
          getCategories(),
          getProducts({ page: 1, limit: 8 }),
          getProducts({ limit: 4, featuredOnly: true }),
        ]);

        setCategories(cats);
        setFeaturedProducts(productsRes.products);
        setTotalCount(productsRes.totalCount);

        let saleProducts = featuredRes.products;
        if (saleProducts.length < 4) {
          const existingIds = new Set(saleProducts.map((p) => p.id));
          const backfill = productsRes.products.filter((p) => !existingIds.has(p.id));
          saleProducts = [...saleProducts, ...backfill].slice(0, 4);
        }
        setDiscountProducts(saleProducts);
      } catch (err) {
        console.error('Home load error:', err);
      } finally {
        setLoading(false);
      }
    }

    loadInitial();

    const handleUpdate = () => {
      loadInitial();
    };
    window.addEventListener('tp_products_updated', handleUpdate);
    window.addEventListener('tp_categories_updated', handleUpdate);
    return () => {
      window.removeEventListener('tp_products_updated', handleUpdate);
      window.removeEventListener('tp_categories_updated', handleUpdate);
    };
  }, []);

  // Filter main parent categories and high-demand drill machines for home navigation
  const homeCategories = categories.filter(
    (c) => (!c.parent_id || c.slug === 'drill-machines') && c.show_on_home !== false
  );

  // Repeat items once for seamless continuous auto-scroll loop
  const repeatedCategories = React.useMemo(() => {
    if (homeCategories.length === 0) return [];
    let list = [...homeCategories];
    while (list.length < 8) {
      list = [...list, ...homeCategories];
    }
    return [...list, ...list];
  }, [homeCategories]);

  const partnerBrandsRow1 = [
    { name: 'Huawei', file: 'huawei.png' },
    { name: 'GoodWe', file: 'goodwe.svg' },
    { name: 'Jinko Solar', file: 'jinkosolar.png' },
    { name: 'SAJ', file: 'saj.png' },
    { name: 'Hikvision', file: 'hikvision.svg' },
    { name: 'Dahua Technology', file: 'dahua.png' },
    { name: 'TP-Link', file: 'tplink.png' },
    { name: 'Knox', file: 'knox.png' },
  ];

  const partnerBrandsRow2 = [
    { name: 'Samsung', file: 'samsung.png' },
    { name: 'LG', file: 'lg.svg' },
    { name: 'Panasonic', file: 'panasonic.png' },
    { name: 'Daikin', file: 'daikin.svg' },
    { name: 'Mitsubishi Electric', file: 'mitsubishi.svg' },
    { name: 'Haier', file: 'haier.png' },
    { name: 'Gree', file: 'gree.svg' },
    { name: 'Kenwood', file: 'kenwood.png' },
    { name: 'Dawlance', file: 'dawlance.svg' },
    { name: 'PEL', file: 'pel.png' },
  ];

  // Smooth continuous auto-scrolling for categories
  useContinuousScroll(categoryScrollRef, 0.8, repeatedCategories.length > 0);

  const scrollContainer = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      ref.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Fetch products when category tab or page changes (strict 8 items per page)
  const handleCategoryTabChange = async (slug: string) => {
    setSelectedCatSlug(slug);
    setCurrentPage(1);
    setLoading(true);

    const res = await getProducts({
      page: 1,
      limit: 8,
      categorySlug: slug === 'all' ? undefined : slug,
    });
    setFeaturedProducts(res.products);
    setTotalCount(res.totalCount);
    setLoading(false);
  };

  const handlePageChange = async (newPage: number) => {
    setCurrentPage(newPage);
    setLoading(true);

    const res = await getProducts({
      page: newPage,
      limit: 8,
      categorySlug: selectedCatSlug === 'all' ? undefined : selectedCatSlug,
    });
    setFeaturedProducts(res.products);
    setTotalCount(res.totalCount);
    setLoading(false);

    // Smooth scroll to top of catalog section
    const el = document.getElementById('featured-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalPages = Math.ceil(totalCount / 8);

  return (
    <div className="space-y-8 md:space-y-14 pb-8 md:pb-12">
      {/* Primary Semantic H1 for Search Engines (Crawled by Googlebot, Screen-reader accessible) */}
      <h1 className="sr-only">
        Techplus.pk | Heavy Duty Power Tools, Chainsaw Converters &amp; Repair Services in Pakistan
      </h1>

      {/* FAQ Schema for AEO (Answer Engine Optimization for ChatGPT, Perplexity & Google AI Overviews) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Does Techplus.pk deliver power tools and converters across Pakistan?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes! Techplus.pk delivers heavy-duty power tools, drill-to-chainsaw converter kits, cordless machines, and accessories nationwide across Pakistan with fast Cash on Delivery (COD) service.',
                },
              },
              {
                '@type': 'Question',
                name: 'Are Techplus power tools 100% pure copper motor winding?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes, Techplus strictly stocks authentic industrial grade tools with 100% pure copper motor armature for maximum torque, long duty cycles, and durability under demanding workloads.',
                },
              },
              {
                '@type': 'Question',
                name: 'What does your licensed electrician service in Islamabad & Rawalpindi cover?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Our licensed electricians handle 3-phase and single-phase DB box wiring, short-circuit fault tracing, earthing, breaker upgrades, and complete home/commercial rewiring across Islamabad and Rawalpindi sectors with 15-30 minute dispatch.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do you handle solar inverter installation and IESCO net-metering?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes! Since 2018, Techplus installs on-grid and hybrid solar systems using Tier-1 Jinko panels and GoodWe, Huawei, Knox, and SAJ inverters, including complete IESCO green meter net-metering documentation.',
                },
              },
              {
                '@type': 'Question',
                name: 'How does doorstep AC chemical wash and appliance repair work?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Our technicians arrive with high-pressure jet wash pumps, chemical coil cleaners, gas gauges, and genuine spare parts for AC units, refrigerators, washing machines, dryers, ovens, and geysers at your doorstep.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the checking warranty and return policy at Techplus.pk?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Every power tool, drill machine, and converter kit is bench-tested before dispatch and backed by open-parcel checking on Cash on Delivery (COD) plus our checking warranty and return/exchange policy.',
                },
              },
            ],
          }),
        }}
      />

      {/* 1. Dynamic Hero Banner (3 Slides, 6 Large Clickable Picture Cards Each) */}
      <HeroBanner />

      {/* 2. Flash Sale / Hot Deals Spotlight — MOVED TO TOP AS REQUESTED */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 text-white relative overflow-hidden border border-slate-800 shadow-lg">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-3 mb-4 sm:mb-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-black tracking-wider uppercase mb-1.5">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>LIMITED TIME SPECIAL OFFERS</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
              Flash Deals &amp; Converter Kits
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold bg-white/10 px-3.5 py-2 rounded-xl backdrop-blur-xs border border-white/15">
            <Clock className="w-4 h-4 text-brand-400" />
            <span>Fast Dispatch Across Pakistan</span>
          </div>
        </div>

        {/* 2 Large Readable Cards Per Row on Mobile, 4 on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 relative z-10">
          {loading ? (
            Array(4)
              .fill(0)
              .map((_, i) => <ProductCardSkeleton key={i} />)
          ) : (
            discountProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* 3. International Brand Logos — Dual-Direction Mid-Size Moving Rows */}
      <section
        aria-label="Official Partner Brands"
        className="bg-white rounded-2xl border border-slate-200/90 py-3 sm:py-3.5 px-3 sm:px-4 shadow-2xs overflow-hidden space-y-2.5 marquee-track"
      >
        <div className="flex items-center justify-between px-1">
          <div>
            <span className="text-[11px] sm:text-xs font-extrabold text-brand-600 uppercase tracking-wider">
              Trusted International Partners &amp; Service Brands
            </span>
          </div>
          <span className="text-[11px] sm:text-xs font-bold text-slate-500 hidden sm:inline">
            Genuine Parts &amp; Authorized Systems
          </span>
        </div>

        {/* Row 1: Right to Left (Solar, Security & Power Partners) */}
        <div className="overflow-hidden">
          <div className="animate-marquee-rtl items-center gap-2.5 sm:gap-3">
            {[...partnerBrandsRow1, ...partnerBrandsRow1].map((brand, idx) => (
              <div
                key={`r1-${brand.name}-${idx}`}
                className="h-11 sm:h-12 md:h-[52px] w-28 sm:w-32 md:w-36 px-2.5 sm:px-3.5 bg-slate-50 hover:bg-white rounded-xl border border-slate-200/80 hover:border-brand-400 flex items-center justify-center shrink-0 transition-all shadow-2xs"
              >
                <img
                  src={`/images/partners/${brand.file}`}
                  alt={brand.name}
                  className="max-h-6 sm:max-h-7 md:max-h-[30px] max-w-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Left to Right (Global Appliances, HVAC & Electronics Brands) */}
        <div className="overflow-hidden">
          <div className="animate-marquee-ltr items-center gap-2.5 sm:gap-3">
            {[...partnerBrandsRow2, ...partnerBrandsRow2].map((brand, idx) => (
              <div
                key={`r2-${brand.name}-${idx}`}
                className="h-11 sm:h-12 md:h-[52px] w-28 sm:w-32 md:w-36 px-2.5 sm:px-3.5 bg-slate-50 hover:bg-white rounded-xl border border-slate-200/80 hover:border-brand-400 flex items-center justify-center shrink-0 transition-all shadow-2xs"
              >
                <img
                  src={`/images/partners/${brand.file}`}
                  alt={brand.name}
                  className="max-h-6 sm:max-h-7 md:max-h-[30px] max-w-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Tools & Accessories Catalog (8-Product Pagination) */}
      <section id="featured-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-6">
          <div>
            <span className="text-xs font-extrabold text-brand-600 tracking-wider uppercase">
              Verified Stock
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              Featured Tools &amp; Accessories
            </h2>
          </div>

          {/* Department Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none -mx-3 px-3 sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => handleCategoryTabChange('all')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all shrink-0 ${
                selectedCatSlug === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Items
            </button>
            {categories.slice(0, 4).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryTabChange(cat.slug)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all shrink-0 ${
                  selectedCatSlug === cat.slug
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Products Grid (2 on mobile/sm, 3 on md, 4 on lg — readable cards) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {loading ? (
            Array(8)
              .fill(0)
              .map((_, i) => <ProductCardSkeleton key={i} />)
          ) : featuredProducts.length === 0 ? (
            <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-100">
              <Wrench className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-slate-800 text-base mb-1">No products found</h3>
              <p className="text-xs text-slate-500">Try selecting another department or explore all tools.</p>
            </div>
          ) : (
            featuredProducts.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>

        {/* Strict 8-Product Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
            <button
              type="button"
              disabled={currentPage <= 1 || loading}
              onClick={() => handlePageChange(currentPage - 1)}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm font-extrabold hover:bg-slate-100 disabled:opacity-40 transition-colors"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                disabled={loading}
                onClick={() => handlePageChange(page)}
                className={`h-9 w-9 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  page === currentPage
                    ? 'bg-brand-500 text-slate-950 shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= totalPages || loading}
              onClick={() => handlePageChange(currentPage + 1)}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm font-extrabold hover:bg-slate-100 disabled:opacity-40 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </section>

      {/* 5. Top Categories Section (Continuous Smooth Auto-Scroll) */}
      <section className="relative">
        <div className="flex items-end justify-between mb-3 md:mb-4">
          <div>
            <span className="text-xs font-extrabold text-brand-600 tracking-wider uppercase">
              Top Departments
            </span>
            <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Explore Main Categories
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Scroll Navigation Arrows */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => scrollContainer(categoryScrollRef, 'left')}
                className="p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-full border border-slate-200 shadow-2xs transition-colors"
                aria-label="Scroll Categories Left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollContainer(categoryScrollRef, 'right')}
                className="p-2 bg-white hover:bg-slate-100 text-slate-700 rounded-full border border-slate-200 shadow-2xs transition-colors"
                aria-label="Scroll Categories Right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              href="/shop"
              className="text-xs md:text-sm font-extrabold text-brand-600 hover:text-brand-700 flex items-center gap-0.5 ml-1 md:ml-2"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Categories Display: Continuous Smooth Auto-Scrolling Carousel */}
        <div
          ref={categoryScrollRef}
          className="flex items-stretch gap-3 md:gap-4 overflow-x-auto scrollbar-none no-scrollbar py-1 -mx-3 px-3 md:mx-0 md:px-0 select-none cursor-grab active:cursor-grabbing"
          style={{ scrollBehavior: 'auto' }}
        >
          {repeatedCategories.map((cat, idx) => (
            <Link
              key={`${cat.id}-${idx}`}
              href={`/shop/${cat.slug}`}
              className="w-[40vw] min-w-[140px] max-w-[170px] md:w-[205px] shrink-0 group bg-white p-3.5 md:p-4 rounded-2xl border border-slate-200/80 hover:border-brand-400 hover:shadow-md transition-all text-center flex flex-col items-center justify-between"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-slate-50 group-hover:bg-brand-500/10 flex items-center justify-center text-brand-600 mb-2.5 transition-colors overflow-hidden border border-slate-100 p-1.5">
                {cat.image_url ? (
                  <img
                    src={resolveImageUrl(cat.image_url)}
                    alt={cat.name}
                    className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                ) : (
                  <Wrench className="w-6 h-6" />
                )}
              </div>
              <h3 className="font-extrabold text-xs sm:text-sm text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1 mb-0.5">
                {cat.name}
              </h3>
              <span className="text-[11px] text-slate-500 font-bold">
                {cat.subcategories && cat.subcategories.length > 0
                  ? `${cat.subcategories.length} Models`
                  : 'Pure Copper'}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. COMPACT SERVICES & LICENSED ELECTRICIAN DETAILS */}
      <section className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-100 text-amber-900 rounded-full text-xs font-black uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Islamabad &amp; Rawalpindi Division</span>
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <Clock className="w-3.5 h-3.5" />
                <span>15–30 Min Response</span>
              </span>
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 leading-snug">
              Licensed Electrician, Solar EPC &amp; AC Services in Islamabad
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              20+ years electrical experience &amp; solar installation since 2018 — same-day doorstep visits for rewiring, 3-phase DB boards, AC jet wash, plumbing, CCTV &amp; appliance repairs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/services"
              className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <span>Book Service Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${settings.helpline_phone}`}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm rounded-xl transition-colors flex items-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4 text-brand-400" />
              <span>{settings.helpline_phone}</span>
            </a>
          </div>
        </div>

        {/* Compact Quick-Jump Service Details Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100">
          <Link
            href="/services#service-electrical"
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/70 border border-slate-200/80 hover:border-brand-400 transition-all group"
          >
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-brand-700 block truncate">
              ⚡ Licensed Electrician (20+ Yrs)
            </span>
            <span className="text-[11px] sm:text-xs text-slate-600 block truncate font-medium">
              DB box, 3-phase &amp; short circuits
            </span>
          </Link>

          <Link
            href="/services#service-solar"
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/70 border border-slate-200/80 hover:border-brand-400 transition-all group"
          >
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-brand-700 block truncate">
              ☀️ Solar Installation (Since 2018)
            </span>
            <span className="text-[11px] sm:text-xs text-slate-600 block truncate font-medium">
              Jinko, GoodWe &amp; IESCO net-metering
            </span>
          </Link>

          <Link
            href="/services#service-ac"
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/70 border border-slate-200/80 hover:border-brand-400 transition-all group"
          >
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-brand-700 block truncate">
              ❄️ AC Jet Wash &amp; Gas Refill
            </span>
            <span className="text-[11px] sm:text-xs text-slate-600 block truncate font-medium">
              Chemical cleaning &amp; inverter PCB
            </span>
          </Link>

          <Link
            href="/services#repair-services"
            className="px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/70 border border-slate-200/80 hover:border-brand-400 transition-all group"
          >
            <span className="text-xs sm:text-sm font-extrabold text-slate-900 group-hover:text-brand-700 block truncate">
              🛠️ Home Appliance Repairs
            </span>
            <span className="text-[11px] sm:text-xs text-slate-600 block truncate font-medium">
              Washer, geyser, fridge, iron &amp; oven
            </span>
          </Link>
        </div>
      </section>

      {/* 7. Verified Google Customer Reviews */}
      <GoogleReviews />

      {/* 8. Authenticity, Bench Testing & Checking Warranty Proof (Replaces redundant brand carousel) */}
      <section className="bg-white rounded-2xl md:rounded-3xl p-5 sm:p-6 md:p-8 border border-slate-200/90 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-black text-emerald-700 uppercase tracking-wider block">
              Verified Quality &amp; Warranty Evidence
            </span>
            <h2 className="text-lg sm:text-xl md:text-2xl font-black text-slate-900 tracking-tight">
              Tested Before Dispatch — Zero Risk Buying Guarantee
            </h2>
          </div>
          <Link
            href="/warranty-policy"
            className="text-xs sm:text-sm font-extrabold text-brand-700 hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Read Checking &amp; Warranty Policy</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-700 font-black text-sm">
              <ShieldCheck className="w-5 h-5 shrink-0" />
              <span>Bench-Tested Copper Motors</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Every drill machine, rotary hammer, and polisher is tested under load for chuck alignment, torque, and pure copper armature performance before packing.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-700 font-black text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Open-Parcel COD Checking</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Inspect your parcel contents, battery kit, and converter accessories upon delivery before paying Cash on Delivery anywhere in Pakistan.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-blue-700 font-black text-sm">
              <Wrench className="w-5 h-5 shrink-0" />
              <span>In-House Parts &amp; Repair Lab</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Backed by our Chinar Plaza G-6/1-1 Islamabad workshop stocking spare chains, guide bars, carbon brushes, chucks, and batteries year-round.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
            <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
              <Truck className="w-5 h-5 text-brand-600 shrink-0" />
              <span>24h Dispatch &amp; Live Support</span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Same-day dispatch from Islamabad with tracking updates and direct WhatsApp technician guidance for setup, safety, and installation.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Comprehensive Humanized Buyer's Guide, Comparison Table & Service FAQs */}
      <section className="bg-slate-50 border border-slate-200/80 rounded-2xl md:rounded-3xl p-5 sm:p-7 md:p-10 space-y-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-xs font-extrabold text-brand-800 bg-brand-100 border border-brand-200 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            Buyer&apos;s Knowledge &amp; Trust Guide
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Why Craftsmen, Contractors &amp; Homeowners in Pakistan Trust Techplus.pk
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Finding reliable machinery online shouldn&apos;t feel like a gamble. We test our power tools against real workloads so you get authentic copper winding, honest torque, and durable spare parts delivered anywhere in Pakistan.
          </p>
        </div>

        {/* 3 Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/70 shadow-2xs space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center font-black text-sm">
              01
            </div>
            <h3 className="text-sm sm:text-base font-black text-slate-900">
              100% Pure Copper Motor Winding
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Cheap tools flood Pakistani markets using copper-coated aluminium (CCA) wires that burn out quickly during summer heat and low-voltage drops. Techplus insists on thick, pure copper armatures that run cooler, handle high resistance, and deliver lasting torque.
            </p>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/70 shadow-2xs space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center justify-center font-black text-sm">
              02
            </div>
            <h3 className="text-sm sm:text-base font-black text-slate-900">
              Chainsaw &amp; Saw Converter Kits
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Skip the high maintenance of heavy petrol chainsaws. Our precision adapter kits lock right into your existing 10mm or 13mm drill chuck. Featuring hardened alloy guide bars, anti-slip auxiliary handles, and sharp chains, you can prune trees and cut wood safely in minutes.
            </p>
          </div>

          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/70 shadow-2xs space-y-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-blue-800 flex items-center justify-center font-black text-sm">
              03
            </div>
            <h3 className="text-sm sm:text-base font-black text-slate-900">
              Parcel Checking On Delivery (COD)
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              Trust matters above everything else. That&apos;s why we offer transparent Cash on Delivery across Karachi, Lahore, Rawalpindi, Islamabad, Peshawar, Quetta, and all tehsils. You have full checking rights to inspect parcel contents before handing payment to the rider.
            </p>
          </div>
        </div>

        {/* Short Decision-Support Comparison Table (SEO Quick Win) */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-6 space-y-3 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                Quick Comparison: Drill Machines vs Cordless Tools vs Converter Kits
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Compare power, duty cycle, and ideal applications before choosing your machine.
              </p>
            </div>
            <Link href="/shop" className="text-xs font-extrabold text-brand-700 hover:underline shrink-0">
              Compare All Models →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-900 font-black">
                  <th className="py-2.5 px-3 rounded-tl-xl">Tool Category</th>
                  <th className="py-2.5 px-3">Power &amp; Motor</th>
                  <th className="py-2.5 px-3">Best Use Case</th>
                  <th className="py-2.5 px-3">Chuck / Fitment</th>
                  <th className="py-2.5 px-3 rounded-tr-xl">Warranty &amp; Parts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-3 font-extrabold text-slate-900">
                    <Link href="/shop/drill-machines" className="hover:text-brand-600">
                      Electric Drill &amp; Rotary Hilti
                    </Link>
                  </td>
                  <td className="py-3 px-3">220V AC, 100% Pure Copper (710W–960W)</td>
                  <td className="py-3 px-3">Concrete hammer drilling, masonry &amp; heavy steel</td>
                  <td className="py-3 px-3">10mm / 13mm Keyed &amp; SDS-Plus</td>
                  <td className="py-3 px-3 font-semibold text-emerald-700">Open-parcel COD + Spare brushes</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-3 font-extrabold text-slate-900">
                    <Link href="/shop/cordless-power-tools" className="hover:text-brand-600">
                      Cordless Battery Drills
                    </Link>
                  </td>
                  <td className="py-3 px-3">12V / 18V / 21V Li-Ion High-Torque</td>
                  <td className="py-3 px-3">Load-shedding areas, solar racks &amp; cabinets</td>
                  <td className="py-3 px-3">10mm Keyless + Clutch Torque</td>
                  <td className="py-3 px-3 font-semibold text-emerald-700">Dual battery / charger tested</td>
                </tr>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3 px-3 font-extrabold text-slate-900">
                    <Link href="/shop/tool-converters" className="hover:text-brand-600">
                      Chainsaw &amp; Saw Converters
                    </Link>
                  </td>
                  <td className="py-3 px-3">Powered by your existing drill machine</td>
                  <td className="py-3 px-3">Wood pruning, PVC pipe &amp; metal sheet cutting</td>
                  <td className="py-3 px-3">Universal 10mm &amp; 13mm Triangle Shank</td>
                  <td className="py-3 px-3 font-semibold text-emerald-700">Spare chains &amp; blades in stock</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Service & Tool Buyer FAQ Grid (Covering Electrical, Solar, AC, Appliance Repair & Tools) */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <h3 className="text-base sm:text-lg font-black text-slate-900">
            Frequently Asked Questions: Services &amp; Power Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 space-y-1.5">
              <h4 className="font-extrabold text-slate-900">
                ⚡ Electrical Services (Islamabad &amp; Rawalpindi)
              </h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                Our licensed electricians handle 3-phase and single-phase DB boards, short-circuit diagnostics, UPS/inverter changeover wiring, and earthing across all sectors in 15–30 minutes.
              </p>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 space-y-1.5">
              <h4 className="font-extrabold text-slate-900">
                ☀️ Solar Installation &amp; IESCO Net-Metering
              </h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                Operating since 2018, we install Tier-1 Jinko solar panels with GoodWe, Huawei, Knox, and SAJ inverters, including complete IESCO green meter net-metering approval.
              </p>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 space-y-1.5">
              <h4 className="font-extrabold text-slate-900">
                ❄️ AC Chemical Jet Wash &amp; Gas Refill
              </h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                Technicians bring high-pressure jet washing machines, protective catchment bags, leak-test gauges, and R32/R410A refrigerant for zero-mess indoor/outdoor inverter AC servicing.
              </p>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 space-y-1.5">
              <h4 className="font-extrabold text-slate-900">
                🛠️ Home Appliance Repair Services
              </h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                We repair automatic washing machines, refrigerators, deep freezers, microwave ovens, geysers, air coolers, ceiling fans, vacuum cleaners, and electric/steam cloth irons.
              </p>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 space-y-1.5">
              <h4 className="font-extrabold text-slate-900">
                🪚 Chainsaw &amp; Saw Converter Fitment
              </h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                Every adapter locks into standard 10mm (3/8&quot;) or 13mm (1/2&quot;) corded or cordless drills, with 4&quot;/6&quot; replacement chains, guide bars, and carbon brushes stocked in Islamabad.
              </p>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/70 space-y-1.5">
              <h4 className="font-extrabold text-slate-900">
                🚚 Nationwide Delivery &amp; Parcel Checking
              </h4>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-[13px]">
                Islamabad &amp; Rawalpindi orders arrive in 24–48 hours; nationwide COD deliveries to Lahore, Karachi, Peshawar &amp; Quetta take 2–4 days with open-parcel inspection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
