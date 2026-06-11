/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { User, CreditCard, Truck, Check, ChevronRight, HelpCircle, ShieldCheck, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, Product, Order, Address } from "../types";

interface CheckoutProps {
  cart: CartItem[];
  onClearCart: () => void;
  setCurrentPage: (page: string) => void;
  appliedDiscountPercent: number;
  onAddOrder: (order: Order) => void;
  defaultAddresses: Address[];
}

export default function Checkout({
  cart,
  onClearCart,
  setCurrentPage,
  appliedDiscountPercent,
  onAddOrder,
  defaultAddresses
}: CheckoutProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [loading, setLoading] = useState(false);
  const [orderTrackingId, setOrderTrackingId] = useState("");

  // Step 1: Address Info Form
  const [address, setAddress] = useState<Address>(
    defaultAddresses[0] || {
      fullName: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      phone: ""
    }
  );

  // Step 2: Delivery Speed Option
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express" | "nextday">("standard");

  // Step 3: Payment Gateway forms
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paymentOption, setPaymentOption] = useState<"card" | "paypal" | "upi" | "cod">("card");

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountOffset = subtotal * (appliedDiscountPercent / 100);
  const tax = subtotal * 0.08;

  const getDeliveryPrice = () => {
    if (deliveryMethod === "standard") return 0;
    if (deliveryMethod === "express") return 25;
    return 50; // nextday
  };

  const deliveryPrice = getDeliveryPrice();
  const grandTotal = subtotal - discountOffset + tax + deliveryPrice;

  const handleNextStep = () => {
    if (step < 4) setStep((s) => (s + 1) as any);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep((s) => (s - 1) as any);
  };

  const handleAddressSelect = (addr: Address) => {
    setAddress(addr);
  };

  const executeOrderPurchase = () => {
    setLoading(true);
    // Simulate real-world credit processor gateways
    setTimeout(() => {
      setLoading(false);
      const newTrackingId = `VV-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderTrackingId(newTrackingId);

      // Construct receipt Order Object for database
      const finalOrder: Order = {
        id: newTrackingId,
        items: cart.map((item) => ({
          productName: item.product.name,
          image: item.product.image,
          quantity: item.quantity,
          price: item.product.price,
          color: item.selectedColor,
          size: item.selectedSize
        })),
        subtotal,
        discount: discountOffset,
        shipping: deliveryPrice,
        total: grandTotal,
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
        status: "Processing",
        shippingAddress: address,
        paymentMethod: paymentOption === "card" ? "Credit Card (MC)" : paymentOption.toUpperCase(),
        tracking: [
          { checkpoint: "Custom Receipt Generated", date: "Just Now", status: "Done" },
          { checkpoint: "Atelier Packing Inspection", date: "Scheduled Today", status: "Pending" },
          { checkpoint: "Dispatched From Workshop Hub", date: "Awaiting preparation", status: "Pending" }
        ]
      };

      onAddOrder(finalOrder);
      setStep(4);
      onClearCart();
    }, 2500);
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 font-sans py-12" id="checkout-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Step Indicator Header Navigation */}
        <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex flex-wrap gap-4 items-center justify-between text-xs font-mono select-none" id="checkout-navbar">
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold font-heading text-[10px] ${step === 1 ? "bg-brand-navy text-brand-gold" : "bg-slate-205 text-slate-500"}`}>1</span>
            <span className={step === 1 ? "font-bold text-brand-navy" : "text-slate-400"}>SHIPPING</span>
          </div>
          <ChevronRight size={14} className="text-slate-350 hidden sm:block" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold font-heading text-[10px] ${step === 2 ? "bg-brand-navy text-brand-gold" : "bg-slate-205 text-slate-500"}`}>2</span>
            <span className={step === 2 ? "font-bold text-brand-navy" : "text-slate-400"}>DELIVERY TIMELINE</span>
          </div>
          <ChevronRight size={14} className="text-slate-350 hidden sm:block" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold font-heading text-[10px] ${step === 3 ? "bg-brand-navy text-brand-gold" : "bg-slate-202 text-slate-400"}`}>3</span>
            <span className={step === 3 ? "font-bold text-brand-navy" : "text-slate-400"}>BESOKE PAYMENTS</span>
          </div>
          <ChevronRight size={14} className="text-slate-350 hidden sm:block" />
          <div className="flex items-center space-x-2">
            <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold font-heading text-[10px] ${step === 4 ? "bg-emerald-100 text-emerald-600" : "bg-slate-150 text-slate-300"}`}>✓</span>
            <span className={step === 4 ? "font-bold text-emerald-600" : "text-slate-300"}>CONFIRMATION</span>
          </div>
        </div>

        {/* Loading overlay panel */}
        <AnimatePresence>
          {loading && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4" id="checkout-loading-screen">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white p-8 rounded-2xl max-w-sm w-full text-center space-y-4 border border-brand-gold/20"
              >
                <Loader2 size={36} className="text-brand-gold animate-spin mx-auto" />
                <h4 className="font-heading font-semibold text-brand-navy text-sm">Contacting Ledger Gateway</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Encrypting authorization pathways and booking luxury courier slots. Do not refresh or de-initialize connection...
                </p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {step !== 4 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* L. FORMS COLUM */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* --- STEP 1: SHIPPING ADDRESS --- */}
              {step === 1 && (
                <div className="space-y-6 animate-fadeIn" id="step1-shipping-address">
                  <div className="space-y-1">
                    <h3 className="font-heading font-medium text-lg text-brand-navy">Where shall we courier your luxury selection?</h3>
                    <p className="text-slate-500 text-xs">Acknowledge that we ship in specialized fully-insulated batch boxing.</p>
                  </div>

                  {/* Predefined saved addresses toggle */}
                  {defaultAddresses.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">
                        Saved Coordinates
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {defaultAddresses.map((addr, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleAddressSelect(addr)}
                            className={`border rounded-xl p-4 cursor-pointer transition-all ${
                              address.fullName === addr.fullName ? "border-brand-gold bg-slate-50" : "border-slate-200"
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs text-brand-navy mb-2">
                              <span className="font-semibold">{addr.fullName}</span>
                              {address.fullName === addr.fullName && <Check size={14} className="text-brand-gold" />}
                            </div>
                            <p className="text-slate-500 text-[11px] leading-relaxed">{addr.street}</p>
                            <p className="text-slate-550 text-[11px]">{addr.city}, {addr.state} {addr.zip}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Address input forms */}
                  <form className="space-y-4 text-xs" id="shipping-address-form" onSubmit={(e) => { e.preventDefault(); handleNextStep(); }}>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="ship-name">Receiver Full Name</label>
                      <input
                        id="ship-name"
                        type="text"
                        required
                        value={address.fullName}
                        onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="ship-street">Street Line coordinates</label>
                      <input
                        id="ship-street"
                        type="text"
                        required
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-205 rounded-xl p-3 focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="ship-city">City</label>
                        <input
                          id="ship-city"
                          type="text"
                          required
                          value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="ship-state">State / Province</label>
                        <input
                          id="ship-state"
                          type="text"
                          required
                          value={address.state}
                          onChange={(e) => setAddress({ ...address, state: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="ship-zip">Zip Coordinates</label>
                        <input
                          id="ship-zip"
                          type="text"
                          required
                          value={address.zip}
                          onChange={(e) => setAddress({ ...address, zip: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="ship-phone">Contact Telephone</label>
                      <input
                        id="ship-phone"
                        type="tel"
                        required
                        value={address.phone}
                        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                      />
                    </div>

                    <button
                      id="address-form-submit"
                      type="submit"
                      className="bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold py-3 px-6 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer"
                    >
                      Lock Address & Proceed
                    </button>
                  </form>
                </div>
              )}

              {/* --- STEP 2: DELIVERY OPTIONS --- */}
              {step === 2 && (
                <div className="space-y-6" id="step2-delivery-speed">
                  <div className="space-y-1">
                    <h3 className="font-heading font-medium text-lg text-brand-navy">Choose Transport Velocity</h3>
                    <p className="text-slate-500 text-xs">All packages are protected fully by high-value liability coverage.</p>
                  </div>

                  <div className="flex flex-col space-y-4">
                    {[
                      {
                        id: "standard",
                        title: "Complimentary Grand Ground",
                        desc: "Dispatched from workshop, reaching destination in 3–5 business days. Safe and comprehensive.",
                        price: "Complimentary"
                      },
                      {
                        id: "express",
                        title: "Express Secured Sky Courier (+$25)",
                        desc: "Handled strictly via Priority Air Hubs. Reaches North America in 2 days, with full real-time telemetry tracking.",
                        price: "$25"
                      },
                      {
                        id: "nextday",
                        title: "Atelier Dedicated Next-Day Cargo (+$50)",
                        desc: "Immediate customized packaging within 2 hours of payment. Next-day dropoff supported.",
                        price: "$50"
                      }
                    ].map((opt) => (
                      <div
                        key={opt.id}
                        onClick={() => setDeliveryMethod(opt.id as any)}
                        className={`border rounded-2xl p-5 flex items-center justify-between gap-6 cursor-pointer transition-all ${
                          deliveryMethod === opt.id ? "border-brand-gold bg-slate-50 shadow" : "border-slate-200 hover:bg-slate-50"
                        }`}
                        id={`delivery-opt-${opt.id}`}
                      >
                        <div className="flex items-start space-x-3 text-xs">
                          <input
                            id={`del-radio-${opt.id}`}
                            type="radio"
                            checked={deliveryMethod === opt.id}
                            onChange={() => setDeliveryMethod(opt.id as any)}
                            className="mt-1 h-4 w-4 border-slate-350 text-brand-navy focus:ring-brand-gold"
                          />
                          <div>
                            <h4 className="font-semibold text-brand-navy">{opt.title}</h4>
                            <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">{opt.desc}</p>
                          </div>
                        </div>
                        <span className="font-bold text-xs text-brand-navy font-mono flex-shrink-0">{opt.price}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button
                      id="delivery-back-btn"
                      onClick={handlePrevStep}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      id="delivery-proceed-btn"
                      onClick={handleNextStep}
                      className="bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Proceed to payment
                    </button>
                  </div>
                </div>
              )}

              {/* --- STEP 3: BESOKE PAYMENT GATEWAY --- */}
              {step === 3 && (
                <div className="space-y-6 animate-fadeIn" id="step3-payment-gateways">
                  <div className="space-y-1">
                    <h3 className="font-heading font-medium text-lg text-brand-navy">Choose Encrypted Channel</h3>
                    <p className="text-slate-500 text-xs">We protect credit cards utilizing level-1 PCI standards.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="payment-options-grid">
                    {[
                      { id: "card", title: "Credit Card" },
                      { id: "paypal", title: "PayPal" },
                      { id: "upi", title: "UPI Network" },
                      { id: "cod", title: "Cash On Delivery" }
                    ].map((opt) => (
                      <button
                        id={`pay-tab-${opt.id}`}
                        key={opt.id}
                        type="button"
                        onClick={() => setPaymentOption(opt.id as any)}
                        className={`p-3.5 border rounded-xl text-xs font-semibold uppercase tracking-wider text-center cursor-pointer ${
                          paymentOption === opt.id ? "bg-brand-navy border-brand-gold text-brand-gold" : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"
                        }`}
                      >
                        {opt.title}
                      </button>
                    ))}
                  </div>

                  {paymentOption === "card" && (
                    <form className="space-y-4 max-w-md text-xs" id="card-payment-form" onSubmit={(e) => { e.preventDefault(); executeOrderPurchase(); }}>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="card-name">Cardholder Full Name</label>
                        <input
                          id="card-name"
                          type="text"
                          required
                          placeholder="ALEXANDER MERCER"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="card-num">Credit Card Number</label>
                        <input
                          id="card-num"
                          type="text"
                          required
                          placeholder="•••• •••• •••• 1920"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="card-exp">Expiry (MM/YY)</label>
                          <input
                            id="card-exp"
                            type="text"
                            required
                            placeholder="11/29"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block" htmlFor="card-cvv">CVV Code</label>
                          <input
                            id="card-cvv"
                            type="text"
                            required
                            placeholder="745"
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex gap-4">
                        <button
                          id="pay-back-btn"
                          type="button"
                          onClick={handlePrevStep}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-widest cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          id="creditcard-form-submit-btn"
                          type="submit"
                          className="bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold py-3 px-6 rounded-xl text-xs uppercase tracking-widest font-bold cursor-pointer flex items-center space-x-2"
                        >
                          <ShieldCheck size={14} />
                          <span>Finalize Bespoke Purchase (${grandTotal.toFixed(0)})</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {paymentOption !== "card" && (
                    <div className="space-y-4 max-w-sm" id="alternative-payment-flow">
                      <p className="text-slate-600 text-xs leading-relaxed">
                        Authorize connection via pre-authenticated gateway API for {paymentOption.toUpperCase()}. Complete parameters below.
                      </p>
                      
                      <button
                        id="ext-payment-trigger-btn"
                        onClick={executeOrderPurchase}
                        className="bg-brand-navy hover:bg-slate-900 border border-brand-gold/25 text-brand-gold py-3 px-6 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center space-x-2 cursor-pointer"
                      >
                        <ShieldCheck size={14} />
                        <span>Authorize secure purchase with {paymentOption.toUpperCase()}</span>
                      </button>
                      <button
                        id="alt-pay-back-btn"
                        type="button"
                        onClick={handlePrevStep}
                        className="block text-slate-550 underline text-xs cursor-pointer"
                      >
                        Go back
                      </button>
                    </div>
                  )}

                </div>
              )}

            </div>

            {/* R. BASKET LEDGER SIDEBAR PREVIEW */}
            <div className="lg:col-span-4" id="checkout-order-sidebar">
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-6 space-y-6">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block pb-2 border-b border-slate-200 font-bold">
                  Bespoke Selection Bag ({cart.length})
                </span>

                <div className="divide-y divide-slate-200 space-y-4 max-h-60 overflow-y-auto pr-2" id="checkout-items-list">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 pt-4 first:pt-0 text-[11px]" id={`check-item-${item.id}`}>
                      <img src={item.product.image} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{item.product.name}</p>
                        <p className="text-slate-400 font-mono text-[9px] uppercase">QTY: {item.quantity} | {item.selectedColor}</p>
                      </div>
                      <span className="font-bold text-slate-900 font-mono">${item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-250 pt-4 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>Summary Subtotal</span>
                    <span className="font-mono font-medium">${subtotal}</span>
                  </div>
                  {discountOffset > 0 && (
                    <div className="flex justify-between text-brand-success font-semibold">
                      <span>Refined Savings</span>
                      <span className="font-mono">-${discountOffset.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-500">
                    <span>Tax Allocation</span>
                    <span className="font-mono font-medium">${tax.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Courier Delivery</span>
                    <span>{deliveryPrice === 0 ? "Free" : `$${deliveryPrice}`}</span>
                  </div>
                  <div className="pt-3 border-t border-slate-200/80 flex justify-between text-sm font-bold text-brand-navy">
                    <span>Grand Ledger Total</span>
                    <span className="text-base font-bold font-mono">${grandTotal.toFixed(0)}</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        ) : (
          
          // --- STEP 4: SUCCESS RECEIPT CONGRATULATIONS ---
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-xl text-center space-y-6 max-w-xl mx-auto"
            id="checkout-success-congratulations"
          >
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto animate-bounce">
              <Check size={32} />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-brand-gold uppercase tracking-[0.25em] font-bold block">Transaction Secured</span>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy tracking-tight">Luxury Order Authenticated</h2>
              <p className="text-slate-500 text-xs max-w-md mx-auto leading-relaxed">
                Thank you for choosing Vintage Vista. We have issued order ID <span className="font-mono font-bold text-slate-900">{orderTrackingId}</span>. Full courier insurance coverage is now active.
              </p>
            </div>

            {/* Progress timeline preview */}
            <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 text-xs space-y-2 max-w-sm mx-auto text-left">
              <div className="flex justify-between font-mono text-[9px] text-slate-400 uppercase">
                <span>Receipt Status</span>
                <span>VV Line Tracking</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-800">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <span className="font-bold">Verified & Packaging In Progress</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Your credentials are filed with sravanthimunasala@gmail.com. We intend to dispatch within 2 hours.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                id="receipt-track-order-btn"
                onClick={() => {
                  setCurrentPage("dashboard");
                  setTimeout(() => {
                    window.dispatchEvent(new CustomEvent("dashSetTab", { detail: "orders" }));
                  }, 50);
                }}
                className="bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-widest cursor-pointer shadow"
              >
                Track Live Order
              </button>
              <button
                id="receipt-continue-shopping-btn"
                onClick={() => setCurrentPage("shop")}
                className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-widest cursor-pointer animate-pulse"
              >
                Return to Shop
              </button>
            </div>

          </motion.div>
        )}

      </div>
    </div>
  );
}
