/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product, CartItem } from "../types";
import { mockProducts } from "../data/products";

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  onSelectProduct: (productId: string) => void;
  onOpenCartDrawer: () => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  cart,
  wishlist,
  onSelectProduct,
  onOpenCartDrawer
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filter products based on search
  const suggestions = searchQuery.trim()
    ? mockProducts.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  useEffect(() => {
    // Read recent searches from localStorage
    const saved = localStorage.getItem("vintage_recent_searches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    } else {
      setRecentSearches(["Denim", "Graphic Tee", "Aviators", "Saddle Bag"]);
    }

    // Handle clicks outside of search to close suggestion box
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    // Save recent search
    const updated = [searchQuery, ...recentSearches.filter(q => q !== searchQuery)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("vintage_recent_searches", JSON.stringify(updated));

    // Redirect to shop page with this query passed
    setShowSearchSuggestions(false);
    setCurrentPage("shop");
    // Dispatch custom event which Shop page listens to!
    window.dispatchEvent(new CustomEvent("searchProducts", { detail: searchQuery }));
  };

  const handleSuggestionClick = (product: Product) => {
    onSelectProduct(product.id);
    setSearchQuery("");
    setShowSearchSuggestions(false);
  };

  const handleRecentSearchClick = (q: string) => {
    setSearchQuery(q);
    // Immediate search submit trigger
    setTimeout(() => {
      setCurrentPage("shop");
      window.dispatchEvent(new CustomEvent("searchProducts", { detail: q }));
    }, 100);
    setShowSearchSuggestions(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 font-sans shadow-sm" id="main-header">
      {/* Top Banner Alert Strip */}
      <div className="bg-brand-navy max-sm:px-2 px-4 py-2 border-b border-brand-gold/15 flex items-center justify-between text-white" id="top-announcement-strip">
        <div className="text-[10px] font-mono tracking-widest flex items-center space-x-2">
          <ShieldCheck size={12} className="text-brand-gold" />
          <span>BESPOKE SELECTIONS ✦ 100% SECURE CHECKOUT</span>
        </div>
        <div className="text-[10px] font-mono text-brand-gold hover:underline cursor-pointer" onClick={() => setCurrentPage("offers")}>
          USE CODE <strong className="text-white hover:text-brand-gold transition-colors">LEGACY30</strong> FOR 30% DEALS →
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Tagline */}
          <div className="flex flex-col cursor-pointer flex-shrink-0" id="header-logo-section" onClick={() => setCurrentPage("home")}>
            <span className="text-xl sm:text-2xl font-bold font-heading text-brand-navy tracking-tight leading-none flex items-center">
              Vintage Vista
              <span className="text-brand-gold ml-0.5 animate-pulse">•</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-brand-gold mt-1 font-semibold block">
              Timeless Style, Modern Living
            </span>
          </div>

          {/* Desktop Central Navigation links */}
          <nav className="hidden lg:flex space-x-8 text-xs font-semibold uppercase tracking-wider relative" id="desktop-nav">
            {[
              { id: "home", label: "Home" },
              { id: "shop", label: "Shop Catalog" },
              { id: "offers", label: "Exclusive Offers" },
              { id: "about", label: "About Us" },
              { id: "contact", label: "Contact Us" },
              { id: "faq", label: "FAQs" }
            ].map((link) => (
              <button
                id={`nav-${link.id}`}
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className={`relative py-2 transition-colors cursor-pointer ${
                  currentPage === link.id
                    ? "text-brand-navy font-bold border-b-2 border-brand-gold"
                    : "text-slate-500 hover:text-brand-navy"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Search, Wishlist, Bag & User Icons */}
          <div className="flex items-center space-x-4">
            
            {/* Search inputs (hidden on mobile, inline expander) */}
            <div className="relative hidden md:block" ref={searchRef} id="header-search-container">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <input
                  id="header-search-input"
                  type="text"
                  placeholder="Analyze curated models..."
                  value={searchQuery}
                  onFocus={() => setShowSearchSuggestions(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 lg:w-64 bg-slate-50 border border-slate-200 focus:border-brand-gold focus:bg-white rounded-full pl-9 pr-4 py-2 text-xs focus:outline-none transition-all"
                />
                <Search size={14} className="absolute left-3 text-slate-400" />
              </form>

              {/* Predictive suggestions popup */}
              <AnimatePresence>
                {showSearchSuggestions && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-2xl p-4 z-50 text-xs text-slate-700"
                    id="search-suggestions-popup"
                  >
                    {suggestions.length > 0 ? (
                      <div>
                        <span className="font-mono text-[10px] text-slate-400 block pb-2 border-b border-slate-100 uppercase tracking-widest">
                          Suggested Curations
                        </span>
                        <div className="space-y-3 mt-2">
                          {suggestions.map((p) => (
                            <div
                              key={p.id}
                              onClick={() => handleSuggestionClick(p)}
                              className="flex items-center space-x-3 hover:bg-slate-50 p-1.5 rounded-lg transition-colors cursor-pointer"
                              id={`search-suggest-${p.id}`}
                            >
                              <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover" />
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-slate-900 truncate">{p.name}</p>
                                <p className="text-[10px] text-brand-gold font-bold">${p.price}</p>
                              </div>
                              <ArrowRight size={12} className="text-slate-400" />
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div>
                        {searchQuery.trim() ? (
                          <p className="text-slate-500 py-2 text-center text-[11px]">No refined matches found for "{searchQuery}"</p>
                        ) : (
                          <div>
                            <span className="font-mono text-[10px] text-slate-400 block pb-1.5 uppercase tracking-widest">
                              Bespoke Trends
                            </span>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {recentSearches.map((q) => (
                                <button
                                  id={`recent-q-${q}`}
                                  key={q}
                                  onClick={() => handleRecentSearchClick(q)}
                                  className="bg-slate-100 text-slate-600 hover:text-brand-navy hover:bg-slate-200 px-2.5 py-1 rounded-full text-[10px] uppercase font-medium transition-colors cursor-pointer"
                                >
                                  {q}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist indicator (Heart) */}
            <button
              id="wishlist-nav-btn"
              onClick={() => {
                setCurrentPage("dashboard");
                // Dispatch event to switch dashboard tab to Wishlist
                setTimeout(() => {
                  window.dispatchEvent(new CustomEvent("dashSetTab", { detail: "wishlist" }));
                }, 50);
              }}
              className="relative p-2 text-slate-600 hover:text-brand-navy transition-colors cursor-pointer"
              title="View Wishlist"
            >
              <Heart size={20} className={wishlist.length > 0 ? "fill-red-500 text-red-500" : ""} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-accent text-[9px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Drawer controller */}
            <button
              id="cart-drawer-trigger"
              onClick={onOpenCartDrawer}
              className="relative p-2 text-slate-600 hover:text-brand-navy transition-colors cursor-pointer"
              title="Shopping Bag"
            >
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gold text-[9px] font-bold text-brand-navy">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button
              id="user-profile-nav-btn"
              onClick={() => setCurrentPage("dashboard")}
              className="p-2 text-slate-600 hover:text-brand-navy transition-colors cursor-pointer"
              title="My Account"
            >
              <User size={20} className={currentPage === "dashboard" ? "text-brand-gold" : ""} />
            </button>

            {/* Mobile menu trigger */}
            <button
              id="mobile-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-brand-navy cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-50 border-t border-slate-100 uppercase tracking-widest font-mono text-[10px]"
            id="mobile-navigation-drawer"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              {/* Search input for Mobile */}
              <form onSubmit={handleSearchSubmit} className="relative block md:hidden mb-4">
                <input
                  id="mobile-search-input"
                  type="text"
                  placeholder="Identify vintage listings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none"
                />
                <Search size={14} className="absolute left-3 top-3.5 text-slate-400" />
              </form>

              {[
                { id: "home", label: "Home Base" },
                { id: "shop", label: "Filter Catalog" },
                { id: "offers", label: "Active Offers" },
                { id: "about", label: "Atelier Story" },
                { id: "contact", label: "Client Relations" },
                { id: "faq", label: "Help Core" }
              ].map((link) => (
                <button
                  id={`mobile-nav-${link.id}`}
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left py-2 px-2 rounded-lg transition-colors cursor-pointer ${
                    currentPage === link.id
                      ? "bg-brand-navy text-white font-bold"
                      : "text-slate-600 hover:bg-slate-100 hover:text-brand-navy"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
