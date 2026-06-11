/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Mail, Award, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function PromoModal() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [referralMode, setReferralMode] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Check if user already dismissed or subscribed
    const isDismissed = localStorage.getItem("vintage_promo_dismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => {
        setShow(true);
      }, 4000); // Trigger after 4 seconds

      // Exit intent detection
      const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY < 40) { // mouse moved towards window top
          setShow(true);
        }
      };
      document.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        clearTimeout(timer);
        document.removeEventListener("mouseleave", handleMouseLeave);
      };
    }
  }, []);

  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem("vintage_promo_dismissed", "true");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    // Persist subscription locally
    localStorage.setItem("vintage_promo_dismissed", "true");
    setTimeout(() => {
      setShow(false);
    }, 3000);
  };

  const handleCopyReferral = () => {
    navigator.clipboard.writeText("https://vintagevista.com/refer?code=MERCER20");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="promo-modal-backdrop">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative bg-white max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col font-sans"
            id="promo-modal-content"
          >
            {/* Close Button */}
            <button
              id="promo-close-btn"
              onClick={handleDismiss}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Dismiss Offer"
            >
              <X size={16} />
            </button>

            {/* Split Style Top Header */}
            <div className="bg-brand-navy p-8 text-center relative overflow-hidden flex flex-col items-center justify-center border-b border-brand-gold/20">
              {/* Subtle background luxury pattern */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold font-bold mb-2">Vintage Vista VIP Club</span>
              
              {!referralMode ? (
                <>
                  <h3 className="text-2xl font-bold font-heading text-white tracking-tight">
                    UNLOCK 15% SITEWIDE DISCOUNT
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 max-w-sm">
                    Incorporate timeless curation into your home space today. Join our bespoke ledger for private collections.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold font-heading text-white tracking-tight">
                    ATELIER REFERRAL NETWORK
                  </h3>
                  <p className="text-slate-400 text-xs mt-2 max-w-sm">
                    Invite companions to modern living and secure $50 luxury credits for each authenticated member.
                  </p>
                </>
              )}
            </div>

            {/* Form & Actions Section */}
            <div className="p-6 bg-slate-50 flex-1">
              {!subscribed ? (
                !referralMode ? (
                  <form onSubmit={handleSubscribe} className="space-y-4" id="promo-subscribe-form">
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 text-slate-400" size={16} />
                      <input
                        id="promo-email-field"
                        type="email"
                        required
                        placeholder="Provide your premium email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none transition-all"
                      />
                    </div>
                    <button
                      id="promo-submit-btn"
                      type="submit"
                      className="w-full bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold py-3 px-4 rounded-xl text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      Receive Invitation Code
                    </button>

                    <div className="text-center pt-2">
                      <button
                        id="promo-toggle-referral-btn"
                        type="button"
                        onClick={() => setReferralMode(true)}
                        className="text-[11px] text-brand-accent hover:underline flex items-center justify-center mx-auto space-x-1 cursor-pointer"
                      >
                        <Award size={12} />
                        <span>Or, refer clean friends for custom credits?</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4 text-center">
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Share your bespoke elite ambassador line and secure $50 shopping tokens for both after their first transaction.
                    </p>
                    <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden p-1.5 focus-within:border-brand-gold transition-colors">
                      <input
                        id="referral-link-field"
                        type="text"
                        readOnly
                        value="https://vintagevista.com/refer?code=MERCER20"
                        className="flex-1 bg-transparent border-none text-slate-500 font-mono text-[10px] px-2 outline-none"
                      />
                      <button
                        id="referral-copy-btn"
                        onClick={handleCopyReferral}
                        className="bg-brand-navy hover:bg-slate-900 text-brand-gold px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer border border-brand-gold/20"
                      >
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </div>

                    <div className="pt-2">
                      <button
                        id="promo-back-to-sub-btn"
                        type="button"
                        onClick={() => setReferralMode(false)}
                        className="text-[11px] text-slate-500 hover:text-slate-800 underline cursor-pointer"
                      >
                        Back to Welcome Discount Code signup
                      </button>
                    </div>
                  </div>
                )
              ) : (
                <div className="text-center py-6 space-y-3" id="promo-success-display">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="font-heading font-bold text-slate-900 text-lg">Invaluable Welcome Received!</h4>
                  <p className="text-slate-500 text-xs max-w-xs mx-auto leading-relaxed">
                    We have transmitted premium code <strong className="text-brand-navy">WELCOME15</strong> to your electronic ledger at <span className="font-semibold">{email}</span>. Code automatically queued at checkout.
                  </p>
                </div>
              )}

              {/* Trust Badge Trust Indicators */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center space-x-6 text-[10px] text-slate-400 font-mono font-medium">
                <span>✦ DIRECT ATELIER INSURED</span>
                <span>✦ PRIVACY PROTECTED</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
