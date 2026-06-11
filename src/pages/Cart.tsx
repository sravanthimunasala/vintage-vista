/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Ticket, HelpCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, Product } from "../types";

interface CartProps {
  cart: CartItem[];
  onUpdateCartQty: (id: string, qty: number) => void;
  onRemoveFromCart: (id: string) => void;
  setCurrentPage: (page: string) => void;
  onApplyDiscount: (percent: number, codeName: string) => void;
  appliedDiscountName: string;
  appliedDiscountPercent: number;
}

export default function Cart({
  cart,
  onUpdateCartQty,
  onRemoveFromCart,
  setCurrentPage,
  onApplyDiscount,
  appliedDiscountName,
  appliedDiscountPercent
}: CartProps) {
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [countryZone, setCountryZone] = useState("US");
  const [shippingRate, setShippingRate] = useState(0); // 0 or 25 depending on zone

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Dynamic values depending on Country Selector
  const handleZoneChange = (zone: string) => {
    setCountryZone(zone);
    if (subtotal > 150) {
      setShippingRate(0); // Free above $150
    } else {
      setShippingRate(zone === "US" ? 15 : 35);
    }
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");
    setCouponSuccess("");
    const code = couponCode.trim().toUpperCase();

    if (code === "WELCOME15") {
      onApplyDiscount(15, "WELCOME15");
      setCouponSuccess("Bespoke code WELCOME15 (15% Savings) applied successfully!");
      setCouponCode("");
    } else if (code === "LEGACY30") {
      onApplyDiscount(30, "LEGACY30");
      setCouponSuccess("Clearance code LEGACY30 (30% Savings) applied successfully!");
      setCouponCode("");
    } else if (code === "WELCOME30") {
      onApplyDiscount(30, "WELCOME30");
      setCouponSuccess("Welcome code WELCOME30 (30% Savings) applied successfully!");
      setCouponCode("");
    } else if (!code) {
      setCouponError("Please type a valid discount code.");
    } else {
      setCouponError("This luxury code has expired or is invalid.");
    }
  };

  const handlesRemoveCoupon = () => {
    onApplyDiscount(0, "");
    setCouponSuccess("");
  };

  // Tax estimated at a fixed luxury 8%
  const gstTax = subtotal * 0.08;
  const discountOffset = subtotal * (appliedDiscountPercent / 100);
  const deliveryCost = subtotal > 150 || subtotal === 0 ? 0 : (countryZone === "US" ? 15 : 35);
  const total = subtotal - discountOffset + gstTax + deliveryCost;

  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 py-12" id="cart-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Head */}
        <div className="border-b border-slate-100 pb-6">
          <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold">Atelier Ledger</span>
          <h1 className="text-3xl font-bold font-heading text-brand-navy">Your Shopping Bag</h1>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* L. ITEMS LIST BULK */}
            <div className="lg:col-span-8 space-y-4" id="cart-items-column">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-100/80 p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-6"
                  id={`item-row-${item.id}`}
                >
                  {/* Photo representation */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-24 h-24 rounded-xl object-cover border border-slate-200"
                  />

                  {/* Core specifications */}
                  <div className="flex-1 min-w-0 space-y-1 block max-sm:text-center">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">{item.product.brand}</span>
                    <h3
                      onClick={() => {
                        setCurrentPage("product-details");
                        // Dispatch event to select product details
                        window.dispatchEvent(new CustomEvent("selectProductDetailsId", { detail: item.product.id }));
                      }}
                      className="text-sm font-semibold text-slate-900 hover:text-brand-accent hover:underline cursor-pointer truncate"
                    >
                      {item.product.name}
                    </h3>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-[10px] text-slate-500 font-mono">
                      <span className="flex items-center gap-1.5">
                        Color:
                        <span className="w-3 h-3 rounded-full border border-slate-350" style={{ backgroundColor: item.selectedColor }} />
                      </span>
                      <span>•</span>
                      <span>Size Accent: {item.selectedSize}</span>
                    </div>
                  </div>

                  {/* Pricing and Counters */}
                  <div className="flex items-center gap-6 max-sm:w-full justify-between sm:justify-end">
                    
                    {/* Qty count triggers */}
                    <div className="flex items-center space-x-3 bg-white rounded-lg p-1 border border-slate-150 shadow-sm">
                      <button
                        id={`cart-dec-${item.id}`}
                        onClick={() => onUpdateCartQty(item.id, Math.max(1, item.quantity - 1))}
                        className="w-6 h-6 flex items-center justify-center font-bold text-slate-500 hover:bg-slate-100 rounded text-xs cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-semibold text-xs font-mono text-brand-navy w-6 text-center">{item.quantity}</span>
                      <button
                        id={`cart-inc-${item.id}`}
                        onClick={() => onUpdateCartQty(item.id, Math.min(item.product.stock, item.quantity + 1))}
                        className="w-6 h-6 flex items-center justify-center font-bold text-slate-500 hover:bg-slate-100 rounded text-xs cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-brand-navy">${item.product.price * item.quantity}</p>
                      {item.quantity > 1 && (
                        <span className="text-[9px] text-slate-400 font-mono">${item.product.price} each</span>
                      )}
                    </div>

                    {/* Trash Delete action */}
                    <button
                      id={`cart-del-${item.id}`}
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 p-2 rounded-xl transition-colors cursor-pointer"
                      title="De-incorporate Item"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>
                </div>
              ))}

              <div className="pt-2 flex justify-between">
                <button
                  id="cart-continue-shopping"
                  onClick={() => setCurrentPage("shop")}
                  className="text-xs text-brand-navy hover:text-brand-gold font-bold uppercase tracking-wider font-mono flex items-center gap-1 cursor-pointer"
                >
                  ← Continue Browsing
                </button>
              </div>
            </div>

            {/* R. SUMMARY ORDER TOTAL PANEL */}
            <div className="lg:col-span-4 space-y-6" id="cart-summary-column">
              
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-6">
                <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-brand-navy border-b border-slate-150 pb-3">
                  Summary Cost ledger
                </h4>

                {/* Costs list specifications */}
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Atelier Subtotal</span>
                    <span className="font-mono font-semibold text-slate-900">${subtotal}</span>
                  </div>

                  {appliedDiscountPercent > 0 && (
                    <div className="flex justify-between text-brand-success font-semibold">
                      <span className="flex items-center gap-1.5">
                        Exclusive Discount ({appliedDiscountName})
                        <button
                          id="cart-remove-disc-btn"
                          onClick={handlesRemoveCoupon}
                          className="text-slate-400 hover:text-red-500 text-[10px]"
                          title="Remove Coupon"
                        >
                          (remove)
                        </button>
                      </span>
                      <span className="font-mono">-${discountOffset.toFixed(0)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-slate-600">
                    <span>Tax Allocation (8% GST)</span>
                    <span className="font-mono font-semibold text-slate-900">${gstTax.toFixed(0)}</span>
                  </div>

                  <div className="flex justify-between text-slate-600">
                    <span>Insured Transportation</span>
                    {subtotal > 150 ? (
                      <span className="text-emerald-600 font-bold uppercase font-mono text-[10px]">Complimentary</span>
                    ) : (
                      <span className="font-mono font-semibold text-slate-900">${deliveryCost}</span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex justify-between text-sm font-bold text-brand-navy">
                    <span>Estimated Ledger Total</span>
                    <span className="text-base font-bold font-mono">${total.toFixed(0)}</span>
                  </div>
                </div>

                {/* Country Estimator */}
                <div className="pt-3 border-t border-slate-200/80 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">
                    Tax Zone Region
                  </span>
                  <select
                    id="cart-shipping-zone-select"
                    value={countryZone}
                    onChange={(e) => handleZoneChange(e.target.value)}
                    className="w-full text-xs p-2 bg-white border border-slate-200 rounded-lg focus:outline-none"
                  >
                    <option value="US">North America Zone (complimentary over $150)</option>
                    <option value="EU">European Union Zone (complimentary over $150)</option>
                    <option value="AS">Asia Pacific Zone (complimentary over $150)</option>
                  </select>
                </div>

                {/* Coupon applicator */}
                <form onSubmit={handleApplyCoupon} className="space-y-2 pt-3 border-t border-slate-200/80" id="cart-coupon-form">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block flex items-center gap-1">
                    <Ticket size={11} className="text-brand-gold" />
                    Apply Coupon Code
                  </span>
                  <div className="flex gap-2">
                    <input
                      id="cart-coupon-input"
                      type="text"
                      placeholder="e.g. WELCOME15 or LEGACY30"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 bg-white border border-slate-205 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-brand-gold focus:outline-none"
                    />
                    <button
                      id="cart-coupon-apply-btn"
                      type="submit"
                      className="bg-brand-navy hover:bg-slate-900 text-brand-gold border border-brand-gold/15 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[10px] text-brand-error font-semibold font-mono" id="coupon-error">{couponError}</p>}
                  {couponSuccess && <p className="text-[10px] text-brand-success font-semibold font-mono" id="coupon-success">{couponSuccess}</p>}
                </form>

                {/* Final step action */}
                <button
                  id="cart-checkout-proceed-btn"
                  onClick={() => setCurrentPage("checkout")}
                  className="w-full bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-transform cursor-pointer shadow-md"
                >
                  <span>Lock Secure Checkout</span>
                  <ArrowRight size={14} />
                </button>

                <div className="pt-2 border-t border-slate-150 flex items-center justify-center space-x-2 text-[10px] text-slate-400 font-mono font-medium">
                  <ShieldCheck size={12} className="text-emerald-600" />
                  <span>256bit SECURE SSL GUARANTEED</span>
                </div>

              </div>

            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-50 rounded-3xl border border-dashed border-slate-200" id="cart-empty-view">
            <ShoppingBag size={48} className="text-slate-300 mx-auto mb-4" />
            <h4 className="font-heading font-semibold text-slate-800 text-base">Your shopping bag is unoccupied</h4>
            <p className="text-slate-500 text-xs mt-1">Embark on exploration across our curated departments to add pristine listings.</p>
            <button
              id="empty-go-shopping-btn"
              onClick={() => setCurrentPage("shop")}
              className="mt-6 bg-brand-navy text-brand-gold border border-brand-gold/20 hover:bg-slate-900 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest cursor-pointer"
            >
              Start Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
