/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PromoModal from "./components/PromoModal";
import ChatBot from "./components/ChatBot";

// Import 10 page views modules
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Dashboard from "./pages/Dashboard";
import Offers from "./pages/Offers";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";

import { Product, CartItem, Order, Address } from "./types";
import { mockProducts, initialUserProfile } from "./data/products";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [selectedProductId, setSelectedProductId] = useState<string>("denim-1");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(["denim-1", "sung-1"]);
  const [appliedDiscountPercent, setAppliedDiscountPercent] = useState<number>(0);
  const [appliedDiscountName, setAppliedDiscountName] = useState<string>("");

  // Pre-seed orders ledger to let the user dashboard feel alive instantly!
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "VV-2024-984201",
      items: [
        {
          productName: "70s Sherpa-Lined Denim Trucker Jacket",
          image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
          quantity: 1,
          price: 189,
          color: "Vintage Indigo",
          size: "L"
        }
      ],
      subtotal: 189,
      discount: 0,
      shipping: 0,
      total: 189,
      date: "November 18, 2024",
      status: "Delivered",
      shippingAddress: initialUserProfile.savedAddresses[0],
      paymentMethod: "AMEX (•••• 1920)",
      tracking: [
        { checkpoint: "Order Confirmed & Logged", date: "Nov 18, 2024", status: "Done" },
        { checkpoint: "Secured Sky Cargo Dispatched", date: "Nov 19, 2024", status: "Done" },
        { checkpoint: "Atelier Signature Delivered", date: "Nov 21, 2024", status: "Done" }
      ]
    }
  ]);

  // Handle auto scrolling to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Global event custom listeners (bridges headers, search suggestions, and details redirections)
  useEffect(() => {
    const handleSelectProductId = (e: Event) => {
      const id = (e as CustomEvent).detail;
      setSelectedProductId(id);
      setCurrentPage("product-details");
    };

    window.addEventListener("selectProductDetailsId", handleSelectProductId);
    return () => window.removeEventListener("selectProductDetailsId", handleSelectProductId);
  }, []);

  // Shopping Bag hooks
  const handleAddToCart = (product: Product, color: string, size: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedColor === color && item.selectedSize === size
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { id: Math.random().toString(), product, quantity: qty, selectedColor: color, selectedSize: size }];
    });

    // Provide immediate non-blocking luxury sensory validation
    const overlay = document.createElement("div");
    overlay.className = "fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-brand-navy border border-brand-gold/30 text-brand-gold text-xs font-mono font-bold px-6 py-3 rounded-xl shadow-2xl animate-bounce flex items-center gap-2";
    overlay.innerHTML = `<span>✦ Incorporating ${product.name} Into Bag</span>`;
    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), 2500);
  };

  const handleUpdateCartQty = (id: string, qty: number) => {
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist reservation hooks
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // Apply discount percent updates
  const handleApplyDiscount = (percent: number, codeName: string) => {
    setAppliedDiscountPercent(percent);
    setAppliedDiscountName(codeName);
  };

  // Add newly authorized checkout purchase order to active ledger
  const handleAddOrder = (order: Order) => {
    setOrders([order, ...orders]);
  };

  // Router dispatcher
  const renderActivePage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home
            setCurrentPage={setCurrentPage}
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage("product-details");
            }}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        );
      case "shop":
        return (
          <Shop
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage("product-details");
            }}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        );
      case "product-details":
        return (
          <ProductDetails
            productId={selectedProductId}
            onAddToCart={handleAddToCart}
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage("product-details");
            }}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            setCurrentPage={setCurrentPage}
          />
        );
      case "cart":
        return (
          <Cart
            cart={cart}
            onUpdateCartQty={handleUpdateCartQty}
            onRemoveFromCart={handleRemoveFromCart}
            setCurrentPage={setCurrentPage}
            onApplyDiscount={handleApplyDiscount}
            appliedDiscountName={appliedDiscountName}
            appliedDiscountPercent={appliedDiscountPercent}
          />
        );
      case "checkout":
        return (
          <Checkout
            cart={cart}
            onClearCart={handleClearCart}
            setCurrentPage={setCurrentPage}
            appliedDiscountPercent={appliedDiscountPercent}
            onAddOrder={handleAddOrder}
            defaultAddresses={initialUserProfile.savedAddresses}
          />
        );
      case "dashboard":
        return (
          <Dashboard
            userProfile={initialUserProfile}
            orders={orders}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage("product-details");
            }}
            setCurrentPage={setCurrentPage}
          />
        );
      case "offers":
        return <Offers setCurrentPage={setCurrentPage} onApplyDiscount={handleApplyDiscount} />;
      case "about":
        return <About setCurrentPage={setCurrentPage} />;
      case "contact":
        return <Contact setCurrentPage={setCurrentPage} />;
      case "faq":
        return <FAQ setCurrentPage={setCurrentPage} />;
      default:
        return (
          <Home
            setCurrentPage={setCurrentPage}
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setCurrentPage("product-details");
            }}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
          />
        );
    }
  };

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between" id="vintage-vista-root-app">
      {/* Dynamic Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cart={cart}
        wishlist={wishlist}
        onSelectProduct={(id) => {
          setSelectedProductId(id);
          setCurrentPage("product-details");
        }}
        onOpenCartDrawer={() => setCurrentPage("cart")}
      />

      {/* Main Content Router */}
      <div className="flex-grow pt-16">
        {renderActivePage()}
      </div>

      {/* Custom Smart AI Bot Concierge */}
      <ChatBot onAddToCart={handleAddToCart} currentCartCount={cart.length} />

      {/* Promotional Exit-Intent Newsletter Mail modal */}
      <PromoModal />

      {/* Corporate Responsive Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
