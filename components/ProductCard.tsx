'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShoppingCart, Zap, CheckCircle2 } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import { resolveImageUrl } from '@/lib/image-utils';

interface ProductCardProps {
  product: Product;
}

const FALLBACK_CARD_IMAGE = '/images/products/10mm-drill.webp';

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);

  // Calculate discount percentage
  const hasDiscount =
    product.regular_price && product.regular_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.regular_price! - product.price) / product.regular_price!) * 100)
    : 0;

  // Fallback image handler
  const rawImage =
    product.thumbnail_url ||
    (product.images && product.images.length > 0 ? product.images[0] : '');
  const resolvedUrl = resolveImageUrl(rawImage);
  const activeSrc = imgSrc || resolvedUrl;

  useEffect(() => {
    setImgSrc('');
    // If browser already cached/loaded image before hydration, clear shimmer immediately
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageLoaded(false);
    }
  }, [resolvedUrl]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, 1, true);
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, false);
    router.push('/checkout');
  };

  return (
    <div className="group bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 hover:border-brand-400 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden relative h-full">
      {/* Discount Badge */}
      {hasDiscount && (
        <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 z-10 bg-red-600 text-white text-[10px] sm:text-xs font-black px-2 py-0.5 rounded-full shadow-xs tracking-tight">
          SAVE {discountPercent}%
        </span>
      )}

      {/* Product Image — wrapper enforces uniform box while img preserves natural aspect ratio */}
      <Link
        href={`/product/${product.slug}`}
        className="relative w-full aspect-square sm:aspect-[4/3] bg-slate-50 flex items-center justify-center p-2.5 sm:p-4 overflow-hidden shrink-0"
      >
        {!imageLoaded && (
          <div className="absolute inset-0 bg-slate-100 overflow-hidden">
            <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>
        )}
        <img
          ref={imgRef}
          src={activeSrc}
          alt={`${product.title} - Techplus Pakistan Power Tools`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => {
            if (activeSrc !== FALLBACK_CARD_IMAGE) {
              setImgSrc(FALLBACK_CARD_IMAGE);
            }
            setImageLoaded(true);
          }}
          className="max-h-full max-w-full w-auto h-auto object-contain transform group-hover:scale-105 transition-transform duration-300 relative z-[1]"
        />
      </Link>

      {/* Product Details */}
      <div className="p-3 sm:p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-500 mb-1.5 font-bold">
            <span className="truncate uppercase tracking-wider text-[10px] sm:text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-extrabold max-w-[95px] sm:max-w-[125px]">
              {product.category?.name || 'Tools'}
            </span>
            <span className="flex items-center gap-1 text-emerald-700 font-extrabold text-[10px] sm:text-xs shrink-0">
              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> In Stock
            </span>
          </div>

          <Link href={`/product/${product.slug}`} className="block">
            <h3 className="font-extrabold text-slate-950 text-[13px] sm:text-sm md:text-[15px] line-clamp-2 group-hover:text-brand-600 transition-colors leading-snug min-h-[2.35rem] sm:min-h-[2.65rem]">
              {product.title}
            </h3>
          </Link>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-2.5 sm:pt-3 border-t border-slate-100 mt-2.5 sm:mt-3">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-2.5">
            <span className="text-[17px] sm:text-lg md:text-xl font-black text-slate-950 tracking-tight">
              Rs. {product.price.toLocaleString()}
            </span>
            {hasDiscount && (
              <span className="text-xs sm:text-sm font-bold text-slate-500 line-through">
                Rs. {product.regular_price!.toLocaleString()}
              </span>
            )}
          </div>

          {/* Action Buttons: Add to Cart & Buy Now */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-1 py-2 px-2 rounded-lg border-2 border-slate-200 hover:border-slate-900 text-slate-900 font-extrabold text-xs sm:text-[13px] transition-colors bg-white hover:bg-slate-50"
            >
              <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{isAdding ? 'Added!' : 'Cart'}</span>
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-slate-950 font-black text-xs sm:text-[13px] shadow-2xs hover:shadow-xs transition-all"
            >
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
