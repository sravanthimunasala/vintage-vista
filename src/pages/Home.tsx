/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles, TrendingUp, ShieldAlert, Award, Plane, HelpCircle, Star, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { Product } from "../types";
import { mockProducts } from "../data/products";

interface HomeProps {
  setCurrentPage: (page: string) => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onToggleWishlist: (productId: string) => void;
  wishlist: string[];
}

export default function Home({
  setCurrentPage,
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist
}: HomeProps) {
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 42, seconds: 19 });

  // Countdown clock ticking simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const trendingItems = mockProducts.filter((p) => p.isTrending);
  const bestSellers = mockProducts.filter((p) => p.isBestSeller);

  const categories = [
    {
      id: "Denim Jackets",
      name: "Denim Jackets",
      count: "3 Custom Cuts",
      image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=400&q=80",
      vibe: "Heavy Twill, 70s-90s Eras"
    },
    {
      id: "Retro Tees",
      name: "Retro Tees",
      count: "4 Single-Stitches",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80",
      vibe: "Enzyme washed, Water-base inks"
    },
    {
      id: "Oversized Hoodies",
      name: "Oversized Hoodies",
      count: "2 Cozy Drapes",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80",
      vibe: "450GSM Loopback Terry"
    },
    {
      id: "Vintage Sunglasses",
      name: "Vintage Sunglasses",
      count: "3 Highlight Shields",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80",
      vibe: "UV400 Amber & Oval Alloy"
    },
    {
      id: "Leather Accessories",
      name: "Leather Accessories",
      count: "3 Artisan Straps & Bags",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80",
      vibe: "Tuscany Veg-Tanned Steerhide"
    }
  ];

  const handleCategoryClick = (catId: string) => {
    setCurrentPage("shop");
    // Emit page-specific setup parameters
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("shopSetCategory", { detail: catId }));
    }, 50);
  };

  const handleQuickAdd = (e: React.MouseEvent, p: Product) => {
    e.stopPropagation();
    const defaultColor = p.colors[0] || "Default";
    const defaultSize = p.sizes ? p.sizes[1] || p.sizes[0] : "One Size";
    onAddToCart(p, defaultColor, defaultSize);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans" id="home-view">
      
      {/* 1. Hero Block Section */}
      <section className="relative overflow-hidden bg-slate-50 border-b border-slate-100 py-16 sm:py-24" id="home-hero">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-brand-navy/5 border border-brand-navy/10 px-3.5 py-1.5 rounded-full">
              <Sparkles size={14} className="text-brand-gold animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-navy font-bold">
                Classic Fashion Reimagined for Today
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-brand-navy tracking-tight leading-tight">
              Re-experience the Best Eras of <span className="text-brand-gold underline decoration-brand-gold/45">Nostalgic Wardrobe</span>
            </h1>

            <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-lg">
              Curating modern fashion inspired by the 70s, 80s, 90s, and Y2K eras. Discover signature denim jackets, retro graphic tees, oversized hoodies, sunglasses, and leather accessories.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="hero-shop-now-btn"
                onClick={() => setCurrentPage("shop")}
                className="bg-brand-navy hover:bg-slate-900 text-brand-gold border border-brand-gold/30 font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg flex items-center space-x-2"
              >
                <span>Shop Catalog</span>
                <ArrowRight size={14} />
              </button>
              <button
                id="hero-offers-btn"
                onClick={() => setCurrentPage("offers")}
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                Explore Active Deals
              </button>
            </div>

            {/* Social signals indicators */}
            <div className="pt-6 border-t border-slate-200 flex gap-8 items-center text-xs text-slate-500 font-mono">
              <div>
                <strong className="text-brand-navy block text-lg font-bold">14k+</strong>
                <span>Secured clients</span>
              </div>
              <div className="border-l border-slate-200 h-8"></div>
              <div>
                <strong className="text-brand-navy block text-lg font-bold">4.9★</strong>
                <span>Overall rating</span>
              </div>
              <div className="border-l border-slate-200 h-8"></div>
              <div>
                <strong className="text-brand-navy block text-lg font-bold">100%</strong>
                <span>Insured transport</span>
              </div>
            </div>

          </motion.div>

          {/* Hero Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
            id="hero-image-wrapper"
          >
            {/* Main stack image */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80"
                alt="Vintage Vista sound cased headset"
                className="w-full h-[350px] sm:h-[450px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Float badge widget */}
            <div className="absolute -bottom-5 -right-5 z-20 bg-white border border-slate-150 p-4 rounded-xl shadow-xl flex items-center space-x-3 max-w-xs">
              <div className="w-10 h-10 bg-brand-gold/15 rounded-lg flex items-center justify-center text-brand-gold">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">Tasting Highlight</p>
                <p className="text-xs font-bold text-brand-navy">Oiled Walnut Premium Sound</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 2. Premium Core Warranties & Badges */}
      <section className="py-12 bg-white border-b border-slate-100" id="trust-badges-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 space-y-2 flex flex-col items-center">
            <Plane className="text-brand-gold" size={24} />
            <h4 className="font-heading font-semibold text-sm text-brand-navy">Insured Priority Courier</h4>
            <p className="text-slate-500 text-xs mt-1">Complimentary luxury shipping globally above $150.</p>
          </div>
          <div className="p-4 space-y-2 flex flex-col items-center">
            <Award className="text-brand-gold" size={24} />
            <h4 className="font-heading font-semibold text-sm text-brand-navy">Heritage 3-Yr Warranty</h4>
            <p className="text-slate-500 text-xs mt-1">Direct repair and custom inspection in our workshop.</p>
          </div>
          <div className="p-4 space-y-2 flex flex-col items-center">
            <ShieldAlert className="text-brand-gold" size={24} />
            <h4 className="font-heading font-semibold text-sm text-brand-navy">256-bit Gateways</h4>
            <p className="text-slate-500 text-xs mt-1">Full PCI DSS credit compliance with encrypted pathways.</p>
          </div>
          <div className="p-4 space-y-2 flex flex-col items-center">
            <HelpCircle className="text-brand-gold" size={24} />
            <h4 className="font-heading font-semibold text-sm text-brand-navy">24/7 Curator Helpline</h4>
            <p className="text-slate-500 text-xs mt-1">Dedicated team relations standing by to coordinate.</p>
          </div>
        </div>
      </section>

      {/* 3. Curator Categories Section */}
      <section className="py-16 bg-slate-50" id="featured-categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-[0.25em]">Archival Segments</span>
            <h2 className="text-3xl font-bold font-heading text-brand-navy">Curated Departments</h2>
            <p className="text-slate-500 text-xs">Choose details customized to match your environment from four distinct luxury lines.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c) => (
              <div
                key={c.id}
                onClick={() => handleCategoryClick(c.name)}
                className="group relative h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-slate-100 cursor-pointer"
                id={`cat-card-${c.id}`}
              >
                {/* Background image zoom */}
                <div className="absolute inset-0">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-slate-900/60 to-transparent"></div>
                </div>

                {/* Info positioning */}
                <div className="absolute inset-x-0 bottom-0 p-6 space-y-1">
                  <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest">{c.count}</span>
                  <h3 className="text-xl font-bold font-heading text-white">{c.name}</h3>
                  <p className="text-[10px] text-slate-300">{c.vibe}</p>
                  
                  {/* Custom animated CTA */}
                  <div className="pt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-2 text-brand-gold text-xs font-bold uppercase font-mono">
                    <span>Examine</span>
                    <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Flash Deals Countdown Banner */}
      <section className="py-12 bg-gradient-to-r from-brand-navy to-slate-900 text-white relative overflow-hidden" id="flash-deals">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          
          <div className="space-y-3 max-md:text-center max-w-xl">
            <span className="bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-3 py-1 rounded">LIMITED HOUR DROP</span>
            <h2 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight leading-normal">
              Pre-Dispatch Horizon Clearance Deals
            </h2>
            <p className="text-slate-400 text-xs">
              Secure immediate savings on the Classic Capture Rangefinder Camera and Brass Pour-Over sets. Limited stock thresholds.
            </p>
          </div>

          {/* Countdown Clock Panel */}
          <div className="flex items-center space-x-4 max-md:mx-auto">
            <div className="flex flex-col items-center">
              <span className="bg-white/10 text-brand-gold font-mono font-bold text-xl sm:text-2xl w-14 h-14 rounded-xl border border-white/15 flex items-center justify-center">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase mt-1">Hours</span>
            </div>
            <span className="text-brand-gold font-bold text-2xl animate-pulse">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-white/10 text-brand-gold font-mono font-bold text-xl sm:text-2xl w-14 h-14 rounded-xl border border-white/15 flex items-center justify-center">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase mt-1">Minutes</span>
            </div>
            <span className="text-brand-gold font-bold text-2xl animate-pulse">:</span>
            <div className="flex flex-col items-center">
              <span className="bg-white/10 text-brand-gold font-mono font-bold text-xl sm:text-2xl w-14 h-14 rounded-xl border border-white/15 flex items-center justify-center">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase mt-1">Seconds</span>
            </div>
          </div>

          <button
            id="view-flashdeals-btn"
            onClick={() => setCurrentPage("offers")}
            className="bg-brand-gold hover:bg-yellow-500 text-brand-navy font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            Examine Deals
          </button>
        </div>
      </section>

      {/* 5. Trending Curations Section */}
      <section className="py-16 bg-white" id="trending-products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-[0.25em]">Hotly Requested</span>
              <h2 className="text-3xl font-bold font-heading text-brand-navy">Trending Collections</h2>
            </div>
            <button
              id="view-all-trending-btn"
              onClick={() => setCurrentPage("shop")}
              className="text-xs text-brand-navy hover:text-brand-gold font-bold tracking-wider uppercase font-mono flex items-center space-x-1 hover:underline cursor-pointer"
            >
              <span>Examine的全 Catalog</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Product grid displaying trending */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingItems.slice(0, 4).map((p) => {
              const inWish = wishlist.includes(p.id);
              return (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p.id)}
                  className="group bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 relative cursor-pointer"
                  id={`prod-card-${p.id}`}
                >
                  {/* Top badges */}
                  <div className="absolute top-6 left-6 z-10 flex flex-col space-y-1">
                    {p.discount > 0 && (
                      <span className="bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                        -{p.discount}% OFF
                      </span>
                    )}
                    {p.tag && (
                      <span className="bg-slate-900 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                        {p.tag}
                      </span>
                    )}
                  </div>

                  {/* Wishlist quick-add absolute */}
                  <button
                    id={`wish-${p.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(p.id);
                    }}
                    className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200/50 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer text-slate-500 hover:text-red-500"
                    title="Add to Wishlist"
                  >
                    <Star size={14} className={inWish ? "fill-red-500 text-red-500" : ""} />
                  </button>

                  {/* Product picture */}
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-4 border border-slate-100/50">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{p.brand}</span>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-brand-accent transition-colors truncate">
                      {p.name}
                    </h3>
                    
                    {/* Stars ratings */}
                    <div className="flex items-center space-x-1 text-amber-500">
                      <Star size={12} className="fill-amber-400" />
                      <span className="text-slate-800 text-[10px] font-bold">{p.rating}</span>
                      <span className="text-slate-400 text-[9px]">({p.ratingCount})</span>
                    </div>

                    {/* Price structure */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-sm font-bold text-slate-950">${p.price}</span>
                        {p.discount > 0 && (
                          <span className="text-[11px] line-through text-slate-400">${p.originalPrice}</span>
                        )}
                      </div>

                      {/* Interactive buy now */}
                      <button
                        id={`add-btn-${p.id}`}
                        onClick={(e) => handleQuickAdd(e, p)}
                        className="p-2 bg-slate-900 hover:bg-brand-navy hover:text-brand-gold text-slate-200 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-brand-gold/30"
                        title="Add to Cart"
                      >
                        <ShoppingCart size={14} />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Best Sellers Section */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-100" id="best-sellers">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-[0.25em]">Uncompromising Demand</span>
            <h2 className="text-3xl font-bold font-heading text-brand-navy">Best Selling Pieces</h2>
            <p className="text-slate-500 text-xs">Our masterworks of design, thoroughly selected by design studios and global collectors.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.slice(0, 4).map((p) => {
              const inWish = wishlist.includes(p.id);
              return (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p.id)}
                  className="group bg-white border border-slate-150 rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 relative cursor-pointer"
                  id={`best-card-${p.id}`}
                >
                  <button
                    id={`b-wish-${p.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(p.id);
                    }}
                    className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/80 border border-slate-200/50 flex items-center justify-center text-slate-500 hover:text-red-500 cursor-pointer"
                  >
                    <Star size={14} className={inWish ? "fill-red-500 text-red-500" : ""} />
                  </button>

                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-4 border border-slate-100/50">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-slate-400 x-wide uppercase tracking-widest">{p.brand}</span>
                    <h3 className="text-sm font-semibold text-slate-900 group-hover:text-brand-accent transition-colors truncate">{p.name}</h3>
                    <div className="flex items-center space-x-1 text-amber-500">
                      <Star size={12} className="fill-amber-400" />
                      <span className="text-slate-800 text-[10px] font-bold">{p.rating}</span>
                      <span className="text-slate-400 text-[9px]">({p.ratingCount})</span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                      <span className="text-sm font-bold text-slate-950">${p.price}</span>
                      <button
                        id={`best-add-btn-${p.id}`}
                        onClick={(e) => handleQuickAdd(e, p)}
                        className="p-2 bg-slate-900 hover:bg-brand-navy hover:text-brand-gold text-slate-200 rounded-lg transition-colors cursor-pointer"
                      >
                        <ShoppingCart size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Client Reviews Section */}
      <section className="py-16 bg-white" id="customer-reviews">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-[0.25em]">Enduring Authenticity</span>
            <h2 className="text-3xl font-bold font-heading text-brand-navy">What Our Partners Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-amber-500 space-x-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-amber-400" />)}
                </div>
                <p className="text-slate-700 text-xs leading-relaxed italic">
                  "The commitment to fine fabrics is clear. The heavy raw denim is perfectly distressed and feels very premium, exactly like vintage pieces from the 1970s."
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" alt="Sarah Sterling" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-900">Sarah Sterling</h4>
                  <p className="text-[10px] text-brand-gold font-semibold font-mono">Verified Collector</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-amber-500 space-x-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-amber-400" />)}
                </div>
                <p className="text-slate-700 text-xs leading-relaxed italic">
                  "The enzyme wash on their single-stitch retro graphic t-shirts gives them that perfect authentic soft feel right out of the box. Highly recommended for daily wear!"
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="Arthur Pendelton" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-900">Julian Vance</h4>
                  <p className="text-[10px] text-brand-gold font-semibold font-mono">Vienna Studio Director</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center text-amber-500 space-x-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-amber-400 text-amber-500" />)}
                </div>
                <p className="text-slate-700 text-xs leading-relaxed italic">
                  "The 70s Horizon Amber Aviators wrap my world in a warm Sunset Strip glow. They are surprisingly lightweight, and the leather case is extremely luxurious."
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Elena Petrova" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-xs text-slate-900">Elena Petrova</h4>
                  <p className="text-[10px] text-brand-gold font-semibold font-mono">Verified Collector</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
