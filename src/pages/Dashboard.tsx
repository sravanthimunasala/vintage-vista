/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { User, ShoppingBag, Heart, MapPin, CreditCard, Bell, Star, Trash2, Edit, CheckCircle2, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { Product, Order, Address, PaymentCard, UserProfile } from "../types";
import { mockProducts } from "../data/products";

interface DashboardProps {
  userProfile: UserProfile;
  orders: Order[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onSelectProduct: (id: string) => void;
  setCurrentPage: (page: string) => void;
}

export default function Dashboard({
  userProfile,
  orders,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  setCurrentPage
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "wishlist" | "addresses" | "payments" | "notifications">("profile");

  // Editable Profile state
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Address edit state
  const [addresses, setAddresses] = useState<Address[]>(userProfile.savedAddresses);
  const [newAddrStreet, setNewAddrStreet] = useState("");
  const [newAddrCity, setNewAddrCity] = useState("");
  const [newAddrZip, setNewAddrZip] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Listening to custom tab changes dispatched by other components
  useEffect(() => {
    const handleSetTab = (e: Event) => {
      const targetTab = (e as CustomEvent).detail;
      setActiveTab(targetTab);
    };
    window.addEventListener("dashSetTab", handleSetTab);
    return () => window.removeEventListener("dashSetTab", handleSetTab);
  }, []);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditingProfile(false);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrStreet || !newAddrCity || !newAddrZip) return;

    const newAddr: Address = {
      fullName: name,
      street: newAddrStreet,
      city: newAddrCity,
      state: "NY",
      zip: newAddrZip,
      phone: phone,
      isDefault: false
    };

    setAddresses([...addresses, newAddr]);
    setNewAddrStreet("");
    setNewAddrCity("");
    setNewAddrZip("");
    setShowAddressForm(false);
  };

  const handleSetDefaultAddress = (idx: number) => {
    const updated = addresses.map((addr, i) => ({
      ...addr,
      isDefault: i === idx
    }));
    setAddresses(updated);
  };

  const handleDeleteAddress = (idx: number) => {
    setAddresses(addresses.filter((_, i) => i !== idx));
  };

  const handleWishlistBuyNow = (e: React.MouseEvent, p: Product) => {
    e.stopPropagation();
    onAddToCart(p, p.colors[0] || "Default", p.sizes ? p.sizes[1] || p.sizes[0] : "One Size");
    // Switch navigation directly to shopping bag page
    setCurrentPage("cart");
  };

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 py-12 animate-fadeIn" id="dashboard-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* User Card Header block */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6" id="dashboard-user-card">
          <div className="flex items-center space-x-4 max-md:flex-col max-md:text-center max-md:space-y-3">
            <img src={userProfile.avatar} alt={userProfile.name} className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold shadow-md" />
            <div>
              <h1 className="text-xl font-bold font-heading text-brand-navy">{name}</h1>
              <p className="text-slate-400 text-xs mt-0.5">VIP Client ✦ Member Since {userProfile.memberSince}</p>
              <div className="flex flex-wrap gap-2 mt-2 max-md:justify-center">
                <span className="bg-brand-gold/15 text-brand-gold border border-brand-gold/20 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full">
                  FREE LIFETIME SHIPPING ACTIVED
                </span>
                <span className="bg-brand-navy text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full">
                  ATELIER COURIER PREFERRED
                </span>
              </div>
            </div>
          </div>

          <div className="text-right max-md:text-center font-mono text-[11px] text-slate-400">
            <span>VIP Coordinates: VV-LEGACY-093</span>
          </div>
        </div>

        {/* Workspace split columns */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* L. Left Sidebar Menu Options */}
          <nav className="space-y-1.5" id="dashboard-sidebar-menu">
            {[
              { id: "profile", label: "My Profile details", icon: <User size={14} /> },
              { id: "orders", label: `Active Orders Ledger (${orders.length})`, icon: <ShoppingBag size={14} /> },
              { id: "wishlist", label: `Wishlist Saved (${wishlist.length})`, icon: <Heart size={14} /> },
              { id: "addresses", label: "Coordinates Directory", icon: <MapPin size={14} /> },
              { id: "payments", label: "Bespoke Instruments", icon: <CreditCard size={14} /> },
              { id: "notifications", label: "Communication Prefs", icon: <Bell size={14} /> }
            ].map((tab) => (
              <button
                id={`dash-tab-${tab.id}`}
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full text-xs font-semibold text-left py-2.5 px-4 rounded-xl flex items-center space-x-3 transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-brand-navy text-brand-gold font-bold shadow"
                    : "text-slate-600 hover:bg-slate-50 hover:text-brand-navy"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* R. Main Content Panel block */}
          <main className="lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm">
            
            {/* --- PANEL 1: EDIT PROFILE --- */}
            {activeTab === "profile" && (
              <div className="space-y-6" id="dash-panel-profile">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold font-heading text-brand-navy text-[15px]">Profile Details</h3>
                </div>

                {!isEditingProfile ? (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-mono block">CLIENT REGISTRY NAME</span>
                        <p className="font-semibold text-slate-900 mt-1">{name}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-mono block">COMMUNICATIONS MAIL</span>
                        <p className="font-semibold text-slate-900 mt-1">{email}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-mono block">SECURED TELEPHONY</span>
                        <p className="font-semibold text-slate-900 mt-1">{phone}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-mono block">VIP LEVEL TIER</span>
                        <p className="font-semibold text-brand-gold mt-1">Gilded Elite Ledger Member</p>
                      </div>
                    </div>

                    <button
                      id="edit-profile-action-btn"
                      onClick={() => setIsEditingProfile(true)}
                      className="bg-brand-navy hover:bg-slate-950 text-brand-gold border border-brand-gold/20 py-2.5 px-5 rounded-lg font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                    >
                      Update Profile Info
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleUpdateProfile} className="space-y-4 text-xs" id="edit-profile-form">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block font-bold" htmlFor="edit-name">FULL COORDINATES NAME</label>
                        <input id="edit-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-50 p-2.5 border rounded-lg" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block font-bold" htmlFor="edit-email">COMMUNICATIONS MAIL</label>
                        <input id="edit-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-50 p-2.5 border rounded-lg" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block font-bold" htmlFor="edit-phone">TELECOM CONTACT</label>
                        <input id="edit-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-slate-50 p-2.5 border rounded-lg" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button id="save-profile-btn" type="submit" className="bg-brand-navy text-brand-gold px-4 py-2 rounded-lg font-bold uppercase text-[10px] tracking-wider cursor-pointer">Save Coordinates</button>
                      <button id="cancel-profile-btn" type="button" onClick={() => setIsEditingProfile(false)} className="bg-slate-100 text-slate-500 px-4 py-2 rounded-lg cursor-pointer">Cancel</button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* --- PANEL 2: ORDER HISTORY LEDGER & TIMELINE TRACKING --- */}
            {activeTab === "orders" && (
              <div className="space-y-6" id="dash-panel-orders">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold font-heading text-brand-navy text-[15px]">Active & Archive Orders</h3>
                </div>

                {orders.length > 0 ? (
                  <div className="space-y-8" id="active-orders-ledger">
                    {orders.map((ord) => (
                      <div key={ord.id} className="border border-slate-150 rounded-2xl overflow-hidden shadow-sm" id={`order-card-${ord.id}`}>
                        {/* Header bar */}
                        <div className="bg-slate-50 p-4 border-b border-slate-150 flex flex-col sm:flex-row items-center justify-between text-xs font-mono select-none gap-2">
                          <div className="flex flex-wrap gap-4 items-center">
                            <div>
                              <span className="text-slate-400 block">ORDER DECLARED</span>
                              <strong className="text-brand-navy">{ord.date}</strong>
                            </div>
                            <div>
                              <span className="text-slate-400 block">TRANSACTION NUMBER</span>
                              <strong className="text-brand-navy">{ord.id}</strong>
                            </div>
                            <div>
                              <span className="text-slate-400 block">LEDGER TOTAL</span>
                              <strong className="text-brand-navy">${ord.total.toFixed(0)}</strong>
                            </div>
                          </div>
                          <span className="bg-brand-gold/15 text-brand-gold border border-brand-gold/25 font-bold px-2.5 py-1 rounded-full text-[10px]">
                            {ord.status}
                          </span>
                        </div>

                        {/* Items listed */}
                        <div className="p-4 space-y-4 max-sm:text-center text-xs">
                          {ord.items.map((item, idx) => (
                            <div key={idx} className="flex flex-col sm:flex-row items-center gap-4 py-2 border-b border-slate-100 last:border-b-0">
                              <img src={item.image} alt={item.productName} className="w-12 h-12 object-cover rounded-lg border flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-slate-900 truncate text-xs sm:text-sm">{item.productName}</h4>
                                <span className="text-slate-400 text-[10px] font-mono">Qty: {item.quantity} | {item.color} | {item.size}</span>
                              </div>
                              <span className="font-mono font-bold text-slate-800 text-sm">${item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {/* Live Tracking Milestones */}
                        <div className="bg-slate-50/50 p-4 border-t border-slate-150" id="tracking-milestones">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block mb-3">Live Cargo Telemetry</span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                            {ord.tracking.map((track, trackIdx) => (
                              <div key={trackIdx} className="relative flex items-start space-x-2.5" id={`checkpoint-${trackIdx}`}>
                                <div className="flex flex-col items-center">
                                  <span className={`w-3 h-3 rounded-full ${track.status === "Done" ? "bg-emerald-500" : "bg-slate-300"}`}></span>
                                  {trackIdx < ord.tracking.length - 1 && <span className="w-0.5 h-12 bg-slate-200"></span>}
                                </div>
                                <div>
                                  <p className={`font-semibold ${track.status === "Done" ? "text-slate-900" : "text-slate-400"}`}>{track.checkpoint}</p>
                                  <span className="text-[10px] text-slate-400 block mt-0.5">{track.date}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs italic py-4 font-sans">No purchases coordinates archived yet. Fill your shopping bag and execute checking out to view details.</p>
                )}
              </div>
            )}

            {/* --- PANEL 3: WISHLIST WORKSPACE MANAGEMENT --- */}
            {activeTab === "wishlist" && (
              <div className="space-y-6" id="dash-panel-wishlist">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold font-heading text-brand-navy text-[15px]">My Saved Wishlist Selection</h3>
                </div>

                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="dashboard-wishlist-grid">
                    {mockProducts
                      .filter((p) => wishlist.includes(p.id))
                      .map((p) => (
                        <div
                          key={p.id}
                          onClick={() => onSelectProduct(p.id)}
                          className="group bg-white border border-slate-150 rounded-2xl p-4 shadow-sm relative cursor-pointer hover:shadow-md transition-shadow"
                          id={`wishlist-p-${p.id}`}
                        >
                          <button
                            id={`del-wish-${p.id}`}
                            onClick={(e) => { e.stopPropagation(); onToggleWishlist(p.id); }}
                            className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-white border flex items-center justify-center text-slate-400 hover:text-red-500 cursor-pointer"
                            title="Remove Selection"
                          >
                            <Trash2 size={13} />
                          </button>

                          <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-3 border border-slate-100">
                            <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                          </div>

                          <div className="space-y-2 text-xs">
                            <div>
                              <span className="text-[9px] font-mono text-slate-400 uppercase">{p.brand}</span>
                              <h4 className="font-semibold text-slate-900 group-hover:text-brand-accent transition-colors truncate">{p.name}</h4>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                              <span className="font-bold text-slate-950 font-mono text-sm">${p.price}</span>
                              <button
                                id={`wishbuy-${p.id}`}
                                onClick={(e) => handleWishlistBuyNow(e, p)}
                                className="bg-brand-navy hover:bg-slate-950 text-brand-gold border border-brand-gold/25 px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                              >
                                Buy now
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-xs py-4 italic font-sans" id="empty-wish-txt">You have no reserved/wishlisted items. Visit our Catalog to save details.</p>
                )}
              </div>
            )}

            {/* --- PANEL 4: COORDINATES DIRECTORY --- */}
            {activeTab === "addresses" && (
              <div className="space-y-6" id="dash-panel-addresses">
                <div className="border-b border-slate-100 pb-4 flex items-center justify-between">
                  <h3 className="text-base font-bold font-heading text-brand-navy text-[15px]">Saved Delivery Coordinates</h3>
                  {!showAddressForm && (
                    <button
                      id="add-coordinates-btn"
                      onClick={() => setShowAddressForm(true)}
                      className="text-brand-accent hover:underline text-xs flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      + Add New
                    </button>
                  )}
                </div>

                {showAddressForm && (
                  <form onSubmit={handleAddAddress} className="bg-slate-50 border p-4 rounded-xl space-y-3 text-xs" id="add-address-form">
                    <h4 className="font-bold text-slate-805">New Address Coordinates</h4>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 block" htmlFor="add-street">STREET LOCATION</label>
                      <input id="add-street" type="text" value={newAddrStreet} onChange={(e) => setNewAddrStreet(e.target.value)} className="w-full bg-white border p-2 rounded-lg" placeholder="e.g. 19 Grand Street, Apt 2C" required />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block" htmlFor="add-city">CITY</label>
                        <input id="add-city" type="text" value={newAddrCity} onChange={(e) => setNewAddrCity(e.target.value)} className="w-full bg-white border p-2 rounded-lg" placeholder="New York" required />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block" htmlFor="add-zip">ZIP CODE</label>
                        <input id="add-zip" type="text" value={newAddrZip} onChange={(e) => setNewAddrZip(e.target.value)} className="w-full bg-white border p-2 rounded-lg" placeholder="10013" required />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button id="add-address-confirm-btn" type="submit" className="bg-brand-navy text-brand-gold px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer">Verify & Bake</button>
                      <button id="add-address-cancel-btn" type="button" onClick={() => setShowAddressForm(false)} className="bg-slate-200 text-slate-600 px-3.5 py-1.5 rounded-lg cursor-pointer">Discard</button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="addresses-cards-list">
                  {addresses.map((addr, idx) => (
                    <div key={idx} className={`border p-4 rounded-xl space-y-3 relative text-xs ${addr.isDefault ? "border-brand-gold bg-slate-50/50" : "border-slate-200"}`}>
                      <div className="flex items-center justify-between text-brand-navy">
                        <span className="font-semibold">{addr.fullName}</span>
                        {addr.isDefault && (
                          <span className="bg-brand-gold text-brand-navy font-mono text-[9px] font-bold px-2 py-0.5 rounded-full">
                            DEFAULT CARGO ZONE
                          </span>
                        )}
                      </div>

                      <div className="text-slate-500 leading-normal text-[11px]">
                        <p>{addr.street}</p>
                        <p>{addr.city}, NY {addr.zip}</p>
                        <p className="mt-1">Tel: {addr.phone}</p>
                      </div>

                      <div className="flex gap-3 pt-2 border-t border-slate-100 text-[10px] font-bold uppercase tracking-wider">
                        {!addr.isDefault && (
                          <button
                            id={`set-def-addr-${idx}`}
                            onClick={() => handleSetDefaultAddress(idx)}
                            className="text-brand-accent hover:underline cursor-pointer"
                          >
                            Set Default
                          </button>
                        )}
                        <button
                          id={`del-addr-${idx}`}
                          onClick={() => handleDeleteAddress(idx)}
                          className="text-red-500 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- PANEL 5: BESOKE CARD INSTRUMENTS MOCK --- */}
            {activeTab === "payments" && (
              <div className="space-y-6" id="dash-panel-payments">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold font-heading text-brand-navy text-[15px]">Saved Financial Instruments</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="payments-mocks-grid">
                  {userProfile.savedCards.map((card) => (
                    <div
                      key={card.id}
                      className={`relative rounded-2xl p-5 h-40 flex flex-col justify-between border shadow text-white font-mono select-none overflow-hidden ${
                        card.cardType === "amex"
                          ? "bg-gradient-to-br from-brand-navy to-slate-850 border-brand-gold/25"
                          : "bg-gradient-to-br from-slate-800 to-black border-slate-700"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[9px] uppercase tracking-widest text-slate-400 block font-bold">Vintage Vista Guild Card</span>
                          <span className="text-xs uppercase tracking-wider font-semibold">{card.cardType.toUpperCase()}</span>
                        </div>
                        <span className="text-brand-gold font-serif text-lg italic tracking-wider">V</span>
                      </div>

                      <div className="text-sm font-semibold tracking-widest">
                        {card.cardNumber}
                      </div>

                      <div className="flex justify-between items-end text-[10px]">
                        <div>
                          <span className="text-[8px] text-slate-400 block pb-0.5">HOLDER</span>
                          <span className="font-semibold">{card.holderName}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-slate-400 block pb-0.5">EXPIH</span>
                          <span className="font-semibold">{card.expiry}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* --- PANEL 6: NOTIFICATIONS COMMUNICATION PREF --- */}
            {activeTab === "notifications" && (
              <div className="space-y-6" id="dash-panel-notifications">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-base font-bold font-heading text-brand-navy text-[15px]">Curations Communication Management</h3>
                </div>

                <div className="space-y-4" id="notifications-settings-group">
                  <div className="p-4 bg-slate-50 rounded-xl flex items-start justify-between text-xs gap-6">
                    <div className="space-y-1">
                      <h4 className="font-semibold text-brand-navy">Archival Newsletter transmission</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed">Transmit quarterly handbooks, exclusive vintage listings, and invite guidelines.</p>
                    </div>
                    <input id="notif-newsletter-toggle" type="checkbox" defaultChecked className="rounded text-brand-navy focus:ring-brand-gold h-4 w-4" />
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl flex items-start justify-between text-xs gap-6">
                    <div className="space-y-1">
                      <h4 className="font-semibold text-brand-navy">Order Telemetry alerts over SMS</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed">Direct automated messages regarding priority packing, and courier driver dispatch milestones.</p>
                    </div>
                    <input id="notif-sms-toggle" type="checkbox" className="rounded text-brand-navy focus:ring-brand-gold h-4 w-4" />
                  </div>

                  <div className="p-4 bg-slate-50 rounded-xl flex items-start justify-between text-xs gap-6">
                    <div className="space-y-1">
                      <h4 className="font-semibold text-brand-navy">Early collection queues</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed">Priority access slots enabling pre-ordering capabilities on limited mechanical camera drops.</p>
                    </div>
                    <input id="notif-preorder-toggle" type="checkbox" defaultChecked className="rounded text-brand-navy focus:ring-brand-gold h-4 w-4" />
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>

      </div>
    </div>
  );
}
