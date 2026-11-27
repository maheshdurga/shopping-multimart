/**
 * PRODEX - Premium E-Commerce Product Database
 * Curated catalog with rich metadata, multiple imagery angles, and specifications.
 */

const PRODUCTS = [
  {
    id: "p1",
    name: "Acoustic Horizon ANC Headphones",
    category: "Acoustics",
    categorySlug: "acoustics",
    price: 189,
    originalPrice: 249,
    discount: 24,
    rating: 4.9,
    reviewsCount: 184,
    badge: "Best Seller",
    badgeType: "bestseller",
    images: [
      "assets/images/products/p1_1.jpg",
      "assets/images/products/p1_2.jpg"
    ],
    shortDesc: "Bespoke studio-grade over-ear headphones with active noise cancellation and anodized aluminum accents.",
    description: "Engineered for pure acoustic transparency, the Acoustic Horizon combines 40mm bio-cellulose dynamic drivers with hybrid active noise cancellation. Wrapped in breathable lambskin memory foam and finished with precision-machined aluminum hardware, it delivers an expansive soundstage with up to 38 hours of playtime.",
    features: [
      "Hybrid Active Noise Cancellation with Transparency Mode",
      "Custom 40mm Bio-Cellulose High-Resolution Drivers",
      "38-Hour Battery Life with 15-min Fast Charge for 5 hours",
      "Ultra-low latency Bluetooth 5.3 with multipoint pairing",
      "Acoustic chamber tuned for warm bass and crystalline highs"
    ],
    specs: {
      "Frequency Response": "10 Hz - 40,000 Hz",
      "Driver Size": "40 mm Dynamic Bio-Cellulose",
      "Weight": "260 grams",
      "Connectivity": "Bluetooth 5.3 / 3.5mm Aux / USB-C Audio",
      "Battery Life": "38 Hours (ANC On)"
    },
    colors: ["#1E2235", "#C0E1D2", "#F6F4E8"],
    stock: 12,
    isFeatured: true,
    isTrending: true,
    isNew: false
  },
  {
    id: "p2",
    name: "Orbital Sphere Ambient Glow Lamp",
    category: "Living & Lighting",
    categorySlug: "living",
    price: 115,
    originalPrice: 145,
    discount: 21,
    rating: 4.8,
    reviewsCount: 92,
    badge: "Trending",
    badgeType: "trending",
    images: [
      "assets/images/products/p2_1.jpg",
      "assets/images/products/p2_2.jpg"
    ],
    shortDesc: "Sculptural hand-blown frosted glass sphere resting on an architectural warm stone base.",
    description: "The Orbital Sphere Lamp transforms your interior sanctuary with soothing diffused illumination. Featuring step-less touch dimming from warm sunset amber to daylight clarity, this statement piece embodies poetic minimalism and calming presence.",
    features: [
      "Hand-blown frosted borosilicate glass globe",
      "Architectural mineral composite base with soft-touch finish",
      "Stepless capacitive touch dimming (1% - 100%)",
      "Warm-glow LED with 2200K - 3000K tunable ambiance",
      "Braided fabric cable with tactile inline power toggle"
    ],
    specs: {
      "Dimensions": "220 mm diameter x 240 mm height",
      "Light Source": "Integrated Warm-Spectrum LED (9W)",
      "Luminous Flux": "650 Lumens",
      "Materials": "Borosilicate Glass, Mineral Composite",
      "Power": "USB-C 12V Fast Adapter (Included)"
    },
    colors: ["#F6F4E8", "#C0E1D2", "#DC9B9B"],
    stock: 8,
    isFeatured: true,
    isTrending: true,
    isNew: true
  },
  {
    id: "p3",
    name: "Artisanal Matte Ceramic Pour-Over",
    category: "Ceramics",
    categorySlug: "ceramics",
    price: 48,
    originalPrice: 65,
    discount: 26,
    rating: 4.9,
    reviewsCount: 127,
    badge: "Editor's Choice",
    badgeType: "editor",
    images: [
      "assets/images/products/p3_1.jpg",
      "assets/images/products/p3_2.jpg"
    ],
    shortDesc: "Hand-thrown stoneware dripper with internal spiral ribbing for uniform brew extraction.",
    description: "Crafted by master artisans in small batches, our Matte Ceramic Pour-Over offers the ultimate ritual for specialty coffee enthusiasts. The calibrated 60-degree conical geometry and 12-channel internal ribbing guarantee optimal water flow and maximum flavor profile clarity.",
    features: [
      "Hand-glazed lead-free stoneware ceramic",
      "Internal spiral extraction fluting for steady extraction",
      "Thermal mass retention maintains stable brew temperature",
      "Dishwasher and food-grade safe certified",
      "Includes natural bamboo dripper base rest"
    ],
    specs: {
      "Capacity": "1 - 4 Cups (V60 02 Standard Filters)",
      "Material": "High-fired Stoneware Ceramic & Bamboo",
      "Weight": "380 grams",
      "Origin": "Handcrafted Small-batch Studio",
      "Care": "Dishwasher safe dripper; wipe-clean base"
    },
    colors: ["#E5EEE4", "#C0E1D2", "#DC9B9B"],
    stock: 19,
    isFeatured: true,
    isTrending: false,
    isNew: false
  },
  {
    id: "p4",
    name: "Nordic Ergonomic Split Keyboard",
    category: "Workspace",
    categorySlug: "workspace",
    price: 165,
    originalPrice: 199,
    discount: 17,
    rating: 4.7,
    reviewsCount: 76,
    badge: "New Arrival",
    badgeType: "new",
    images: [
      "assets/images/products/p4_1.jpg",
      "assets/images/products/p4_2.jpg"
    ],
    shortDesc: "Ortholinear split mechanical keyboard with hot-swappable switches and CNC aluminum chassis.",
    description: "Redefine ergonomic comfort and desk aesthetics. The Nordic Split Keyboard features an ortholinear column stagger that aligns with natural finger motion, reducing wrist pronation. Outfitted with factory-lubricated silent linear switches and custom PBT keycaps.",
    features: [
      "Dual split module design with magnetic tenting legs",
      "Factory-lubed Gateron Pro Silent Yellow mechanical switches",
      "Hot-swappable PCB supporting 3-pin & 5-pin MX switches",
      "Low-profile PBT dye-sub keycaps with ergonomic sculpting",
      "Tri-mode connectivity: 2.4GHz, Bluetooth 5.2, & USB-C"
    ],
    specs: {
      "Layout": "60% Split Ortholinear (64 Keys)",
      "Battery Life": "Up to 300 hours (Backlight Off)",
      "Chassis": "CNC Bead-blasted Anodized Aluminum",
      "Weight": "720 grams combined",
      "Compatibility": "macOS, Windows, iOS, Android, Linux"
    },
    colors: ["#F6F4E8", "#9FA0FF", "#1E2235"],
    stock: 6,
    isFeatured: true,
    isTrending: true,
    isNew: true
  },
  {
    id: "p5",
    name: "Bauhaus Chronograph Minimalist Watch",
    category: "Accessories",
    categorySlug: "accessories",
    price: 210,
    originalPrice: 280,
    discount: 25,
    rating: 5.0,
    reviewsCount: 204,
    badge: "Exclusive",
    badgeType: "exclusive",
    images: [
      "assets/images/products/p5_1.jpg",
      "assets/images/products/p5_2.jpg"
    ],
    shortDesc: "Swiss quartz precision timepiece featuring an ultra-slim 7mm profile and Italian vegetable-tanned strap.",
    description: "A tribute to purposeful Bauhaus reductionism. The Bauhaus Chronograph balances pristine symmetry with discreet complications. Features domed sapphire crystal with anti-reflective coating and a surgical-grade 316L stainless steel case.",
    features: [
      "Swiss Ronda 5030.D Precision Quartz Movement",
      "Scratch-resistant domed sapphire crystal with anti-reflective AR",
      "Water resistant to 5 ATM (50 meters)",
      "Handcrafted Italian vegetable-tanned full-grain leather strap",
      "Subtle sub-dials with date window and 1/10th second chronograph"
    ],
    specs: {
      "Case Diameter": "39 mm",
      "Case Thickness": "7.2 mm Ultra-Slim",
      "Strap Width": "20 mm Quick-Release",
      "Glass": "Domed Sapphire Crystal",
      "Warranty": "5-Year International Manufacturer Warranty"
    },
    colors: ["#1E2235", "#C0E1D2", "#DC9B9B"],
    stock: 14,
    isFeatured: true,
    isTrending: false,
    isNew: false
  },
  {
    id: "p6",
    name: "Sculpted Walnut Acoustic Sound Dock",
    category: "Acoustics",
    categorySlug: "acoustics",
    price: 139,
    originalPrice: 175,
    discount: 20,
    rating: 4.8,
    reviewsCount: 63,
    badge: "Popular",
    badgeType: "popular",
    images: [
      "assets/images/products/p6_1.jpg",
      "assets/images/products/p6_2.jpg"
    ],
    shortDesc: "Natural walnut passive acoustic resonance speaker with integrated Qi wireless fast charger.",
    description: "Harnessing the natural harmonic qualities of American Black Walnut, this acoustic sound dock elevates sound clarity without cords or batteries. Simply dock your smartphone to experience 2.5x natural acoustic amplification, accompanied by high-speed 15W wireless charging.",
    features: [
      "Precision CNC-sculpted solid American Black Walnut",
      "Exponential acoustic horn curvature amplifies volume naturally",
      "Built-in 15W Qi-certified rapid wireless charging pad",
      "Non-slip weighted cork base protects fine desk surfaces",
      "Zero electronic noise interference or distortion"
    ],
    specs: {
      "Dimensions": "180 x 95 x 65 mm",
      "Material": "Solid FSC-Certified Walnut, Portuguese Cork",
      "Wireless Output": "5W / 7.5W / 10W / 15W Intelligent Qi",
      "Amplification": "+14 dB Natural Passive Sound Boost",
      "Weight": "490 grams"
    },
    colors: ["#9FA0FF", "#F6F4E8", "#1E2235"],
    stock: 11,
    isFeatured: false,
    isTrending: true,
    isNew: false
  },
  {
    id: "p7",
    name: "Terracotta Fluted Planter Vase",
    category: "Living & Lighting",
    categorySlug: "living",
    price: 42,
    originalPrice: 55,
    discount: 24,
    rating: 4.6,
    reviewsCount: 88,
    badge: "Trending",
    badgeType: "trending",
    images: [
      "assets/images/products/p7_1.jpg",
      "assets/images/products/p7_2.jpg"
    ],
    shortDesc: "Architectural fluted stoneware vase with natural mineral wash finish for dried botanical arrangements.",
    description: "Add timeless tactile warmth to credenzas, dining tables, or bedside stands. Hand-pressed fluted terracotta creates gentle light play throughout the day, coated with a waterproof matte glaze on the interior.",
    features: [
      "Natural kiln-fired terracotta with mineral patina",
      "Interior waterproof sealing glaze for fresh floral stems",
      "Architectural vertical fluting for tactile dimension",
      "Felted soft pads on base to avoid tabletop abrasions",
      "Naturally porous exterior breathes and ages gracefully"
    ],
    specs: {
      "Height": "240 mm",
      "Diameter": "130 mm",
      "Weight": "890 grams",
      "Capacity": "1.2 Liters",
      "Finish": "Matte Terracotta Mineral Wash"
    },
    colors: ["#DC9B9B", "#F6F4E8", "#C0E1D2"],
    stock: 22,
    isFeatured: false,
    isTrending: true,
    isNew: false
  },
  {
    id: "p8",
    name: "Weatherproof Modular Commuter Pack",
    category: "Accessories",
    categorySlug: "accessories",
    price: 128,
    originalPrice: 160,
    discount: 20,
    rating: 4.9,
    reviewsCount: 310,
    badge: "Best Seller",
    badgeType: "bestseller",
    images: [
      "assets/images/products/p8_1.jpg",
      "assets/images/products/p8_2.jpg"
    ],
    shortDesc: "Ultra-clean rolltop backpack crafted from recycled ocean nylon with magnetic Fidlock closures.",
    description: "Designed for the urban nomad who values form and durability. The Modular Commuter Pack protects tech gear in tropical downpours with taped seams and waterproof YKK Aquaguard zippers. Features a dedicated 16-inch suspended laptop cradle.",
    features: [
      "100% Recycled 840D Ballistic Ocean Bound Nylon",
      "Fidlock German magnetic V-buckles for one-handed entry",
      "Suspended false-bottom laptop sleeve fits up to 16-inch MacBook Pro",
      "Ergonomic dual-density EVA foam shoulder straps",
      "Luggage pass-through strap and concealed passport pocket"
    ],
    specs: {
      "Volume": "22L expandable to 26L",
      "Dimensions": "480 x 300 x 160 mm",
      "Weight": "940 grams",
      "Laptop Cradle": "Fits devices up to 380 x 260 mm",
      "Weather Resistance": "IPX4 Stormproof Coated"
    },
    colors: ["#1E2235", "#C0E1D2", "#9FA0FF"],
    stock: 15,
    isFeatured: true,
    isTrending: false,
    isNew: false
  },
  {
    id: "p9",
    name: "Organic Stoneware Matcha Bowl Set",
    category: "Ceramics",
    categorySlug: "ceramics",
    price: 54,
    originalPrice: 70,
    discount: 23,
    rating: 4.8,
    reviewsCount: 115,
    badge: "Staff Pick",
    badgeType: "editor",
    images: [
      "assets/images/products/p9_1.jpg",
      "assets/images/products/p9_2.jpg"
    ],
    shortDesc: "Complete ceremonial Japanese chawan matcha set with golden bamboo whisk and handcrafted scoop.",
    description: "Indulge in mindful mornings with our ceremonial chawan bowl, hand-thrown with a gently contoured lip and textured base. Accompanied by a 100-prong golden bamboo chasen whisk, carved chashaku scoop, and ceramic whisk keeper.",
    features: [
      "Hand-thrown heavy stoneware chawan bowl",
      "100-prong artisan-carved golden bamboo whisk (chasen)",
      "Traditional bamboo measuring scoop (chashaku)",
      "Stoneware whisk shaping keeper to maintain prong curl",
      "Packaged in a reusable rigid presentation gift box"
    ],
    specs: {
      "Bowl Capacity": "420 ml",
      "Bowl Dimensions": "120 mm diameter x 75 mm height",
      "Whisk Material": "Sustainable Golden Moso Bamboo",
      "Finish": "Textured Speckled Glaze with Mint Hue",
      "Safe": "Lead & Cadmium Free Certified"
    },
    colors: ["#C0E1D2", "#E5EEE4", "#F6F4E8"],
    stock: 17,
    isFeatured: false,
    isTrending: true,
    isNew: false
  },
  {
    id: "p10",
    name: "Precision Anodized Monitor Riser",
    category: "Workspace",
    categorySlug: "workspace",
    price: 88,
    originalPrice: 110,
    discount: 20,
    rating: 4.7,
    reviewsCount: 52,
    badge: "New",
    badgeType: "new",
    images: [
      "assets/images/products/p10_1.jpg",
      "assets/images/products/p10_2.jpg"
    ],
    shortDesc: "Aircraft-grade aluminum desk stand with integrated cable channel and felt storage tray.",
    description: "Elevate your display to the optimum ergonomic eye-level while reclaiming crucial desk real estate. Machined from a single solid billet of 5mm aluminum with chamfered edges and lined underneath with soft non-marking silicone pads.",
    features: [
      "Solid 5mm aircraft aluminum construction supports up to 35 kg",
      "Clears keyboard and mouse underneath when desk is not in use",
      "Rear integrated magnetic cable management groove",
      "Matte micro-bead anodized surface matches premium hardware",
      "Includes merino wool felt stationery stash tray"
    ],
    specs: {
      "Dimensions": "520 x 220 x 85 mm",
      "Load Capacity": "Up to 35 kg / 77 lbs",
      "Material": "6000-series Anodized Aluminum",
      "Weight": "1.45 kg",
      "Clearance Height": "75 mm under-shelf"
    },
    colors: ["#9FA0FF", "#F6F4E8", "#1E2235"],
    stock: 9,
    isFeatured: false,
    isTrending: false,
    isNew: true
  },
  {
    id: "p11",
    name: "True Wireless Studio Earbuds Pro",
    category: "Acoustics",
    categorySlug: "acoustics",
    price: 129,
    originalPrice: 159,
    discount: 19,
    rating: 4.8,
    reviewsCount: 240,
    badge: "Best Seller",
    badgeType: "bestseller",
    images: [
      "assets/images/products/p11_1.jpg",
      "assets/images/products/p11_2.jpg"
    ],
    shortDesc: "Featherlight earbuds with spatial audio tracking, crystal-clear 6-mic beamforming, and wireless case.",
    description: "Weighing just 4.2g per bud, the Studio Earbuds Pro disappear into your ears while delivering expansive spatial audio. Featuring dual-driver hybrid architecture, wind-canceling beamforming microphones, and a pebble-smooth wireless charging pebble case.",
    features: [
      "Hybrid dual drivers (10mm dynamic woofer + balanced armature tweeter)",
      "Adaptive Active Noise Cancellation with wind noise suppression",
      "6-mic AI voice beamforming array for crystal calls",
      "Up to 32 hours total playtime with Qi wireless case",
      "IPX7 waterproof rating resistant to sweat and heavy rain"
    ],
    specs: {
      "Weight": "4.2 grams per earbud",
      "Battery": "8h per charge + 24h via case",
      "Codecs": "LDAC, AAC, aptX Adaptive, SBC",
      "Charging": "Qi Wireless & USB-C fast charging",
      "Bluetooth": "5.3 with dual device connection"
    },
    colors: ["#1E2235", "#C0E1D2", "#9FA0FF"],
    stock: 18,
    isFeatured: true,
    isTrending: true,
    isNew: false
  },
  {
    id: "p12",
    name: "Merino Wool Desk Pad & Wrist Rest",
    category: "Workspace",
    categorySlug: "workspace",
    price: 45,
    originalPrice: 60,
    discount: 25,
    rating: 4.9,
    reviewsCount: 178,
    badge: "Essential",
    badgeType: "popular",
    images: [
      "assets/images/products/p12_1.jpg",
      "assets/images/products/p12_2.jpg"
    ],
    shortDesc: "Pure natural 3mm merino wool felt desk mat with natural non-slip cork backing.",
    description: "Experience the tactile delight of pure New Zealand merino wool. Provides smooth, responsive optical mouse glide while dampening keyboard sound and protecting your tabletop from scratches. Naturally water-repellent and anti-static.",
    features: [
      "100% biodegradable New Zealand merino wool felt (3mm thickness)",
      "High-density natural cork underlayer prevents slipping",
      "Precision laser-cut edges will not fray over time",
      "Naturally repels liquid droplets for stress-free coffee breaks",
      "Includes matching ergonomic wrist cushion"
    ],
    specs: {
      "Dimensions": "800 x 400 x 4 mm",
      "Materials": "Merino Wool Felt, Portuguese Cork",
      "Care": "Spot clean with damp cloth; natural water resistance",
      "Colorway": "Heather Ash Grey with Mint Accent Stitching",
      "Origin": "Ethically Sourced Certified"
    },
    colors: ["#F6F4E8", "#E5EEE4", "#C0E1D2"],
    stock: 25,
    isFeatured: false,
    isTrending: false,
    isNew: false
  },
  {
    id: "p13",
    name: "Halo Brass Pendant Ceiling Light",
    category: "Living & Lighting",
    categorySlug: "living",
    price: 165,
    originalPrice: 210,
    discount: 21,
    rating: 4.9,
    reviewsCount: 64,
    badge: "New Arrival",
    badgeType: "new",
    images: [
      "assets/images/banner-images/ceiling-light-product.png",
      "assets/images/products/p2_2.jpg"
    ],
    shortDesc: "Architectural brushed-brass and matte ceramic pendant light with warm glare-free diffuser.",
    description: "Suspended from a minimal braided cord, the Halo Brass Pendant pairs a precision-spun matte white cylinder with a brushed brass geometric frame. Designed to cast a soft, atmospheric pool of warm light over dining tables and reading nooks.",
    features: [
      "Brushed solid brass geometric suspension frame",
      "Acrylic glare-free HD optical diffuser",
      "Warm 2700K dimmable integrated LED module",
      "Adjustable braided drop cord up to 1.8m",
      "Easy flush-mount ceiling canopy included"
    ],
    specs: {
      "Dimensions": "180 x 180 x 210 mm",
      "Light Source": "12W Warm-Spectrum LED (900 lm)",
      "Materials": "Brushed Brass, Matte Ceramic, Acrylic",
      "Color Temp": "2700K Warm White",
      "Warranty": "3-Year Studio Coverage"
    },
    colors: ["#E9C46A", "#F6F4E8", "#1E2235"],
    stock: 14,
    isFeatured: false,
    isTrending: false,
    isNew: true
  },
  {
    id: "p14",
    name: "Studio Pulse Wireless Over-Ear",
    category: "Acoustics",
    categorySlug: "acoustics",
    price: 219,
    originalPrice: 279,
    discount: 22,
    rating: 4.9,
    reviewsCount: 118,
    badge: "New Arrival",
    badgeType: "new",
    images: [
      "assets/images/banner-images/headset-bnr-image.png",
      "assets/images/products/p1_2.jpg"
    ],
    shortDesc: "Reference-grade wireless studio headphones with plush acoustic earcups and spatial audio.",
    description: "Crafted for discerning listeners and creators, Studio Pulse combines lossless USB-C DAC playback with adaptive noise isolation. Soft memory-foam cushions conform effortlessly for all-day studio sessions.",
    features: [
      "45mm planar-inspired neodymium drivers",
      "42-hour continuous wireless battery life",
      "Lossless 24-bit/96kHz wired USB-C audio mode",
      "Dual-device seamless Bluetooth 5.4 switching",
      "Fold-flat anodized yoke with hardshell travel case"
    ],
    specs: {
      "Frequency Response": "8 Hz - 42,000 Hz",
      "Driver Size": "45 mm Dynamic",
      "Weight": "245 grams",
      "Battery Life": "42 Hours",
      "Charging": "USB-C Fast Charge (10 min = 6h)"
    },
    colors: ["#1E2235", "#9FA0FF", "#C0E1D2"],
    stock: 16,
    isFeatured: false,
    isTrending: false,
    isNew: true
  },
  {
    id: "p15",
    name: "Kanso Hand-Thrown Ceramic Set",
    category: "Ceramics",
    categorySlug: "ceramics",
    price: 74,
    originalPrice: 95,
    discount: 22,
    rating: 4.8,
    reviewsCount: 53,
    badge: "New Arrival",
    badgeType: "new",
    images: [
      "assets/images/categories/cat_ceramics.jpg",
      "assets/images/products/p3_2.jpg"
    ],
    shortDesc: "Small-batch stoneware vessels finished in a satin mineral glaze for daily rituals.",
    description: "Each piece in the Kanso Ceramic Set is wheel-thrown from speckled stoneware clay and kiln-fired at 1240°C for lasting durability. The raw unglazed foot contrasts with a silky mineral interior.",
    features: [
      "Wheel-thrown high-fired speckled stoneware",
      "Food-safe, lead-free satin mineral glaze",
      "Heat-retaining thick-walled silhouette",
      "Dishwasher and microwave safe",
      "Signed and numbered studio edition"
    ],
    specs: {
      "Material": "Kiln-Fired Speckled Stoneware",
      "Finish": "Matte Mineral Satin",
      "Set Includes": "Carafe + 2 Tasting Cups",
      "Capacity": "450 ml Carafe / 180 ml Cups",
      "Origin": "Artisan Studio Crafted"
    },
    colors: ["#F6F4E8", "#DC9B9B", "#C0E1D2"],
    stock: 11,
    isFeatured: false,
    isTrending: false,
    isNew: true
  },
  {
    id: "p16",
    name: "Atelier Modular Canvas Tote",
    category: "Everyday Accessories",
    categorySlug: "accessories",
    price: 92,
    originalPrice: 120,
    discount: 23,
    rating: 4.8,
    reviewsCount: 87,
    badge: "New Arrival",
    badgeType: "new",
    images: [
      "assets/images/banner-images/collage-bag-banner-image.png",
      "assets/images/products/p8_2.jpg"
    ],
    shortDesc: "Heavyweight waxed organic canvas carryall with padded 16-inch laptop sleeve.",
    description: "Built for studio-to-street versatility, the Atelier Modular Tote blends structured 18oz waxed cotton canvas with vegetable-tanned trim and weather-sealed YKK zippers.",
    features: [
      "Water-repellent 18oz organic waxed canvas",
      "Suspended padded 16-inch laptop compartment",
      "Internal magnetic key tether and bottle pockets",
      "Detachable ergonomic crossbody shoulder strap",
      "Reinforced double-stitched base"
    ],
    specs: {
      "Dimensions": "410 x 320 x 140 mm",
      "Capacity": "18 Liters",
      "Laptop Fit": "Up to 16 inches",
      "Weight": "780 grams",
      "Hardware": "Matte Gunmetal YKK"
    },
    colors: ["#1E2235", "#E5EEE4", "#DC9B9B"],
    stock: 20,
    isFeatured: false,
    isTrending: false,
    isNew: true
  },
  {
    id: "p17",
    name: "AeroStride Knit Studio Runner",
    category: "Everyday Accessories",
    categorySlug: "accessories",
    price: 138,
    originalPrice: 175,
    discount: 21,
    rating: 4.9,
    reviewsCount: 109,
    badge: "New Arrival",
    badgeType: "new",
    images: [
      "assets/images/banner-images/shoe-banner-image.png",
      "assets/images/categories/cat_accessories.jpg"
    ],
    shortDesc: "Breathable 3D-knit architectural everyday sneaker with bio-EVA cushioned sole.",
    description: "Engineered for all-day studio comfort and effortless street style, the AeroStride features a seamless one-piece breathable knit upper paired with a responsive dual-density bio-EVA midsole.",
    features: [
      "Seamless 3D-engineered breathable knit upper",
      "Bio-based dual-density cushioned midsole",
      "Removable cork-lined antimicrobial footbed",
      "High-traction natural rubber outsole",
      "Machine-washable cold gentle cycle"
    ],
    specs: {
      "Upper": "Recycled 3D Acoustic Knit",
      "Midsole": "Bio-EVA Cushion Foam",
      "Drop": "8 mm",
      "Weight": "230 grams (single shoe)",
      "Fit": "True to Size"
    },
    colors: ["#1E2235", "#F6F4E8", "#C0E1D2"],
    stock: 22,
    isFeatured: false,
    isTrending: false,
    isNew: true
  }
];

// Category definitions
const CATEGORIES = [
  {
    id: "acoustics",
    name: "Acoustics & Audio",
    count: 3,
    image: "assets/images/categories/cat_acoustics.jpg",
    desc: "Studio-grade precision sound & wireless fidelity"
  },
  {
    id: "living",
    name: "Living & Lighting",
    count: 2,
    image: "assets/images/categories/cat_living.jpg",
    desc: "Architectural luminescence & sculptural forms"
  },
  {
    id: "ceramics",
    name: "Ceramics & Ritual",
    count: 2,
    image: "assets/images/categories/cat_ceramics.jpg",
    desc: "Hand-thrown stoneware & tactile tea wares"
  },
  {
    id: "workspace",
    name: "Workspace & Desk",
    count: 3,
    image: "assets/images/categories/cat_workspace.jpg",
    desc: "Ergonomic tools for mindful productivity"
  },
  {
    id: "accessories",
    name: "Everyday Accessories",
    count: 2,
    image: "assets/images/categories/cat_accessories.jpg",
    desc: "Sleek timepieces & weatherproof commuter bags"
  }
];

// Helper functions
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}

function getFeaturedProducts() {
  return PRODUCTS.filter(p => p.isFeatured);
}

function getTrendingProducts() {
  return PRODUCTS.filter(p => p.isTrending);
}

function getRelatedProducts(currentId, limit = 4) {
  const current = getProductById(currentId);
  return PRODUCTS.filter(p => p.id !== currentId && (p.category === current.category || p.isFeatured)).slice(0, limit);
}
