/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Send, MapPin, Phone, Mail, Clock, HelpCircle, CheckCircle, ArrowRight, Compass, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactProps {
  setCurrentPage: (page: string) => void;
}

export default function Contact({ setCurrentPage }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mapZoom, setMapZoom] = useState(15); // simulated map coordinates

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    // Simulate API transmitting contact ticket
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans py-12 animate-fadeIn" id="contact-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Head */}
        <div className="border-b border-slate-100 pb-6">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold">Bespoke Relations desk</span>
          <h1 className="text-3xl font-bold font-heading text-brand-navy">Client Relations</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="contact-split-grid">
          
          {/* L. INFO SECTION COLS */}
          <div className="lg:col-span-4 space-y-8" id="contact-details-info">
            
            <div className="space-y-3">
              <h3 className="font-heading font-medium text-lg text-brand-navy">How can we assist you today?</h3>
              <p className="text-slate-500 text-xs leading-relaxed">
                Whether you seek sizing assistance on our jackets, custom wiring configurations on our vacuum tube tube amplifiers, or priority shipment slots.
              </p>
            </div>

            <div className="space-y-6 text-xs" id="contact-parameters">
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Compass size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy uppercase tracking-wider font-mono text-[10px]">Flagship Showroom</h4>
                  <p className="text-slate-500 mt-1">742 Fifth Avenue, Penthouse Level</p>
                  <p className="text-slate-450">SoHo, New York, NY 10013</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy uppercase tracking-wider font-mono text-[10px]">Client Hotlines</h4>
                  <p className="text-slate-505 mt-1">Mon–Fri: +1 (555) 832-1920</p>
                  <p className="text-slate-450 text-[11px]">Subsidized VIP priority lines active 24/7.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy uppercase tracking-wider font-mono text-[10px]">Electronic Ledger Mail</h4>
                  <p className="text-slate-505 mt-1">Direct: concierge@vintagevista.com</p>
                  <p className="text-slate-450">Guaranteed response inside 2 business hours.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-navy uppercase tracking-wider font-mono text-[10px]">Bespoke Showroom Hours</h4>
                  <p className="text-slate-505 mt-1">Monday – Friday: 09:00 - 18:00 EST</p>
                  <p className="text-slate-505">Saturday (Bespoke schedule only): 11:00 - 15:00 EST</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              <span className="text-[10px] font-mono text-brand-gold font-bold uppercase tracking-widest block">Core FAQ Desk</span>
              <p className="text-slate-505 text-xs">For quick answers on international logistics, returns, and premium warranty criteria, inspect our ledger.</p>
              <button
                id="contact-goto-faq-btn"
                onClick={() => setCurrentPage("faq")}
                className="text-xs text-brand-navy hover:text-brand-gold font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer hover:underline"
              >
                <span>Read Bespoke FAQs</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

          {/* R. INTERACTIVE FORM */}
          <div className="lg:col-span-8 space-y-8" id="contact-interactive-panel">
            
            <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100/90 shadow-sm">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs" id="contact-relations-form">
                  <h4 className="font-heading font-semibold text-brand-navy text-sm sm:text-base border-b border-slate-150 pb-3 block">
                    Submit Inquiry Ledger
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="c-name">Full Client Coordinates name</label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        placeholder="e.g. Elena Petrova"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="c-email">Bespoke Mail Email</label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        placeholder="elena@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="c-phone">Contact Telephone (Optional)</label>
                    <input
                      id="c-phone"
                      type="tel"
                      placeholder="+1 (555) 723-9321"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl p-3 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="c-msg">Bespoke Inquiry message</label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      required
                      placeholder="Type details regarding specific catalog models..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white border border-slate-205 rounded-xl p-3 focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <button
                    id="contact-submit-inquiry-btn"
                    type="submit"
                    className="bg-brand-navy hover:bg-slate-950 border border-brand-gold/30 text-brand-gold py-3 px-6 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 transition-transform cursor-pointer shadow-lg"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Transmitting Ledger...</span>
                      </>
                    ) : (
                      <>
                        <Send size={13} />
                        <span>Transmit Inquiry Code</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-10 space-y-4" id="contact-success-notice">
                  <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto">
                    <CheckCircle size={28} />
                  </div>
                  <h4 className="font-heading font-semibold text-slate-900 text-base">Inquiry Logged Successfully</h4>
                  <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed">
                    We have successfully formulated your customer relations ticket. An advisor will contact sravanthimunasala@gmail.com with custom responses shortly.
                  </p>
                  <button
                    id="contact-back-to-contact"
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-brand-accent hover:underline font-bold font-mono cursor-pointer"
                  >
                    Submit another inquiry ledger?
                  </button>
                </div>
              )}

            </div>

            {/* CURVILINEAR VECTOR SHOWROOM MAP MOCK */}
            <div className="border border-slate-150 rounded-3xl overflow-hidden shadow-sm" id="showroom-vector-map">
              <div className="bg-slate-100 p-4 border-b border-slate-200 flex justify-between items-center text-xs font-mono select-none">
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="font-bold text-slate-700">SoHo Flagship Lounge Coordinates</span>
                </div>
                <div className="flex gap-1">
                  <button id="map-zoom-in" onClick={() => setMapZoom(z => Math.min(18, z + 1))} className="w-6 h-6 bg-white rounded border flex items-center justify-center cursor-pointer font-bold">+</button>
                  <button id="map-zoom-out" onClick={() => setMapZoom(z => Math.max(12, z - 1))} className="w-6 h-6 bg-white rounded border flex items-center justify-center cursor-pointer font-bold">-</button>
                </div>
              </div>

              {/* Styled Mock Vector Grid Representing Streets */}
              <div
                className="h-64 bg-slate-100 relative overflow-hidden flex items-center justify-center cursor-crosshair font-mono text-[9px]"
                style={{ backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)", backgroundSize: "20px_20px" }}
              >
                
                {/* Simulated Street Names */}
                <div className="absolute top-1/4 inset-x-0 h-4 bg-slate-200 flex items-center justify-between px-6 text-slate-400 text-[10px] select-none border-t border-b border-slate-300">
                  <span>W BROADWAY</span>
                  <span>Zoom Calibration: {mapZoom}x</span>
                  <span>GRAND STREET</span>
                </div>

                <div className="absolute left-1/3 inset-y-0 w-8 bg-slate-200 flex flex-col justify-between py-6 text-slate-400 select-none border-l border-r border-slate-300">
                  <span className="rotate-90 origin-left pl-3">MERCER ST</span>
                  <span className="rotate-90 origin-left pl-3">SOHO SEC</span>
                </div>

                {/* Showroom Marker overlay */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute left-[40%] top-[45%] z-10 bg-brand-navy text-white text-[9px] font-bold p-3 rounded-xl shadow-2xl border border-brand-gold/40 flex items-center space-x-2.5"
                >
                  <div className="w-4 h-4 bg-brand-gold rounded-full flex items-center justify-center text-brand-navy">
                    <Compass size={10} className="animate-spin" />
                  </div>
                  <div>
                    <p className="text-brand-gold uppercase tracking-wider text-[8px]">VINTAGE ATELIER</p>
                    <p className="text-[10px] font-sans font-semibold">Mercer & Grand Lounge</p>
                  </div>
                </motion.div>

                {/* Subways stations */}
                <span className="absolute right-10 bottom-6 bg-yellow-400 text-yellow-950 font-bold px-1.5 py-0.5 rounded text-[8px] border border-yellow-500 shadow-sm">
                  Subway: N Q R W
                </span>

              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
