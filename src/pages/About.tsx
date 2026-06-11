/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Compass, Sparkles, Target, Award, Star, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface AboutProps {
  setCurrentPage: (page: string) => void;
}

export default function About({ setCurrentPage }: AboutProps) {
  const team = [
    {
      name: "Marcus Aurelius Mercer",
      role: "Lead Denim Artisan & Co-Founder",
      bio: "Marcus has spent two decades selecting rare raw salvaged denim and refining 70s-90s vintage washes. He oversees our denim design division and custom distressing operations.",
      avatar: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=300&q=80",
      niche: "Vintage Denim / Heavy Twill Wash"
    },
    {
      name: "Charlotte Laurent",
      role: "Head Graphic Architect & Y2K Coordinator",
      bio: "Formerly with Parisian luxury streetwear houses, Charlotte directs our single-stitch retro collaborations and retro graphic design releases.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      niche: "Graphic Art / Y2K Screen Printing"
    },
    {
      name: "Arthur Pendelton",
      role: "Lead Leather & Eyewear Curator",
      bio: "With extensive qualifications in traditional Tuscan leather-work, Arthur sources our double-stitch belts and certifies our UV400 protective aviator lenses.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
      niche: "Tuscany Leather / Lens Optics"
    }
  ];

  const milestones = [
    { year: "2018", title: "Atelier Founding", desc: "Formed a small fashion curating studio in Greenpoint, Brooklyn, focusing exclusively on hand-made distressed 70s jackets." },
    { year: "2020", title: "Global Expansion", desc: "Collaborated with traditional weavers globally, introducing organic single-stitch graphic print t-shirts and heavy hoodies." },
    { year: "2023", title: "Vintage Style Award", desc: "Recognized as 'Best Retro Revival Curating Brand' by the Metropolitan Streetwear Group for premium finish integrity." },
    { year: "2026", title: "Bespoke Styling Concierge", desc: "Launched automated high-definition virtual advisor engines helping clients match vintage pieces securely and instantly." }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans py-12" id="about-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Head */}
        <div className="border-b border-slate-100 pb-6">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold">Cabinet Ledger Charter</span>
          <h1 className="text-3xl font-bold font-heading text-brand-navy">The Atelier Story</h1>
        </div>

        {/* Story details layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" id="story-split-section">
          
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand-navy/5 border border-brand-navy/10 px-3.5 py-1.5 rounded-full">
              <Compass size={14} className="text-brand-gold animate-spin" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-navy font-bold">
                EST. 2018 ✦ NEW YORK
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy tracking-tight leading-snug">
              Amalgamating Archival Integrity with Modern Luxury Architecture
            </h2>

            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              At Vintage Vista, we believe true luxury does not shout; it coordinates. Our journey began with a shared disappointment in the disposable, short-sighted nature of contemporary production. We sought products that aged with grace, acquired patinas of character, and carried stories inside their physical grains.
            </p>

            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Today, we operate a global curating guild. Each electronic chassis, coat stitch, and mechanical gear index is inspected thoroughly in our workshop. Vintage Vista is not merely an online catalog; it represents an enduring partnership in style, designed to outlast.
            </p>

            <button
              id="about-shop-btn"
              onClick={() => setCurrentPage("shop")}
              className="bg-brand-navy text-brand-gold border border-brand-gold/20 hover:bg-slate-900 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest cursor-pointer shadow flex items-center space-x-1.5"
            >
              <span>Examine Current Catalogue</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="relative" id="about-image-card">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-50">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=80"
                alt="Vintage Vista master curators workspace"
                className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
              />
            </div>
            {/* Absolute Badge overlay */}
            <div className="absolute -bottom-5 -left-5 z-10 bg-brand-navy text-white p-5 rounded-2xl shadow-xl max-w-xs border border-brand-gold/20">
              <span className="text-[9px] uppercase font-mono tracking-wider text-brand-gold font-bold">Our Philosophy</span>
              <p className="text-xs mt-1 italic font-sans leading-relaxed">
                "Materials must speak honestly. Oak must feel heavy; yellow brass must patinate; sound must remain open."
              </p>
            </div>
          </div>

        </div>

        {/* Mission and Vision cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-t border-b border-slate-100" id="mission-values-grid">
          
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100/80 space-y-3">
            <Target className="text-brand-gold" size={24} />
            <h3 className="font-heading font-semibold text-sm text-brand-navy">The Legacy Mission</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              To rescue historical design principles from displacement, supplying collectors with enduring tactile tools and luxury coordinates.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100/80 space-y-3">
            <Sparkles className="text-brand-gold" size={24} />
            <h3 className="font-heading font-semibold text-sm text-brand-navy">Prestige Materials Charter</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              We certify that 100% of our products incorporate natural wools, genuine American oiled walnut, spun brass, or premium grade steels.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100/80 space-y-3">
            <Award className="text-brand-gold" size={24} />
            <h3 className="font-heading font-semibold text-sm text-brand-navy">Digital Integration</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Marrying mid-century mechanical craftsmanship with loss-free wireless inputs, real-time telemetry, and secure encrypted pathways.
            </p>
          </div>

        </div>

        {/* TEAM GRID PANEL CURATORS */}
        <div className="space-y-10" id="crew-team-section">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold block">The Council</span>
            <h2 className="text-3xl font-bold font-heading text-brand-navy">The Lead Curators</h2>
            <p className="text-slate-500 text-xs">Our specialist curators hold historical certifications to authenticate, inspect, and repair design pieces.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-wrap">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="group bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
                id={`team-card-${idx}`}
              >
                <div className="h-64 overflow-hidden relative">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-widest text-brand-gold font-bold">
                    {member.niche}
                  </span>
                </div>

                <div className="p-6 space-y-2.5 text-xs">
                  <div>
                    <h3 className="font-heading font-semibold text-slate-900 text-base leading-none">{member.name}</h3>
                    <p className="text-slate-400 text-[11px] mt-1 italic font-semibold">{member.role}</p>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {member.bio}
                  </p>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Timeline milestones blocks */}
        <div className="space-y-10 pt-10 border-t border-slate-100" id="heritage-milestones-timeline">
          <div className="text-center max-w-md mx-auto space-y-2">
            <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold block">Historic Horizon</span>
            <h3 className="text-2xl font-bold font-heading text-brand-navy">Our Historic Ledger</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6" id="milestones-row">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3 relative text-xs" id={`milestone-${idx}`}>
                <div className="text-3xl font-bold font-heading text-brand-gold tracking-tight">{m.year}</div>
                <div>
                  <h4 className="font-bold text-brand-navy font-heading">{m.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed mt-2">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
