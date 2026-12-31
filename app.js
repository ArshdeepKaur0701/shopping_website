/* ==========================================================================
   KORA — Minimalist Editorial Boutique Storefront
   Vanilla JavaScript (no external dependencies or frameworks)

   To swap in real product photography later:
   Simply set the `image` property on any item in PRODUCTS to a URL or relative
   path (e.g., "assets/linen-overshirt.jpg"). When `image` is non-empty,
   renderProductVisual() will automatically render an <img> instead of the SVG.
   ========================================================================== */

(() => {
  "use strict";
  

  const STORAGE_KEYS = {
    cart: "kora_cart_v1",
    wishlist: "kora_wishlist_v1",
    promo: "kora_promo_v1",
    theme: "kora_theme_v1",
    user: "kora_user_v1",
    addresses: "kora_addresses_v1", 
    orders: "kora_orders_v1",
  };
  const LOW_STOCK_THRESHOLD = 3; 
  const CATEGORIES = ["All", "Apparel", "Accessories", "Beauty", "Lifestyle"];
  const FREE_SHIPPING_THRESHOLD = 999;
  const STANDARD_SHIPPING_FEE = 99;
  const PROMO_CODES = {
    SAVE10: { discountRate: 0.1, label: "10% off your order" },
  };


  const inrFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  function formatINR(amount) {
    return inrFormatter.format(Math.round(amount));
  }

  /* ========================================================================
     1. Structured Product Catalog (12 Curated Items)
     ======================================================================== */
  const PRODUCTS = [
    {
      id: "kora-linen-overshirt",
      name: "Raw Linen Overshirt",
      category: "Apparel",
      price: 3290,
      mrp: 4200,
      rating: 4.8,
      reviews: 124,
      isNew: true,
      featuredOrder: 1,
      stock: 9,
      artwork: "overshirt",
      image: "", // Drop in a real image URL/path here anytime
      backdrop: "#EFE6D8",
      keywords: ["shirt", "jacket", "linen", "top", "layer"],
      variantLabel: "Size",
      variants: [
        { label: "XS", color: "#DDD1BE" },
        { label: "S", color: "#DDD1BE" },
        { label: "M", color: "#DDD1BE" },
        { label: "L", color: "#DDD1BE" },
        { label: "XL", color: "#DDD1BE" },
      ],
      defaultVariant: "M",
      description:
        "Cut from breathable, unbleached 180 GSM Bhagalpuri linen with corozo nut buttons and a softly dropped shoulder. Layers effortlessly over tees through transitional weather.",
      highlights: [
        "100% pure washed Bhagalpuri linen",
        "Relaxed unisex silhouette with twin patch pockets",
        "Pre-shrunk and enzyme-softened finish",
      ],
    },
    {
      id: "kora-canvas-tote",
      name: "Structured Canvas Weekender",
      category: "Accessories",
      price: 2490,
      mrp: 3100,
      rating: 4.9,
      reviews: 89,
      isNew: true,
      featuredOrder: 2,
      stock: 14,
      artwork: "tote",
      image: "",
      backdrop: "#ECE7DF",
      keywords: ["bag", "tote", "weekender", "carryall", "travel"],
      variantLabel: "Shade",
      variants: [
        { label: "Oat", color: "#D6CBB8" },
        { label: "Espresso", color: "#4C3B31" },
        { label: "Olive", color: "#687158" },
      ],
      defaultVariant: "Oat",
      description:
        "A standing heavy-duty 16 oz cotton canvas carryall with bridle-stitched handles, an interior laptop sleeve, and a concealed magnetic snap closure.",
      highlights: [
        "Water-resistant waxed base panel",
        "Fits up to a 16-inch laptop comfortably",
        "Hand-finished solid brass rivets",
      ],
    },
    {
      id: "kora-bakuchiol-oil",
      name: "Bakuchiol Renewal Facial Oil",
      category: "Beauty",
      price: 1650,
      mrp: 2100,
      rating: 4.7,
      reviews: 212,
      isNew: true,
      featuredOrder: 3,
      stock: 6,
      artwork: "serum",
      image: "",
      backdrop: "#F2E6DA",
      keywords: ["serum", "facial oil", "skincare", "retinol", "glow"],
      variantLabel: "Size",
      variants: [
        { label: "30 ml", color: "#8B4E2A" },
        { label: "50 ml", color: "#6E3A1C" },
      ],
      defaultVariant: "30 ml",
      description:
        "Cold-pressed plant-derived retinol alternative blended with squalane, rosehip seed, and blue tansy. Calms overnight while restoring a quiet, luminous skin barrier.",
      highlights: [
        "1% pure babchi seed bakuchiol complex",
        "Fragrance-free, vegan, and non-comedogenic",
        "UV-protective amber apothecary dropper",
      ],
    },
    {
      id: "kora-stoneware-pourover",
      name: "Wheel-Thrown Pour-Over Set",
      category: "Lifestyle",
      price: 2150,
      mrp: 2600,
      rating: 4.9,
      reviews: 67,
      isNew: true,
      featuredOrder: 4,
      stock: 3,
      artwork: "pourover",
      image: "",
      backdrop: "#EAE3DA",
      keywords: ["coffee", "ceramic", "dripper", "carafe", "mug", "brew"],
      variantLabel: "Glaze",
      variants: [
        { label: "Speckled Ash", color: "#C8BFB3" },
        { label: "Clay", color: "#B87E5B" },
        { label: "Chalk", color: "#ECEAE4" },
      ],
      defaultVariant: "Speckled Ash",
      description:
        "Hand-thrown ceramic dripper paired with a 350 ml serving carafe. Raw iron speckles shine through a satin matte glaze that keeps your morning brew warmer longer.",
      highlights: [
        "Compatible with standard V60 02 paper filters",
        "Lead-free matte mineral glaze",
        "Dishwasher-safe stoneware crafted in Jaipur",
      ],
    },
    {
      id: "kora-cotton-tee",
      name: "Heavyweight Organic Tee",
      category: "Apparel",
      price: 1190,
      mrp: 1490,
      rating: 4.6,
      reviews: 178,
      isNew: false,
      featuredOrder: 5,
      stock: 22,
      artwork: "tee",
      image: "",
      backdrop: "#EAEBE6",
      variantLabel: "Size",
      variants: [
        { label: "XS", color: "#586252" },
        { label: "S", color: "#586252" },
        { label: "M", color: "#586252" },
        { label: "L", color: "#586252" },
        { label: "XL", color: "#586252" },
      ],
      defaultVariant: "M",
      description:
        "Knitted from 240 GSM combed GOTS organic cotton jersey with a structured ribbed neckline that never loses shape. Crisp drape without clinging.",
      highlights: [
        "240 GSM combed organic ring-spun cotton",
        "Garment-dyed in botanical sage pigment",
        "Reinforced shoulder seam taping",
      ],
    },
    {
      id: "kora-lip-tint",
      name: "Botanical Lip & Cheek Tint",
      category: "Beauty",
      price: 890,
      mrp: 1090,
      rating: 4.8,
      reviews: 156,
      isNew: false,
      featuredOrder: 6,
      stock: 19,
      artwork: "tint",
      image: "",
      backdrop: "#F4E5E2",
      keywords: ["lip", "cheek", "blush", "balm", "lipstick", "makeup"],
      variantLabel: "Shade",
      variants: [
        { label: "Fig", color: "#9C4E52" },
        { label: "Terracotta", color: "#B85D43" },
        { label: "Rosewood", color: "#A96E68" },
        { label: "Chai", color: "#8C5846" },
      ],
      defaultVariant: "Terracotta",
      description:
        "A velvety balm-to-stain pigment enriched with kokum butter and jojoba esters. Taps seamlessly onto lips and cheeks for a sun-warmed, buildable flush.",
      highlights: [
        "Rich Indian kokum butter for 6-hour hydration",
        "Silicone-free, paraben-free botanical formula",
        "Recyclable brushed aluminum compact",
      ],
    },
    {
      id: "kora-twill-trouser",
      name: "Pleated Tapered Twill Trouser",
      category: "Apparel",
      price: 3850,
      mrp: null,
      rating: 4.7,
      reviews: 54,
      isNew: true,
      featuredOrder: 7,
      stock: 8,
      artwork: "trouser",
      image: "",
      backdrop: "#E8E3DC",
      keywords: ["pants", "trousers", "chino", "bottoms", "tailored"],
      variantLabel: "Waist",
      variants: [
        { label: "28", color: "#3D3631" },
        { label: "30", color: "#3D3631" },
        { label: "32", color: "#3D3631" },
        { label: "34", color: "#3D3631" },
      ],
      defaultVariant: "30",
      description:
        "Double-pleated tailored trousers cut from compact organic cotton twill. An ankle-skimming taper gives them clean polish for studio days or evening dinners.",
      highlights: [
        "Mid-high rise with clean extended waist tab",
        "Breathable 280 GSM cotton twill weave",
        "Deep side pockets and buttoned rear welt pocket",
      ],
    },
    {
      id: "kora-brass-cuff",
      name: "Sculptural Open Cuff",
      category: "Accessories",
      price: 1850,
      mrp: null,
      rating: 4.6,
      reviews: 73,
      isNew: false,
      featuredOrder: 8,
      stock: 11,
      artwork: "cuff",
      image: "",
      backdrop: "#EFE9DF",
      variantLabel: "Finish",
      variants: [
        { label: "Antique Brass", color: "#B89352" },
        { label: "Brushed Silver", color: "#AEB1B4" },
      ],
      defaultVariant: "Antique Brass",
      description:
        "Hand-forged minimalist cuff featuring a gentle undulating ridge that catches soft ambient light. Slightly malleable for a tailored, comfortable fit.",
      highlights: [
        "Recycled brass with anti-tarnish lacquer",
        "Nickel-free and safe for sensitive skin",
        "Arrives in an unbleached cotton drawstring pouch",
      ],
    },
    {
      id: "kora-cedar-candle",
      name: "Cedar & Wet Clay Candle",
      category: "Lifestyle",
      price: 1290,
      mrp: null,
      rating: 4.8,
      reviews: 102,
      isNew: false,
      featuredOrder: 9,
      stock: 15,
      artwork: "candle",
      image: "",
      backdrop: "#EFE5DA",
      variantLabel: "Scent",
      variants: [
        { label: "Cedar", color: "#8B694E" },
        { label: "Hinoki", color: "#76826A" },
        { label: "Rain", color: "#7C8C94" },
      ],
      defaultVariant: "Cedar",
      description:
        "Hand-poured soy and coconut wax scented with Himalayan cedarwood, damp petrichor, and dry vetiver root. Housed in a reusable matte stoneware tumbler.",
      highlights: [
        "45-hour clean, soot-free burn time",
        "Unbleached braided cotton wick",
        "Refillable heavy stoneware vessel (220 g)",
      ],
    },
    {
      id: "kora-card-holder",
      name: "Vegetable-Tanned Card Holder",
      category: "Accessories",
      price: 1450,
      mrp: 1800,
      rating: 4.7,
      reviews: 61,
      isNew: false,
      featuredOrder: 10,
      stock: 4,
      artwork: "cardholder",
      image: "",
      backdrop: "#EAE1D7",
      keywords: ["wallet", "leather", "card", "slim", "pocket"],
      variantLabel: "Shade",
      variants: [
        { label: "Saddle", color: "#9C5B35" },
        { label: "Obsidian", color: "#2D2926" },
        { label: "Moss", color: "#5E6D57" },
      ],
      defaultVariant: "Saddle",
      description:
        "Slim pocket silhouette crafted from full-grain vegetable-tanned leather that develops a rich honey patina with daily use. Holds up to 6 cards plus folded notes.",
      highlights: [
        "4 angled card slots + central slip compartment",
        "Hand-burnished beeswax edges",
        "Saddle-stitched with waxed linen thread",
      ],
    },
    {
      id: "kora-hand-cream",
      name: "Sandalwood & Vetiver Hand Cream",
      category: "Beauty",
      price: 680,
      mrp: null,
      rating: 4.5,
      reviews: 140,
      isNew: false,
      featuredOrder: 11,
      stock: 28,
      artwork: "tube",
      image: "",
      backdrop: "#EDE8DF",
      variantLabel: "Note",
      variants: [
        { label: "Sandalwood", color: "#C6A47E" },
        { label: "Cardamom", color: "#8C9A7A" },
        { label: "Neroli", color: "#D4B982" },
      ],
      defaultVariant: "Sandalwood",
      description:
        "Fast-absorbing botanical balm formulated with Mysore sandalwood oil, cold-pressed sweet almond, and shea butter. Leaves hands supple with zero greasy residue.",
      highlights: [
        "75 ml squeeze aluminum travel tube",
        "Naturally scented with essential oils",
        "Dermatologically tested for dry skin",
      ],
    },
    {
      id: "kora-waffle-towel",
      name: "Woven Waffle Bath Towel",
      category: "Lifestyle",
      price: 1590,
      mrp: 1950,
      rating: 4.9,
      reviews: 95,
      isNew: false,
      featuredOrder: 12,
      stock: 16,
      artwork: "towel",
      image: "",
      backdrop: "#EAE6DF",
      variantLabel: "Shade",
      variants: [
        { label: "Warm Sand", color: "#D4C5AE" },
        { label: "Sage", color: "#7D8B74" },
        { label: "Slate", color: "#687076" },
      ],
      defaultVariant: "Warm Sand",
      description:
        "Honeycomb-woven long-staple cotton towel that dries 40% faster than conventional terry while growing loftier after every wash. Finished with a stitched hanging loop.",
      highlights: [
        "Generous 70 × 140 cm bath sheet sizing",
        "380 GSM breathable waffle honeycomb weave",
        "OEKO-TEX certified low-impact dyes",
      ],
    },
  ];

  /* ========================================================================
     2. Bespoke Inline SVG Art Generator (Zero Broken Images!)
     ======================================================================== */
  function shadeHex(hex, percent) {
    if (!hex || !hex.startsWith("#")) return "#888888";
    const num = parseInt(hex.slice(1), 16);
    const amt = Math.round(2.55 * percent);
    const r = Math.min(255, Math.max(0, (num >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
    const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  function buildProductSVG(product, colorHex) {
    const base = colorHex || product.variants[0]?.color || "#C8B8A2";
    const dark = shadeHex(base, -22);
    const deep = shadeHex(base, -38);
    const light = shadeHex(base, 18);
    const bg = product.backdrop || "#EFE8DC";
    const bg2 = shadeHex(bg, -6);
    const uid = `${product.id}-${base.replace("#", "")}`;

    let shape = "";
    switch (product.artwork) {
      case "overshirt":
        shape = `
          <ellipse cx="160" cy="306" rx="88" ry="11" fill="#46382B" opacity="0.12"/>
          <!-- Sleeves -->
          <path d="M98 112 L52 178 L72 192 L106 146 Z" fill="${dark}" stroke="${deep}" stroke-opacity="0.18"/>
          <path d="M222 112 L268 178 L248 192 L214 146 Z" fill="${dark}" stroke="${deep}" stroke-opacity="0.18"/>
          <!-- Torso -->
          <path d="M100 100 L132 88 L160 98 L188 88 L220 100 L216 286 Q160 296 104 286 Z" fill="${base}"/>
          <!-- Highlight fold -->
          <path d="M116 106 L128 282" stroke="${light}" stroke-width="5" opacity="0.35"/>
          <!-- Collar -->
          <path d="M132 88 L160 120 L144 130 L122 100 Z" fill="${light}"/>
          <path d="M188 88 L160 120 L176 130 L198 100 Z" fill="${light}"/>
          <!-- Center placket & buttons -->
          <rect x="155" y="120" width="10" height="168" fill="${dark}" opacity="0.22"/>
          <circle cx="160" cy="144" r="3" fill="#5A4535"/>
          <circle cx="160" cy="176" r="3" fill="#5A4535"/>
          <circle cx="160" cy="208" r="3" fill="#5A4535"/>
          <circle cx="160" cy="240" r="3" fill="#5A4535"/>
          <circle cx="160" cy="270" r="3" fill="#5A4535"/>
          <!-- Pockets -->
          <rect x="114" y="160" width="32" height="36" rx="2" fill="${dark}" opacity="0.24"/>
          <rect x="174" y="160" width="32" height="36" rx="2" fill="${dark}" opacity="0.24"/>
        `;
        break;
      case "tee":
        shape = `
          <ellipse cx="160" cy="304" rx="84" ry="11" fill="#3C352C" opacity="0.12"/>
          <path d="M96 112 L48 156 L72 184 L106 154 Z" fill="${dark}"/>
          <path d="M224 112 L272 156 L248 184 L214 154 Z" fill="${dark}"/>
          <path d="M96 106 Q128 96 136 96 Q160 116 184 96 Q192 96 224 106 L218 286 L102 286 Z" fill="${base}"/>
          <path d="M133 96 Q160 120 187 96" stroke="${deep}" stroke-width="6" fill="none" opacity="0.45"/>
          <path d="M135 98 Q160 118 185 98" stroke="${light}" stroke-width="2" fill="none" opacity="0.5"/>
          <path d="M126 154 Q138 220 128 280" stroke="${light}" stroke-width="10" fill="none" opacity="0.16"/>
          <path d="M196 146 Q188 214 198 280" stroke="${deep}" stroke-width="12" fill="none" opacity="0.12"/>
        `;
        break;
      case "trouser":
        shape = `
          <ellipse cx="160" cy="316" rx="68" ry="10" fill="#2E2620" opacity="0.15"/>
          <!-- Waistband -->
          <rect x="112" y="76" width="96" height="20" rx="2" fill="${dark}"/>
          <rect x="150" y="79" width="20" height="14" rx="2" fill="${deep}" opacity="0.5"/>
          <circle cx="160" cy="86" r="3" fill="#E6DAC9"/>
          <!-- Legs -->
          <path d="M112 96 L208 96 L202 302 L170 302 L160 176 L150 302 L118 302 Z" fill="${base}"/>
          <!-- Pleats -->
          <path d="M134 98 L138 148" stroke="${light}" stroke-width="2.5" opacity="0.4"/>
          <path d="M186 98 L182 148" stroke="${light}" stroke-width="2.5" opacity="0.4"/>
          <path d="M126 98 L130 296" stroke="${deep}" stroke-width="2" opacity="0.22"/>
          <path d="M194 98 L190 296" stroke="${deep}" stroke-width="2" opacity="0.22"/>
          <!-- Center crease -->
          <line x1="160" y1="96" x2="160" y2="176" stroke="${deep}" stroke-width="1.5" opacity="0.4"/>
          <!-- Cuffs -->
          <rect x="118" y="294" width="32" height="8" fill="${dark}"/>
          <rect x="170" y="294" width="32" height="8" fill="${dark}"/>
        `;
        break;
      case "tote":
        shape = `
          <ellipse cx="160" cy="306" rx="92" ry="12" fill="#3B3128" opacity="0.14"/>
          <!-- Handles -->
          <path d="M124 148 C124 72 196 72 196 148" stroke="${deep}" stroke-width="12" fill="none" stroke-linecap="round"/>
          <path d="M124 148 C124 72 196 72 196 148" stroke="${dark}" stroke-width="8" fill="none" stroke-linecap="round"/>
          <!-- Body -->
          <path d="M84 144 L236 144 L222 292 Q221 300 212 300 L108 300 Q99 300 98 292 Z" fill="${base}"/>
          <!-- Waxed base -->
          <path d="M94 252 L226 252 L222 292 Q221 300 212 300 L108 300 Q99 300 98 292 Z" fill="${dark}" opacity="0.58"/>
          <!-- Center panel stitch -->
          <rect x="122" y="144" width="76" height="156" fill="${light}" opacity="0.14"/>
          <line x1="122" y1="146" x2="122" y2="296" stroke="${deep}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.45"/>
          <line x1="198" y1="146" x2="198" y2="296" stroke="${deep}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.45"/>
          <!-- Brass rivets -->
          <circle cx="124" cy="158" r="3" fill="#C9A25E"/>
          <circle cx="196" cy="158" r="3" fill="#C9A25E"/>
          <!-- Minimal label -->
          <rect x="140" y="196" width="40" height="16" rx="2" fill="#F8F3EB" opacity="0.88"/>
          <line x1="148" y1="204" x2="172" y2="204" stroke="#3A312A" stroke-width="1.8"/>
        `;
        break;
      case "cuff":
        shape = `
          <ellipse cx="160" cy="276" rx="78" ry="14" fill="#3B3128" opacity="0.14"/>
          <!-- Minimalist stone pedestal -->
          <rect x="108" y="250" width="104" height="28" rx="6" fill="#DDD2C2"/>
          <rect x="108" y="246" width="104" height="10" rx="4" fill="#EFE7DB"/>
          <!-- Open Sculptural Cuff -->
          <path d="M98 214 A68 58 0 1 1 224 210" fill="none" stroke="${deep}" stroke-width="34" stroke-linecap="round"/>
          <path d="M98 214 A68 58 0 1 1 224 210" fill="none" stroke="${base}" stroke-width="30" stroke-linecap="round"/>
          <path d="M104 196 A62 52 0 0 1 214 166" fill="none" stroke="${light}" stroke-width="6" stroke-linecap="round" opacity="0.72"/>
          <path d="M112 214 A58 46 0 0 1 160 144" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
        `;
        break;
      case "cardholder":
        shape = `
          <ellipse cx="160" cy="284" rx="88" ry="12" fill="#3A2F26" opacity="0.16"/>
          <!-- Back card peeking -->
          <rect x="92" y="128" width="136" height="86" rx="8" fill="#F5EFE6" stroke="#D5C8B8"/>
          <rect x="106" y="146" width="28" height="18" rx="3" fill="#D9C39E"/>
          <!-- Main leather wallet -->
          <rect x="78" y="152" width="164" height="122" rx="12" fill="${base}"/>
          <path d="M78 188 Q160 212 242 188 L242 262 Q242 274 230 274 L90 274 Q78 274 78 262 Z" fill="${dark}" opacity="0.38"/>
          <path d="M78 220 Q160 242 242 220 L242 262 Q242 274 230 274 L90 274 Q78 274 78 262 Z" fill="${deep}" opacity="0.28"/>
          <!-- Saddle stitching -->
          <rect x="86" y="160" width="148" height="106" rx="8" fill="none" stroke="${light}" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.6"/>
          <!-- Blind-debossed monogram -->
          <line x1="142" y1="254" x2="178" y2="254" stroke="${light}" stroke-width="1.6" opacity="0.45"/>
        `;
        break;
      case "serum":
        shape = `
          <ellipse cx="160" cy="306" rx="64" ry="11" fill="#462F1F" opacity="0.15"/>
          <!-- Pipette dropper -->
          <rect x="150" y="76" width="20" height="40" rx="10" fill="#2A231E"/>
          <rect x="142" y="110" width="36" height="22" rx="4" fill="#3B312A"/>
          <rect x="142" y="124" width="36" height="4" fill="#6F5B48" opacity="0.5"/>
          <!-- Bottle neck & body -->
          <rect x="148" y="132" width="24" height="18" fill="${dark}"/>
          <rect x="114" y="148" width="92" height="154" rx="20" fill="${base}"/>
          <rect x="122" y="156" width="14" height="136" rx="7" fill="${light}" opacity="0.36"/>
          <rect x="188" y="156" width="10" height="136" rx="5" fill="${deep}" opacity="0.35"/>
          <!-- Paper label -->
          <rect x="121" y="192" width="78" height="84" rx="3" fill="#FAF6EF"/>
          <line x1="136" y1="214" x2="184" y2="214" stroke="#2B2420" stroke-width="2.4"/>
          <line x1="144" y1="229" x2="176" y2="229" stroke="#8C7E70" stroke-width="1.6"/>
          <line x1="138" y1="242" x2="182" y2="242" stroke="#8C7E70" stroke-width="1.3"/>
          <circle cx="160" cy="260" r="3" fill="#9B5835"/>
        `;
        break;
      case "tint":
        shape = `
          <ellipse cx="160" cy="296" rx="78" ry="12" fill="#4B3330" opacity="0.14"/>
          <!-- Tilted lid shadow -->
          <ellipse cx="144" cy="146" rx="56" ry="56" fill="#C9C3BC"/>
          <ellipse cx="144" cy="146" rx="50" ry="50" fill="#E5DFD7"/>
          <circle cx="144" cy="146" r="36" fill="${light}" opacity="0.28"/>
          <!-- Compact base -->
          <ellipse cx="176" cy="230" rx="58" ry="54" fill="#B6AFA7"/>
          <ellipse cx="176" cy="224" rx="58" ry="52" fill="#DFD8D0"/>
          <!-- Cream tint pigment pan -->
          <ellipse cx="176" cy="222" rx="44" ry="39" fill="${base}"/>
          <ellipse cx="166" cy="208" rx="22" ry="14" fill="${light}" opacity="0.32"/>
          <!-- Cream swirl swatch beside compact -->
          <path d="M84 264 Q108 242 128 268 Q112 288 86 278 Z" fill="${base}" opacity="0.72"/>
        `;
        break;
      case "tube":
        shape = `
          <ellipse cx="160" cy="306" rx="60" ry="10" fill="#3D342B" opacity="0.14"/>
          <!-- Cap -->
          <path d="M148 278 L172 278 L170 298 L150 298 Z" fill="#2A2420"/>
          <!-- Tube body -->
          <path d="M120 96 L200 96 L184 268 Q160 278 136 268 Z" fill="#F6F1E8"/>
          <!-- Crimped top -->
          <rect x="116" y="84" width="88" height="16" rx="2" fill="#DDD5C9"/>
          <path d="M124 88 L124 96 M136 88 L136 96 M148 88 L148 96 M160 88 L160 96 M172 88 L172 96 M184 88 L184 96 M196 88 L196 96" stroke="#B6AC9E" stroke-width="1.2"/>
          <!-- Colored band -->
          <path d="M124 134 L196 134 L191 198 L129 198 Z" fill="${base}"/>
          <line x1="138" y1="158" x2="182" y2="158" stroke="#FAF6EF" stroke-width="2.4"/>
          <line x1="145" y1="173" x2="175" y2="173" stroke="#FAF6EF" stroke-width="1.5" opacity="0.88"/>
          <!-- Side highlight -->
          <path d="M129 102 L143 266" stroke="#FFFFFF" stroke-width="8" opacity="0.34"/>
        `;
        break;
      case "pourover":
        shape = `
          <ellipse cx="160" cy="306" rx="76" ry="12" fill="#46382B" opacity="0.14"/>
          <!-- Carafe handle -->
          <path d="M206 206 C244 206 244 270 202 276" fill="none" stroke="${dark}" stroke-width="12" stroke-linecap="round"/>
          <path d="M206 206 C244 206 244 270 202 276" fill="none" stroke="${base}" stroke-width="8" stroke-linecap="round"/>
          <!-- Serving Carafe -->
          <path d="M116 196 L204 196 Q216 248 202 296 Q160 306 118 296 Q104 248 116 196 Z" fill="${base}"/>
          <path d="M126 208 Q122 250 130 288" stroke="${light}" stroke-width="8" fill="none" opacity="0.32" stroke-linecap="round"/>
          <!-- Cone Dripper -->
          <path d="M100 116 L220 116 L186 186 L134 186 Z" fill="${base}"/>
          <rect x="114" y="182" width="92" height="14" rx="5" fill="${dark}"/>
          <ellipse cx="160" cy="116" rx="60" ry="11" fill="${light}"/>
          <ellipse cx="160" cy="116" rx="52" ry="7" fill="${deep}" opacity="0.45"/>
          <!-- Stoneware speckles -->
          <g fill="#5D4D3E" opacity="0.36">
            <circle cx="142" cy="148" r="1.6"/><circle cx="176" cy="160" r="1.4"/>
            <circle cx="152" cy="232" r="1.7"/><circle cx="182" cy="250" r="1.5"/>
            <circle cx="138" cy="264" r="1.3"/><circle cx="168" cy="276" r="1.6"/>
            <circle cx="188" cy="224" r="1.2"/><circle cx="132" cy="218" r="1.5"/>
          </g>
        `;
        break;
      case "candle":
        shape = `
          <ellipse cx="160" cy="300" rx="68" ry="12" fill="#3D3127" opacity="0.16"/>
          <!-- Soft glow -->
          <circle cx="160" cy="128" r="46" fill="#F0B96B" opacity="0.22"/>
          <!-- Flame -->
          <path d="M160 110 C172 132 170 152 160 156 C150 152 148 132 160 110 Z" fill="#E8A24A"/>
          <path d="M160 128 C166 138 165 148 160 152 C155 148 154 138 160 128 Z" fill="#FCE9B8"/>
          <!-- Wick -->
          <rect x="158.5" y="152" width="3" height="14" fill="#2A2420"/>
          <!-- Tumbler -->
          <rect x="102" y="166" width="116" height="130" rx="14" fill="${base}"/>
          <ellipse cx="160" cy="166" rx="58" ry="10" fill="#EFE7DA"/>
          <ellipse cx="160" cy="166" rx="48" ry="6" fill="#F6F1E6"/>
          <rect x="114" y="182" width="14" height="102" rx="7" fill="${light}" opacity="0.24"/>
          <!-- Label -->
          <rect x="122" y="212" width="76" height="58" rx="2" fill="#FAF6EF"/>
          <line x1="136" y1="232" x2="184" y2="232" stroke="#2A2420" stroke-width="2.2"/>
          <line x1="142" y1="246" x2="178" y2="246" stroke="#8C7E70" stroke-width="1.4"/>
          <line x1="148" y1="255" x2="172" y2="255" stroke="#8C7E70" stroke-width="1.2"/>
        `;
        break;
      case "towel":
      default:
        shape = `
          <ellipse cx="160" cy="304" rx="92" ry="11" fill="#3C352C" opacity="0.14"/>
          <!-- Folded bottom towel -->
          <rect x="76" y="242" width="168" height="52" rx="14" fill="${dark}"/>
          <rect x="76" y="242" width="168" height="18" rx="9" fill="${base}" opacity="0.65"/>
          <!-- Middle layer -->
          <rect x="86" y="196" width="148" height="50" rx="14" fill="${base}"/>
          <path d="M98 220 H222" stroke="${deep}" stroke-width="1" stroke-dasharray="4 4" opacity="0.35"/>
          <path d="M98 232 H222" stroke="${light}" stroke-width="1" stroke-dasharray="4 4" opacity="0.4"/>
          <!-- Top rolled towel -->
          <rect x="98" y="144" width="124" height="56" rx="18" fill="${light}"/>
          <ellipse cx="114" cy="172" rx="14" ry="26" fill="${dark}" opacity="0.45"/>
          <ellipse cx="114" cy="172" rx="8" ry="15" fill="none" stroke="${base}" stroke-width="2.5"/>
          <!-- Cotton waffle texture -->
          <path d="M138 156 H210 M138 168 H210 M138 180 H210 M138 192 H210" stroke="${deep}" stroke-width="1" opacity="0.18"/>
          <path d="M150 150 V196 M168 150 V196 M186 150 V196 M204 150 V196" stroke="${deep}" stroke-width="1" opacity="0.18"/>
          <!-- Hanging twill ribbon -->
          <path d="M180 144 Q192 126 206 144" fill="none" stroke="#9B5835" stroke-width="3.5" stroke-linecap="round"/>
        `;
        break;
    }

    return `
      <svg viewBox="0 0 320 352" role="img" aria-label="${escapeHtml(product.name)}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
          <radialGradient id="glow-${uid}" cx="50%" cy="38%" r="55%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="352" fill="url(#bg-${uid})"/>
        <circle cx="160" cy="172" r="118" fill="url(#glow-${uid})"/>
        ${shape}
      </svg>
    `;
  }

  function renderProductVisual(product, variantLabel) {
    if (product.image) {
      return `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />`;
    }
    const chosen =
      product.variants.find((v) => v.label === variantLabel) || product.variants[0];
    return buildProductSVG(product, chosen?.color);
  }

  /* ========================================================================
     3. State Management & Persistence
     ======================================================================== */
  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota/privacy restrictions gracefully
    }
  }

  const state = {
    category: "All",
    search: "",
    priceRange: "all",
    sort: "featured",
    onlyNew: false,
    selectedVariants: Object.fromEntries(
      PRODUCTS.map((p) => [p.id, p.defaultVariant || p.variants[0]?.label || ""])
    ),
    cart: readStorage(STORAGE_KEYS.cart, []),
    wishlist: readStorage(STORAGE_KEYS.wishlist, []),
    appliedPromo: readStorage(STORAGE_KEYS.promo, ""),
    theme: readStorage(STORAGE_KEYS.theme, "light"),
    user: readStorage(STORAGE_KEYS.user, null),
    addresses: readStorage(STORAGE_KEYS.addresses, []),
    orders: readStorage(STORAGE_KEYS.orders, []),
    activeQuickViewId: null,
    qvQuantity: 1,
    qvOpenPanels: { size: false, care: false },
    activeOverlay: null, // 'cart' | 'wishlist' | 'quickview' | 'checkout' | null
  };
   
  /* ========================================================================
     4. DOM References
     ======================================================================== */
  const dom = {
   
    siteHeader: document.getElementById("siteHeader"),
    navCategories: document.getElementById("navCategories"),
    mobileNavCategories: document.getElementById("mobileNavCategories"),

  
   
    toolbarCategories: document.getElementById("toolbarCategories"),
    navSearchInput: document.getElementById("navSearchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    wishlistOpenBtn: document.getElementById("wishlistOpenBtn"),
    wishlistCount: document.getElementById("wishlistCount"),
    cartOpenBtn: document.getElementById("cartOpenBtn"),
    cartCount: document.getElementById("cartCount"),

    heroShopBtn: document.getElementById("heroShopBtn"),
    heroNewArrivalsBtn: document.getElementById("heroNewArrivalsBtn"),

    catalogSection: document.getElementById("catalog"),
    resultCount: document.getElementById("resultCount"),
    newArrivalsToggle: document.getElementById("newArrivalsToggle"),
    priceFilter: document.getElementById("priceFilter"),
    sortSelect: document.getElementById("sortSelect"),
    activeFilters: document.getElementById("activeFilters"),
    productGrid: document.getElementById("productGrid"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),

    backdrop: document.getElementById("backdrop"),

    cartDrawer: document.getElementById("cartDrawer"),
    cartCloseBtn: document.getElementById("cartCloseBtn"),
    cartSubtitle: document.getElementById("cartSubtitle"),
    shippingText: document.getElementById("shippingText"),
    shippingFill: document.getElementById("shippingFill"),
    shippingProgressWrap: document.getElementById("shippingProgressWrap"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartFooter: document.getElementById("cartFooter"),
    promoForm: document.getElementById("promoForm"),
    promoInput: document.getElementById("promoInput"),
    promoFeedback: document.getElementById("promoFeedback"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    cartDiscountRow: document.getElementById("cartDiscountRow"),
    appliedPromoTag: document.getElementById("appliedPromoTag"),
    removePromoBtn: document.getElementById("removePromoBtn"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartShipping: document.getElementById("cartShipping"),
    cartTotal: document.getElementById("cartTotal"),
    checkoutOpenBtn: document.getElementById("checkoutOpenBtn"),

    wishlistDrawer: document.getElementById("wishlistDrawer"),
    wishlistCloseBtn: document.getElementById("wishlistCloseBtn"),
    wishlistSubtitle: document.getElementById("wishlistSubtitle"),
    wishlistItemsContainer: document.getElementById("wishlistItemsContainer"),

    quickViewModal: document.getElementById("quickViewModal"),
    quickViewCloseBtn: document.getElementById("quickViewCloseBtn"),
    quickViewContent: document.getElementById("quickViewContent"),

    checkoutModal: document.getElementById("checkoutModal"),
    checkoutCloseBtn: document.getElementById("checkoutCloseBtn"),
    checkoutFormView: document.getElementById("checkoutFormView"),
    checkoutForm: document.getElementById("checkoutForm"),
    checkoutItems: document.getElementById("checkoutItems"),
    coSubtotal: document.getElementById("coSubtotal"),
    coDiscountRow: document.getElementById("coDiscountRow"),
    coPromoLabel: document.getElementById("coPromoLabel"),
    coDiscount: document.getElementById("coDiscount"),
    coShipping: document.getElementById("coShipping"),
    coTotal: document.getElementById("coTotal"),
    checkoutConfirmView: document.getElementById("checkoutConfirmView"),
    confirmEmail: document.getElementById("confirmEmail"),
    confirmOrderId: document.getElementById("confirmOrderId"),
    confirmDeliveryDate: document.getElementById("confirmDeliveryDate"),
    confirmTotal: document.getElementById("confirmTotal"),
    confirmPayment: document.getElementById("confirmPayment"),
    confirmAddress: document.getElementById("confirmAddress"),
    confirmDoneBtn: document.getElementById("confirmDoneBtn"),
    authOpenBtn: document.getElementById("authOpenBtn"),
    authBtnLabel: document.getElementById("authBtnLabel"),
    authModal: document.getElementById("authModal"),
    authCloseBtn: document.getElementById("authCloseBtn"),
    authFormView: document.getElementById("authFormView"),
    authForm: document.getElementById("authForm"),
    authAccountView: document.getElementById("authAccountView"),
    authAccountEmail: document.getElementById("authAccountEmail"),
    signOutBtn: document.getElementById("signOutBtn"),

     voiceSearchBtn: document.getElementById("voiceSearchBtn"),
    cartStockDot: document.getElementById("cartStockDot"),

    ordersOpenBtn: document.getElementById("ordersOpenBtn"),
    ordersDrawer: document.getElementById("ordersDrawer"),
    ordersCloseBtn: document.getElementById("ordersCloseBtn"),
    ordersSubtitle: document.getElementById("ordersSubtitle"),
    ordersListContainer: document.getElementById("ordersListContainer"),

    addressesOpenBtn: document.getElementById("addressesOpenBtn"),
    addressesModal: document.getElementById("addressesModal"),
    addressesCloseBtn: document.getElementById("addressesCloseBtn"),
    savedAddressesList: document.getElementById("savedAddressesList"),
    addressForm: document.getElementById("addressForm"),
    addressFormHeading: document.getElementById("addressFormHeading"),
    addrEditId: document.getElementById("addrEditId"),
    addrSetDefault: document.getElementById("addrSetDefault"),
    addressSaveBtn: document.getElementById("addressSaveBtn"),
    addressCancelEditBtn: document.getElementById("addressCancelEditBtn"),

    savedAddressWrap: document.getElementById("savedAddressWrap"),
    savedAddressSelect: document.getElementById("savedAddressSelect"),
    manageAddressesBtn: document.getElementById("manageAddressesBtn"),

    toastRegion: document.getElementById("toastRegion"),
  };
  

  /* ========================================================================
     5. Helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getDiscountPercent(product) {
    if (!product.mrp || product.mrp <= product.price) return 0;
    return Math.round(((product.mrp - product.price) / product.mrp) * 100);
  }

  function renderStars(rating) {
    const full = Math.round(rating);
    return "★".repeat(Math.min(5, full)) + "☆".repeat(Math.max(0, 5 - full));
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);

    const promoInfo = state.appliedPromo ? PROMO_CODES[state.appliedPromo] : null;
    const discount = promoInfo ? Math.round(subtotal * promoInfo.discountRate) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const total = afterDiscount + shipping;
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);

    return { subtotal, discount, shipping, total, totalCount, promoInfo };
  }


  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (state.category !== "All" && product.category !== state.category) {
        return false;
      }
      if (state.onlyNew && !product.isNew) {
        return false;
      }
      if (state.priceRange === "under-1000" && product.price >= 1000) return false;
      if (
        state.priceRange === "1000-2000" &&
        (product.price < 1000 || product.price > 2000)
      ) {
        return false;
      }
      if (
        state.priceRange === "2000-3000" &&
        (product.price < 2000 || product.price > 3000)
      ) {
        return false;
      }
      if (state.priceRange === "over-3000" && product.price <= 3000) return false;

      if (query) {
        const haystack = [
          product.name,
          product.category,
          product.description,
          ...(product.keywords || []),
          ...product.variants.map((v) => v.label),
          ...product.highlights,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    switch (state.sort) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case "featured":
      default:
        filtered.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }

    return filtered;
  }

  function showToast(message, type = "default") {
    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "error" : ""}`;
    toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(
      message
    )}</span>`;
    dom.toastRegion.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("leaving");
      toast.addEventListener("animationend", () => toast.remove(), { once: true });
    }, 2400);
  }

  /* ========================================================================
     6. Theme Handling
     ======================================================================== */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    dom.themeToggleBtn.setAttribute("aria-pressed", String(isDark));
    dom.themeToggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    writeStorage(STORAGE_KEYS.theme, state.theme);
  }

  /* ========================================================================
     7. Overlay Management (Drawers & Modals)
     ======================================================================== */
  function closeAllOverlays() {
    dom.cartDrawer.hidden = true;
    dom.wishlistDrawer.hidden = true;
    dom.quickViewModal.hidden = true;
    dom.checkoutModal.hidden = true;
    dom.authModal.hidden = true;
    dom.ordersDrawer.hidden = true;
    dom.addressesModal.hidden = true;
    dom.backdrop.hidden = true;
    document.body.classList.remove("no-scroll");
    dom.cartOpenBtn.setAttribute("aria-expanded", "false");
    dom.wishlistOpenBtn.setAttribute("aria-expanded", "false");
    dom.ordersOpenBtn.setAttribute("aria-expanded", "false");
    dom.addressesOpenBtn.setAttribute("aria-expanded", "false");
    dom.authOpenBtn.setAttribute("aria-expanded", "false");
    state.activeOverlay = null;
  }
  

    function openOverlay(name) {
    closeAllOverlays();
    state.activeOverlay = name;
    dom.backdrop.hidden = false;
    document.body.classList.add("no-scroll");

    

    if (name === "cart") {
      renderCart();
      dom.cartDrawer.hidden = false;
      dom.cartOpenBtn.setAttribute("aria-expanded", "true");
      dom.cartCloseBtn.focus();
    } else if (name === "wishlist") {
      renderWishlist();
      dom.wishlistDrawer.hidden = false;
      dom.wishlistOpenBtn.setAttribute("aria-expanded", "true");
      dom.wishlistCloseBtn.focus();
    } else if (name === "quickview") {
      dom.quickViewModal.hidden = false;
      dom.quickViewCloseBtn.focus();
    } else if (name === "checkout") {
      dom.checkoutFormView.hidden = false;
      dom.checkoutConfirmView.hidden = true;
      renderCheckoutAddressSelect(); 
      renderCheckoutSummary();
      dom.checkoutModal.hidden = false;
      dom.checkoutCloseBtn.focus();
    }else if (name === "auth") {
      const signedIn = Boolean(state.user);
      dom.authFormView.hidden = signedIn;
      dom.authAccountView.hidden = !signedIn;
      if (signedIn) {
        dom.authAccountEmail.textContent = state.user.email;
      }
      dom.authModal.hidden = false;
      dom.authOpenBtn.setAttribute("aria-expanded", "true");
      if (signedIn) {
        dom.signOutBtn.focus();
      } else {
        dom.authForm.email.focus();
      }
     } else if (name === "orders") {
      renderOrders();
      dom.ordersDrawer.hidden = false;
      dom.ordersOpenBtn.setAttribute("aria-expanded", "true");
      dom.ordersCloseBtn.focus();
    } else if (name === "addresses") {
      renderAddresses();
      dom.addressesModal.hidden = false;
      dom.addressesOpenBtn.setAttribute("aria-expanded", "true");
      dom.addressesCloseBtn.focus();
    }
  }
  

  /* ========================================================================
     8. Render Functions
     ======================================================================== */
  function renderCategoryControls() {
    const buildButtons = (isTablist) =>
      CATEGORIES.map((cat) => {
        const active = state.category === cat;
        const attrs = isTablist
          ? `role="tab" aria-selected="${active}"`
          : `aria-pressed="${active}"`;
        return `<button type="button" class="pill-btn ${
          active ? "active" : ""
        }" data-category="${escapeHtml(cat)}" ${attrs}>${escapeHtml(cat)}</button>`;
      }).join("");

    dom.navCategories.innerHTML = buildButtons(false);
    dom.mobileNavCategories.innerHTML = buildButtons(false);
    dom.toolbarCategories.innerHTML = buildButtons(true);
  }

  function renderHeaderState() {
    const { totalCount } = getCartTotals();
    dom.cartCount.textContent = String(totalCount);
        const hasLowStock = state.cart.some((item) => {
      const p = getProductById(item.productId);
      return p && p.stock <= LOW_STOCK_THRESHOLD;
    });
    if (dom.cartStockDot) dom.cartStockDot.hidden = !hasLowStock;
    dom.cartOpenBtn.setAttribute(
      "aria-label",
      `Open shopping bag (${totalCount} ${totalCount === 1 ? "item" : "items"})`
    );

    const wishCount = state.wishlist.length;
    dom.wishlistCount.textContent = String(wishCount);
    dom.wishlistCount.classList.toggle("empty", wishCount === 0);
    dom.wishlistOpenBtn.setAttribute(
      "aria-label",
      `Open wishlist (${wishCount} ${wishCount === 1 ? "item" : "items"})`
    );
    const signedIn = Boolean(state.user);
    dom.authOpenBtn.classList.toggle("is-signed-in", signedIn);
    dom.authBtnLabel.textContent = signedIn ? "Account" : "Sign In";
    dom.authOpenBtn.setAttribute(
      "aria-label",
      signedIn ? `Account (${state.user.email})` : "Sign in to your account"
    );
  }

  function renderActiveFilters() {
    const chips = [];
    if (state.category !== "All") {
      chips.push({ label: `Category: ${state.category}`, key: "category" });
    }
    if (state.onlyNew) {
      chips.push({ label: "New Arrivals", key: "onlyNew" });
    }
    if (state.search.trim()) {
      chips.push({ label: `Search: "${state.search.trim()}"`, key: "search" });
    }
    if (state.priceRange !== "all") {
      const priceLabels = {
        "under-1000": "Under ₹1,000",
        "1000-2000": "₹1,000 – ₹2,000",
        "2000-3000": "₹2,000 – ₹3,000",
        "over-3000": "Above ₹3,000",
      };
      chips.push({ label: `Price: ${priceLabels[state.priceRange]}`, key: "priceRange" });
    }

    if (chips.length === 0) {
      dom.activeFilters.hidden = true;
      dom.activeFilters.innerHTML = "";
      return;
    }

    dom.activeFilters.hidden = false;
    dom.activeFilters.innerHTML =
      chips
        .map(
          (chip) => `
          <span class="active-pill">
            <span>${escapeHtml(chip.label)}</span>
            <button type="button" data-clear-filter="${chip.key}" aria-label="Remove ${escapeHtml(
            chip.label
          )} filter">×</button>
          </span>`
        )
        .join("") +
      `<button type="button" class="link-btn" data-clear-filter="all">Clear all</button>`;
  }

  function renderProductCard(product) {
    const selected = state.selectedVariants[product.id] || product.variants[0]?.label || "";
    const discountPct = getDiscountPercent(product);
    const isWished = state.wishlist.includes(product.id);
    const showSwatchDot = ["Shade", "Finish", "Glaze", "Scent", "Note"].includes(
      product.variantLabel
    );

    const badgesHtml = [
      discountPct > 0 ? `<span class="badge badge-discount">-${discountPct}%</span>` : "",
      product.isNew ? `<span class="badge badge-new">New</span>` : "",
    ]
      .filter(Boolean)
      .join("");

    const variantsHtml =
      product.variants.length > 0
        ? `<div class="variant-group" role="group" aria-label="Select ${escapeHtml(
            product.variantLabel
          )} for ${escapeHtml(product.name)}">
            ${product.variants
              .map((v) => {
                const active = v.label === selected;
                const dot = showSwatchDot
                  ? `<span class="variant-swatch" style="background:${escapeHtml(
                      v.color
                    )}" aria-hidden="true"></span>`
                  : "";
                return `<button
                  type="button"
                  class="variant-pill ${active ? "active" : ""}"
                  data-action="select-variant"
                  data-product-id="${product.id}"
                  data-variant="${escapeHtml(v.label)}"
                  aria-pressed="${active}"
                >${dot}${escapeHtml(v.label)}</button>`;
              })
              .join("")}
          </div>`
        : "";

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="card-media" data-action="quick-view" data-product-id="${product.id}">
          ${renderProductVisual(product, selected)}
          ${badgesHtml ? `<div class="card-badges">${badgesHtml}</div>` : ""}
          <button
            type="button"
            class="wishlist-toggle ${isWished ? "active" : ""}"
            data-action="toggle-wishlist"
            data-product-id="${product.id}"
            aria-label="${
              isWished
                ? `Remove ${escapeHtml(product.name)} from wishlist`
                : `Save ${escapeHtml(product.name)} to wishlist`
            }"
            aria-pressed="${isWished}"
          >
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
              <path
                d="M12 20.4s-7.2-4.4-9.2-8.7A5.2 5.2 0 0 1 12 6.8a5.2 5.2 0 0 1 9.2 4.9c-2 4.3-9.2 8.7-9.2 8.7Z"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            class="quick-view-float"
            data-action="quick-view"
            data-product-id="${product.id}"
            aria-label="Quick view ${escapeHtml(product.name)}"
          >
            Quick View
          </button>
        </div>

        <div class="card-body">
          <div class="card-meta">
            <span class="category-tag">${escapeHtml(product.category)}</span>
            <span class="rating" aria-label="Rated ${product.rating} out of 5 from ${
      product.reviews
    } reviews">
              <span class="rating-stars" aria-hidden="true">${renderStars(product.rating)}</span>
              <span>${product.rating.toFixed(1)}</span>
            </span>
          </div>

          <h3 class="card-title" data-action="quick-view" data-product-id="${product.id}">
            ${escapeHtml(product.name)}
          </h3>

          <div class="price-row">
            <span class="price-current">${formatINR(product.price)}</span>
            ${
              product.mrp
                ? `<span class="price-mrp">${formatINR(product.mrp)}</span>
                   <span class="price-save">Save ${formatINR(product.mrp - product.price)}</span>`
                : ""
            }
          </div>
                     ${
            product.stock <= LOW_STOCK_THRESHOLD
              ? `<p class="low-stock-note">Only ${product.stock} left in stock</p>`
              : ""
          }
          ${variantsHtml}

          <div class="card-actions">
            <button
              type="button"
              class="btn btn-primary card-add-btn"
              data-action="add-to-cart"
              data-product-id="${product.id}"
              aria-label="Add ${escapeHtml(product.name)} to bag"
            >
              Add to Cart
            </button>
            <button
              type="button"
              class="btn btn-outline card-qv-btn"
              data-action="quick-view"
              data-product-id="${product.id}"
              aria-label="Inspect ${escapeHtml(product.name)}"
            >
              View
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProductGrid() {
    const items = getFilteredProducts();
    dom.resultCount.textContent = `Showing ${items.length} ${
      items.length === 1 ? "item" : "items"
    }`;
    dom.newArrivalsToggle.classList.toggle("active", state.onlyNew);
    dom.newArrivalsToggle.setAttribute("aria-pressed", String(state.onlyNew));
    dom.priceFilter.value = state.priceRange;
    dom.sortSelect.value = state.sort;
    dom.searchClearBtn.hidden = state.search.length === 0;

    renderActiveFilters();

    if (items.length === 0) {
      dom.productGrid.innerHTML = "";
      dom.emptyState.hidden = false;
      return;
    }

    dom.emptyState.hidden = true;
    dom.productGrid.innerHTML = items.map(renderProductCard).join("");
  }
    /* Category fallbacks — override per product anytime by adding
     `dimensions: { label, note, headers, rows, list }` or `care: [...]`
     to any item inside PRODUCTS. */
  const SIZE_CARE_DEFAULTS = {
    Apparel: {
      dimensions: {
        label: "Size Guide",
        note: "Garment measurements taken flat. Relaxed everyday fit.",
        headers: ["Size", "Chest (cm / in)", "Length (cm / in)"],
        rows: [
          ["XS", '96 cm / 38"', '68 cm / 26.8"'],
          ["S", '102 cm / 40"', '70 cm / 27.5"'],
          ["M", '108 cm / 42.5"', '72 cm / 28.3"'],
          ["L", '114 cm / 45"', '74 cm / 29.1"'],
          ["XL", '120 cm / 47.2"', '76 cm / 29.9"'],
        ],
      },
      care: [
        "Cold gentle machine wash or hand wash with mild detergent.",
        "Dry in shade on a flat surface or wooden hanger to keep drape.",
        "Warm steam or iron inside out; avoid bleach and tumble drying.",
      ],
    },
    Accessories: {
      dimensions: {
        label: "Dimensions",
        note: "Measured externally; slight artisanal variance up to 0.5 cm.",
        headers: ["Detail", "Measurement"],
        rows: [
          ["Everyday Fit", "Compact carry / adjustable comfort fit"],
          ["Strap / Opening", "Sized for daily commuting & layering"],
          ["Care Pouch", "Includes unbleached cotton storage bag"],
        ],
      },
      care: [
        "Wipe clean with a soft, dry cotton cloth after regular use.",
        "Store away from direct sunlight, perfume sprays, and moisture.",
        "Keep inside the included cotton pouch when travelling.",
      ],
    },
    Beauty: {
      dimensions: {
        label: "Dimensions",
        note: "Small-batch botanical formulation made in India.",
        headers: ["Spec", "Detail"],
        rows: [
          ["Net Volume", "Standard 30–75 ml apothecary sizing"],
          ["Shelf Life", "18 months unopened from batch date"],
          ["After Opening", "Best used within 6–9 months (PAO)"],
        ],
      },
      care: [
        "Store upright in a cool, dry place below 28 °C away from sunlight.",
        "Keep cap tightly sealed after each use to preserve actives.",
        "Patch-test on the inner wrist 24 hours before first full use.",
      ],
    },
    Lifestyle: {
      dimensions: {
        label: "Dimensions",
        note: "Handcrafted home objects—subtle glaze & weave variations are natural.",
        headers: ["Spec", "Detail"],
        rows: [
          ["Footprint", "Sized for standard kitchen & bath shelves"],
          ["Capacity / Weight", "Carafe 350 ml · Candle 220 g · Towel 70 × 140 cm"],
          ["Appliances", "Stoneware is dishwasher & microwave safe (avoid shock)"],
        ],
      },
      care: [
        "Stoneware: hand-wash recommended to preserve matte mineral glaze.",
        "Candles: trim wick to 5 mm before lighting; burn 2–3 hrs max.",
        "Linens & towels: gentle cold wash; avoid fabric softeners.",
      ],
    },
  };

  function getProductSizeCare(product) {
    const fallback = SIZE_CARE_DEFAULTS[product.category] || SIZE_CARE_DEFAULTS.Lifestyle;
    return {
      dimensions: {
        ...fallback.dimensions,
        ...(product.dimensions || {}),
      },
      care: Array.isArray(product.care) && product.care.length > 0 ? product.care : fallback.care,
    };
  }

  function renderSizeCareAccordion(product) {
    const { dimensions, care } = getProductSizeCare(product);
    const sizeOpen = Boolean(state.qvOpenPanels.size);
    const careOpen = Boolean(state.qvOpenPanels.care);

    const headers = dimensions.headers || [];
    const rows = dimensions.rows || [];
    const tableHtml =
      headers.length && rows.length
        ? `<div class="qv-table-wrap">
            <table class="qv-size-table">
              <thead>
                <tr>${headers.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (row) =>
                      `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`
        : "";

    const notesListHtml = Array.isArray(dimensions.list)
      ? `<ul class="qv-care-list">${dimensions.list.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>`
      : "";

    return `
      <div class="qv-accordion" id="qvAccordion">
        <div class="qv-acc-item">
          <button
            type="button"
            class="qv-acc-trigger"
            id="qvAccTrigger-size"
            data-qv-acc="size"
            aria-expanded="${sizeOpen}"
            aria-controls="qvAccPanel-size"
          >
            <span>${escapeHtml(dimensions.label || "Dimensions")}</span>
            <span class="qv-acc-icon" aria-hidden="true"></span>
          </button>
          <div
            class="qv-acc-panel ${sizeOpen ? "is-open" : ""}"
            id="qvAccPanel-size"
            role="region"
            aria-labelledby="qvAccTrigger-size"
            aria-hidden="${!sizeOpen}"
          >
            <div class="qv-acc-inner">
              <div class="qv-acc-body">
                ${dimensions.note ? `<p class="qv-acc-note">${escapeHtml(dimensions.note)}</p>` : ""}
                ${tableHtml}
                ${notesListHtml}
              </div>
            </div>
          </div>
        </div>

        <div class="qv-acc-item">
          <button
            type="button"
            class="qv-acc-trigger"
            id="qvAccTrigger-care"
            data-qv-acc="care"
            aria-expanded="${careOpen}"
            aria-controls="qvAccPanel-care"
          >
            <span>Care Instructions</span>
            <span class="qv-acc-icon" aria-hidden="true"></span>
          </button>
          <div
            class="qv-acc-panel ${careOpen ? "is-open" : ""}"
            id="qvAccPanel-care"
            role="region"
            aria-labelledby="qvAccTrigger-care"
            aria-hidden="${!careOpen}"
          >
            <div class="qv-acc-inner">
              <div class="qv-acc-body">
                <ul class="qv-care-list">
                  ${care.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    state.activeQuickViewId = productId;
    const selected = state.selectedVariants[product.id] || product.variants[0]?.label || "";
    const discountPct = getDiscountPercent(product);
    const isWished = state.wishlist.includes(product.id);
    const isLowStock = product.stock <= 5;
    const showSwatchDot = ["Shade", "Finish", "Glaze", "Scent", "Note"].includes(
      product.variantLabel
    );

    dom.quickViewContent.innerHTML = `
      <div class="qv-media">
        ${renderProductVisual(product, selected)}
        ${
          discountPct > 0 || product.isNew
            ? `<div class="card-badges">
                ${discountPct > 0 ? `<span class="badge badge-discount">-${discountPct}%</span>` : ""}
                ${product.isNew ? `<span class="badge badge-new">New</span>` : ""}
              </div>`
            : ""
        }
      </div>

      <div class="qv-details">
        <div class="card-meta">
          <span class="category-tag">${escapeHtml(product.category)}</span>
          <span class="rating">
            <span class="rating-stars" aria-hidden="true">${renderStars(product.rating)}</span>
            <span>${product.rating.toFixed(1)} (${product.reviews} reviews)</span>
          </span>
        </div>

        <h2 class="qv-title" id="quickViewTitle">${escapeHtml(product.name)}</h2>

        <div class="price-row">
          <span class="price-current" style="font-size: 21px;">${formatINR(product.price)}</span>
          ${
            product.mrp
              ? `<span class="price-mrp">${formatINR(product.mrp)}</span>
                 <span class="price-save">${discountPct}% off</span>`
              : ""
          }
        </div>

        <span class="stock-pill ${isLowStock ? "low-stock" : "in-stock"}">
          <span class="stock-dot" aria-hidden="true"></span>
          ${isLowStock ? `Low stock · Only ${product.stock} left` : "In stock · Dispatches in 24 hrs"}
        </span>

        <p class="qv-desc">${escapeHtml(product.description)}</p>

        <ul class="qv-highlights">
          ${product.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>

                <div>
          <div class="qv-label-row">
            <p class="qv-label">${escapeHtml(product.variantLabel)}: <strong>${escapeHtml(
      selected
    )}</strong></p>
            ${
              product.category === "Apparel"
                ? `<button type="button" class="qv-size-link" data-qv-open-size>View full size chart</button>`
                : ""
            }
          </div>
          <div class="variant-group">
            ${product.variants
              .map((v) => {
                const active = v.label === selected;
                const dot = showSwatchDot
                  ? `<span class="variant-swatch" style="background:${escapeHtml(
                      v.color
                    )}" aria-hidden="true"></span>`
                  : "";
                return `<button
                  type="button"
                  class="variant-pill ${active ? "active" : ""}"
                  data-qv-variant="${escapeHtml(v.label)}"
                  aria-pressed="${active}"
                >${dot}${escapeHtml(v.label)}</button>`;
              })
              .join("")}
          </div>
        </div>

        <div class="qv-actions">
          <div class="qty-control qv-qty" aria-label="Quantity">
            <button type="button" class="qty-btn" data-qv-qty="-1" aria-label="Decrease quantity">−</button>
            <span class="qty-val" id="qvQtyVal">${state.qvQuantity}</span>
            <button type="button" class="qty-btn" data-qv-qty="1" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-primary qv-add-btn" id="qvAddBtn">
            Add to Bag · ${formatINR(product.price * state.qvQuantity)}
          </button>
          <button
            type="button"
            class="icon-btn qv-wish-btn ${isWished ? "active" : ""}"
            id="qvWishBtn"
            aria-label="${isWished ? "Remove from wishlist" : "Save to wishlist"}"
            aria-pressed="${isWished}"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path
                d="M12 20.4s-7.2-4.4-9.2-8.7A5.2 5.2 0 0 1 12 6.8a5.2 5.2 0 0 1 9.2 4.9c-2 4.3-9.2 8.7-9.2 8.7Z"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linejoin="round"
              />
            </svg>
                    </button>
        </div>

        ${renderSizeCareAccordion(product)}
      </div>
    `;
  }

  function renderCart() {
    const { subtotal, discount, shipping, total, totalCount, promoInfo } = getCartTotals();

    dom.cartSubtitle.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;

    // Free shipping progress meter
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const unlocked = subtotal >= FREE_SHIPPING_THRESHOLD;

    dom.shippingFill.style.width = `${pct}%`;
    dom.shippingFill.classList.toggle("unlocked", unlocked);
    dom.shippingText.classList.toggle("unlocked", unlocked);
    dom.shippingProgressWrap.setAttribute("aria-valuenow", String(Math.min(subtotal, FREE_SHIPPING_THRESHOLD)));
    dom.shippingText.textContent = unlocked
      ? "Complimentary shipping unlocked on your order."
      : `Add ${formatINR(remaining)} more for free shipping.`;

    if (state.cart.length === 0) {
      dom.cartItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>Your bag is empty</h3>
          <p>Explore our small-batch apparel, accessories, botanical care, and home pieces.</p>
          <button type="button" class="btn btn-primary" id="cartEmptyShopBtn">Explore Collection</button>
        </div>
      `;
      dom.cartFooter.hidden = true;
      return;
    }

    dom.cartFooter.hidden = false;
    dom.cartItemsContainer.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return "";
        const lineTotal = product.price * item.qty;
        return `
          <article class="cart-item" data-cart-key="${escapeHtml(item.key)}">
            <div class="cart-thumb">
              ${renderProductVisual(product, item.variant)}
            </div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <h3 class="cart-item-title">${escapeHtml(product.name)}</h3>
                  <p class="cart-item-variant">${escapeHtml(product.variantLabel)}: ${escapeHtml(
          item.variant
        )} · ${formatINR(product.price)}</p>
                          ${
                    product.stock <= LOW_STOCK_THRESHOLD
                      ? `<p class="cart-stock-warning">Only ${product.stock} left in stock</p>`
                      : ""
                  }
                </div>
                <button
                  type="button"
                  class="item-remove-btn"
                  data-cart-action="remove"
                  data-cart-key="${escapeHtml(item.key)}"
                  aria-label="Remove ${escapeHtml(product.name)} (${escapeHtml(item.variant)})"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-control" aria-label="Quantity for ${escapeHtml(product.name)}">
                  <button
                    type="button"
                    class="qty-btn"
                    data-cart-action="dec"
                    data-cart-key="${escapeHtml(item.key)}"
                    aria-label="Decrease quantity"
                  >−</button>
                  <span class="qty-val">${item.qty}</span>
                  <button
                    type="button"
                    class="qty-btn"
                    data-cart-action="inc"
                    data-cart-key="${escapeHtml(item.key)}"
                    aria-label="Increase quantity"
                  >+</button>
                </div>
                <span class="cart-line-price">${formatINR(lineTotal)}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Totals
    dom.cartSubtotal.textContent = formatINR(subtotal);
    if (promoInfo && discount > 0) {
      dom.cartDiscountRow.hidden = false;
      dom.appliedPromoTag.textContent = state.appliedPromo;
      dom.cartDiscount.textContent = `-${formatINR(discount)}`;
    } else {
      dom.cartDiscountRow.hidden = true;
    }
    dom.cartShipping.textContent = shipping === 0 ? "FREE" : formatINR(shipping);
    dom.cartTotal.textContent = formatINR(total);
  }

  function renderWishlist() {
    const count = state.wishlist.length;
    dom.wishlistSubtitle.textContent = `${count} ${count === 1 ? "item" : "items"}`;

    if (count === 0) {
      dom.wishlistItemsContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>No saved pieces yet</h3>
          <p>Tap the heart icon on any product to keep a curated list of favorites here.</p>
          <button type="button" class="btn btn-outline" id="wishEmptyCloseBtn">Browse Pieces</button>
        </div>
      `;
      return;
    }

    dom.wishlistItemsContainer.innerHTML = state.wishlist
      .map((productId) => {
        const product = getProductById(productId);
        if (!product) return "";
        const selected = state.selectedVariants[product.id] || product.defaultVariant;
        return `
          <article class="cart-item">
            <div class="cart-thumb">
              ${renderProductVisual(product, selected)}
            </div>
            <div class="cart-item-info">
              <div class="cart-item-top">
                <div>
                  <h3 class="cart-item-title">${escapeHtml(product.name)}</h3>
                  <p class="cart-item-variant">${escapeHtml(product.category)} · ${formatINR(
          product.price
        )}</p>
                </div>
                <button
                  type="button"
                  class="item-remove-btn"
                  data-wish-action="remove"
                  data-product-id="${product.id}"
                  aria-label="Remove ${escapeHtml(product.name)} from wishlist"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
              <div class="wish-actions">
                <button
                  type="button"
                  class="btn btn-primary wish-move-btn"
                  data-wish-action="move-to-bag"
                  data-product-id="${product.id}"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  class="link-btn"
                  data-wish-action="quick-view"
                  data-product-id="${product.id}"
                >
                  Details
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCheckoutSummary() {
    const { subtotal, discount, shipping, total, promoInfo } = getCartTotals();
    dom.checkoutItems.innerHTML = state.cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return "";
        return `
          <div class="co-item">
            <div>
              <div class="co-item-name">${escapeHtml(product.name)} × ${item.qty}</div>
              <div class="co-item-meta">${escapeHtml(product.variantLabel)}: ${escapeHtml(
          item.variant
        )}</div>
            </div>
            <strong>${formatINR(product.price * item.qty)}</strong>
          </div>
        `;
      })
      .join("");

    dom.coSubtotal.textContent = formatINR(subtotal);
    if (promoInfo && discount > 0) {
      dom.coDiscountRow.hidden = false;
      dom.coPromoLabel.textContent = state.appliedPromo;
      dom.coDiscount.textContent = `-${formatINR(discount)}`;
    } else {
      dom.coDiscountRow.hidden = true;
    }
    dom.coShipping.textContent = shipping === 0 ? "FREE" : formatINR(shipping);
    dom.coTotal.textContent = formatINR(total);
  }

  /* ========================================================================
     9. Cart & Wishlist Mutations
     ======================================================================== */
  function saveCart() {
    writeStorage(STORAGE_KEYS.cart, state.cart);
  }

  function saveWishlist() {
    writeStorage(STORAGE_KEYS.wishlist, state.wishlist);
  }

    function getProductQtyInCart(productId, excludeKey = "") {
    return state.cart.reduce(
      (sum, item) => (item.productId === productId && item.key !== excludeKey ? sum + item.qty : sum),
      0
    );
  }

  function addToCart(productId, variant, qty = 1, { silent = false } = {}) {
    const product = getProductById(productId);
    if (!product) return false;

    const chosenVariant = variant || state.selectedVariants[productId] || product.defaultVariant;
    const key = `${productId}__${chosenVariant}`;
    const existing = state.cart.find((item) => item.key === key);
    const totalInCart = getProductQtyInCart(productId);

    if (totalInCart >= product.stock) {
      if (!silent) showToast(`Only ${product.stock} in stock for ${product.name}`, "error");
      return false;
    }

    const allowedAdd = Math.min(qty, product.stock - totalInCart);
    if (existing) {
      existing.qty += allowedAdd;
    } else {
      state.cart.push({ key, productId, variant: chosenVariant, qty: allowedAdd });
    }

    saveCart();
    renderHeaderState();
    if (state.activeOverlay === "cart") {
      renderCart();
    }
    if (!silent) {
      showToast(
        allowedAdd < qty
          ? `Added ${allowedAdd} (only ${product.stock} in stock)`
          : `Added to bag — ${product.name} (${chosenVariant})`
      );
    }
    return true;
  }

  function updateCartQty(key, delta) {
    const idx = state.cart.findIndex((item) => item.key === key);
    if (idx === -1) return;

    const item = state.cart[idx];
    const product = getProductById(item.productId);
    const nextQty = item.qty + delta;

    if (delta > 0 && product) {
      const otherQty = getProductQtyInCart(item.productId, key);
      if (otherQty + nextQty > product.stock) {
        showToast(`Only ${product.stock} left in stock for ${product.name}`, "error");
        return;
      }
    }

    if (nextQty <= 0) {
      state.cart.splice(idx, 1);
      showToast(product ? `Removed ${product.name}` : "Item removed");
    } else {
      item.qty = nextQty;
    }
    saveCart();
    renderHeaderState();
    renderCart();
  }
  function removeCartItem(key) {
    const item = state.cart.find((entry) => entry.key === key);
    if (!item) return;
    const product = getProductById(item.productId);
    state.cart = state.cart.filter((entry) => entry.key !== key);
    saveCart();
    renderHeaderState();
    renderCart();
    showToast(product ? `Removed ${product.name}` : "Item removed");
  }

  function toggleWishlist(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const exists = state.wishlist.includes(productId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed from wishlist`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved to wishlist — ${product.name}`);
    }

    saveWishlist();
    renderHeaderState();
    renderProductGrid();
    if (state.activeOverlay === "quickview" && state.activeQuickViewId === productId) {
      renderQuickView(productId);
    }
    if (state.activeOverlay === "wishlist") {
      renderWishlist();
    }
  }

  function setCategory(category) {
    state.category = category;
    renderCategoryControls();
    renderProductGrid();
  }

  function resetAllFilters() {
    state.category = "All";
    state.search = "";
    state.priceRange = "all";
    state.sort = "featured";
    state.onlyNew = false;
    dom.navSearchInput.value = "";
    renderCategoryControls();
    renderProductGrid();
  }
  function saveAddresses() {
    writeStorage(STORAGE_KEYS.addresses, state.addresses);
  }

  function saveOrders() {
    writeStorage(STORAGE_KEYS.orders, state.orders);
  }

  function resetAddressForm() {
    dom.addressForm.reset();
    dom.addrEditId.value = "";
    dom.addressFormHeading.textContent = "Add New Address";
    dom.addressSaveBtn.textContent = "Save Address";
    dom.addressCancelEditBtn.hidden = true;
    dom.addressForm.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    dom.addressForm.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
  }

  function validateAddressForm(form) {
    const fields = [
      { el: form.fullName, err: document.getElementById("errAddrName"), check: (v) => v.trim().length >= 2 || "Enter full name." },
      { el: form.phone, err: document.getElementById("errAddrPhone"), check: (v) => /^[6-9]\d{9}$/.test(v.trim()) || "Enter a valid 10-digit mobile number." },
      { el: form.address, err: document.getElementById("errAddrStreet"), check: (v) => v.trim().length >= 6 || "Enter complete street address." },
      { el: form.city, err: document.getElementById("errAddrCity"), check: (v) => v.trim().length >= 2 || "Enter city." },
      { el: form.state, err: document.getElementById("errAddrState"), check: (v) => v.trim().length >= 2 || "Enter state." },
      { el: form.pinCode, err: document.getElementById("errAddrPin"), check: (v) => /^\d{6}$/.test(v.trim()) || "Enter a valid 6-digit PIN code." },
    ];
    let valid = true;
    let firstInvalid = null;
    fields.forEach(({ el, err, check }) => {
      const res = check(el.value);
      if (res !== true) {
        valid = false;
        el.classList.add("invalid");
        err.textContent = res;
        if (!firstInvalid) firstInvalid = el;
      } else {
        el.classList.remove("invalid");
        err.textContent = "";
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function renderAddresses() {
    if (state.addresses.length === 0) {
      dom.savedAddressesList.innerHTML = `<p class="order-address">No saved addresses yet. Add one below for faster checkout.</p>`;
      return;
    }

    dom.savedAddressesList.innerHTML = state.addresses
      .map(
        (addr) => `
        <article class="address-card ${addr.isDefault ? "is-default" : ""}">
          <div>
            <h4>
              <span>${escapeHtml(addr.fullName)}</span>
              ${addr.isDefault ? `<span class="promo-pill">Default</span>` : ""}
            </h4>
            <p>${escapeHtml(addr.address)}, ${escapeHtml(addr.city)}, ${escapeHtml(addr.state)} – ${escapeHtml(addr.pinCode)}</p>
            <p>Mobile: ${escapeHtml(addr.phone)}</p>
          </div>
          <div class="address-card-actions">
            ${!addr.isDefault ? `<button type="button" class="link-btn" data-addr-action="default" data-addr-id="${addr.id}">Set Default</button>` : ""}
            <button type="button" class="link-btn" data-addr-action="edit" data-addr-id="${addr.id}">Edit</button>
            <button type="button" class="link-btn" data-addr-action="delete" data-addr-id="${addr.id}">Delete</button>
          </div>
        </article>`
      )
      .join("");
  }

  function fillCheckoutFromAddress(addr) {
    if (!addr) return;
    const f = dom.checkoutForm;
    f.fullName.value = addr.fullName;
    f.phone.value = addr.phone;
    f.address.value = addr.address;
    f.city.value = addr.city;
    f.state.value = addr.state;
    f.pinCode.value = addr.pinCode;
    f.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    f.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
  }

  function renderCheckoutAddressSelect() {
    if (!dom.savedAddressSelect) return;
    const options = state.addresses
      .map(
        (a) =>
          `<option value="${a.id}">${escapeHtml(a.fullName)} — ${escapeHtml(a.city)} (${escapeHtml(a.pinCode)})${a.isDefault ? " · Default" : ""}</option>`
      )
      .join("");
    dom.savedAddressSelect.innerHTML = `<option value="">${
      state.addresses.length ? "Choose a saved address…" : "No saved addresses yet"
    }</option>${options}`;
    dom.savedAddressSelect.disabled = state.addresses.length === 0;
  }

  function renderOrders() {
    const count = state.orders.length;
    dom.ordersSubtitle.textContent = `${count} ${count === 1 ? "order" : "orders"}`;

    if (count === 0) {
      dom.ordersListContainer.innerHTML = `
        <div class="drawer-empty">
          <h3>No orders yet</h3>
          <p>Completed orders will appear here so you can review details or reorder anytime.</p>
          <button type="button" class="btn btn-primary" id="ordersEmptyShopBtn">Explore Collection</button>
        </div>`;
      return;
    }

    dom.ordersListContainer.innerHTML = state.orders
      .map((order) => {
        const dt = new Date(order.createdAt).toLocaleString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        });
        const itemsHtml = order.items
          .map(
            (i) =>
              `<li>${escapeHtml(i.name)} (${escapeHtml(i.variant)}) × ${i.qty} — ${formatINR(i.unitPrice * i.qty)}</li>`
          )
          .join("");
        return `
          <article class="order-card">
            <div class="order-card-head">
              <div>
                <p class="order-id">${escapeHtml(order.id)}</p>
                <p class="order-date">${escapeHtml(dt)}</p>
              </div>
              <span class="order-status">${escapeHtml(order.status)}</span>
            </div>
            <ul class="order-items-list">${itemsHtml}</ul>
            <p class="order-address">${escapeHtml(order.address)}</p>
            ${
              order.discount > 0
                ? `<p class="order-date">Discount (${escapeHtml(order.promoCode)}): -${formatINR(order.discount)}</p>`
                : ""
            }
            <div class="order-card-foot">
              <span class="order-total">Total: ${formatINR(order.total)}</span>
              <button type="button" class="btn btn-primary order-reorder-btn" data-reorder-id="${escapeHtml(order.id)}">
                Reorder
              </button>
            </div>
          </article>`;
      })
      .join("");
  }

  function initVoiceSearch() {
    if (!dom.voiceSearchBtn) return;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const defaultPlaceholder = dom.navSearchInput.placeholder;
    let recognition = null;
    let isListening = false;

    function setListeningUI(active) {
      isListening = active;
      dom.voiceSearchBtn.classList.toggle("is-listening", active);
      dom.voiceSearchBtn.setAttribute("aria-pressed", String(active));
      dom.voiceSearchBtn.setAttribute("aria-label", active ? "Stop voice search" : "Search by voice");
      dom.navSearchInput.placeholder = active ? "Listening…" : defaultPlaceholder;
    }

    dom.voiceSearchBtn.addEventListener("click", () => {
      if (!SpeechRec) {
        showToast("Voice search isn't supported in this browser.", "error");
        return;
      }

      if (isListening && recognition) {
        recognition.stop();
        return;
      }

      recognition = new SpeechRec();
      recognition.lang = "en-IN";
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setListeningUI(true);
      recognition.onend = () => setListeningUI(false);

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((res) => res[0].transcript)
          .join(" ")
          .trim();
        dom.navSearchInput.value = transcript;
        state.search = transcript;
        renderProductGrid();
      };

      recognition.onerror = (event) => {
        setListeningUI(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          showToast("Microphone permission denied.", "error");
        } else if (event.error === "no-speech") {
          showToast("No speech detected. Try again.", "error");
        } else {
          showToast("Voice search stopped. Try again.", "error");
        }
      };

      try {
        recognition.start();
      } catch {
        setListeningUI(false);
        showToast("Could not start microphone.", "error");
      }
    });
  }
  /* ========================================================================
     10. Checkout Form Validation
     ======================================================================== */
  function validateCheckoutForm(form) {
    const fields = {
      name: {
        el: form.fullName,
        err: document.getElementById("errName"),
        check: (v) => v.trim().length >= 2 || "Please enter your full name.",
      },
      email: {
        el: form.email,
        err: document.getElementById("errEmail"),
        check: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address.",
      },
      phone: {
        el: form.phone,
        err: document.getElementById("errPhone"),
        check: (v) =>
          /^[6-9]\d{9}$/.test(v.trim()) || "Enter a valid 10-digit Indian mobile number.",
      },
      address: {
        el: form.address,
        err: document.getElementById("errAddress"),
        check: (v) => v.trim().length >= 6 || "Please enter a complete street address.",
      },
      city: {
        el: form.city,
        err: document.getElementById("errCity"),
        check: (v) => v.trim().length >= 2 || "Enter your city.",
      },
      state: {
        el: form.state,
        err: document.getElementById("errState"),
        check: (v) => v.trim().length >= 2 || "Enter your state.",
      },
      pin: {
        el: form.pinCode,
        err: document.getElementById("errPin"),
        check: (v) => /^\d{6}$/.test(v.trim()) || "Enter a valid 6-digit PIN code.",
      },
    };

    let valid = true;
    let firstInvalid = null;

    Object.values(fields).forEach(({ el, err, check }) => {
      const result = check(el.value);
      if (result !== true) {
        valid = false;
        el.classList.add("invalid");
        err.textContent = result;
        if (!firstInvalid) firstInvalid = el;
      } else {
        el.classList.remove("invalid");
        err.textContent = "";
      }
    });

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }
  function validateAuthForm(form) {
    const fields = [
      {
        el: form.email,
        err: document.getElementById("errAuthEmail"),
        check: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address.",
      },
      {
        el: form.password,
        err: document.getElementById("errAuthPassword"),
        check: (v) =>
          v.trim().length >= 6 || "Password must be at least 6 characters.",
      },
    ];

    let valid = true;
    let firstInvalid = null;

    fields.forEach(({ el, err, check }) => {
      const result = check(el.value);
      if (result !== true) {
        valid = false;
        el.classList.add("invalid");
        err.textContent = result;
        if (!firstInvalid) firstInvalid = el;
      } else {
        el.classList.remove("invalid");
        err.textContent = "";
      }
    });

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function generateOrderId() {
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `KORA-${year}-${rand}`;
  }

  function getEstimatedDeliveryDate() {
    const eta = new Date();
    eta.setDate(eta.getDate() + 4);
    return eta.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  }

  /* ========================================================================
     11. Event Wiring
     ======================================================================== */
  function bindEvents() {
    // Scroll shadow on sticky navbar
    window.addEventListener(
      "scroll",
      () => {
        dom.siteHeader.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Category pill clicks across navbar, mobile strip, and toolbar
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-category]");
      if (!catBtn) return;
      setCategory(catBtn.dataset.category);
      if (catBtn.closest("#navCategories") || catBtn.closest("#mobileNavCategories")) {
        dom.catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    // Live search
    dom.navSearchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProductGrid();
    });

    dom.searchClearBtn.addEventListener("click", () => {
      state.search = "";
      dom.navSearchInput.value = "";
      dom.navSearchInput.focus();
      renderProductGrid();
    });

    // Theme toggle
    dom.themeToggleBtn.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Hero buttons
    dom.heroShopBtn.addEventListener("click", () => {
      dom.catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    dom.heroNewArrivalsBtn.addEventListener("click", () => {
      state.category = "All";
      state.onlyNew = true;
      renderCategoryControls();
      renderProductGrid();
      dom.catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // Toolbar filters
    dom.newArrivalsToggle.addEventListener("click", () => {
      state.onlyNew = !state.onlyNew;
      renderProductGrid();
    });

    dom.priceFilter.addEventListener("change", (e) => {
      state.priceRange = e.target.value;
      renderProductGrid();
    });

    dom.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProductGrid();
    });

    dom.activeFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-clear-filter]");
      if (!btn) return;
      const key = btn.dataset.clearFilter;
      if (key === "all") {
        resetAllFilters();
      } else if (key === "category") {
        state.category = "All";
        renderCategoryControls();
        renderProductGrid();
      } else if (key === "search") {
        state.search = "";
        dom.navSearchInput.value = "";
        renderProductGrid();
      } else if (key === "onlyNew") {
        state.onlyNew = false;
        renderProductGrid();
      } else if (key === "priceRange") {
        state.priceRange = "all";
        renderProductGrid();
      }
    });

    dom.resetFiltersBtn.addEventListener("click", resetAllFilters);

    // Product Grid Delegation
    dom.productGrid.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (!actionEl) return;

      const action = actionEl.dataset.action;
      const productId = actionEl.dataset.productId;

      if (action === "select-variant") {
        const variant = actionEl.dataset.variant;
        state.selectedVariants[productId] = variant;
        const card = actionEl.closest(".product-card");
        const product = getProductById(productId);
        if (card && product) {
          card.querySelectorAll(".variant-pill").forEach((pill) => {
            const active = pill.dataset.variant === variant;
            pill.classList.toggle("active", active);
            pill.setAttribute("aria-pressed", String(active));
          });
          // Live-update studio SVG color swatch
          const media = card.querySelector(".card-media");
          const existingGraphic = media.querySelector("svg, img");
          if (existingGraphic && !product.image) {
            const temp = document.createElement("div");
            temp.innerHTML = renderProductVisual(product, variant);
            existingGraphic.replaceWith(temp.firstElementChild);
          }
        }
      } else if (action === "toggle-wishlist") {
        e.stopPropagation();
        toggleWishlist(productId);
      } else if (action === "add-to-cart") {
        addToCart(productId, state.selectedVariants[productId], 1);
            } else if (action === "quick-view") {
        state.qvQuantity = 1;
        state.qvOpenPanels = { size: false, care: false };
        renderQuickView(productId);
        openOverlay("quickview");
      }
    });

    // Quick View Modal Delegation
    dom.quickViewContent.addEventListener("click", (e) => {
      const productId = state.activeQuickViewId;
      const product = getProductById(productId);
      if (!product) return;

      const variantBtn = e.target.closest("[data-qv-variant]");
      if (variantBtn) {
        state.selectedVariants[productId] = variantBtn.dataset.qvVariant;
        renderQuickView(productId);
        renderProductGrid();
        return;
      }

           const qtyBtn = e.target.closest("[data-qv-qty]");
      if (qtyBtn) {
        const delta = Number(qtyBtn.dataset.qvQty);
        const maxQty = Math.max(1, product.stock);
        const desired = state.qvQuantity + delta;
        if (delta > 0 && desired > maxQty) {
          showToast(`Only ${product.stock} left in stock`, "error");
          return;
        }
        state.qvQuantity = Math.max(1, Math.min(maxQty, desired));
        const qtyEl = document.getElementById("qvQtyVal");
        const addBtn = document.getElementById("qvAddBtn");
        if (qtyEl) qtyEl.textContent = String(state.qvQuantity);
        if (addBtn) {
          addBtn.textContent = `Add to Bag · ${formatINR(product.price * state.qvQuantity)}`;
        }
        return;
      }

      if (e.target.closest("#qvAddBtn")) {
        addToCart(productId, state.selectedVariants[productId], state.qvQuantity);
        openOverlay("cart");
        return;
      }

             if (e.target.closest("#qvWishBtn")) {
        toggleWishlist(productId);
        return;
      }

      const accTrigger = e.target.closest("[data-qv-acc]");
      if (accTrigger) {
        const key = accTrigger.dataset.qvAcc;
        const isOpen = !state.qvOpenPanels[key];
        state.qvOpenPanels[key] = isOpen;
        accTrigger.setAttribute("aria-expanded", String(isOpen));
        const panel = document.getElementById(`qvAccPanel-${key}`);
        if (panel) {
          panel.classList.toggle("is-open", isOpen);
          panel.setAttribute("aria-hidden", String(!isOpen));
        }
        return;
      }

      if (e.target.closest("[data-qv-open-size]")) {
        state.qvOpenPanels.size = true;
        const trigger = document.getElementById("qvAccTrigger-size");
        const panel = document.getElementById("qvAccPanel-size");
        if (trigger) trigger.setAttribute("aria-expanded", "true");
        if (panel) {
          panel.classList.add("is-open");
          panel.setAttribute("aria-hidden", "false");
        }
        trigger?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    // Drawer open / close
    
    dom.cartOpenBtn.addEventListener("click", () => openOverlay("cart"));
    dom.cartCloseBtn.addEventListener("click", closeAllOverlays);
    dom.wishlistOpenBtn.addEventListener("click", () => openOverlay("wishlist"));
    dom.wishlistCloseBtn.addEventListener("click", closeAllOverlays);
    dom.quickViewCloseBtn.addEventListener("click", closeAllOverlays);
    dom.checkoutCloseBtn.addEventListener("click", closeAllOverlays);
    dom.authOpenBtn.addEventListener("click", () => openOverlay("auth"));
    dom.authCloseBtn.addEventListener("click", closeAllOverlays);
        dom.ordersOpenBtn.addEventListener("click", () => openOverlay("orders"));
    dom.ordersCloseBtn.addEventListener("click", closeAllOverlays);
    dom.addressesOpenBtn.addEventListener("click", () => openOverlay("addresses"));
    dom.addressesCloseBtn.addEventListener("click", closeAllOverlays);
    dom.manageAddressesBtn.addEventListener("click", () => openOverlay("addresses"));

    // Checkout saved-address auto-fill selector
    dom.savedAddressSelect.addEventListener("change", (e) => {
      const addr = state.addresses.find((a) => a.id === e.target.value);
      if (addr) {
        fillCheckoutFromAddress(addr);
        showToast(`Filled address for ${addr.fullName}`);
      }
    });

    // Saved Addresses CRUD
    dom.addressForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateAddressForm(dom.addressForm)) return;

      const editId = dom.addrEditId.value;
      const shouldBeDefault = dom.addrSetDefault.checked || state.addresses.length === 0;

      if (shouldBeDefault) {
        state.addresses.forEach((a) => (a.isDefault = false));
      }

      const payload = {
        fullName: dom.addressForm.fullName.value.trim(),
        phone: dom.addressForm.phone.value.trim(),
        address: dom.addressForm.address.value.trim(),
        city: dom.addressForm.city.value.trim(),
        state: dom.addressForm.state.value.trim(),
        pinCode: dom.addressForm.pinCode.value.trim(),
        isDefault: shouldBeDefault,
      };

      if (editId) {
        const idx = state.addresses.findIndex((a) => a.id === editId);
        if (idx !== -1) {
          state.addresses[idx] = { ...state.addresses[idx], ...payload };
        }
        showToast("Address updated");
      } else {
        state.addresses.push({ id: `addr_${Date.now()}`, ...payload });
        showToast("Address saved");
      }

      if (!state.addresses.some((a) => a.isDefault) && state.addresses.length > 0) {
        state.addresses[0].isDefault = true;
      }

      saveAddresses();
      resetAddressForm();
      renderAddresses();
      renderCheckoutAddressSelect();
    });

    dom.addressCancelEditBtn.addEventListener("click", resetAddressForm);

    dom.savedAddressesList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-addr-action]");
      if (!btn) return;
      const id = btn.dataset.addrId;
      const action = btn.dataset.addrAction;
      const addr = state.addresses.find((a) => a.id === id);
      if (!addr) return;

      if (action === "default") {
        state.addresses.forEach((a) => (a.isDefault = a.id === id));
        saveAddresses();
        renderAddresses();
        renderCheckoutAddressSelect();
        showToast("Default address updated");
      } else if (action === "edit") {
        dom.addrEditId.value = addr.id;
        dom.addressForm.fullName.value = addr.fullName;
        dom.addressForm.phone.value = addr.phone;
        dom.addressForm.address.value = addr.address;
        dom.addressForm.city.value = addr.city;
        dom.addressForm.state.value = addr.state;
        dom.addressForm.pinCode.value = addr.pinCode;
        dom.addrSetDefault.checked = addr.isDefault;
        dom.addressFormHeading.textContent = "Edit Address";
        dom.addressSaveBtn.textContent = "Update Address";
        dom.addressCancelEditBtn.hidden = false;
        dom.addressForm.fullName.focus();
      } else if (action === "delete") {
        state.addresses = state.addresses.filter((a) => a.id !== id);
        if (!state.addresses.some((a) => a.isDefault) && state.addresses.length > 0) {
          state.addresses[0].isDefault = true;
        }
        saveAddresses();
        if (dom.addrEditId.value === id) resetAddressForm();
        renderAddresses();
        renderCheckoutAddressSelect();
        showToast("Address deleted");
      }
    });

    // Order History actions (Empty CTA + Reorder)
    dom.ordersListContainer.addEventListener("click", (e) => {
      if (e.target.closest("#ordersEmptyShopBtn")) {
        closeAllOverlays();
        dom.catalogSection.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const reorderBtn = e.target.closest("[data-reorder-id]");
      if (!reorderBtn) return;
      const order = state.orders.find((o) => o.id === reorderBtn.dataset.reorderId);
      if (!order) return;

      let addedCount = 0;
      order.items.forEach((item) => {
        if (addToCart(item.productId, item.variant, item.qty, { silent: true })) {
          addedCount += 1;
        }
      });

      openOverlay("cart");
      showToast(
        addedCount > 0
          ? `Added items from ${order.id} to your bag`
          : "Items from this order are currently at max stock",
        addedCount > 0 ? "default" : "error"
      );
    });
    dom.backdrop.addEventListener("click", closeAllOverlays);
    
    
    // Sign-In / Sign-Out
    dom.authForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateAuthForm(dom.authForm)) return;

      state.user = { email: dom.authForm.email.value.trim() };
      writeStorage(STORAGE_KEYS.user, state.user);
      dom.authForm.reset();
      renderHeaderState();
      closeAllOverlays();
      showToast(`Signed in as ${state.user.email}`);
    });

    dom.authForm.addEventListener("input", (e) => {
      if (e.target.classList.contains("invalid")) {
        e.target.classList.remove("invalid");
        const errEl = e.target.closest(".field")?.querySelector(".field-error");
        if (errEl) errEl.textContent = "";
      }
    });

    dom.signOutBtn.addEventListener("click", () => {
      state.user = null;
      writeStorage(STORAGE_KEYS.user, null);
      renderHeaderState();
      closeAllOverlays();
      showToast("Signed out");
    });

    // Cart Drawer Delegation
    dom.cartItemsContainer.addEventListener("click", (e) => {
      if (e.target.closest("#cartEmptyShopBtn")) {
        closeAllOverlays();
        dom.catalogSection.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const btn = e.target.closest("[data-cart-action]");
      if (!btn) return;
      const key = btn.dataset.cartKey;
      const action = btn.dataset.cartAction;
      if (action === "inc") updateCartQty(key, 1);
      if (action === "dec") updateCartQty(key, -1);
      if (action === "remove") removeCartItem(key);
    });

    // Wishlist Drawer Delegation
    dom.wishlistItemsContainer.addEventListener("click", (e) => {
      if (e.target.closest("#wishEmptyCloseBtn")) {
        closeAllOverlays();
        return;
      }

      const btn = e.target.closest("[data-wish-action]");
      if (!btn) return;
      const productId = btn.dataset.productId;
      const action = btn.dataset.wishAction;

      if (action === "remove") {
        toggleWishlist(productId);
      } else if (action === "move-to-bag") {
        addToCart(productId, state.selectedVariants[productId], 1);
      } else if (action === "quick-view") {
        state.qvQuantity = 1;
        renderQuickView(productId);
        openOverlay("quickview");
      }
    });

    // Promo code form
    dom.promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = dom.promoInput.value.trim().toUpperCase();
      dom.promoFeedback.hidden = false;

      if (!raw) {
        dom.promoFeedback.className = "promo-feedback error";
        dom.promoFeedback.textContent = "Please enter a promo code.";
        return;
      }

      if (PROMO_CODES[raw]) {
        state.appliedPromo = raw;
        writeStorage(STORAGE_KEYS.promo, raw);
        dom.promoInput.value = "";
        dom.promoFeedback.className = "promo-feedback success";
        dom.promoFeedback.textContent = `Code ${raw} applied — ${PROMO_CODES[raw].label}.`;
        renderCart();
        showToast(`Promo ${raw} applied`);
      } else {
        dom.promoFeedback.className = "promo-feedback error";
        dom.promoFeedback.textContent = "Invalid code. Try SAVE10 for 10% off.";
      }
    });

    dom.removePromoBtn.addEventListener("click", () => {
      state.appliedPromo = "";
      writeStorage(STORAGE_KEYS.promo, "");
      dom.promoFeedback.hidden = true;
      renderCart();
      showToast("Promo code removed");
    });

    // Checkout trigger & submit
    dom.checkoutOpenBtn.addEventListener("click", () => {
      if (state.cart.length === 0) return;
      openOverlay("checkout");
    });

    dom.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateCheckoutForm(dom.checkoutForm)) return;

       const { subtotal, discount, shipping, total } = getCartTotals();
      const orderId = generateOrderId();
      const paymentMethod = dom.checkoutForm.paymentMethod.value;
      const email = dom.checkoutForm.email.value.trim();
      const name = dom.checkoutForm.fullName.value.trim();
      const address = dom.checkoutForm.address.value.trim();
      const city = dom.checkoutForm.city.value.trim();
      const stateVal = dom.checkoutForm.state.value.trim();
      const pin = dom.checkoutForm.pinCode.value.trim();

      dom.confirmEmail.textContent = email;
      dom.confirmOrderId.textContent = orderId;
      dom.confirmDeliveryDate.textContent = `By ${getEstimatedDeliveryDate()}`;
      dom.confirmTotal.textContent = formatINR(total);
      dom.confirmPayment.textContent =
        paymentMethod === "COD" ? "Cash on Delivery" : `${paymentMethod} (Simulated)`;
      dom.confirmAddress.textContent = `Shipping to: ${name}, ${address}, ${city}, ${stateVal} – ${pin}`;
            // Save completed order to localStorage order history before clearing cart
      state.orders.unshift({
        id: orderId,
        createdAt: new Date().toISOString(),
        items: state.cart.map((item) => {
          const p = getProductById(item.productId);
          return {
            productId: item.productId,
            name: p ? p.name : item.productId,
            variant: item.variant,
            qty: item.qty,
            unitPrice: p ? p.price : 0,
          };
        }),
        address: `${name}, ${address}, ${city}, ${stateVal} – ${pin}`,
        subtotal,
        discount,
        promoCode: discount > 0 ? state.appliedPromo : "",
        shipping,
        total,
        status: "Confirmed",
      });
      saveOrders();
      // Clear cart & promo code after simulated order confirmation
      state.cart = [];
      state.appliedPromo = "";
      saveCart();
      writeStorage(STORAGE_KEYS.promo, "");
      dom.promoFeedback.hidden = true;
      dom.checkoutForm.reset();
      renderHeaderState();

      dom.checkoutFormView.hidden = true;
      dom.checkoutConfirmView.hidden = false;
      showToast(`Order ${orderId} confirmed`);
    });

    dom.confirmDoneBtn.addEventListener("click", () => {
      closeAllOverlays();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Clear field validation error while typing
    dom.checkoutForm.addEventListener("input", (e) => {
      if (e.target.classList.contains("invalid")) {
        e.target.classList.remove("invalid");
        const errEl = e.target.closest(".field")?.querySelector(".field-error");
        if (errEl) errEl.textContent = "";
      }
    });

    // Keyboard shortcuts (Escape closes overlays)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeOverlay) {
        closeAllOverlays();
      }
    });
  }
    function initSalePopup() {
    const SALE_POPUP_KEY = "kora_sale_popup_shown_v1";
    const SALE_CODE = "SAVE10";

    const saleBackdrop = document.getElementById("saleBackdrop");
    const saleModal = document.getElementById("salePopupModal");
    const closeBtn = document.getElementById("saleModalCloseBtn");
    const copyBtn = document.getElementById("saleCopyCodeBtn");
    const feedback = document.getElementById("saleCopyFeedback");
    const shopLink = document.getElementById("saleShopLink");

    if (!saleBackdrop || !saleModal) return;

    let lastFocused = null;

    function hasBeenShown() {
      try {
        return sessionStorage.getItem(SALE_POPUP_KEY) === "1";
      } catch {
        return false;
      }
    }

    function markShown() {
      try {
        sessionStorage.setItem(SALE_POPUP_KEY, "1");
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }

    function openSalePopup() {
      const anyOtherOpen =
        state.activeOverlay ||
        (dom.backdrop && !dom.backdrop.hidden) ||
        !document.getElementById("authModal")?.hidden;
      if (anyOtherOpen) return;

      lastFocused = document.activeElement;
      markShown();
      saleBackdrop.hidden = false;
      saleModal.hidden = false;
      document.body.classList.add("no-scroll");
      closeBtn?.focus();
    }

    function closeSalePopup() {
      if (saleModal.hidden) return;
      saleModal.hidden = true;
      saleBackdrop.hidden = true;
      if (!state.activeOverlay && (!dom.backdrop || dom.backdrop.hidden)) {
        document.body.classList.remove("no-scroll");
      }
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    closeBtn?.addEventListener("click", closeSalePopup);
    saleBackdrop.addEventListener("click", closeSalePopup);

    shopLink?.addEventListener("click", () => {
      closeSalePopup();
      dom.catalogSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    copyBtn?.addEventListener("click", async () => {
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(SALE_CODE);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        const temp = document.createElement("textarea");
        temp.value = SALE_CODE;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand("copy");
        } catch {
          copied = false;
        }
        temp.remove();
      }

      copyBtn.textContent = copied ? "Copied!" : SALE_CODE;
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = copied
          ? "SAVE10 copied — apply it in your bag at checkout."
          : "Select and copy SAVE10 to use at checkout.";
      }
      if (copied && typeof showToast === "function") {
        showToast("Copied promo code SAVE10");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !saleModal.hidden) {
        closeSalePopup();
      }
    });

    if (!hasBeenShown()) {
      window.setTimeout(openSalePopup, 1500);
    }
  }

 

  /* ========================================================================
     12. Initialization
     ======================================================================== */
  function init() {
    applyTheme(state.theme);
    renderCategoryControls();
    renderHeaderState();
    renderProductGrid();
    bindEvents();
    initVoiceSearch(); 
  }

  init();
  initSalePopup();
})();
