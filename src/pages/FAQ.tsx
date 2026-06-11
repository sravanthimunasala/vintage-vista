/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { HelpCircle, ChevronDown, Check, Compass, Mail, Phone, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { mockFAQ } from "../data/products";

interface FAQProps {
  setCurrentPage: (page: string) => void;
}

export default function FAQ({ setCurrentPage }: FAQProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "ordering" | "shipping" | "authenticity">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredFaqs = mockFAQ.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans py-12" id="faq-view">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 animate-fadeIn">
        
        {/* Head */}
        <div className="border-b border-slate-100 pb-6 text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold block">Support Ledger</span>
          <h1 className="text-3xl font-bold font-heading text-brand-navy">Frequently Asked Questions</h1>
          <p className="text-slate-500 text-xs leading-relaxed">
            Examine our verified policies regarding mechanics inspection, global shipping logistics, and insured priority returns.
          </p>
        </div>

        {/* Dynamic Search & Category Filter Selector */}
        <div className="space-y-4" id="faq-filter-system">
          
          <input
            id="faq-search-input"
            type="text"
            placeholder="Type a query (e.g. shipping, returns, camera, wool)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none focus:bg-white transition-all shadow-sm"
          />

          <div className="flex flex-wrap gap-2 justify-center text-xs" id="faq-categories-row">
            {[
              { id: "all", label: "Read All Ledger Columns" },
              { id: "ordering", label: "Ordering & VIP Accounts" },
              { id: "shipping", label: "Global Courier transport" },
              { id: "authenticity", label: "Atelier inspection authenticity" }
            ].map((cat) => (
              <button
                id={`faq-cat-tab-${cat.id}`}
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`py-2 px-4 rounded-xl border font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-brand-navy border-brand-navy text-brand-gold font-bold shadow-sm"
                    : "bg-white border-slate-150 text-slate-650 hover:border-slate-350"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Accordions container list */}
        <div className="space-y-4" id="faq-accordions-group">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              
              return (
                <div
                  key={faq.id}
                  className="border border-slate-150 rounded-2xl overflow-hidden transition-all shadow-sm hover:shadow"
                  id={`faq-row-${faq.id}`}
                >
                  {/* Trigger Header */}
                  <button
                    id={`faq-trigger-${faq.id}`}
                    onClick={() => toggleExpand(faq.id)}
                    className="w-full py-4.5 px-6 font-semibold text-left flex items-center justify-between text-brand-navy hover:bg-slate-50 transition-colors gap-4 text-xs sm:text-sm cursor-pointer"
                  >
                    <span className="font-heading tracking-tight flex-1">{faq.question}</span>
                    <ChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${isExpanded ? "rotate-180 text-brand-gold" : ""}`}
                    />
                  </button>

                  {/* Expandable answer panel */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-slate-100 bg-slate-50/50"
                        id={`faq-answer-panel-${faq.id}`}
                      >
                        <div className="p-6 text-xs sm:text-sm text-slate-505 leading-relaxed space-y-2">
                          <p>{faq.answer}</p>
                          <span className="inline-flex items-center gap-1.5 text-[9px] font-mono text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded mt-3">
                            <Check size={10} />
                            Verified Policy Ledger item
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              );
            })
          ) : (
            <p className="text-center text-slate-400 py-10 italic text-xs font-sans">No matching policy log lines isolated. Try modifying target query keywords.</p>
          )}
        </div>

        {/* Fallback Relations Ticket trigger block */}
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-150 text-center max-w-xl mx-auto space-y-4" id="faq-fallback-notice">
          <HelpCircle className="text-brand-gold mx-auto animate-bounce" size={24} />
          <h4 className="font-heading font-semibold text-brand-navy text-sm">Failed to find your exact parameters?</h4>
          <p className="text-slate-550 text-xs leading-relaxed max-w-sm mx-auto">
            Our specialized curating team represents 24/7 client relations assistance. We look forward to responding to custom queries.
          </p>
          <button
            id="faq-goto-contact-btn"
            onClick={() => setCurrentPage("contact")}
            className="bg-brand-navy hover:bg-slate-950 text-brand-gold border border-brand-gold/15 py-2 px-5 rounded-xl text-[10px] font-bold uppercase tracking-widest cursor-pointer shadow-sm flex items-center space-x-1.5 mx-auto"
          >
            <span>Contact Relations Desk</span>
            <ExternalLink size={11} />
          </button>
        </div>

      </div>
    </div>
  );
}
