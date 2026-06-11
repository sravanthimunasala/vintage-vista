/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Grid, List, SlidersHorizontal, Search, Star, Eye, ShoppingCart, Heart, RefreshCw, X, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, CartItem } from "../types";
import { mockProducts } from "../data/products";

interface ShopProps {
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string, qty?: number) => void;
  onToggleWishlist: (productId: string) => void;
  wishlist: string[];
}

export default function Shop({
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist
}: ShopProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [minRating, setMinRating] = useState<number>(0);
  const [showAvailabilityOnly, setShowAvailabilityOnly] = useState(false);
  const [showDiscountedOnly, setShowDiscountedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<string>("popular");

  // Quick View State
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quickViewQty, setQuickViewQty] = useState(1);

  // Read brand options from mockProducts dynamically
  const brands = ["All", ...Array.from(new Set(mockProducts.map((p) => p.brand)))];

  // Listen to custom search events from header or category select
  useEffect(() => {
    const handleGlobalSearch = (e: Event) => {
      const query = (e as CustomEvent).detail;
      setSearchQuery(query);
    };

    const handleGlobalCategorySelect = (e: Event) => {
      const cat = (e as CustomEvent).detail;
      setSelectedCategory(cat);
    };

    window.addEventListener("searchProducts", handleGlobalSearch);
    window.addEventListener("shopSetCategory", handleGlobalCategorySelect);

    return () => {
      window.removeEventListener("searchProducts", handleGlobalSearch);
      window.removeEventListener("shopSetCategory", handleGlobalCategorySelect);
    };
  }, []);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setMaxPrice(1000);
    setSelectedBrand("All");
    setMinRating(0);
    setShowAvailabilityOnly(false);
    setShowDiscountedOnly(false);
    setSortBy("popular");
  };

  // Filter products logic
  const filteredProducts = mockProducts.filter((product) => {
    // Search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      if (!matchesSearch) return false;
    }

    // Category match
    if (selectedCategory !== "All" && product.category !== selectedCategory) {
      return false;
    }

    // Price match
    if (product.price > maxPrice) {
      return false;
    }

    // Brand match
    if (selectedBrand !== "All" && product.brand !== selectedBrand) {
      return false;
    }

    // Rating match
    if (product.rating < minRating) {
      return false;
    }

    // Availability match
    if (showAvailabilityOnly && product.stock <= 0) {
      return false;
    }

    // Discounted match
    if (showDiscountedOnly && product.discount === 0) {
      return false;
    }

    return true;
  });

  // Sort products logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "newest":
        // simple simulation: higher ID value (or mock placement) acts as newest
        return b.id.localeCompare(a.id);
      case "popular":
      default:
        return b.ratingCount - a.ratingCount;
    }
  });

  const handleOpenQuickView = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setQuickViewProduct(product);
    setSelectedColor(product.colors[0] || "");
    setSelectedSize(product.sizes ? product.sizes[1] || product.sizes[0] : "");
    setQuickViewQty(1);
  };

  const handleQuickViewSubmit = () => {
    if (!quickViewProduct) return;
    onAddToCart(quickViewProduct, selectedColor, selectedSize || "One Size", quickViewQty);
    setQuickViewProduct(null);
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 py-12" id="shop-catalog-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Head */}
        <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold">Atelier Cabinet</span>
            <h1 className="text-3xl font-bold font-heading text-brand-navy">Examine Our Collections</h1>
            <p className="text-slate-500 text-xs">Filter through premium pieces crafted meticulously for high-integrity visual design.</p>
          </div>

          {/* Quick Stats & View Mode Toggle */}
          <div className="flex items-center justify-between md:justify-end gap-6 text-xs text-slate-500 font-mono">
            <span>SHOWING {sortedProducts.length} OF {mockProducts.length} MASTERWORKS</span>
            
            <div className="flex border border-slate-200 rounded-lg p-0.5 overflow-hidden">
              <button
                id="toggle-grid-mode"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded cursor-pointer ${viewMode === "grid" ? "bg-slate-900 text-brand-gold" : "text-slate-400 hover:text-slate-600"}`}
                title="Grid View"
              >
                <Grid size={14} />
              </button>
              <button
                id="toggle-list-mode"
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded cursor-pointer ${viewMode === "list" ? "bg-slate-900 text-brand-gold" : "text-slate-400 hover:text-slate-600"}`}
                title="List View"
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* A. Filtering Sidebar Panel */}
          <aside className="lg:col-span-1 space-y-6 bg-slate-50 p-6 rounded-2xl border border-slate-100/80 h-fit" id="filters-sidebar">
            <div className="flex items-center justify-between pb-4 border-b border-slate-205">
              <span className="font-heading font-medium text-xs uppercase tracking-wider text-brand-navy flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-brand-gold" />
                Refine Selection
              </span>
              <button
                id="reset-filters-btn"
                onClick={handleResetFilters}
                className="text-[10px] text-brand-accent hover:underline flex items-center gap-1 font-semibold cursor-pointer"
              >
                <RefreshCw size={10} />
                Reset
              </button>
            </div>

            {/* Price Filter range */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold">Price Threshold</h4>
              <div className="space-y-1">
                <input
                  id="filter-price-range"
                  type="range"
                  min="0"
                  max="1000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-gold bg-slate-200 h-1.5 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>$0</span>
                  <span className="font-bold text-brand-navy">Max: ${maxPrice}</span>
                </div>
              </div>
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold">Category Line</h4>
              <div className="space-y-1">
                {["All", "Denim Jackets", "Retro Tees", "Oversized Hoodies", "Vintage Sunglasses", "Leather Accessories"].map((cat) => (
                  <button
                    id={`filter-cat-${cat}`}
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left text-xs py-1.5 px-2.5 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-brand-navy text-brand-gold font-bold"
                        : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900"
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <Check size={11} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Brand focus selection */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold">Design Guild</h4>
              <select
                id="filter-brand-select"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-brand-gold"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Rating Filter criteria */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold">Minimum Rating</h4>
              <div className="flex flex-col space-y-1">
                {[0, 4, 4.5, 4.8].map((rat) => (
                  <button
                    id={`filter-rating-${rat}`}
                    key={rat}
                    onClick={() => setMinRating(rat)}
                    className={`text-left text-xs py-1.5 px-2.5 rounded-lg flex items-center space-x-1.5 cursor-pointer ${
                      minRating === rat ? "bg-slate-200 font-bold text-slate-900" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Star size={11} className={rat > 0 ? "fill-amber-400 text-amber-500" : "text-slate-400"} />
                    <span>{rat === 0 ? "All Ratings" : `${rat}★ & Above`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Binary Toggles */}
            <div className="pt-2 border-t border-slate-200 space-y-3">
              <label className="flex items-center space-x-2 text-xs text-slate-600 cursor-pointer" id="label-stock">
                <input
                  id="filter-stock-toggle"
                  type="checkbox"
                  checked={showAvailabilityOnly}
                  onChange={(e) => setShowAvailabilityOnly(e.target.checked)}
                  className="rounded border-slate-300 text-brand-navy focus:ring-brand-gold h-4 w-4"
                />
                <span>Instantly Available Only</span>
              </label>

              <label className="flex items-center space-x-2 text-xs text-slate-600 cursor-pointer" id="label-discount">
                <input
                  id="filter-discount-toggle"
                  type="checkbox"
                  checked={showDiscountedOnly}
                  onChange={(e) => setShowDiscountedOnly(e.target.checked)}
                  className="rounded border-slate-300 text-brand-navy focus:ring-brand-gold h-4 w-4"
                />
                <span>Exclusive Savings Only</span>
              </label>
            </div>

          </aside>

          {/* B. Sorting controls + Product grid list */}
          <main className="lg:col-span-3 space-y-6">
            
            {/* Action Bar */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4" id="shop-sorting-controls">
              
              {/* Inline mini search */}
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-3.5 text-slate-400" size={13} />
                <input
                  id="shop-search-refine-input"
                  type="text"
                  placeholder="Refine current list..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>

              {/* Sorting triggers */}
              <div className="flex items-center space-x-2 text-xs w-full sm:w-auto justify-end">
                <span className="text-slate-400 font-mono">SORT BY:</span>
                <select
                  id="shop-sorting-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none font-semibold"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Latest Releases</option>
                </select>
              </div>

            </div>

            {/* Main Product Catalog listing */}
            {sortedProducts.length > 0 ? (
              viewMode === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="shop-grid">
                  {sortedProducts.map((p) => {
                    const inWish = wishlist.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        onClick={() => onSelectProduct(p.id)}
                        className="group bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 relative cursor-pointer"
                        id={`shop-prod-${p.id}`}
                      >
                        <div className="absolute top-6 left-6 z-10 flex flex-col space-y-1">
                          {p.discount > 0 && (
                            <span className="bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                              -{p.discount}% OFF
                            </span>
                          )}
                        </div>

                        {/* Top wishlist Heart */}
                        <button
                          id={`shop-wish-${p.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(p.id);
                          }}
                          className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white/80 border border-slate-200/55 flex items-center justify-center text-slate-500 hover:text-red-500 cursor-pointer"
                        >
                          <Heart size={14} className={inWish ? "fill-red-500 text-red-500" : ""} />
                        </button>

                        <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-4 border border-slate-100">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>

                        <div className="space-y-2">
                          <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">{p.brand}</span>
                          <h3 className="text-xs font-semibold text-slate-900 group-hover:text-brand-accent transition-colors truncate">{p.name}</h3>
                          
                          <div className="flex items-center space-x-1 text-amber-500">
                            <Star size={11} className="fill-amber-400 text-amber-500" />
                            <span className="text-slate-800 text-[10px] font-bold">{p.rating}</span>
                            <span className="text-slate-400 text-[9px]">({p.ratingCount})</span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                            <div className="flex items-baseline space-x-2">
                              <span className="text-xs font-bold text-slate-950">${p.price}</span>
                              {p.discount > 0 && <span className="text-[10px] line-through text-slate-450">${p.originalPrice}</span>}
                            </div>

                            <div className="flex items-center space-x-1">
                              {/* Quick view button */}
                              <button
                                id={`quickview-btn-${p.id}`}
                                onClick={(e) => handleOpenQuickView(e, p)}
                                className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg cursor-pointer"
                                title="Quick View"
                              >
                                <Eye size={13} />
                              </button>
                              <button
                                id={`quickadd-btn-${p.id}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onAddToCart(p, p.colors[0] || "Default", p.sizes ? p.sizes[1] || p.sizes[0] : "One Size");
                                }}
                                className="p-1.5 bg-slate-900 hover:bg-brand-navy hover:text-brand-gold text-slate-200 rounded-lg cursor-pointer"
                                title="Add to Cart"
                              >
                                <ShoppingCart size={13} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                // List View
                <div className="flex flex-col space-y-4" id="shop-list">
                  {sortedProducts.map((p) => {
                    const inWish = wishlist.includes(p.id);
                    return (
                      <div
                        key={p.id}
                        onClick={() => onSelectProduct(p.id)}
                        className="group bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-6 relative cursor-pointer"
                        id={`shop-list-prod-${p.id}`}
                      >
                        <div className="absolute top-6 left-6 z-10">
                          {p.discount > 0 && (
                            <span className="bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                              -{p.discount}% OFF
                            </span>
                          )}
                        </div>

                        <div className="w-full sm:w-48 h-48 rounded-xl overflow-hidden bg-slate-50 border border-slate-102 flex-shrink-0">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>

                        <div className="flex-1 flex flex-col justify-between py-2 space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{p.brand}</span>
                                <h3 className="text-base font-semibold text-slate-900 group-hover:text-brand-accent transition-colors">{p.name}</h3>
                              </div>
                              <button
                                id={`list-wish-${p.id}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onToggleWishlist(p.id);
                                }}
                                className="w-8 h-8 rounded-full bg-slate-50 border border-slate-200/50 flex flex-shrink-0 items-center justify-center text-slate-500 hover:text-red-500 cursor-pointer"
                              >
                                <Heart size={14} className={inWish ? "fill-red-500 text-red-500" : ""} />
                              </button>
                            </div>

                            <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                              {p.description}
                            </p>

                            <div className="flex items-center space-x-1.5 text-amber-500">
                              <Star size={12} className="fill-amber-400" />
                              <span className="text-slate-800 text-[10px] font-bold">{p.rating}</span>
                              <span className="text-slate-400 text-[9px]">({p.ratingCount} evaluations)</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex items-baseline space-x-2">
                              <span className="text-base font-bold text-slate-950">${p.price}</span>
                              {p.discount > 0 && <span className="text-xs line-through text-slate-400">${p.originalPrice}</span>}
                            </div>

                            <div className="flex gap-2">
                              <button
                                id={`list-quickview-${p.id}`}
                                onClick={(e) => handleOpenQuickView(e, p)}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1 h-10 cursor-pointer"
                              >
                                <Eye size={12} />
                                <span>Preview</span>
                              </button>
                              <button
                                id={`list-quickadd-${p.id}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onAddToCart(p, p.colors[0] || "Default", p.sizes ? p.sizes[1] || p.sizes[0] : "One Size");
                                }}
                                className="bg-brand-navy hover:bg-slate-900 text-brand-gold border border-brand-gold/30 px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 h-10 cursor-pointer"
                              >
                                <ShoppingCart size={12} />
                                <span>Add to Bag</span>
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )
            ) : (
              <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200" id="shop-no-results">
                <Search size={36} className="text-slate-350 mx-auto mb-4" />
                <h4 className="font-heading font-semibold text-slate-800 text-sm">No exact matches found</h4>
                <p className="text-slate-400 text-xs mt-1">Refine your search parameters or select 'Reset Filters' to view full inventory.</p>
                <button
                  id="no-match-reset-btn"
                  onClick={handleResetFilters}
                  className="mt-4 bg-brand-navy text-brand-gold border border-brand-gold/20 hover:bg-slate-900 px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Reset Filtering Criteria
                </button>
              </div>
            )}

          </main>
        </div>

      </div>

      {/* Quick View Modal Overlay */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="quickview-backdrop">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col md:flex-row max-h-[90vh] md:max-h-none overflow-y-auto"
              id="quickview-modal-content"
            >
              <button
                id="close-quickview-btn"
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-205 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <X size={16} />
              </button>

              {/* Product Picture */}
              <div className="w-full md:w-1/2 h-64 md:h-auto bg-slate-50">
                <img src={quickViewProduct.image} alt={quickViewProduct.name} className="w-full h-full object-cover" id="quickview-main-img" />
              </div>

              {/* Info panel */}
              <div className="w-full md:w-1/2 p-6 flex flex-col justify-between space-y-4 text-xs">
                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">{quickViewProduct.brand}</span>
                    <h3 className="text-lg font-bold text-brand-navy font-heading leading-tight">{quickViewProduct.name}</h3>
                  </div>

                  <div className="flex items-baseline space-x-2">
                    <span className="text-base font-bold text-brand-navy">${quickViewProduct.price}</span>
                    {quickViewProduct.discount > 0 && <span className="text-xs line-through text-slate-400">${quickViewProduct.originalPrice}</span>}
                  </div>

                  <p className="text-slate-500 leading-relaxed text-[11px]">
                    {quickViewProduct.description}
                  </p>

                  {/* Selecting Color options */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block font-bold">Pick Color Accent:</span>
                    <div className="flex space-x-2">
                      {quickViewProduct.colors.map((hex) => (
                        <button
                          id={`qv-color-${hex}`}
                          key={hex}
                          onClick={() => setSelectedColor(hex)}
                          style={{ backgroundColor: hex }}
                          className={`w-6 h-6 rounded-full border-2 cursor-pointer transition-transform ${
                            selectedColor === hex ? "border-brand-gold scale-110" : "border-slate-250 hover:scale-105"
                          }`}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Selecting Size options */}
                  {quickViewProduct.sizes && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block font-bold">Measure Alignment:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {quickViewProduct.sizes.map((sz) => (
                          <button
                            id={`qv-size-${sz}`}
                            key={sz}
                            onClick={() => setSelectedSize(sz)}
                            className={`px-2.5 py-1 text-[10px] rounded border transition-colors cursor-pointer ${
                              selectedSize === sz
                                ? "bg-brand-navy text-brand-gold border-brand-navy font-bold"
                                : "bg-white border-slate-200 text-slate-600 hover:border-slate-500"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Qty count */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 block font-bold">Stock Quantity:</span>
                    <div className="flex items-center space-x-3 bg-slate-50 w-fit rounded-lg p-1.5 border border-slate-150">
                      <button
                        id="qv-qty-dec"
                        onClick={() => setQuickViewQty(q => Math.max(1, q - 1))}
                        className="w-6 h-6 flex items-center justify-center font-bold text-slate-500 text-sm hover:bg-slate-200 rounded transition-all cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-semibold text-xs text-brand-navy w-6 text-center">{quickViewQty}</span>
                      <button
                        id="qv-qty-inc"
                        onClick={() => setQuickViewQty(q => Math.min(quickViewProduct.stock, q + 1))}
                        className="w-6 h-6 flex items-center justify-center font-bold text-slate-500 text-xs hover:bg-slate-200 rounded transition-all cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-3">
                  <button
                    id="qv-addtobag-btn"
                    onClick={handleQuickViewSubmit}
                    className="flex-1 bg-brand-navy hover:bg-slate-900 border border-brand-gold/35 text-brand-gold py-2.5 rounded-xl font-bold uppercase tracking-wider text-[11px] flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                  >
                    <ShoppingCart size={14} />
                    <span>Incorporate Into Bag</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
