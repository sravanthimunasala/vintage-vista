/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User, ShoppingCart, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "../types";
import { mockProducts } from "../data/products";

interface ChatBotProps {
  onAddToCart: (product: Product, color: string, size: string) => void;
  currentCartCount: number;
}

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  actionProduct?: Product;
}

export default function ChatBot({ onAddToCart, currentCartCount }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: "Welcome to Vintage Vista! I am your curated luxury lifestyle digital concierge. How may I assist you today? You can ask me to find products, inquire about shipping, or even add premium items directly to your shopping cart.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [messages]);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate concierge intelligence
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "";
      let actionProduct: Product | undefined;

      const lowerText = text.toLowerCase();

      if (lowerText.includes("hello") || lowerText.includes("hey") || lowerText.includes("hi")) {
        replyText = "Hello! It is an absolute pleasure to connect. I'm your Vintage Revival fashion concierge, standing by to help you curate looks from the 70s, 80s, 90s, or Y2K eras.";
      } else if (lowerText.includes("denim") || lowerText.includes("trucker") || lowerText.includes("jacket")) {
        actionProduct = mockProducts.find(p => p.id === "denim-1");
        replyText = "Ah, the 70s Sherpa-Lined Denim Trucker is an absolute legacy staple—made of heavy 14oz broken-twill rigid indigo cotton. Built to shape to your body over time. Would you like me to look up your size?";
      } else if (lowerText.includes("tee") || lowerText.includes("shirt") || lowerText.includes("graphic")) {
        actionProduct = mockProducts.find(p => p.id === "tee-1");
        replyText = "Our 70s Sunburst Tee is beautifully single-stitched with organic sunburst prints that age beautifully. We also feature synthwave and Seattle grunge designs. What era resonates with your style?";
      } else if (lowerText.includes("hoodie") || lowerText.includes("slouch") || lowerText.includes("fleece")) {
        actionProduct = mockProducts.find(p => p.id === "hood-1");
        replyText = "The 90s Heavyweight Slouchy Hoodie is built with 450GSM loops-back French terry to give a clean drop-shoulder slouch. True 1990s relaxed structural geometry.";
      } else if (lowerText.includes("sunglasses") || lowerText.includes("glasses") || lowerText.includes("shade") || lowerText.includes("eyewear")) {
        actionProduct = mockProducts.find(p => p.id === "sung-1");
        replyText = "Our 70s Horizon Amber Aviators are gold-electroplated with teardrop amber lenses that wrap your world in a warm, nostalgic Sunset Strip glow.";
      } else if (lowerText.includes("leather") || lowerText.includes("belt") || lowerText.includes("saddle") || lowerText.includes("bag")) {
        actionProduct = mockProducts.find(p => p.id === "leather-2");
        replyText = "Our Tuscany veg-tanned 90s Saddle bag features solid copper rivets and thick bridle steerhide. An authentic heirloom built to survive a lifetime.";
      } else if (lowerText.includes("shipping") || lowerText.includes("deliver") || lowerText.includes("days")) {
        replyText = "We offer complimentary insurable shipping worldwide on orders above $150. Delivery generally reaches North America and Western Europe in 2–4 business days with full real-time package updates.";
      } else if (lowerText.includes("discount") || lowerText.includes("coupon") || lowerText.includes("sale") || lowerText.includes("offer")) {
        replyText = "Certainly! You can use our active promotional campaign code 'VINTAGE30' at checkout for up to 30% off our curated fashion catalogue items today.";
      } else {
        replyText = "Thank you for sharing your query! We maintain 24/7 styling support. Ask about our vintage fits (e.g. 'denim jacket', 'graphic tees', 'oversized hoodie', 'sunglasses') or type 'discount'!";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: "bot",
          text: replyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionProduct
        }
      ]);
    }, 1200);
  };

  const handleQuickQuestion = (text: string) => {
    handleSendMessage(text);
  };

  const handleInstantAdd = (product: Product) => {
    const defaultColor = product.colors[0] || "Default";
    const defaultSize = product.sizes ? product.sizes[1] || product.sizes[0] : "One Size";
    onAddToCart(product, defaultColor, defaultSize);
    
    // Add custom message confirmation from bot
    setMessages((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        sender: "bot",
        text: `Splendid! I have successfully placed the ${product.name} (${defaultColor}) into your shopping bag. You now have ${currentCartCount + 1} item(s) ready.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="chatbot-container">
      {/* Trigger Button */}
      <motion.button
        id="chatbot-trigger"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 bg-brand-navy border border-brand-gold/40 text-brand-gold rounded-full shadow-2xl hover:bg-slate-900 cursor-pointer"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {currentCartCount > 0 && !isOpen && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-accent text-[10px] font-bold text-white">
            {currentCartCount}
          </span>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-window"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 h-[500px] bg-white border border-slate-200/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-brand-navy p-4 border-b border-brand-gold/20 flex items-center justify-between" id="chat-header">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center bg-slate-900 text-brand-gold">
                  <Bot size={20} className="animate-pulse" />
                </div>
                <div>
                  <h4 className="font-heading font-medium text-white text-sm tracking-wide">VISTA CONCIERGE</h4>
                  <div className="flex items-center space-x-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-success animate-ping"></span>
                    <span className="text-[11px] text-gray-400">Atelier Advisor Online</span>
                  </div>
                </div>
              </div>
              <button 
                id="close-chat-btn"
                onClick={() => setIsOpen(false)} 
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Close Chat"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" id="chat-messages-scroll">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex items-start max-w-[85%] space-x-2 ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${msg.sender === "user" ? "bg-slate-300 text-brand-navy" : "bg-brand-navy text-brand-gold border border-brand-gold/20"}`}>
                      {msg.sender === "user" ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div>
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                          msg.sender === "user"
                            ? "bg-brand-navy text-white rounded-tr-none"
                            : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                        }`}
                      >
                        {msg.text}

                        {/* Interactive Product Attachment */}
                        {msg.actionProduct && (
                          <div className="mt-3 p-2 bg-slate-50 border border-slate-200/60 rounded-xl flex items-center space-x-3">
                            <img
                              src={msg.actionProduct.image}
                              alt={msg.actionProduct.name}
                              className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-semibold text-slate-900 truncate text-[11px]">{msg.actionProduct.name}</h5>
                              <p className="text-brand-gold font-bold text-[11px]">${msg.actionProduct.price}</p>
                            </div>
                            <button
                              id={`instadd-${msg.actionProduct.id}`}
                              onClick={() => handleInstantAdd(msg.actionProduct!)}
                              className="bg-brand-navy hover:bg-slate-900 border border-brand-gold/30 text-brand-gold p-1.5 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
                              title="Add to Shopping Bag"
                            >
                              <ShoppingCart size={14} />
                            </button>
                          </div>
                        )}
                      </div>
                      <span className="text-[9px] text-gray-400 mt-1 block px-1 text-right">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start items-center space-x-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center bg-brand-navy text-brand-gold text-xs border border-brand-gold/20">
                    <Bot size={14} />
                  </div>
                  <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                    <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-none" id="chat-suggestions">
              <button
                id="qs-headphones"
                onClick={() => handleQuickQuestion("Show vintage denim")}
                className="text-[10px] whitespace-nowrap bg-slate-100 hover:bg-slate-200/80 text-brand-navy px-2.5 py-1.5 rounded-full border border-slate-200 flex-shrink-0 transition-colors cursor-pointer"
              >
                Denim Jackets 🧥
              </button>
              <button
                id="qs-tweed"
                onClick={() => handleQuickQuestion("Show oversized hoodies")}
                className="text-[10px] whitespace-nowrap bg-slate-100 hover:bg-slate-200/80 text-brand-navy px-2.5 py-1.5 rounded-full border border-slate-200 flex-shrink-0 transition-colors cursor-pointer"
              >
                Oversized Hoodies 🐑
              </button>
              <button
                id="qs-shipping"
                onClick={() => handleQuickQuestion("What are shipping timings?")}
                className="text-[10px] whitespace-nowrap bg-slate-100 hover:bg-slate-200/80 text-brand-navy px-2.5 py-1.5 rounded-full border border-slate-200 flex-shrink-0 transition-colors cursor-pointer"
              >
                Worldwide Shipping ✈️
              </button>
            </div>

            {/* Input Bar */}
            <form
              id="chatbot-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-3 border-t border-slate-200 flex items-center bg-white space-x-2"
            >
              <input
                id="chatbot-msg-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Message your curator..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-brand-gold transition-colors"
              />
              <button
                id="chatbot-send-btn"
                type="submit"
                disabled={!inputValue.trim()}
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                  inputValue.trim()
                    ? "bg-brand-navy text-brand-gold border border-brand-gold/30 hover:bg-slate-900"
                    : "bg-slate-100 text-slate-300"
                }`}
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
