/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, ArrowRight, Instagram, Twitter, Facebook, Compass, Loader2 } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [emailValue, setEmailValue] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValue.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setEmailValue("");
    }, 1500);
  };

  return (
    <footer className="bg-brand-navy text-white border-t border-slate-800 font-sans mt-auto" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Section: Newsletter and Brand Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold font-heading text-white flex items-center">
              Vintage Vista
              <span className="text-brand-gold ml-1">•</span>
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              We curate and deliver timeless aesthetics customized for modern lifestyles. Aligning historical heritage with digital innovation to offer uncompromised value.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-gold hover:border-brand-gold transition-all" aria-label="Instagram">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-gold hover:border-brand-gold transition-all" aria-label="Twitter">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-brand-gold hover:border-brand-gold transition-all" aria-label="Facebook">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Newsletter Input Box */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-brand-gold font-bold">
              Secure Ledger Subscription
            </h4>
            <p className="text-[11px] text-slate-400 max-w-lg leading-relaxed">
              Register your coordinates below to receive private collection catalogs, archival clearance discount invitations, and priority product slots.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg" id="footer-newsletter-form">
              <div className="relative flex-1">
                <Mail className="absolute left-3.5 top-3 text-slate-400" size={16} />
                <input
                  id="footer-email-input"
                  type="email"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  placeholder="Enter your premium coordinates..."
                  required
                  className="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold transition-colors"
                />
              </div>
              <button
                id="footer-subscribe-btn"
                type="submit"
                disabled={submitting || submitted}
                className="bg-brand-gold hover:bg-yellow-500 text-brand-navy font-bold py-2.5 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors cursor-pointer group"
              >
                {submitting ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : submitted ? (
                  <span>Subcribed</span>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
            {submitted && (
              <p className="text-[10px] text-brand-success font-mono font-semibold" id="footer-newsletter-confirm">
                ✦ SUCCESS: Coordinates stored! Welcome code sent.
              </p>
            )}
          </div>
        </div>

        {/* Middle Section: Columns of links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-xs">
          
          <div className="space-y-4">
            <h5 className="font-mono text-slate-400 uppercase tracking-widest font-semibold pb-1 border-b border-slate-800">
              Corporate
            </h5>
            <ul className="space-y-2.5">
              <li>
                <button id="foot-link-about" onClick={() => setCurrentPage("about")} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer">
                  The Atelier Story
                </button>
              </li>
              <li>
                <button id="foot-link-team" onClick={() => setCurrentPage("about")} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer">
                  Our Curators & Team
                </button>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Press Office</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Partner Registry</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-slate-400 uppercase tracking-widest font-semibold pb-1 border-b border-slate-800">
              Bespoke Support
            </h5>
            <ul className="space-y-2.5">
              <li>
                <button id="foot-link-contact" onClick={() => setCurrentPage("contact")} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer">
                  Client Relations
                </button>
              </li>
              <li>
                <button id="foot-link-faq" onClick={() => setCurrentPage("faq")} className="text-slate-400 hover:text-white transition-colors text-left cursor-pointer">
                  Bespoke FAQ Ledger
                </button>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Order Status Tracking</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Workshop Repairs</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-slate-400 uppercase tracking-widest font-semibold pb-1 border-b border-slate-800">
              Legal Ledger
            </h5>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Charter</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Protocol</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Compliance Declarations</a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Bespoke Protection Policy</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-slate-400 uppercase tracking-widest font-semibold pb-1 border-b border-slate-800">
              Direct Contact
            </h5>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center space-x-2">
                <Compass size={12} className="text-brand-gold flex-shrink-0" />
                <span>742 Fifth Ave, New York, NY</span>
              </li>
              <li>Phone: +1 (555) 832-1920</li>
              <li>Email: concierge@vintagevista.com</li>
              <li>Hours: Mon–Fri 09:00 - 18:00 EST</li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Payment Badges & Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-4">
          <div>
            © {new Date().getFullYear()} Vintage Vista Co. All rights reserved. Timeless Style, Modern Living.
          </div>
          
          {/* Payment Badges */}
          <div className="flex flex-wrap gap-2 items-center justify-center" id="footer-payment-badges">
            {["VISA", "MASTERCARD", "AMEX", "PAYPAL", "APPLE PAY", "UPI Secure", "E2E 256bit"].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 bg-slate-900 border border-slate-850 rounded text-slate-400 text-[9px] font-bold tracking-widest"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
