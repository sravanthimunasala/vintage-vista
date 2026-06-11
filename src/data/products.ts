/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, FAQItem, PromoOffer, UserProfile } from "../types";

const coreProducts: Product[] = [
  // --- DENIM JACKETS ---
  {
    id: "denim-1",
    name: "70s Sherpa-Lined Denim Trucker Jacket",
    brand: "Retro Revival",
    category: "Denim Jackets",
    price: 189,
    originalPrice: 220,
    discount: 14,
    rating: 4.8,
    ratingCount: 89,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Throw it back to 1974. A core workwear staple, this trucker features heavy-duty 14oz broken-twill rigid denim. Lined with ultra-warm high-pile fleece and finished with custom antique brass shank buttons, it naturally shapes to your silhouette over time.",
    features: [
      "Heavyweight 14oz rigid broken-twill denim structure",
      "Thick, high-insulating sherpa fleece body lining",
      "Classic dual button-flap chest pockets and side welt slots",
      "Authentic hand-painted antique brass shank buttons",
      "Double-needle contrast amber stitching throughout"
    ],
    specifications: {
      "Era Inspiration": "1970s Pacific Northwest Workwear",
      "Outer Material": "100% Organic Indigo-Cotton Denim",
      "Inner Lining": "75% Repreve Recycled Sherpa Polyester",
      "Fit": "Standard structured boxy fit",
      "Care Instructions": "Wash inside out, cold water, line dry"
    },
    colors: ["#2b4c7e", "#445566"], // Vintage Indigo, Washed Charcoal
    sizes: ["S", "M", "L", "XL"],
    stock: 14,
    isTrending: true,
    tag: "70s Best Seller",
    reviews: [
      {
        id: "r-1",
        author: "Julian Vance",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "The rigidity of the denim is exactly like my father's old jackets. Extremely cozy sherpa and fits like a custom block. Highly recommended!",
        date: "May 24, 2026",
        verified: true
      },
      {
        id: "r-2",
        author: "Camille Laurent",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        rating: 4.5,
        text: "Beautiful wash! A little stiff at first but after a week of wearing it, it coordinates perfectly to my shoulders. Truly high quality.",
        date: "June 02, 2026",
        verified: true
      }
    ]
  },
  {
    id: "denim-2",
    name: "80s Acid Wash Oversized Denim Jacket",
    brand: "Neon Replay",
    category: "Denim Jackets",
    price: 165,
    originalPrice: 165,
    discount: 0,
    rating: 4.6,
    ratingCount: 42,
    image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=600&q=80"
    ],
    description: "The ultimate 80s city statement. Engineered with a heavy marble stone wash, dropped shoulders, and relaxed retro batwing sleeve contours. Features adjustable waist-tabs to customize your silhouette.",
    features: [
      "Heavy marble-wash denim with high visual contrast",
      "Slouchy batwing sleeves with generous armhole relief",
      "Adjustable rear snap-tabs for customized waist cinching",
      "Two deep internal cargo-pockets for modern phone storage",
      "Contrast grey metal rivets with stamped signature detailing"
    ],
    specifications: {
      "Era Inspiration": "1980s East Coast Streetwear",
      "Material": "100% Ring-spun heavyweight cotton denim",
      "Wash Grade": "Level-4 Industrial Stone Acid Wash",
      "Fit": "Relaxed oversized drape",
      "Weight": "1.2kg heavy-duty outerwear"
    },
    colors: ["#7fa8d5", "#b4c3d2"], // Acid Bleach Blue, Frozen Ice Blue
    sizes: ["S", "M", "L", "XL"],
    stock: 6,
    isBestSeller: true,
    tag: "80s Iconic",
    reviews: []
  },
  {
    id: "denim-3",
    name: "90s Distressed Grunge Denim Jacket",
    brand: "Nirvana Thread",
    category: "Denim Jackets",
    price: 145,
    originalPrice: 195,
    discount: 25,
    rating: 4.7,
    ratingCount: 112,
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Captured directly from the Pacific Northwest grunge explosion. This slouchy jacket features custom hand-sanded local highlights, soft frayed seam edges, and a thick cotton weave that feels like an old, reliable friend.",
    features: [
      "Genuine hand-distressed abrasion highlights on collars and cuffs",
      "Aged vintage indigo wash mimicking decades of natural fading",
      "Frayed cut hems with security locking stitches to prevent complete unravelling",
      "Breathable, broken-in soft denim requiring zero break-in period",
      "Dual interior side-welt pocket layers"
    ],
    specifications: {
      "Era Inspiration": "90s Seattle Music Scene",
      "Composition": "100% Reclaimed Organic Soft Cotton",
      "Abrasion Method": "Sanded manual stone pumice detailing",
      "Fit": "Slouchy mid-length casual drape",
      "Buttons": "Aged gunmetal customized snap fasts"
    },
    colors: ["#3d5675", "#2a3745"], // Medium Indigo, Shadow Faded Black
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
    isTrending: true,
    flashDealEndTime: new Date(Date.now() + 864 * 100000).toISOString(),
    tag: "Archival Grunge",
    reviews: [
      {
        id: "r-3",
        author: "Marcus Aurel",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "Unbelievable look. Looks exactly like the jackets with miles of character from the 90s. Soft, comfortable, and layers beautifully with graphic tees.",
        date: "April 18, 2026",
        verified: true
      }
    ]
  },

  // --- RETRO TEES ---
  {
    id: "tee-1",
    name: "70s Sunburst Retro Graphic Tee",
    brand: "Pacific Gold",
    category: "Retro Tees",
    price: 48,
    originalPrice: 48,
    discount: 0,
    rating: 4.9,
    ratingCount: 147,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80"
    ],
    description: "A super-soft single-stitch classic crewneck paying homage to the golden era of Northern California surf clubs. Screen-printed with organic water-based inks that crackle ever so slightly with wear, creating a genuine heirloom aesthetic.",
    features: [
      "Authentic 70s single-stitch tailoring finishes on sleeves and hems",
      "Eco-certified water-based sunburst chest print graphics",
      "Slightly fitted retro neckline with thick 1.2-inch ribbing",
      "Custom enzyme-washed fabric for an incredibly soft hand-feel",
      "Seamless side construction mimicking authentic mid-century looms"
    ],
    specifications: {
      "Era Inspiration": "1970s California Surf Culture",
      "Fabric Weight": "190GSM midweight breathable weave",
      "Material": "100% Fine Combed ringspun cotton",
      "Stitch Pattern": "Vintage Single Needle Finish",
      "Print Type": "Breathable high-definition water-base print"
    },
    colors: ["#f5d061", "#f0ece1"], // Mustard Yellow, Vintage Off-White
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
    isTrending: true,
    tag: "Retro Favorite",
    reviews: [
      {
        id: "r-4",
        author: "Elena Petrova",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "The softest t-shirt I own now. The mustard yellow looks so retro beneath my denim trucker. Sizing is true and collar holds up perfectly in the wash.",
        date: "May 29, 2026",
        verified: true
      }
    ]
  },
  {
    id: "tee-2",
    name: "80s Outrun Synthwave Sunset Tee",
    brand: "Neon Replay",
    category: "Retro Tees",
    price: 42,
    originalPrice: 55,
    discount: 23,
    rating: 4.7,
    ratingCount: 65,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Inspired by the high-octane neon nightscapes of retrosynth records and arcade lobby design. Crafted with a wider boxy vintage cut and woven with breathable carded yarn for maximum street comfort.",
    features: [
      "High-contrast fluorescent magenta and violet vinyl-blend graphics",
      "Classic wider 80s boxy shoulders and shorter body length crop",
      "Preshrunk heavy cotton knit with double-needle reinforcement",
      "Breathable porous mesh printing on graphics to prevent sweating",
      "Ribbed retro athletic athletic crew neck collar"
    ],
    specifications: {
      "Era Inspiration": "1980s Retro-Futurism & Synths",
      "Fabric Weight": "210GSM heavy carded cotton",
      "Fit": "Boxy comfort cut",
      "Warrant": "No-crack graphic durability guarantee",
      "Tag": "Custom woven retro neck label"
    },
    colors: ["#111827", "#312e81"], // Midnight Obsidian, Neon Violet
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
    isBestSeller: false,
    tag: "Vaporwave Vibe",
    reviews: []
  },
  {
    id: "tee-3",
    name: "90s Iconic Seattle Grunge Band Tee",
    brand: "Nirvana Thread",
    category: "Retro Tees",
    price: 49,
    originalPrice: 49,
    discount: 0,
    rating: 4.8,
    ratingCount: 104,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Made in memory of Seattle's alternative rock revolution. Features a beautiful, natural faded mineral wash, distressed typography printing, and an authentic heavy retro feel that only gets better with wear.",
    features: [
      "Aged charcoal mineral wash with intentional vintage spot distressing",
      "Crackle-textured graphic ink mimicking standard archival gig merchandise",
      "Heavyweight dry-hand feel combed cotton construction",
      "Extended sleeve length and loose shoulder cuts typical of 90s fits",
      "Custom distress-edge ribbed crew neck"
    ],
    specifications: {
      "Era Inspiration": "1990s Pacific NW Alternative Rock",
      "Fabric Weight": "230GSM premium heavy cotton",
      "Wash Process": "Eco-friendly stone carbon wash",
      "Material": "100% Combed ringspun cotton yarn",
      "Drape": "Authentic relaxed slouch drape"
    },
    colors: ["#1e293b", "#475569"], // Faded Soft Black, Heavy Charcoal
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
    isTrending: true,
    tag: "90s Classic",
    reviews: []
  },
  {
    id: "tee-4",
    name: "Y2K Cyber-Glow Tech Graphic Tee",
    brand: "Binary Core",
    category: "Retro Tees",
    price: 52,
    originalPrice: 65,
    discount: 20,
    rating: 4.5,
    ratingCount: 38,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Our signature Y2K rave classic. Infused with cybernetic green liquid chrome graphics and fabricated on dual-brushed supreme cotton blocks to capture the futuristic optimism of the late '90s and millennium turn.",
    features: [
      "Liquid-metal silver and matrix-green glow graphic print",
      "Slightly slimmer tailored athletic torso alignment",
      "Ultra-soft dual-brushed jersey cotton composition",
      "Luminescent safety print elements that react under UV lights",
      "Comfort-enforced flatlock flat shoulder seams"
    ],
    specifications: {
      "Era Inspiration": "Y2K Millennium Turn (Late 90s-2000s)",
      "Material": "100% Pure Brushed American Cotton",
      "Fabric Weight": "180GSM lightweight breathable jersey",
      "Glow Duration": "Permanent high-luminosity reflective print",
      "Stitch Tech": "Low-profile active flatlock patterns"
    },
    colors: ["#020617", "#0f172a"], // Matrix Midnight, Deep Cyber Blue
    sizes: ["S", "M", "L", "XL"],
    stock: 12,
    isTrending: false,
    tag: "Millennium Glow",
    reviews: []
  },

  // --- OVERSIZED HOODIES ---
  {
    id: "hood-1",
    name: "90s Heavyweight Slouchy Oversized Hoodie",
    brand: "Seattle Slouch",
    category: "Oversized Hoodies",
    price: 110,
    originalPrice: 140,
    discount: 21,
    rating: 4.9,
    ratingCount: 231,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80"
    ],
    description: "The ultimate cozy shield against reality. Knitted from heavy, luxury 450GSM loopback French terry cotton. Formulated with massive drop shoulders and completely free of drawstring hardware to deliver that relaxed grunge posture.",
    features: [
      "Heavyweight 450GSM premium French Terry structure",
      "Double-layered slouchy hood without drawstrings for clean looks",
      "Extra wide cuffs and bottom hem utilizing performance-rib blends",
      "Authentic large front kangaroo pocket with hidden earbud portal",
      "Wide relaxed dropped shoulders with high underarm relief"
    ],
    specifications: {
      "Era Inspiration": "1990s Slouchy Casual-wear",
      "Composition": "100% Long-staple loops back cotton",
      "Knit Density": "450 Grams per Square Meter (Heavyweight)",
      "Silhouette": "Oversized slouchy box layout",
      "Pockets": "Triple-stitched secure kangaroo pouch"
    },
    colors: ["#475569", "#0f172a", "#f1f5f9"], // Slate Grey, Night Navy, Sand Cream
    sizes: ["S", "M", "L", "XL"],
    stock: 22,
    isBestSeller: true,
    tag: "Ultimate Slouch",
    reviews: [
      {
        id: "r-5",
        author: "Arthur Pendelton",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "The thickness of this hoodie is amazing. It has an incredible heavy drape that looks very aesthetic and keeps its boxy shape. Buying a second color today.",
        date: "January 14, 2026",
        verified: true
      }
    ]
  },
  {
    id: "hood-2",
    name: "Y2K Velvet Star-Appliqué Zip Hoodie",
    brand: "Binary Core",
    category: "Oversized Hoodies",
    price: 125,
    originalPrice: 125,
    discount: 0,
    rating: 4.6,
    ratingCount: 77,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Step straight into the popped bubblegum music days of 2001. Crafted from ultra-plush velvet velour with vintage circle-clasp double front zippers and contrast stitched star patterns winding down the sleeves.",
    features: [
      "Silky-soft cotton velour velvet construction",
      "Embroidered star shape designs in metallic contrast silver sewing",
      "Fully customized dual ring circular metal zip-pullers",
      "Slim-waist retro banding with comfortable stretch panels",
      "Generously sized hood with thick satin cincher ties"
    ],
    specifications: {
      "Era Inspiration": "Early 2000s Velour Tracksuit Craze",
      "Texture": "Premium 85% Velvet Cotton, 15% Stretch Spandex",
      "Zipper Type": "Rustproof nickel double slider",
      "Embellishments": "Satin sleeve bands with high luster",
      "Fit": "True oversized hip length"
    },
    colors: ["#db2777", "#4338ca"], // Hot Fuchsia Pink, Royal Cobalt Blue
    sizes: ["S", "M", "L", "XL"],
    stock: 8,
    isTrending: true,
    tag: "Y2K Pop Star",
    reviews: []
  },

  // --- VINTAGE SUNGLASSES ---
  {
    id: "sung-1",
    name: "70s Horizon Amber Aviator Sunglasses",
    brand: "Pacific Gold",
    category: "Vintage Sunglasses",
    price: 120,
    originalPrice: 150,
    discount: 20,
    rating: 4.9,
    ratingCount: 162,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Classic retro teardrop aviators encased in high-density gold-alloy framework. Feature amber custom acetate filter lenses that block aggressive blue light, casting a beautiful warm nostalgic glow over any environment.",
    features: [
      "Lightweight, triple-hardened gold electroplated frames",
      "Premium shatterproof amber-tint organic acetate lenses",
      "Integrated comfortable medical-grade silicone nose pads",
      "Authentic signature arrow carvings on the temples",
      "Comes with customized full-grain leather envelope case"
    ],
    specifications: {
      "Era Inspiration": "1970s Sunset Strip Aviators",
      "UV Protection": "100% UVA/UVB blockage (UV400 Criteria)",
      "Frame Material": "Gold-plated lightweight copper-nickel alloy",
      "Width Dimensions": "142mm total frame width",
      "Lens Colors": "Nostalgic High-contrast Warm Amber"
    },
    colors: ["#d4af37", "#1e293b"], // Gold Amber, Matte Gunmetal
    stock: 12,
    isTrending: true,
    tag: "70s Horizon",
    reviews: [
      {
        id: "r-6",
        author: "Sarah Sterling",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        text: "Putting these on instantly turns your day into a beautifully warm film look. The weight is amazing and the leather envelope case is very luxury.",
        date: "March 11, 2026",
        verified: true
      }
    ]
  },
  {
    id: "sung-2",
    name: "90s Slim Oval Metal Sunglasses",
    brand: "Nirvana Thread",
    category: "Vintage Sunglasses",
    price: 95,
    originalPrice: 95,
    discount: 0,
    rating: 4.7,
    ratingCount: 51,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Slim, oval, and unapologetically cool. Highlighted by solid charcoal lenses inside an ultra-thin stainless steel framework, recalling early Matrix club styling and cyber-streetwear.",
    features: [
      "Slim oval profile with comfortable flexible temple tips",
      "Premium scratch-resistant UV400 charcoal glass core",
      "Reinforced 3-barrel spring joints to sustain daily wear",
      "Minimalist laser-marked branding on inner side",
      "Includes microfiber cleaning sleeve/cloth combo"
    ],
    specifications: {
      "Era Inspiration": "1990s Cyber Punk & Club Culture",
      "Frame Material": "High-tensile premium stainless steel",
      "Lens Coating": "Hydrophobic anti-shatter finish",
      "Bridge Width": "18mm comfortable snug lock",
      "Overall Weight": "わずか 22g ultra light"
    },
    colors: ["#111827", "#94a3b8"], // Obsidian Black, Chrome Silver
    stock: 11,
    isBestSeller: true,
    tag: "90s Matrix",
    reviews: []
  },
  {
    id: "sung-3",
    name: "Y2K Frameless Sunset Shield Sunglasses",
    brand: "Binary Core",
    category: "Vintage Sunglasses",
    price: 105,
    originalPrice: 130,
    discount: 19,
    rating: 4.4,
    ratingCount: 39,
    image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Frameless face-shield glasses defining late 90s millennium aesthetics. Features a continuous single-pane horizontal pink-to-yellow gradient lens held together by modern lightweight silver temples and mini crystal rivets.",
    features: [
      "Completely rimless shield profile with raw polished lens borders",
      "Charming millennium rhinestone rivets near the outside edges",
      "Stunning pink-to-yellow warm sunset gradient color tint",
      "100% impact-resistant polycarbonate lens sheet",
      "Comfort-wrap curved design that blocks side wind"
    ],
    specifications: {
      "Era Inspiration": "Y2K Millennium Pop & Rave Stage",
      "Lens Technology": "Hardcoat anti-scratch polycarbonate",
      "Hinge Type": "Standard pin-barrel snap-hinge combo",
      "Impact Rating": "ANSI Z80.3 certified high-velocity shield",
      "Accessory Set": "Millennium silver slip bag included"
    },
    colors: ["#ec4899", "#f59e0b"], // Sunset Pink, Golden Yellow
    stock: 5,
    tag: "Y2K Rave",
    reviews: []
  },

  // --- LEATHER ACCESSORIES ---
  {
    id: "leather-1",
    name: "80s Heavy-Buckle Antiqued Leather Belt",
    brand: "Galleon Leather",
    category: "Leather Accessories",
    price: 85,
    originalPrice: 85,
    discount: 0,
    rating: 4.8,
    ratingCount: 68,
    image: "https://images.unsplash.com/photo-1624222247344-550fb8ec5519?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb8ec5519?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Meticulously made from 4mm thick full-grain vegetable-tanned steerhide. Highlighted by an oversized, heavy distressed brass buckle that adds gorgeous character and perfect shape-contour to retro denim wardrobes.",
    features: [
      "Ultra-thick 4mm selection premium bridle steerhide leather",
      "Oversized heavy solid-cast brass frame buckle with aged coating",
      "Hand-burnished waxed edges that resist fraying or splitting",
      "Premium heavy-duty double snaps for easy belt-buckle changes",
      "Beveled edge contour lines scored by hand"
    ],
    specifications: {
      "Era Inspiration": "1980s Vintage Americana Clothing",
      "Leather Type": "Full-grain Tuscany vegetable tanned leather",
      "Hardware Component": "100% Solid Cast Brass",
      "Staged Width": "38mm standard jeans width",
      "Origin": "Individually stamped in artisan workshops"
    },
    colors: ["#7c2d12", "#450a0a"], // Antique Brown, Oxblood Dark Crimson
    stock: 15,
    tag: "Bridle Hide",
    reviews: []
  },
  {
    id: "leather-2",
    name: "90s Vintage Leather Saddle Bag",
    brand: "Galleon Leather",
    category: "Leather Accessories",
    price: 260,
    originalPrice: 320,
    discount: 18,
    rating: 4.9,
    ratingCount: 115,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80"
    ],
    description: "An absolute heirloom. Built from thick vegetable-dyed saddle leather, featuring solid brass cargo rivets, custom internal card sleeves, and adjustable wide strap nodes that let it sit perfectly near your ribcage.",
    features: [
      "Premium rigid saddle-leather structure that will patina beautifully",
      "Interior fully lined with organic heavy cotton-twill canvas",
      "Twin internal pockets including a secure passport sleeve",
      "Industrial hand-pounded solid copper saddle rivets",
      "Wide adjustable shoulder-strap with thick comfortable shoulder pad"
    ],
    specifications: {
      "Era Inspiration": "1990s Equestrian Vintage Streetwear",
      "Leather Profile": "French Calf vegetable-finished hide (1.8mm)",
      "Hardware Layout": "Antiqued brushed copper and brass locks",
      "Dimensions Size": "28cm x 22cm x 9cm saddle setup",
      "Internal Storage": "Includes dedicated pen and cell ports"
    },
    colors: ["#451a03", "#111827"], // Auburn Oak, Night Black
    stock: 9,
    isTrending: true,
    isBestSeller: true,
    tag: "Masterwork Saddle",
    reviews: []
  },
  {
    id: "leather-3",
    name: "Y2K Metallic Studded Leather Wrist Wallet",
    brand: "Binary Core",
    category: "Leather Accessories",
    price: 65,
    originalPrice: 65,
    discount: 0,
    rating: 4.5,
    ratingCount: 22,
    image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?auto=format&fit=crop&w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?auto=format&fit=crop&w=600&q=80"
    ],
    description: "Merge security with late 90s rock-star grit. Premium oil-tanned cowhide embedded with dual-rows of structural polished steel pyramid studs, complete with a zippered back compartment for secure cash and transit storage.",
    features: [
      "Double rows of high-luster rustproof steel pyramid studs",
      "Dual heavy snaps offering adjustable wrist size options",
      "Rear low-profile wallet slot with secure brass zipper lock",
      "Raw soft interior backing comfortable against naked skin",
      "Reinforced heavy edge double-stitching construction"
    ],
    specifications: {
      "Era Inspiration": "Y2K Pop-Punk & Cyber Grunge Wear",
      "Material Composition": "Solid chrome-tanned steer leather (2.5mm)",
      "Stud Materials": "Nickel-pleated solid carbon steel rivets",
      "Dimensions Fit": "Adjusts from 16cm to 21cm wrist circumferences",
      "Pocket Size": "Accommodates up to 5 standard cards & folded cash"
    },
    colors: ["#1e293b", "#ef4444"], // Punk Obsidian, Riot Crimson
    stock: 14,
    tag: "Cyber Punk Stud",
    reviews: []
  }
];

const generateExtendedProducts = (): Product[] => {
  const list: Product[] = [];
  
  const categories = [
    "Denim Jackets",
    "Retro Tees",
    "Oversized Hoodies",
    "Vintage Sunglasses",
    "Leather Accessories"
  ] as const;

  const brandsPattern = {
    "Denim Jackets": ["Retro Revival", "Neon Replay", "Nirvana Thread", "Heritage Indigo", "Selvedge Craft", "Rider & Co"],
    "Retro Tees": ["Siren Waves", "Grit & Grime", "Decade Beats", "Alternative Press", "Zero Zero Studio", "Aura Print"],
    "Oversized Hoodies": ["Terry Lab", "Cozy Lounge", "Heavy Geometry", "Aesthetic Slouch", "Y2K Plush", "Chamber Wear"],
    "Vintage Sunglasses": ["Sunset Strip", "Horizon Amber", "Glitch Optics", "Amber & Alloy", "Hex Optics", "Prism Shield"],
    "Leather Accessories": ["Tuscany Craft", "Saddle Studio", "Steerhide Artisans", "Riot Studs", "Copper & Hide", "Artisan Strap"]
  };

  const imagesByCategory: Record<string, string[]> = {
    "Denim Jackets": [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?auto=format&fit=crop&w=600&q=80"
    ],
    "Retro Tees": [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=600&q=80"
    ],
    "Oversized Hoodies": [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80"
    ],
    "Vintage Sunglasses": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1508296684629-79c4c5d37bc7?auto=format&fit=crop&w=600&q=80"
    ],
    "Leather Accessories": [
      "https://images.unsplash.com/photo-1624222247344-550fb8ec5519?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524498250077-3a0589d60433?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
    ]
  };

  const nameWords = {
    "Denim Jackets": {
      eras: ["1970s", "1980s", "1990s", "Y2K", "Archival", "Chamber", "Selvedge Historic", "Classic Heritage"],
      styles: ["Washed", "Distressed", "Classic Sherpa", "Utility Trucker", "Highway Rider", "Pioneer Jean", "Double-Stitch", "Relaxed Fit", "Pumice Stone Wash", "Chore Utility"],
      finishes: ["Indigo Dye", "Charcoal Mist", "Acid Wash Blue", "Aged Stone Highlight", "Raw Rigid Cotton", "Subtle Ochre Overdyed", "Faded Carbon", "Shadow Black"]
    },
    "Retro Tees": {
      eras: ["1970s", "Sunset Boulevard", "80s Outrun", "90s Sonic", "Y2K Cyberpunk", "Seattle Alternative", "Archival Tour", "Indie Retro"],
      styles: ["Single-Stitch", "Heavyweight Graphic", "Silicon-Injected Graphic", "Distressed Wash", "Puffer Print", "Vintage Muscle", "Soft Slub", "Nostalgic Crest"],
      themes: ["Sunburst Vibe", "Sunset Strip Glow", "Garage Rock", "Midnight Synthesizer", "Techno Glitch", "High-Definition Classic", "Pacific Surf Patrol", "Grunge Album Cover"]
    },
    "Oversized Hoodies": {
      eras: ["90s Slouchy", "Heavyweight 450GSM", "Y2K Velour Lounge", "Retro Varsity", "Urban Comfort-Weave", "Vintage Loose-Drape", "Chamber Knit"],
      styles: ["Loopback French Terry", "Plush Fleeced", "Star-Appliqué Patch", "Dual-Zip Slouchy", "Pullover Classic", "Cozy Slouch", "Drop-Shoulder Silhouette"],
      colors: ["Sage Olive", "Off-White Chalk", "Oatmeal Heather", "Crimson Club Red", "Deep Cobalt Blue", "Sandstone Grey", "Faded Ochre Yellow", "Overdyed Obsidian"]
    },
    "Vintage Sunglasses": {
      eras: ["70s California Sunset", "90s Retro Oval", "Y2K Clear Rimless", "Hexagonal Geometric", "Vintage Bold-Rim", "Mid-Century Luxury"],
      styles: ["Teardrop Aviator", "Amber Shield", "Wireframe Alloy", "Thick Acetate Frame", "Clubhouse Model", "Round Mirror Lens", "Curved Sport Horizon"],
      lenses: ["Amber Sunset Tint", "Charcoal Smoke Filter", "Pink-Yellow Horizon Dual", "Emerald Gloss Shade", "Midnight Obsidian Polarized"]
    },
    "Leather Accessories": {
      eras: ["1980s Vintage", "90s Roadster Leather", "Y2K Studded Metal", "Traditionalist", "Deep Aged Patina", "Tuscany Vegetable-Tanned"],
      styles: ["Bridle Hide Belt", "Saddle Postman Bag", "Pyramid-Riveted Wristband", "Minimal Card Wallet", "Travel Duffel Grip", "Heirloom Key Companion", "Artisan Pouch Wallet"],
      finishes: ["Saddle Steerhide", "Suede Trim", "Auburn Brown", "Oxblood Crust finish", "Pebbled Charcoal Black", "Rich Caramel Mahogany"]
    }
  };

  for (let i = 1; i <= 95; i++) {
    const cat = categories[i % categories.length];
    const brandList = brandsPattern[cat];
    const brand = brandList[i % brandList.length];
    
    const vocabulary = nameWords[cat];
    let name = "";
    if (cat === "Denim Jackets") {
      const v = vocabulary as any;
      name = `${v.eras[i % v.eras.length]} ${v.styles[(i + 1) % v.styles.length]} ${v.finishes[(i + 2) % v.finishes.length]} Jacket`;
    } else if (cat === "Retro Tees") {
      const v = vocabulary as any;
      name = `${v.eras[i % v.eras.length]} ${v.themes[(i + 1) % v.themes.length]} ${v.styles[(i + 2) % v.styles.length]} Tee`;
    } else if (cat === "Oversized Hoodies") {
      const v = vocabulary as any;
      name = `${v.eras[i % v.eras.length]} ${v.colors[(i + 1) % v.colors.length]} ${v.styles[(i + 2) % v.styles.length]} Hoodie`;
    } else if (cat === "Vintage Sunglasses") {
      const v = vocabulary as any;
      name = `${v.eras[i % v.eras.length]} ${v.styles[(i + 1) % v.styles.length]} with ${v.lenses[(i + 2) % v.lenses.length]}`;
    } else if (cat === "Leather Accessories") {
      const v = vocabulary as any;
      name = `${v.eras[i % v.eras.length]} ${v.finishes[(i + 1) % v.finishes.length]} ${v.styles[(i + 2) % v.styles.length]}`;
    }

    const imgList = imagesByCategory[cat];
    const primaryImg = imgList[i % imgList.length];
    const backupImg = imgList[(i + 1) % imgList.length];

    let priceBase = 45;
    if (cat === "Denim Jackets") priceBase = 120 + (i % 8) * 15;
    else if (cat === "Retro Tees") priceBase = 38 + (i % 5) * 8;
    else if (cat === "Oversized Hoodies") priceBase = 85 + (i % 6) * 12;
    else if (cat === "Vintage Sunglasses") priceBase = 55 + (i % 7) * 10;
    else if (cat === "Leather Accessories") priceBase = 40 + (i % 9) * 18;

    const discountPct = (i % 3 === 0) ? 10 + (i % 4) * 5 : 0;
    const price = priceBase;
    const originalPrice = discountPct > 0 ? Math.round(priceBase / (1 - discountPct / 100)) : priceBase;

    const rating = parseFloat((4.2 + (i % 9) * 0.1).toFixed(1));
    const ratingCount = 10 + (i % 15) * 12;

    const description = `This is an exclusive ${cat.toLowerCase()} from our curated Vintage Revival collection. Embodying premium nostalgic design cues, it is beautifully finished to replicate the classic weight, authentic silhouette, and durable properties of original ${i % 2 === 0 ? "70s-80s" : "90s-Y2K"} apparel pieces. Crafted in limited quantities.`;

    const features = [
      `Premium custom-sourced fabric celebrating the iconic feel of classic fashion`,
      `Finished with double-needle alignment for maximum wearability life`,
      `Tailored strictly to authentic historic dimensions and drape lines`,
      `Individually washed to ensure an instantly soft, non-rigid texture`,
      `Subtly detailed with vintage signature interior branding badges`
    ];

    const specifications: Record<string, string> = {
      "Era Inspiration": i % 2 === 0 ? "70s-80s Golden Coast" : "90s-Y2K High Street Grunge",
      "Composition Details": cat === "Denim Jackets" ? "100% Cotton Heavy twill" : cat === "Retro Tees" ? "100% Organic Heavyweight Cotton" : cat === "Oversized Hoodies" ? "450GSM Organic Loopback Terry" : cat === "Vintage Sunglasses" ? "Gold-plated alloy with UV400 Protection" : "Full-grain Tuscany Steerhide Leather",
      "Fit Profile": cat === "Oversized Hoodies" ? "Roomy relaxed slouch drape" : "Standard retro architectural fit",
      "Care Guidelines": cat === "Vintage Sunglasses" ? "Wipe with microfibre cloth, store in hard case" : "Cold wash inside-out, air hang to dry",
      "Production Batch": `Vol. ${10 + (i % 12)} / Archival Revision`
    };

    const colors = cat === "Vintage Sunglasses" ? ["#eab308", "#64748b"] : ["#1e293b", "#475569", "#d97706"];
    const sizes = cat === "Vintage Sunglasses" || cat === "Leather Accessories" ? ["One Size"] : ["S", "M", "L", "XL"];

    list.push({
      id: `gen-prod-${i}`,
      name,
      brand,
      category: cat,
      price,
      originalPrice,
      discount: discountPct,
      rating,
      ratingCount,
      image: primaryImg,
      images: [primaryImg, backupImg],
      description,
      features,
      specifications,
      colors,
      sizes,
      stock: 5 + (i % 15),
      tag: i % 10 === 0 ? "Limited Edition" : i % 7 === 0 ? "Rare Piece" : i % 5 === 0 ? "Restocked" : undefined,
      reviews: []
    });
  }

  return list;
};

export const mockProducts: Product[] = [
  ...coreProducts,
  ...generateExtendedProducts()
];

export const mockPromoOffers: PromoOffer[] = [
  {
    id: "off-1",
    title: "The Archival Vintage Sale",
    description: "Celebrate classic eras! Take 30% off our vintage-inspired wardrobes to reinvent your modern style. Relive the iconic fashion days.",
    discountBadge: "30% OFF",
    code: "VINTAGE30",
    endsAt: new Date(Date.now() + 864 * 300000).toISOString(), // ~3 days
    category: "Clearance",
    bgGradient: "from-amber-950 to-slate-800",
    image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "off-2",
    title: "Retro Graphic Tee Campaign",
    description: "Wunderkind print works. Enjoy an immediate 15% discount across all single-stitch surf, punk, or Y2K graphic designs.",
    discountBadge: "15% OFF TEES",
    code: "RETROTEE",
    endsAt: new Date(Date.now() + 864 * 150000).toISOString(),
    category: "Retro Tees",
    bgGradient: "from-amber-800 to-yellow-605",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: "off-3",
    title: "Complete Millennium Outfit Bundle",
    description: "Purchase any Vintage Shield Sunglasses and Y2K Star Appliqué Velour Hoodie together to unlock immediate free express shipping and an exclusive studded wristlet.",
    discountBadge: "BUNDLE SAVE 20%",
    code: "MILLENNIUM20",
    endsAt: new Date(Date.now() + 864 * 600000).toISOString(),
    category: "Bundle",
    bgGradient: "from-zinc-900 to-rose-950",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=300&q=80"
  }
];

export const mockFAQ: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do you source your vintage products?",
    answer: "Our collections are premium Vintage Revival pieces: newly crafted, high-end garments and accessories meticulously designed to replicate the weight, fit, single-stitch detail, and sensory feel of genuine 70s, 80s, 90s, and Y2K garments. Classic Fashion Reimagined for Today.",
    category: "Shipping"
  },
  {
    id: "faq-2",
    question: "Are these worn clothing items or brand new?",
    answer: "Every single item in our catalog is 100% brand new and unworn. We produce these pieces to custom luxury-tier manufacturing criteria, using premium raw fibers (such as 230GSM combed organic cotton, Tuscany steerhide, and French velour) to capture authentic nostalgic textures safely.",
    category: "Orders"
  },
  {
    id: "faq-3",
    question: "Do you ship internationally?",
    answer: "Yes, Vintage Vista ships to over 65 countries globally via express insured carriers (DHL Express and FedEx Priority). High-quality travel protection and protective vintage garment sleeves are applied to all orders to guarantee pristine arrivals.",
    category: "Shipping"
  },
  {
    id: "faq-4",
    question: "How do I care for my raw denim and full-grain leather items?",
    answer: "Our rigid denim truckers are best washed inside out with cold water and hung to dry to preserve their beautiful dyed highlights. Premium vegetable-tanned leather accessory patinas can be periodically conditioned with organic beeswax and gently massaged to remove daily character lines.",
    category: "Returns"
  },
  {
    id: "faq-5",
    question: "What is your sizing approach for oversized hoodies?",
    answer: "Our oversized 90s-inspired hoodies are manufactured with dropped shoulders and roomy hip profiles according to historic fit lines. Choose your standard size for that perfect cozy, relaxed slouch, or size down if you intend for a more standard formatted silhouette.",
    category: "Account"
  },
  {
    id: "faq-6",
    question: "What payment systems are supported?",
    answer: "We support major Credit and Debit Cards (Visa, MasterCard, AMEX, Discover), PayPal, secure Apple Pay, Google Wallet layers, and encrypted global payment channels. All connections transit over active 256-bit SSL tunnels in compliance with PCI specifications.",
    category: "Payments"
  }
];

export const initialUserProfile: UserProfile = {
  name: "Alexander Mercer",
  email: "sravanthimunasala@gmail.com",
  phone: "+1 (555) 832-1920",
  avatar: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=150&q=80",
  memberSince: "November 2024",
  savedAddresses: [
    {
      fullName: "Alexander Mercer",
      street: "742 Evergreen Place, Suite 10B",
      city: "New York",
      state: "NY",
      zip: "10013",
      phone: "+1 (555) 832-1920",
      isDefault: true
    },
    {
      fullName: "Mercer Creative Studio",
      street: "189 Grand Street, Penthouse West",
      city: "New York",
      state: "NY",
      zip: "10013",
      phone: "+1 (555) 998-3345",
      isDefault: false
    }
  ],
  savedCards: [
    {
      id: "card-1",
      holderName: "ALEXANDER MERCER",
      cardNumber: "•••• •••• •••• 1920",
      cardType: "amex",
      expiry: "11/29",
      isDefault: true
    },
    {
      id: "card-2",
      holderName: "ALEXANDER MERCER",
      cardNumber: "•••• •••• •••• 4545",
      cardType: "visa",
      expiry: "04/28",
      isDefault: false
    }
  ]
};
