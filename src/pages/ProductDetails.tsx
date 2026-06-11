/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Star, ShoppingCart, Heart, ShieldAlert, BadgeCheck, Compass, ArrowRight, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, Review } from "../types";
import { mockProducts } from "../data/products";

interface ProductDetailsProps {
  productId: string;
  onAddToCart: (product: Product, color: string, size: string, qty?: number) => void;
  onSelectProduct: (id: string) => void;
  onToggleWishlist: (id: string) => void;
  wishlist: string[];
  setCurrentPage: (page: string) => void;
}

export default function ProductDetails({
  productId,
  onAddToCart,
  onSelectProduct,
  onToggleWishlist,
  wishlist,
  setCurrentPage
}: ProductDetailsProps) {
  const product = mockProducts.find((p) => p.id === productId) || mockProducts[0];

  const [activeImage, setActiveImage] = useState(product.images[0] || product.image);
  const [view360, setView360] = useState(false);
  const [rotate360Step, setRotate360Step] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[1] || product.sizes[0] : "");
  const [quantity, setQuantity] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "specifications" | "reviews">("description");

  // New review form states
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [addedReviews, setAddedReviews] = useState<Review[]>([]);

  const primaryCtaRef = useRef<HTMLButtonElement>(null);

  // Update active image when target product changes
  useEffect(() => {
    setActiveImage(product.images[0] || product.image);
    setSelectedColor(product.colors[0] || "");
    setSelectedSize(product.sizes ? product.sizes[1] || product.sizes[0] : "");
    setQuantity(1);
    setAddedReviews([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [productId, product]);

  // Handle intersection of main buy button for Sticky Add to Cart
  useEffect(() => {
    const handleScroll = () => {
      if (primaryCtaRef.current) {
        const rect = primaryCtaRef.current.getBoundingClientRect();
        // If the main CTA button is scrolled off-screen (above viewport top), show sticky footer
        setShowStickyBar(rect.bottom < 0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;

    const newRev: Review = {
      id: Math.random().toString(),
      author: reviewName,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
      rating: reviewRating,
      text: reviewText,
      date: "Just Now",
      verified: true
    };

    setAddedReviews([newRev, ...addedReviews]);
    setReviewName("");
    setReviewText("");
  };

  const handleAddToCartClick = (qty = quantity) => {
    onAddToCart(product, selectedColor, selectedSize || "One Size", qty);
  };

  const handleBuyNowClick = () => {
    onAddToCart(product, selectedColor, selectedSize || "One Size", quantity);
    setCurrentPage("cart");
  };

  // 360 view simulation visual parameters
  const getSimulatedRotateImage = () => {
    // Modify saturations/grades depending on 360 index slider is at
    const imagesCount = product.images.length;
    if (imagesCount === 0) return product.image;
    return product.images[rotate360Step % imagesCount];
  };

  const allReviews = [...addedReviews, ...product.reviews];

  const relatedProducts = mockProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const isProductInWishlist = wishlist.includes(product.id);

  return (
    <div className="bg-white min-h-screen text-slate-905 font-sans py-12 relative" id="product-detail-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Navigation Breadcrumb trails */}
        <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-450 uppercase tracking-widest" id="breadcrumb">
          <button onClick={() => setCurrentPage("home")} className="hover:text-brand-navy cursor-pointer">Home</button>
          <span>/</span>
          <button onClick={() => setCurrentPage("shop")} className="hover:text-brand-navy cursor-pointer">Shop</button>
          <span>/</span>
          <span className="text-slate-400 truncate max-w-[200px]">{product.category}</span>
        </div>

        {/* Core details split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="main-detail-grid">
          
          {/* L. PRODUCT PICTURE GALLERY & 360 ENGINE */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Viewport Card */}
            <div className="relative bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden aspect-square flex items-center justify-center">
              
              {!view360 ? (
                // Normal view Zoom display
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover select-none"
                  id="target-zoom-img"
                />
              ) : (
                // 360-Degree rotating platform
                <div className="flex flex-col items-center justify-center w-full h-full p-8 space-y-4 bg-slate-50" id="rotate-platform">
                  <span className="absolute top-4 left-4 text-[9px] font-mono text-brand-gold font-bold bg-brand-navy px-2.5 py-1 rounded">
                    INTERACTIVE 360° ENGINE
                  </span>
                  
                  {/* Rotating Image Projection */}
                  <div className="flex-1 w-full flex items-center justify-center relative">
                    <img
                      src={getSimulatedRotateImage()}
                      alt="Rotation Frame"
                      className="max-h-[300px] object-cover transition-all duration-300 transform select-none"
                    />
                    <div className="absolute bottom-2 h-1 bg-slate-200/50 rounded-full w-48 shadow-inner" style={{ transformStyle: 'preserve-3d' }}></div>
                  </div>

                  {/* Horizontal Degree Controller */}
                  <div className="w-full max-w-sm space-y-1">
                    <div className="flex justify-between text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                      <span>Rotation Calibration</span>
                      <span>Deg: {(rotate360Step * 45) % 360}°</span>
                    </div>
                    <input
                      id="degree-slider"
                      type="range"
                      min="0"
                      max="7"
                      step="1"
                      value={rotate360Step}
                      onChange={(e) => setRotate360Step(Number(e.target.value))}
                      className="w-full accent-brand-gold h-1/5 shadow rounded-lg appearance-none bg-slate-200 cursor-grab active:cursor-grabbing"
                    />
                  </div>
                </div>
              )}

              {/* 360 Slider switcher icon in top-right */}
              <button
                id="toggle-360-btn"
                onClick={() => setView360(!view360)}
                className="absolute bottom-4 right-4 z-10 bg-white hover:bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-[10px] font-mono font-bold tracking-widest text-brand-navy flex items-center space-x-1.5 shadow-md cursor-pointer"
              >
                <Compass size={12} className={view360 ? "animate-spin" : ""} />
                <span>{view360 ? "STANDARD VIEW" : "360° PREVIEW"}</span>
              </button>
            </div>

            {/* Thumbnails row (hidden if 360 is on) */}
            {!view360 && product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none" id="product-thumbnails">
                {product.images.map((img, idx) => (
                  <button
                    id={`thumb-${idx}`}
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden bg-slate-50 border flex-shrink-0 cursor-pointer ${
                      activeImage === img ? "border-brand-gold ring-1 ring-brand-gold/50" : "border-slate-200"
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover hover:opacity-85" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* R. DETAILED INFORMATION COLUMN */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Brands and primary headers */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold block">{product.brand}</span>
              <h1 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy tracking-tight">{product.name}</h1>
              
              {/* Star reviews aggregation */}
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-500" : "text-slate-305"}
                    />
                  ))}
                </div>
                <span className="font-bold text-slate-800 text-[11px]">{product.rating}</span>
                <span className="text-slate-400 text-[10px]">({allReviews.length} authenticated reviews)</span>
                {product.stock < 10 && (
                  <span className="text-red-500 font-bold font-mono text-[9px] uppercase tracking-widest pl-3 border-l border-slate-200 animate-pulse">
                    ✦ Limited Stock Left
                  </span>
                )}
              </div>
            </div>

            {/* Price values */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between" id="price-card">
              <div className="flex items-baseline space-x-3">
                <span className="text-2xl font-bold text-brand-navy">${product.price}</span>
                {product.discount > 0 && (
                  <>
                    <span className="text-sm line-through text-slate-400">${product.originalPrice}</span>
                    <span className="bg-brand-gold text-brand-navy text-[10px] font-bold font-mono px-2 py-0.5 rounded">
                      -{product.discount}% OFF SITEWIDE
                    </span>
                  </>
                )}
              </div>
              <span className="text-[10px] text-brand-success font-mono font-bold flex items-center gap-1">
                <BadgeCheck size={12} className="text-green-500" />
                INSTANT DISPATCH ASSURED
              </span>
            </div>

            {/* Micro specs descriptors */}
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              {product.description}
            </p>

            {/* Selecting Colors */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold block">Select Case Accent</span>
              <div className="flex space-x-3">
                {product.colors.map((hex) => (
                  <button
                    id={`detail-color-${hex}`}
                    key={hex}
                    onClick={() => setSelectedColor(hex)}
                    style={{ backgroundColor: hex }}
                    className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                      selectedColor === hex ? "border-brand-gold scale-110" : "border-slate-300 hover:scale-105"
                    }`}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            {/* Selecting Sizes (Only if available in database e.g., Fashion/Accs) */}
            {product.sizes && (
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold block">Size Dimensions</span>
                <div className="flex flex-wrap gap-2 text-xs">
                  {product.sizes.map((sz) => (
                    <button
                      id={`detail-size-${sz}`}
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl border font-semibold transition-all cursor-pointer ${
                        selectedSize === sz
                          ? "bg-brand-navy text-brand-gold border-brand-navy font-bold shadow-md"
                          : "bg-white border-slate-200 text-slate-600 hover:border-slate-500"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Buying Action Quantities selection */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center justify-between sm:justify-start bg-slate-50 rounded-xl p-2 border border-slate-200/80">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest px-3 font-semibold sm:hidden">Qty</span>
                <div className="flex items-center space-x-4">
                  <button
                    id="detail-qty-dec"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 bg-white border border-slate-200 flex items-center justify-center font-bold font-mono hover:bg-slate-100 rounded-lg transition-transform cursor-pointer shadow-sm"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-bold font-mono text-brand-navy">{quantity}</span>
                  <button
                    id="detail-qty-inc"
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                    className="w-8 h-8 bg-white border border-slate-200 flex items-center justify-center font-bold font-mono hover:bg-slate-100 rounded-lg transition-transform cursor-pointer shadow-sm"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Central Trigger actions */}
              <button
                id="details-addtobag-btn"
                ref={primaryCtaRef}
                onClick={() => handleAddToCartClick()}
                className="flex-1 bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-colors cursor-pointer shadow-lg"
              >
                <ShoppingCart size={15} />
                <span>Incorporate Into Bag</span>
              </button>

              <button
                id="details-buynow-btn"
                onClick={handleBuyNowClick}
                className="bg-brand-gold hover:bg-yellow-500 text-brand-navy font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer shadow"
              >
                Instant Purchase
              </button>

              {/* Wishlist Heart */}
              <button
                id="details-wishlist-toggle"
                onClick={() => onToggleWishlist(product.id)}
                className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                  isProductInWishlist ? "bg-red-50 border-red-200 text-red-500" : "bg-white border-slate-200 text-slate-400 hover:text-red-500 hover:border-slate-350"
                }`}
                title="Save to Wishlist"
              >
                <Heart size={20} className={isProductInWishlist ? "fill-red-500 text-red-500" : ""} />
              </button>
            </div>

            {/* Direct Shipping disclaimers */}
            <div className="pt-4 border-t border-slate-100 text-[10px] space-y-1.5 text-slate-400 flex flex-col font-mono uppercase tracking-wider">
              <span>✦ Complimentary site-inspection in our atelier suite.</span>
              <span>✦ Direct repairs and calibration covered for 3 years.</span>
              <span>✦ 100% Insured Priority Transport. Return in 30 days.</span>
            </div>

          </div>
        </div>

        {/* Tab panels switcher: Specifications / Extra reviews */}
        <div className="border-t border-slate-100 pt-10 space-y-8" id="product-tab-navigator">
          
          <div className="flex border-b border-slate-100 space-x-8 text-xs font-semibold uppercase tracking-wider">
            {[
              { id: "description", label: "Core Values" },
              { id: "specifications", label: "Specifications" },
              { id: "reviews", label: `Client Reviews (${allReviews.length})` }
            ].map((tab) => (
              <button
                id={`tab-${tab.id}`}
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 border-b-2 transition-colors cursor-pointer ${
                  activeTab === tab.id ? "text-brand-navy border-brand-gold font-bold" : "text-slate-400 hover:text-slate-650"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div id="tab-content" className="text-xs">
            {activeTab === "description" && (
              <div className="space-y-4 max-w-3xl leading-relaxed" id="description-pane">
                <h4 className="font-heading font-semibold text-sm text-slate-900 flex items-center gap-1">
                  <Sparkles size={16} className="text-brand-gold" />
                  Premium Design Philosophies
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm">
                  Each purchase comes in a bespoke customized box with a unique production batch number sign. Each feature is designed to perform at absolute peaks of efficiency while delivering a classic luxury tactile feedback.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-500 text-xs sm:text-sm">
                  {product.features.map((feat, idx) => (
                    <li key={idx}><strong>{feat.split(" for ")[0]}</strong>: {feat.split(" for ")[1] || feat}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="max-w-xl border border-slate-150 rounded-2xl overflow-hidden bg-slate-50" id="specifications-pane">
                {Object.entries(product.specifications).map(([key, val], idx) => (
                  <div
                    key={key}
                    className={`flex justify-between py-3 px-4 font-sans text-xs ${idx % 2 === 0 ? "bg-white" : "bg-slate-50"} border-b border-slate-100`}
                  >
                    <span className="font-mono text-slate-400 uppercase tracking-widest">{key}</span>
                    <span className="font-semibold text-brand-navy">{val}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-10" id="reviews-pane">
                
                {/* Writing Review Input Form */}
                <form onSubmit={handleReviewSubmit} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 max-w-xl space-y-4" id="review-input-form">
                  <h4 className="font-heading font-semibold text-slate-900 text-sm">Add Bespoke Review Ledger</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="rev-name">Full Coordinates Name</label>
                      <input
                        id="rev-name"
                        type="text"
                        required
                        placeholder="Provide details..."
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="rev-rating">Review Score</label>
                      <select
                        id="rev-rating"
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:outline-none font-semibold text-amber-500"
                      >
                        <option value="5">★★★★★ 5 Stars</option>
                        <option value="4">★★★★☆ 4 Stars</option>
                        <option value="3">★★★☆☆ 3 Stars</option>
                        <option value="2">★★☆☆☆ 2 Stars</option>
                        <option value="1">★☆☆☆☆ 1 Star</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="rev-text">Description Message</label>
                    <textarea
                      id="rev-text"
                      rows={3}
                      required
                      placeholder="Comment on premium tactile quality..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 focus:outline-none"
                    />
                  </div>

                  <button
                    id="submit-review-btn"
                    type="submit"
                    className="bg-brand-navy hover:bg-slate-900 text-brand-gold border border-brand-gold/25 py-2 px-5 rounded-lg font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                  >
                    Bake Review Code
                  </button>
                </form>

                {/* Reviews Feed list */}
                <div className="space-y-6 max-w-2xl" id="reviews-list-container">
                  {allReviews.length > 0 ? (
                    allReviews.map((rev) => (
                      <div key={rev.id} className="pb-6 border-b border-slate-100 space-y-2 last:border-b-0" id={`rev-card-${rev.id}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img src={rev.avatar} alt={rev.author} className="w-8 h-8 rounded-full object-cover" />
                            <div>
                              <h5 className="font-semibold text-slate-900">{rev.author}</h5>
                              <div className="flex items-center space-x-1 text-[10px] text-slate-400 font-mono">
                                <span>{rev.date}</span>
                                {rev.verified && (
                                  <span className="text-emerald-600 font-bold flex items-center space-x-0.5 pl-2 border-l border-slate-200">
                                    ✦ VERIFIED ACQUISITION
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={12}
                                className={i < rev.rating ? "fill-amber-400" : "text-slate-200"}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-650 leading-relaxed text-xs sm:text-sm pl-11">
                          {rev.text}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-slate-400 py-4 italic font-sans">No client testimonials logged yet. Be the first curator!</p>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

        {/* RELATED SELECTIONS PRODUCT RECS */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-slate-100 pt-12 space-y-6" id="related-products-section">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold block">Curated Compilations</span>
                <h3 className="text-xl font-bold font-heading text-brand-navy">Related Products</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProduct(p.id)}
                  className="group bg-slate-50 border border-slate-100 hover:border-slate-300 rounded-2xl p-4 transition-all duration-300 cursor-pointer text-xs"
                  id={`related-card-${p.id}`}
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-white mb-2 border border-slate-100/50">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-slate-800 truncate group-hover:text-brand-accent transition-colors">{p.name}</h4>
                    <p className="text-brand-gold font-bold font-mono">${p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* STICKY ADD TO CART BAR */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed bottom-0 inset-x-0 z-30 bg-brand-navy border-t border-brand-gold/20 shadow-2xl py-3 px-4 sm:px-6 relative block"
            id="details-sticky-conversion-bar"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between text-white text-xs">
              <div className="flex items-center space-x-3">
                <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover border border-white/20" />
                <div className="hidden sm:block">
                  <h4 className="font-bold text-white truncate max-w-[200px]">{product.name}</h4>
                  <span className="text-brand-gold font-mono font-bold">${product.price}</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-[10px] text-slate-400 font-mono hidden md:block">Accent: {selectedColor}</span>
                <button
                  id="sticky-checkout-btn"
                  onClick={() => handleAddToCartClick(1)}
                  className="bg-brand-gold hover:bg-yellow-500 text-brand-navy font-bold py-2 px-5 rounded-lg uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  Confirm Bag Addition
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
