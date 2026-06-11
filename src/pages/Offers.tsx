/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Ticket, ArrowRight, Percent, Copy, Check, Clock, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockPromoOffers } from "../data/products";

interface OffersProps {
  setCurrentPage: (page: string) => void;
  onApplyDiscount: (percent: number, name: string) => void;
}

export default function Offers({ setCurrentPage, onApplyDiscount }: OffersProps) {
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  
  // Dynamic countdown clocks for each offer card
  const [timers, setTimers] = useState([
    { id: "off-1", days: 3, h: 14, m: 35, s: 19 },
    { id: "off-2", days: 1, h: 22, m: 14, s: 45 },
    { id: "off-3", days: 6, h: 8, m: 50, s: 12 }
  ]);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimers((prev) =>
        prev.map((t) => {
          if (t.s > 0) {
            return { ...t, s: t.s - 1 };
          } else if (t.m > 0) {
            return { ...t, m: t.m - 1, s: 59 };
          } else if (t.h > 0) {
            return { ...t, h: t.h - 1, m: 59, s: 59 };
          } else if (t.days > 0) {
            return { ...t, days: t.days - 1, h: 23, m: 59, s: 59 };
          } else {
            return t; // expired
          }
        })
      );
    }, 1000);
    return () => clearInterval(timerInterval);
  }, []);

  const handleCopyCode = (id: string, code: string, percent: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    onApplyDiscount(percent, code); // Automatically queue up the code on user's cart!
    setTimeout(() => setCopiedCodeId(null), 2500);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans py-12" id="offers-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Head */}
        <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold">VIP Ledger Incentives</span>
            <h1 className="text-3xl font-bold font-heading text-brand-navy">Active Bespoke Savings</h1>
            <p className="text-slate-500 text-xs">Examine limited clearances and coupon vouchers. Code automatically queued upon copy.</p>
          </div>

          <div className="bg-brand-navy/5 border border-brand-navy/10 px-4 py-2 rounded-xl flex items-center space-x-2 text-xs font-mono font-bold text-brand-navy">
            <Percent size={14} className="text-brand-gold animate-bounce" />
            <span>EXQUISITE MEMBERSHIP SAVINGS PREFERREDS</span>
          </div>
        </div>

        {/* Promo Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="offers-grid">
          {mockPromoOffers.map((off, idx) => {
            const time = timers.find((t) => t.id === off.id) || timers[0];
            const percent = off.id === "off-1" ? 30 : off.id === "off-2" ? 30 : 20; // discount maps
            const isCopied = copiedCodeId === off.id;

            return (
              <div
                key={off.id}
                className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                id={`offer-card-${off.id}`}
              >
                
                {/* Header Picture */}
                <div className="relative h-48 bg-slate-100">
                  <img src={off.image} alt={off.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-slate-900/40 to-transparent"></div>
                  
                  {/* Floating Discount Bag */}
                  <span className="absolute top-4 left-4 bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-2.5 py-1 rounded-md shadow-md">
                    {off.discountBadge}
                  </span>
                </div>

                {/* Info and Timer details */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between text-xs">
                  
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-brand-gold uppercase tracking-widest">{off.category} LINE SPECIAL</span>
                    <h3 className="font-heading font-semibold text-brand-navy text-sm sm:text-base leading-tight">{off.title}</h3>
                    <p className="text-slate-500 text-[11px] leading-relaxed">{off.description}</p>
                  </div>

                  {/* Individual ticks */}
                  <div className="bg-slate-50 border p-3 rounded-xl space-y-1.5" id={`timer-box-${off.id}`}>
                    <div className="flex justify-between font-mono text-[9px] uppercase text-slate-400">
                      <span>Threshold Deadline</span>
                      <span>Hurry up</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-800 font-mono font-bold">
                      <Clock size={12} className="text-brand-gold flex-shrink-0 animate-pulse" />
                      <span>
                        {time.days}d {String(time.h).padStart(2, "0")}h : {String(time.m).padStart(2, "0")}m : {String(time.s).padStart(2, "0")}s
                      </span>
                    </div>
                  </div>

                  {/* Interactive Coupon copy block */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <div className="flex-1 bg-slate-50 border border-dashed border-slate-250 p-2.5 rounded-lg flex items-center justify-between font-mono text-xs">
                      <Ticket size={12} className="text-slate-400" />
                      <span className="font-bold text-slate-700 tracking-wider text-[11px]">{off.code}</span>
                      
                      <button
                        id={`copy-offer-btn-${off.id}`}
                        onClick={() => handleCopyCode(off.id, off.code, percent)}
                        className="text-slate-550 hover:text-brand-accent transition-colors"
                        title="Copy Coupon Code"
                      >
                        {isCopied ? <Check size={12} className="text-brand-success" /> : <Copy size={12} />}
                      </button>
                    </div>

                    <button
                      id={`apply-offer-action-${off.id}`}
                      onClick={() => {
                        onApplyDiscount(percent, off.code);
                        setCurrentPage("shop");
                      }}
                      className="bg-slate-900 text-brand-gold p-2.5 rounded-xl border border-brand-gold/20 hover:bg-slate-950 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                      title="Use Coupon sitewide"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                  
                  {isCopied && (
                    <span className="text-[10px] text-brand-success font-mono font-medium block text-center" id={`copyconfirm-${off.id}`}>
                      ✦ Code COPIED & applied to current shopping bag!
                    </span>
                  )}

                </div>

              </div>
            );
          })}
        </div>

        {/* Custom referral program banner */}
        <div className="bg-gradient-to-r from-brand-navy via-slate-900 to-brand-navy border border-brand-gold/15 p-8 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-6" id="offers-referral-banner">
          <div className="space-y-2 max-md:text-center max-w-lg">
            <span className="bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-3 py-1 rounded">VIP NETWORK REFERRAL</span>
            <h3 className="text-xl sm:text-2xl font-bold font-heading">Introduce Companions to Vintage Living</h3>
            <p className="text-slate-400 text-xs">
              Distribute your private invite line from your User Dashboard coordinates, and secure $50 shopping credits for both of you.
            </p>
          </div>
          <button
            id="go-dash-referral-btn"
            onClick={() => {
              setCurrentPage("dashboard");
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent("dashSetTab", { detail: "addresses" })); // general location
              }, 50);
            }}
            className="bg-white hover:bg-slate-50 text-slate-900 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest cursor-pointer shadow-lg transition-transform hover:scale-103"
          >
            Obtain invite link
          </button>
        </div>

      </div>
    </div>
  );
}
