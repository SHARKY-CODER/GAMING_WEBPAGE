/**
 * NEXUS CYBERGEAR - Master Frontend Application
 * High-Performance Gaming Gear & Battlestation Hub
 */

// ==========================================
// 1. PRODUCT CATALOG DATA
// ==========================================
const PRODUCTS = [
  // --- CONSOLES ---
  {
    id: "console-ps5pro",
    name: "Sony PlayStation 5 Pro - 2TB Limited",
    category: "consoles",
    brand: "Sony",
    price: 699,
    oldPrice: 799,
    badge: "FLAGSHIP",
    badgeType: "flagship",
    rating: 4.9,
    reviews: 320,
    inStock: true,
    stockCount: 4,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=700&q=80",
    specs: ["2TB Gen4 NVMe", "PlayStation Spectral Super Res (PSSR)", "Up to 120 FPS 4K Ray Tracing", "DualSense Pro Included"],
    fullSpecs: {
      "GPU / Compute": "16.7 TFLOPs RDNA Architecture (Advanced Ray Tracing)",
      "Storage": "2TB Custom NVMe SSD (5.5GB/s Raw)",
      "Display Support": "4K 120Hz / 8K Output Support, VRR",
      "Audio": "Tempest 3D AudioTech 2.0",
      "Benchmark": "Cyberpunk 2077 (4K Ray Tracing 60 FPS Stable)"
    },
    fps: { "Cyberpunk 2077 4K": 60, "Call of Duty: Warzone": 120, "GTA VI Ready": 60 }
  },
  {
    id: "console-xbox-series-x",
    name: "Microsoft Xbox Series X - 2TB Galaxy Black",
    category: "consoles",
    brand: "Microsoft",
    price: 599,
    oldPrice: 649,
    badge: "POPULAR",
    badgeType: "hot",
    rating: 4.8,
    reviews: 215,
    inStock: true,
    stockCount: 8,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?auto=format&fit=crop&w=700&q=80",
    specs: ["2TB Internal SSD", "12 TFLOPS RDNA 2", "Quick Resume 4-Games", "Dolby Vision & Atmos"],
    fullSpecs: {
      "GPU / Compute": "12.15 TFLOPs RDNA 2 @ 1.825 GHz",
      "Storage": "2TB NVMe SSD + Expansion Slot",
      "Display Support": "True 4K Gaming, Up to 120 FPS",
      "Audio": "Dolby Atmos, DTS:X 7.1",
      "Benchmark": "Forza Motorsport (4K 60 FPS Ray Traced)"
    },
    fps: { "Forza Motorsport 4K": 60, "Call of Duty: Warzone": 120, "Starfield 4K": 60 }
  },
  {
    id: "console-switch-oled",
    name: "Nintendo Switch - OLED Cyber Red Edition",
    category: "consoles",
    brand: "Nintendo",
    price: 349,
    oldPrice: 379,
    badge: "HOT DEAL",
    badgeType: "sale",
    rating: 4.8,
    reviews: 450,
    inStock: true,
    stockCount: 15,
    image: "https://images.unsplash.com/photo-1578303512597-8be9abb94d7b?auto=format&fit=crop&w=700&q=80",
    specs: ["7.0\" Vivid OLED Screen", "64GB Internal + SD Slot", "Enhanced Audio Speakers", "Wide Adjustable Stand"],
    fullSpecs: {
      "GPU / Processor": "NVIDIA Custom Tegra Processor",
      "Screen": "7.0-inch OLED Multi-touch (1280 x 720 / 1080p Docked)",
      "Battery": "Up to 9 Hours Continuous Play",
      "Connectivity": "Built-in Wired LAN Port on Dock",
      "Weight": "0.93 lbs (420g)"
    },
    fps: { "Zelda: Tears of Kingdom": 30, "Mario Kart 8 Deluxe 1080p": 60, "Super Smash Bros": 60 }
  },
  {
    id: "console-steamdeck-oled",
    name: "Valve Steam Deck OLED - 1TB Special Edition",
    category: "consoles",
    brand: "Valve",
    price: 649,
    oldPrice: 699,
    badge: "STAFF PICK",
    badgeType: "flagship",
    rating: 4.95,
    reviews: 580,
    inStock: true,
    stockCount: 6,
    image: "https://images.unsplash.com/photo-1612287232230-e37452d3a3d2?auto=format&fit=crop&w=700&q=80",
    specs: ["7.4\" 90Hz HDR OLED", "1TB Fast NVMe SSD", "50Wh Battery (3-12h)", "Wi-Fi 6E Tri-Band"],
    fullSpecs: {
      "APU": "6nm AMD APU (Zen 2 + RDNA 2)",
      "Display": "1280 x 800 HDR OLED @ 90Hz (1,000 nits Peak)",
      "RAM": "16 GB LPDDR5 onboard RAM",
      "OS": "SteamOS 3.0 (Arch Linux Based)",
      "Weight": "640 grams"
    },
    fps: { "Cyberpunk 2077 Med": 45, "Elden Ring High": 45, "Hades II 90Hz": 90 }
  },
  {
    id: "console-rog-ally-x",
    name: "ASUS ROG Ally X Handheld (24GB / 1TB SSD)",
    category: "consoles",
    brand: "ASUS",
    price: 799,
    oldPrice: 849,
    badge: "NEW GEN",
    badgeType: "hot",
    rating: 4.7,
    reviews: 110,
    inStock: true,
    stockCount: 7,
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80",
    specs: ["AMD Ryzen Z1 Extreme", "24GB 7500MHz LPDDR5X", "80Wh Massive Battery", "120Hz 1080p FreeSync"],
    fullSpecs: {
      "Processor": "AMD Ryzen Z1 Extreme (8-core, 16-thread up to 5.1GHz)",
      "Display": "7-inch FHD (1920 x 1080) 120Hz IPS FreeSync Premium",
      "Ports": "Dual USB-C (1x USB4 Thunderbolt Compatible)",
      "Storage": "1TB M.2 2280 NVMe SSD",
      "OS": "Windows 11 Home + Armoury Crate SE"
    },
    fps: { "Cyberpunk 2077 FHD": 55, "Forza Horizon 5": 75, "Valorant FHD": 140 }
  },

  // --- GAMING LAPTOPS ---
  {
    id: "laptop-scar18",
    name: "ASUS ROG Strix SCAR 18 (2026 Edition)",
    category: "laptops",
    brand: "ASUS",
    price: 3499,
    oldPrice: 3899,
    badge: "ULTRA BEAST",
    badgeType: "flagship",
    rating: 4.9,
    reviews: 140,
    inStock: true,
    stockCount: 3,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=700&q=80",
    specs: ["NVIDIA RTX 4090 16GB (175W)", "Intel Core i9-14900HX", "64GB DDR5 5600MHz", "18\" 2.5K 240Hz Nebula HDR"],
    fullSpecs: {
      "GPU": "NVIDIA GeForce RTX 4090 Laptop GPU (175W TGP)",
      "CPU": "Intel Core i9-14900HX (24 cores, 32 threads, 5.8 GHz)",
      "Screen": "18\" QHD+ (2560x1600) Mini-LED 240Hz 3ms 1100 nits",
      "Cooling": "Tri-Fan Technology + Conductonaut Liquid Metal",
      "Storage": "4TB PCIe 4.0 NVMe M.2 (2x 2TB RAID 0)"
    },
    fps: { "Cyberpunk 2077 Ray Tracing Overdrive": 98, "Call of Duty: Warzone 2K": 195, "Black Myth Wukong Cinematic": 85 }
  },
  {
    id: "laptop-razer-blade16",
    name: "Razer Blade 16 Dual-Mode OLED Flagship",
    category: "laptops",
    brand: "Razer",
    price: 3799,
    oldPrice: 4199,
    badge: "OLED TITAN",
    badgeType: "flagship",
    rating: 4.85,
    reviews: 95,
    inStock: true,
    stockCount: 2,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=700&q=80",
    specs: ["NVIDIA RTX 4090 16GB", "Dual-Mode 4K 120Hz / FHD 240Hz", "CNC Anodized Aluminum Chassis", "Vapor Chamber Liquid Cooled"],
    fullSpecs: {
      "GPU": "NVIDIA GeForce RTX 4090 (175W Max TGP)",
      "CPU": "Intel Core i9-14900HX (Up to 5.8 GHz)",
      "Display": "16\" Dual-Mode OLED (4K 120Hz Creator / FHD+ 240Hz Gamer)",
      "Build": "Single Block CNC T6 Aluminum Unibody with Anti-Fingerprint",
      "Storage & RAM": "32GB DDR5-5600 + 2TB PCIe 4.0 NVMe"
    },
    fps: { "Cyberpunk 2077 4K DLSS3": 88, "Apex Legends 240Hz": 240, "Valorant FHD": 380 }
  },
  {
    id: "laptop-alienware-m18",
    name: "Alienware m18 R2 Liquid Cryo-Gaming Laptop",
    category: "laptops",
    brand: "Alienware",
    price: 2899,
    oldPrice: 3299,
    badge: "SALE",
    badgeType: "sale",
    rating: 4.75,
    reviews: 82,
    inStock: true,
    stockCount: 5,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=700&q=80",
    specs: ["NVIDIA RTX 4080 12GB (175W)", "Intel Core i9-14900HX", "Element 31 Cryo-Tech Cooling", "CherryMX Ultra-Low Mechanical Keyboard"],
    fullSpecs: {
      "GPU": "NVIDIA GeForce RTX 4080 (175W Max TGP)",
      "CPU": "Intel Core i9-14900HX (24 Cores)",
      "Screen": "18\" QHD+ (2560x1600) 165Hz 100% DCI-P3 ComfortView",
      "Keyboard": "CherryMX Ultra Low Profile Mechanical per-key AlienFX",
      "RAM & Storage": "32GB DDR5 5600MHz + 2TB SSD"
    },
    fps: { "Cyberpunk 2077 Ultra": 85, "Warzone 2K Ultra": 165, "Red Dead Redemption 2 2K": 110 }
  },
  {
    id: "laptop-legion-9i",
    name: "Lenovo Legion 9i (Forged Carbon + Liquid Cooled)",
    category: "laptops",
    brand: "Lenovo",
    price: 3699,
    oldPrice: 3999,
    badge: "HYBRID LIQUID",
    badgeType: "flagship",
    rating: 4.9,
    reviews: 64,
    inStock: true,
    stockCount: 2,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=80",
    specs: ["Built-in Coldfront Liquid Pump", "RTX 4090 16GB", "Forged Carbon Fiber A-Cover", "16\" 3.2K 165Hz Mini-LED 1200 nits"],
    fullSpecs: {
      "GPU": "NVIDIA GeForce RTX 4090 16GB (175W)",
      "CPU": "Intel Core i9-14900HX + Lenovo LA2 AI Chip",
      "Cooling": "Legion Coldfront Liquid Cooling co-engineered with Cooler Master",
      "Display": "16\" 3.2K (3200x2000) Mini-LED 165Hz 100% Adobe RGB",
      "Weight": "2.56 kg (5.64 lbs)"
    },
    fps: { "Cyberpunk 2077 3.2K": 78, "Forza Horizon 5 Max": 140, "Doom Eternal Ray Tracing": 220 }
  },
  {
    id: "laptop-zephyrus-g16",
    name: "ASUS ROG Zephyrus G16 OLED Ultra-Slim",
    category: "laptops",
    brand: "ASUS",
    price: 1999,
    oldPrice: 2299,
    badge: "PORTABLE PRO",
    badgeType: "hot",
    rating: 4.8,
    reviews: 135,
    inStock: true,
    stockCount: 9,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=700&q=80",
    specs: ["NVIDIA RTX 4070 8GB", "Intel Core Ultra 9 185H (AI NPU)", "16\" 2.5K 240Hz 0.2ms OLED", "CNC 1.49cm Thin Chassis"],
    fullSpecs: {
      "GPU": "NVIDIA GeForce RTX 4070 Laptop GPU (105W)",
      "CPU": "Intel Core Ultra 9 185H (16 Cores + Dedicated AI Engine)",
      "Screen": "16\" 2.5K (2560x1600) ROG Nebula OLED 240Hz 0.2ms G-Sync",
      "Audio": "6-Speaker System with Dual Force-Cancelling Woofers",
      "Weight": "1.85 kg (4.07 lbs) Ultra-Lightweight"
    },
    fps: { "Cyberpunk 2077 DLSS": 75, "Valorant 240Hz": 280, "Apex Legends 2K": 130 }
  },

  // --- COMPLETE BATTLESTATION SETUPS ---
  {
    id: "setup-apex-titan",
    name: "Apex Titan Zero Complete Battlestation",
    category: "setups",
    brand: "Nexus",
    price: 4499,
    oldPrice: 4999,
    badge: "COMPLETE ROOM",
    badgeType: "flagship",
    rating: 5.0,
    reviews: 42,
    inStock: true,
    stockCount: 2,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
    specs: ["Overclocked RTX 4090 + i9-14900KS PC", "Dual 32\" 4K 240Hz QD-OLED Displays", "Carbon Fiber Sit/Stand Motor Desk", "Titan Magnetic Pro Ergonomic Chair"],
    fullSpecs: {
      "PC Core": "Nexus Apex Tower (RTX 4090, i9-14900KS, 64GB DDR5-6400, 4TB Gen5 SSD, Hardline Water Loop)",
      "Displays": "2x ASUS ROG Swift OLED 32\" 4K 240Hz mounted on Heavy-Duty Gas Spring Arms",
      "Desk & Chair": "72\" Carbon Fiber Dual-Motor Sit/Stand Desk + Titan Evo Magnetic Chair",
      "Audio & Mic": "Shure SM7B Broadcast Kit + DAC Amp + SteelSeries Arctis Nova Pro",
      "Peripherals": "Wooting 60HE+ Rapid Trigger Keyboard + Razer Viper V3 Pro + XXL 1200mm Glass Deskpad"
    },
    fps: { "Cyberpunk 2077 Max 4K": 115, "Warzone 4K Competitive": 240, "Counter-Strike 2": 520 }
  },
  {
    id: "setup-neotokyo",
    name: "Neo-Tokyo Cyberpunk Streamer Suite",
    category: "setups",
    brand: "Nexus",
    price: 4199,
    oldPrice: 4699,
    badge: "STREAM READY",
    badgeType: "hot",
    rating: 4.95,
    reviews: 38,
    inStock: true,
    stockCount: 3,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    specs: ["Custom Loop RTX 4080 Super Rig", "49\" Curved Super-Ultrawide Display", "Full Nanoleaf RGB Wall Sync Matrix", "4K 60FPS Elgato Dual Cam Setup"],
    fullSpecs: {
      "PC Rig": "Phantom RGB Rig (RTX 4080 Super 16GB, AMD Ryzen 7 7800X3D, 32GB DDR5, 2TB Gen4)",
      "Main Display": "Samsung Odyssey Neo G9 49\" Dual QHD (5120x1440) 240Hz Mini-LED",
      "Streaming Gear": "Elgato Stream Deck XL + Facecam Pro 4K + Wave:3 Audio Rig",
      "Desk": "Apex Neo L-Shaped Corner Battlestation with Tempered Glass LED Underglow"
    },
    fps: { "Cyberpunk 2077 Ultrawide": 95, "Apex Legends 240FPS": 240, "Sim Racing Assetto Corsa": 160 }
  },
  {
    id: "setup-stealth",
    name: "Obsidian Zero Distraction Stealth Battlestation",
    category: "setups",
    brand: "Nexus",
    price: 3299,
    oldPrice: 3699,
    badge: "MINIMALIST",
    badgeType: "sale",
    rating: 4.9,
    reviews: 51,
    inStock: true,
    stockCount: 4,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=800&q=80",
    specs: ["Zero-RGB Fractal North Stealth PC", "32\" 4K QD-OLED Monitor", "Solid Walnut Wood 60\" Desk", "AeroMesh Ergonomic Chair"],
    fullSpecs: {
      "PC Rig": "Ghost Stealth Tower (RTX 4070 Ti Super 16GB, Intel Core i7-14700K, Noctua Silent Fans)",
      "Display": "32\" 4K 240Hz QD-OLED with Aluminum Minimalist Desk Clamp",
      "Desk": "Handcrafted Solid Walnut Timber with Integrated Magnetic Wire Channels",
      "Peripherals": "Custom Lubricated Gasket Keyboard + Logi MX Master 3S + Sennheiser HD660S DAC"
    },
    fps: { "Cyberpunk 2077 4K": 72, "Elden Ring Max": 60, "Valorant 4K": 320 }
  },

  // --- PRO ACCESSORIES & DISPLAYS ---
  {
    id: "acc-oled-mon",
    name: "ASUS ROG Swift OLED PG32UCDM (32\" 4K 240Hz)",
    category: "accessories",
    brand: "ASUS",
    price: 1299,
    oldPrice: 1499,
    badge: "PRO ESPORTS",
    badgeType: "flagship",
    rating: 4.95,
    reviews: 210,
    inStock: true,
    stockCount: 8,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=80",
    specs: ["32\" 4K QD-OLED Gen 3", "240Hz Refresh & 0.03ms Response", "Custom Heatsink & Graphene Film", "Dolby Vision & G-Sync"],
    fullSpecs: {
      "Panel": "31.5\" QD-OLED (3840 x 2160) 16:9 Anti-Reflection",
      "Response Time": "0.03ms (Gray to Gray)",
      "Brightness": "1000 nits (3% Peak HDR), 99% DCI-P3",
      "Ports": "DisplayPort 1.4 (DSC), HDMI 2.1 x2, USB-C (90W PD)",
      "Warranty": "3-Year Burn-In Warranty Included"
    },
    fps: { "4K 240Hz Max Bandwidth": 240 }
  },
  {
    id: "acc-keyboard",
    name: "Wooting 60HE+ Rapid Trigger Analog Keyboard",
    category: "accessories",
    brand: "Nexus",
    price: 199,
    oldPrice: 229,
    badge: "ESPORTS META",
    badgeType: "hot",
    rating: 5.0,
    reviews: 740,
    inStock: true,
    stockCount: 12,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
    specs: ["Lekker Magnetic Hall Effect Switches", "0.1mm to 4.0mm Adjustable Actuation", "Rapid Trigger Continuous Reset", "Double-Shot PBT Keycaps"],
    fullSpecs: {
      "Switches": "Lekker Magnetic Hall Effect (Linear)",
      "Polling Rate": "1000Hz (True 1ms Response Time)",
      "Key Features": "Rapid Trigger, Dynamic Keystroke (DKS), Mod-Tap, Analog Joy Emulation",
      "Chassis": "CNC Aluminum Case with Poron Sound Dampening Foam"
    },
    fps: { "Input Latency (ms)": 0.8 }
  },
  {
    id: "acc-headset",
    name: "SteelSeries Arctis Nova Pro Wireless ANC",
    category: "accessories",
    brand: "Nexus",
    price: 349,
    oldPrice: 379,
    badge: "HI-RES AUDIO",
    badgeType: "sale",
    rating: 4.8,
    reviews: 310,
    inStock: true,
    stockCount: 10,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    specs: ["Infinity Power Battery Swapping", "Active Noise Cancellation 4-Mic", "Multi-System Connect (PC/PS5/Xbox)", "360° Spatial Audio"],
    fullSpecs: {
      "Audio Drivers": "Premium Hi-Res Capable 40mm Neodymium Drivers (10–40,000 Hz)",
      "Wireless": "Dual Wireless 2.4GHz + Bluetooth Simultaneous",
      "Base Station": "OLED Wireless Base Station with Dual USB Ports & 10-Band EQ",
      "Battery System": "Dual Battery Hot-Swap (Unlimited Playtime)"
    },
    fps: { "Wireless Latency (ms)": 2.2 }
  }
];

// Currency Rates Relative to USD
const CURRENCIES = {
  USD: { symbol: "$", rate: 1.0, name: "USD ($)" },
  EUR: { symbol: "€", rate: 0.92, name: "EUR (€)" },
  GBP: { symbol: "£", rate: 0.78, name: "GBP (£)" },
  INR: { symbol: "₹", rate: 84.5, name: "INR (₹)" },
  JPY: { symbol: "¥", rate: 154.0, name: "JPY (¥)" }
};

// ==========================================
// 2. APPLICATION STATE
// ==========================================
let state = {
  currency: "USD",
  activeCategory: "all",
  searchQuery: "",
  maxPrice: 4500,
  selectedBrand: "all",
  stockOnly: false,
  sortBy: "featured",
  activeTheme: "cyan",
  sfxEnabled: true,
  cart: JSON.parse(localStorage.getItem("nexus_cart") || "[]"),
  wishlist: JSON.parse(localStorage.getItem("nexus_wishlist") || "[]"),
  appliedPromo: null,
  // Battlestation builder configuration state
  builder: {
    desk: { id: "desk-motor", name: "Carbon Pro Sit/Stand (72\")", price: 799 },
    display: { id: "disp-dual-oled", name: "Dual 32\" QD-OLED 240Hz", price: 1799 },
    rig: { id: "rig-apex", name: "Apex Titan Extreme (RTX 4090)", price: 3899 },
    lighting: { id: "light-cyan", color: "cyan", name: "Cyber Cyan Aura", price: 199 },
    chair: { id: "chair-titan", name: "Titan Evo Magnetic Pro", price: 599 }
  },
  compareSlots: ["console-ps5pro", "laptop-scar18", "setup-apex-titan"]
};

// ==========================================
// 3. WEB AUDIO API SYNTHESIZER (FUTURISTIC SFX)
// ==========================================
class CyberAudioEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  playTone(freq, type = "sine", duration = 0.08, gainVal = 0.05) {
    if (!state.sfxEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  click() {
    this.playTone(880, "triangle", 0.05, 0.03);
  }

  hover() {
    this.playTone(440, "sine", 0.03, 0.015);
  }

  cartAdd() {
    this.playTone(523.25, "triangle", 0.08, 0.05);
    setTimeout(() => this.playTone(659.25, "sine", 0.08, 0.05), 60);
    setTimeout(() => this.playTone(1046.50, "sine", 0.15, 0.05), 120);
  }

  dropSuccess() {
    this.playTone(440, "square", 0.1, 0.04);
    setTimeout(() => this.playTone(880, "triangle", 0.2, 0.05), 100);
  }
}

const audio = new CyberAudioEngine();

// ==========================================
// 4. PRICE FORMATTING HELPER
// ==========================================
function formatPrice(amountInUSD) {
  const curr = CURRENCIES[state.currency] || CURRENCIES.USD;
  const converted = amountInUSD * curr.rate;
  if (state.currency === "JPY" || state.currency === "INR") {
    return `${curr.symbol}${Math.round(converted).toLocaleString()}`;
  }
  return `${curr.symbol}${converted.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

// ==========================================
// 5. STOREFRONT RENDERING & FILTERING
// ==========================================
function getFilteredProducts() {
  return PRODUCTS.filter(prod => {
    // Category check
    if (state.activeCategory !== "all" && prod.category !== state.activeCategory) {
      return false;
    }
    // Search query check
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      const matchName = prod.name.toLowerCase().includes(q);
      const matchBrand = prod.brand.toLowerCase().includes(q);
      const matchSpecs = prod.specs.some(s => s.toLowerCase().includes(q));
      if (!matchName && !matchBrand && !matchSpecs) return false;
    }
    // Price range
    if (prod.price > state.maxPrice) return false;
    // Brand
    if (state.selectedBrand !== "all" && prod.brand !== state.selectedBrand) return false;
    // In Stock
    if (state.stockOnly && !prod.inStock) return false;

    return true;
  }).sort((a, b) => {
    if (state.sortBy === "price-asc") return a.price - b.price;
    if (state.sortBy === "price-desc") return b.price - a.price;
    if (state.sortBy === "rating") return b.rating - a.rating;
    if (state.sortBy === "newest") return b.reviews - a.reviews;
    return 0; // Default featured
  });
}

function renderStorefront() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const resultsLabel = document.getElementById("results-count-label");
  const activeFiltersRow = document.getElementById("active-filters-row");

  const filtered = getFilteredProducts();

  // Update counts
  if (resultsLabel) resultsLabel.textContent = `Showing ${filtered.length} item${filtered.length !== 1 ? "s" : ""}`;

  // Update category counts on tabs
  document.getElementById("count-all").textContent = PRODUCTS.length;
  document.getElementById("count-consoles").textContent = PRODUCTS.filter(p => p.category === "consoles").length;
  document.getElementById("count-laptops").textContent = PRODUCTS.filter(p => p.category === "laptops").length;
  document.getElementById("count-setups").textContent = PRODUCTS.filter(p => p.category === "setups").length;
  document.getElementById("count-accessories").textContent = PRODUCTS.filter(p => p.category === "accessories").length;

  // Render Active Filter Badges
  if (activeFiltersRow) {
    let badgesHtml = "";
    if (state.activeCategory !== "all") {
      badgesHtml += `<span class="active-filter-badge">Category: ${state.activeCategory.toUpperCase()} <button onclick="setCategory('all')">&times;</button></span>`;
    }
    if (state.searchQuery) {
      badgesHtml += `<span class="active-filter-badge">Query: "${state.searchQuery}" <button onclick="clearSearch()">&times;</button></span>`;
    }
    if (state.maxPrice < 4500) {
      badgesHtml += `<span class="active-filter-badge">Max: ${formatPrice(state.maxPrice)} <button onclick="resetPriceFilter()">&times;</button></span>`;
    }
    if (state.selectedBrand !== "all") {
      badgesHtml += `<span class="active-filter-badge">Brand: ${state.selectedBrand} <button onclick="setBrand('all')">&times;</button></span>`;
    }
    if (state.stockOnly) {
      badgesHtml += `<span class="active-filter-badge">In-Stock Only <button onclick="toggleStock(false)">&times;</button></span>`;
    }
    activeFiltersRow.innerHTML = badgesHtml;
  }

  // Handle empty state
  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.style.display = "block";
    return;
  }
  emptyState.style.display = "none";

  // Render Product Cards
  grid.innerHTML = filtered.map(prod => {
    const isWishlisted = state.wishlist.some(item => item.id === prod.id);
    const specChips = prod.specs.slice(0, 3).map(s => `<span class="spec-chip">${s}</span>`).join("");
    const badgeHtml = prod.badge ? `<div class="product-badge ${prod.badgeType}">${prod.badge}</div>` : "";

    return `
      <div class="product-card" data-id="${prod.id}">
        <div class="product-badge-group">
          ${badgeHtml}
        </div>

        <div class="card-quick-actions">
          <button class="quick-act-btn ${isWishlisted ? "in-wishlist" : ""}" title="Add to Wishlist" onclick="toggleWishlist('${prod.id}')" aria-label="Wishlist">
            <svg class="icon" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button class="quick-act-btn" title="Quick View Specs" onclick="openQuickView('${prod.id}')" aria-label="Quick View">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        </div>

        <div class="product-img-wrapper" onclick="openQuickView('${prod.id}')">
          <img src="${prod.image}" alt="${prod.name}" class="product-img" loading="lazy">
        </div>

        <div class="product-info">
          <div class="product-brand-cat">
            <span>${prod.brand}</span>
            <span>${prod.category}</span>
          </div>

          <h3 class="product-title" onclick="openQuickView('${prod.id}')">${prod.name}</h3>

          <div class="product-spec-chips">
            ${specChips}
          </div>

          <div class="product-rating">
            <span>★ ${prod.rating}</span>
            <span class="rating-count">(${prod.reviews} reviews)</span>
          </div>

          <div class="product-price-row">
            <span class="current-price">${formatPrice(prod.price)}</span>
            ${prod.oldPrice ? `<span class="old-price">${formatPrice(prod.oldPrice)}</span>` : ""}
            <span class="stock-status ${prod.stockCount < 5 ? "low-stock" : "in-stock"}">
              ${prod.inStock ? `⚡ ${prod.stockCount} Left` : "Backorder"}
            </span>
          </div>

          <div class="card-footer-btns">
            <button class="add-cart-btn" onclick="addToCart('${prod.id}')">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span>ADD TO CART</span>
            </button>
            <button class="details-btn" onclick="openQuickView('${prod.id}')">SPECS</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================
// 6. INTERACTIVE BATTLESTATION BUILDER
// ==========================================
function initSetupBuilder() {
  const container = document.getElementById("setup-builder");
  if (!container) return;

  const optionButtons = container.querySelectorAll(".option-btn");
  const totalPriceEl = document.getElementById("builder-total-price");
  const addSetupBtn = document.getElementById("builder-add-to-cart");

  function calculateBuilderTotal() {
    let total = 0;
    Object.values(state.builder).forEach(item => {
      total += item.price;
    });
    totalPriceEl.textContent = formatPrice(total);
  }

  function updateVisualizer() {
    const roomFrame = document.getElementById("room-frame");
    const hudLighting = document.getElementById("hud-lighting-name");
    const ambientGlow = document.getElementById("ambient-glow");

    if (state.builder.lighting) {
      const color = state.builder.lighting.color || "cyan";
      roomFrame.setAttribute("data-rgb", color);
      hudLighting.textContent = state.builder.lighting.name.toUpperCase();

      let glowColor = "rgba(0, 242, 255, 0.35)";
      if (color === "purple") glowColor = "rgba(217, 70, 239, 0.35)";
      if (color === "green") glowColor = "rgba(0, 255, 136, 0.35)";
      ambientGlow.style.background = `radial-gradient(ellipse at center, ${glowColor} 0%, transparent 70%)`;
    }
  }

  optionButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      audio.click();
      const group = btn.closest(".options-grid").dataset.group;
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const color = btn.dataset.color || null;

      // Update button active state in group
      btn.closest(".options-grid").querySelectorAll(".option-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // Update state
      state.builder[group] = { id, name, price, color };

      calculateBuilderTotal();
      updateVisualizer();
      showToast(`Updated Setup: ${name}`);
    });
  });

  if (addSetupBtn) {
    addSetupBtn.addEventListener("click", () => {
      audio.cartAdd();
      const customSetupItem = {
        id: `custom-setup-${Date.now()}`,
        name: `Custom Battlestation Suite (${state.builder.rig.name})`,
        price: Object.values(state.builder).reduce((acc, curr) => acc + curr.price, 0),
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=80",
        specs: [state.builder.desk.name, state.builder.display.name, state.builder.rig.name, state.builder.lighting.name, state.builder.chair.name],
        quantity: 1
      };

      state.cart.push(customSetupItem);
      saveCart();
      renderCart();
      openCartDrawer();
      showToast("🎮 Custom Battlestation Suite Added to Cart!");
    });
  }

  calculateBuilderTotal();
  updateVisualizer();
}

// ==========================================
// 7. SPEC COMPARISON MATRIX
// ==========================================
function initComparisonMatrix() {
  const s1 = document.getElementById("comp-select-1");
  const s2 = document.getElementById("comp-select-2");
  const s3 = document.getElementById("comp-select-3");

  if (!s1 || !s2 || !s3) return;

  const populateOptions = (selectEl, selectedId) => {
    selectEl.innerHTML = PRODUCTS.map(p => `
      <option value="${p.id}" ${p.id === selectedId ? "selected" : ""}>
        ${p.name} (${formatPrice(p.price)})
      </option>
    `).join("");
  };

  populateOptions(s1, state.compareSlots[0]);
  populateOptions(s2, state.compareSlots[1]);
  populateOptions(s3, state.compareSlots[2]);

  const handleChange = () => {
    audio.click();
    state.compareSlots = [s1.value, s2.value, s3.value];
    renderComparisonTable();
  };

  s1.addEventListener("change", handleChange);
  s2.addEventListener("change", handleChange);
  s3.addEventListener("change", handleChange);

  renderComparisonTable();
}

function renderComparisonTable() {
  const wrapper = document.getElementById("comparison-table-wrapper");
  if (!wrapper) return;

  const items = state.compareSlots.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  let headerHtml = `
    <tr>
      <th class="comp-feat-label">HARDWARE SPECS</th>
      ${items.map(item => `
        <th class="product-header">
          <div>${item.name}</div>
          <div style="font-size: 1.1rem; color: var(--primary); margin-top: 4px;">${formatPrice(item.price)}</div>
        </th>
      `).join("")}
    </tr>
  `;

  // Rows to compare
  const features = [
    { label: "Category & Tier", getVal: p => p.category.toUpperCase() },
    { label: "GPU & Graphics", getVal: p => p.fullSpecs["GPU / Compute"] || p.fullSpecs["GPU"] || p.fullSpecs["GPU / Processor"] || "Integrated Esports GPU" },
    { label: "Display / Resolution", getVal: p => p.fullSpecs["Display Support"] || p.fullSpecs["Screen"] || p.fullSpecs["Display"] || "External Display Ready" },
    { label: "Storage Capacity", getVal: p => p.fullSpecs["Storage"] || p.fullSpecs["Storage & RAM"] || "Ultra Gen4 NVMe" },
    { label: "Warranty & Protection", getVal: p => "3-Year Nexus Armor Replacement" },
    { label: "Customer Rating", getVal: p => `★ ${p.rating} / 5.0 (${p.reviews} reviews)` }
  ];

  let rowsHtml = features.map(feat => `
    <tr>
      <td class="comp-feat-label">${feat.label}</td>
      ${items.map(item => `<td>${feat.getVal(item)}</td>`).join("")}
    </tr>
  `).join("");

  // Action Row
  let actionRow = `
    <tr>
      <td class="comp-feat-label">Direct Order</td>
      ${items.map(item => `
        <td>
          <button class="cyber-btn primary-btn" style="padding: 8px 16px; font-size: 0.75rem;" onclick="addToCart('${item.id}')">
            ADD TO CART
          </button>
        </td>
      `).join("")}
    </tr>
  `;

  wrapper.innerHTML = `
    <table class="comp-table">
      <thead>${headerHtml}</thead>
      <tbody>
        ${rowsHtml}
        ${actionRow}
      </tbody>
    </table>
  `;
}

// ==========================================
// 8. CART & WISHLIST DRAWER LOGIC
// ==========================================
function addToCart(productId) {
  audio.cartAdd();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  openCartDrawer();
  showToast(`⚡ Added to Cart: ${product.name}`);
}

function updateCartQty(productId, delta) {
  audio.click();
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter(i => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  audio.click();
  state.cart = state.cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
  showToast("Item removed from Cart");
}

function clearCart() {
  state.cart = [];
  saveCart();
  renderCart();
}

function saveCart() {
  localStorage.setItem("nexus_cart", JSON.stringify(state.cart));
  updateBadges();
}

function updateBadges() {
  const cartCount = state.cart.reduce((acc, i) => acc + i.quantity, 0);
  const cartCountBadge = document.getElementById("cart-count");
  const cartItemCountHeader = document.getElementById("cart-item-count");
  if (cartCountBadge) cartCountBadge.textContent = cartCount;
  if (cartItemCountHeader) cartItemCountHeader.textContent = cartCount;

  const wishCountBadge = document.getElementById("wishlist-count");
  const wishHeaderBadge = document.getElementById("wishlist-items-count");
  if (wishCountBadge) wishCountBadge.textContent = state.wishlist.length;
  if (wishHeaderBadge) wishHeaderBadge.textContent = state.wishlist.length;
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  const discountRow = document.getElementById("cart-discount-row");
  const discountValEl = document.getElementById("cart-discount");
  const discountPctEl = document.getElementById("promo-discount-pct");
  const shippingFill = document.getElementById("shipping-fill");
  const shippingMsg = document.getElementById("shipping-msg");
  const shippingCostEl = document.getElementById("cart-shipping");

  if (!container) return;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">🛒</div>
        <h4>YOUR BATTLE CART IS EMPTY</h4>
        <p style="font-size: 0.85rem; margin-top: 6px;">Add flagship consoles, RTX laptops, or custom rigs to initiate dispatch.</p>
      </div>
    `;
    subtotalEl.textContent = formatPrice(0);
    totalEl.textContent = formatPrice(0);
    discountRow.style.display = "none";
    shippingFill.style.width = "0%";
    shippingMsg.textContent = "Add $150.00 more for Free Worldwide Air Shipping";
    shippingCostEl.textContent = "$0.00";
    return;
  }

  // Render items
  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" title="Remove">&times;</button>
    </div>
  `).join("");

  const subtotal = state.cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
  let discount = 0;

  if (state.appliedPromo) {
    discount = subtotal * state.appliedPromo.discount;
    discountRow.style.display = "flex";
    discountPctEl.textContent = `${state.appliedPromo.discount * 100}%`;
    discountValEl.textContent = `-${formatPrice(discount)}`;
  } else {
    discountRow.style.display = "none";
  }

  // Free shipping threshold = $150
  const freeShipThreshold = 150;
  let shippingCost = 0;
  if (subtotal >= freeShipThreshold) {
    shippingFill.style.width = "100%";
    shippingMsg.innerHTML = "🎉 <strong>FREE EXPRESS AIR SHIPPING UNLOCKED!</strong>";
    shippingCostEl.textContent = "FREE ($0.00)";
  } else {
    const diff = freeShipThreshold - subtotal;
    const pct = (subtotal / freeShipThreshold) * 100;
    shippingFill.style.width = `${pct}%`;
    shippingMsg.textContent = `Add ${formatPrice(diff)} more for Free Worldwide Air Shipping`;
    shippingCost = 35;
    shippingCostEl.textContent = formatPrice(shippingCost);
  }

  const finalTotal = subtotal - discount + (subtotal >= freeShipThreshold ? 0 : shippingCost);

  subtotalEl.textContent = formatPrice(subtotal);
  totalEl.textContent = formatPrice(finalTotal);

  // Update checkout modal total if open
  const checkoutTotal = document.getElementById("checkout-final-total");
  if (checkoutTotal) checkoutTotal.textContent = formatPrice(finalTotal);
}

// Wishlist Logic
function toggleWishlist(productId) {
  audio.click();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const index = state.wishlist.findIndex(i => i.id === productId);
  if (index >= 0) {
    state.wishlist.splice(index, 1);
    showToast(`Removed ${product.name} from Wishlist`);
  } else {
    state.wishlist.push(product);
    showToast(`💖 Saved to Wishlist: ${product.name}`);
  }

  localStorage.setItem("nexus_wishlist", JSON.stringify(state.wishlist));
  updateBadges();
  renderWishlist();
  renderStorefront();
}

function renderWishlist() {
  const container = document.getElementById("wishlist-items-container");
  if (!container) return;

  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">💖</div>
        <h4>YOUR ARSENAL WISHLIST IS EMPTY</h4>
        <p style="font-size: 0.85rem; margin-top: 6px;">Click the heart icon on any gear item to bookmark it for later.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <button class="cyber-btn primary-btn" style="padding: 4px 10px; font-size: 0.7rem; margin-top: 6px;" onclick="addToCart('${item.id}')">
          MOVE TO CART
        </button>
      </div>
      <button class="cart-item-remove" onclick="toggleWishlist('${item.id}')">&times;</button>
    </div>
  `).join("");
}

// Drawer Controls
function openCartDrawer() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-drawer-overlay").classList.add("active");
}

function closeCartDrawer() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-drawer-overlay").classList.remove("active");
}

function openWishlistDrawer() {
  document.getElementById("wishlist-drawer").classList.add("open");
  document.getElementById("wishlist-drawer-overlay").classList.add("active");
}

function closeWishlistDrawer() {
  document.getElementById("wishlist-drawer").classList.remove("open");
  document.getElementById("wishlist-drawer-overlay").classList.remove("active");
}

// ==========================================
// 9. PRODUCT QUICK VIEW MODAL
// ==========================================
function openQuickView(productId) {
  audio.click();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("quick-view-modal");
  const content = document.getElementById("quickview-modal-content");

  const fullSpecsHtml = Object.entries(product.fullSpecs || {}).map(([key, val]) => `
    <tr>
      <td>${key}:</td>
      <td>${val}</td>
    </tr>
  `).join("");

  const fpsBarsHtml = Object.entries(product.fps || {}).map(([game, fps]) => `
    <div style="margin-bottom: 8px;">
      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted);">
        <span>${game}</span>
        <strong style="color: var(--accent-green);">${fps} FPS</strong>
      </div>
      <div style="height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden; margin-top: 2px;">
        <div style="height: 100%; width: ${Math.min((fps / 240) * 100, 100)}%; background: var(--primary);"></div>
      </div>
    </div>
  `).join("");

  content.innerHTML = `
    <div class="quickview-layout">
      <div class="qv-img-wrapper">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="qv-details">
        <span class="neon-badge">${product.brand.toUpperCase()} // ${product.category.toUpperCase()}</span>
        <h2 style="font-family: var(--font-heading); font-size: 1.4rem; color: #fff;">${product.name}</h2>
        <div class="product-price-row" style="margin: 0;">
          <span class="current-price" style="font-size: 1.8rem;">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
        </div>

        <div>
          <h4 style="font-family: var(--font-subhead); font-size: 0.9rem; color: var(--primary); margin-bottom: 6px;">TECHNICAL SPECIFICATIONS</h4>
          <table class="qv-specs-table">
            ${fullSpecsHtml}
          </table>
        </div>

        ${fpsBarsHtml ? `
          <div>
            <h4 style="font-family: var(--font-subhead); font-size: 0.9rem; color: var(--accent-green); margin-bottom: 6px;">TESTED FPS PERFORMANCE</h4>
            ${fpsBarsHtml}
          </div>
        ` : ""}

        <div style="display: flex; gap: 12px; margin-top: 10px;">
          <button class="cyber-btn primary-btn" style="flex-grow: 1;" onclick="addToCart('${product.id}'); closeQuickView();">
            ADD TO BATTLE CART
          </button>
          <button class="cyber-btn secondary-btn" onclick="toggleWishlist('${product.id}')">
            WISHLIST
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("open");
}

function closeQuickView() {
  document.getElementById("quick-view-modal").classList.remove("open");
}

// ==========================================
// 10. CHECKOUT & RECEIPT FLOW
// ==========================================
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("⚠️ Your cart is empty! Add items first.");
    return;
  }
  closeCartDrawer();
  document.getElementById("checkout-modal").classList.add("open");
  document.getElementById("checkout-form-phase").style.display = "block";
  document.getElementById("checkout-receipt-phase").style.display = "none";
  renderCart();
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.remove("open");
}

function processCheckout() {
  audio.click();
  const payBtn = document.getElementById("pay-submit-btn");
  const payText = document.getElementById("pay-btn-text");

  payBtn.disabled = true;
  payText.textContent = "ENCRYPTING & AUTHORIZING...";

  setTimeout(() => {
    audio.dropSuccess();
    payBtn.disabled = false;
    payText.textContent = "AUTHORIZE & DISPATCH GEAR";

    document.getElementById("checkout-form-phase").style.display = "none";
    document.getElementById("checkout-receipt-phase").style.display = "block";

    // Generate Order receipt
    const orderId = `#NX-${Math.floor(10000 + Math.random() * 90000)}`;
    document.getElementById("receipt-order-id").textContent = orderId;

    const subtotal = state.cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    const discount = state.appliedPromo ? (subtotal * state.appliedPromo.discount) : 0;
    const finalPaid = subtotal - discount;
    document.getElementById("receipt-total-paid").textContent = formatPrice(finalPaid);

    const receiptItemsContainer = document.getElementById("receipt-items-list");
    receiptItemsContainer.innerHTML = state.cart.map(i => `
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; padding: 4px 0; border-bottom: 1px dashed rgba(255,255,255,0.06);">
        <span>${i.quantity}x ${i.name}</span>
        <strong>${formatPrice(i.price * i.quantity)}</strong>
      </div>
    `).join("");

    showToast("🎉 Order Dispatched! Tracking Code Sent via Nexus Satellite.");
  }, 1500);
}

// ==========================================
// 11. SEARCH, FILTER & PROMO HANDLERS
// ==========================================
function setCategory(category) {
  audio.click();
  state.activeCategory = category;
  document.querySelectorAll(".tab-btn").forEach(btn => {
    if (btn.dataset.category === category) btn.classList.add("active");
    else btn.classList.remove("active");
  });
  renderStorefront();
}

function clearSearch() {
  state.searchQuery = "";
  document.getElementById("search-input").value = "";
  document.getElementById("clear-search").classList.remove("visible");
  renderStorefront();
}

function resetPriceFilter() {
  state.maxPrice = 4500;
  document.getElementById("price-range").value = 4500;
  document.getElementById("price-val").textContent = formatPrice(4500);
  renderStorefront();
}

function setBrand(brand) {
  state.selectedBrand = brand;
  document.getElementById("brand-filter").value = brand;
  renderStorefront();
}

function toggleStock(stockVal) {
  state.stockOnly = stockVal;
  document.getElementById("stock-only").checked = stockVal;
  renderStorefront();
}

function applyPromoCode() {
  audio.click();
  const input = document.getElementById("promo-code-input");
  const msg = document.getElementById("promo-status-msg");
  const code = (input.value || "").trim().toUpperCase();

  if (code === "CYBER15") {
    state.appliedPromo = { code: "CYBER15", discount: 0.15 };
    msg.className = "promo-status-msg success";
    msg.textContent = "✓ Promo CYBER15 applied! 15% discount deducted.";
    showToast("⚡ 15% Promo Discount Applied!");
  } else if (code === "PROGAMER25") {
    state.appliedPromo = { code: "PROGAMER25", discount: 0.25 };
    msg.className = "promo-status-msg success";
    msg.textContent = "✓ VIP Pass PROGAMER25 applied! 25% discount deducted.";
    showToast("⚡ VIP 25% Discount Applied!");
  } else {
    msg.className = "promo-status-msg error";
    msg.textContent = "Invalid code. Try CYBER15 or PROGAMER25";
  }
  renderCart();
}

// Live Search Autocomplete Dropdown
function initSearchAutocomplete() {
  const searchInput = document.getElementById("search-input");
  const dropdown = document.getElementById("search-dropdown");
  const clearBtn = document.getElementById("clear-search");

  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    state.searchQuery = q;

    if (q) {
      clearBtn.classList.add("visible");
      const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)).slice(0, 5);
      if (matches.length > 0) {
        dropdown.innerHTML = matches.map(m => `
          <div class="search-item" onclick="openQuickView('${m.id}')">
            <img src="${m.image}" alt="${m.name}" class="search-item-img">
            <div class="search-item-info">
              <h5>${m.name}</h5>
              <span>${formatPrice(m.price)}</span>
            </div>
          </div>
        `).join("");
        dropdown.classList.add("open");
      } else {
        dropdown.innerHTML = `<div style="padding: 12px; font-size: 0.8rem; color: var(--text-muted);">No gear found for "${q}"</div>`;
        dropdown.classList.add("open");
      }
    } else {
      clearBtn.classList.remove("visible");
      dropdown.classList.remove("open");
    }
    renderStorefront();
  });

  clearBtn.addEventListener("click", clearSearch);

  // Close dropdown on outside click
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
    }
  });
}

// ==========================================
// 12. TOAST NOTIFICATIONS
// ==========================================
function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "cyber-toast";
  toast.innerHTML = `
    <span>⚡</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================
// 13. CANVAS CYBER MATRIX BACKGROUND
// ==========================================
function initCyberCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = 45;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Render dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = state.activeTheme === "purple" ? "rgba(217, 70, 239, 0.6)" :
                      state.activeTheme === "green" ? "rgba(0, 255, 136, 0.6)" :
                      state.activeTheme === "red" ? "rgba(255, 30, 86, 0.6)" :
                      "rgba(0, 242, 255, 0.6)";
      ctx.fill();

      // Connect near neighbors
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 242, 255, ${0.15 * (1 - dist / 140)})`;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

// ==========================================
// 14. COUNTDOWN TIMER
// ==========================================
function initCountdown() {
  let secondsLeft = 6 * 3600 + 42 * 60 + 19;
  const hEl = document.getElementById("cd-hours");
  const mEl = document.getElementById("cd-mins");
  const sEl = document.getElementById("cd-secs");

  setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      const h = Math.floor(secondsLeft / 3600);
      const m = Math.floor((secondsLeft % 3600) / 60);
      const s = secondsLeft % 60;
      if (hEl) hEl.textContent = String(h).padStart(2, '0');
      if (mEl) mEl.textContent = String(m).padStart(2, '0');
      if (sEl) sEl.textContent = String(s).padStart(2, '0');
    }
  }, 1000);
}

// Newsletter submit
window.handleNewsletterSubmit = function() {
  audio.dropSuccess();
  document.getElementById("newsletter-form").style.display = "none";
  document.getElementById("news-success").style.display = "block";
  showToast("🎖️ 500 Gamer XP Added to your Profile!");
};

// ==========================================
// 15. INITIALIZATION & EVENT LISTENERS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Init modules
  initCyberCanvas();
  initCountdown();
  initSearchAutocomplete();
  initSetupBuilder();
  initComparisonMatrix();
  renderStorefront();
  renderCart();
  renderWishlist();
  updateBadges();

  // Currency select
  const currencySelect = document.getElementById("currency-select");
  if (currencySelect) {
    currencySelect.addEventListener("change", (e) => {
      audio.click();
      state.currency = e.target.value;
      renderStorefront();
      renderCart();
      renderWishlist();
      initComparisonMatrix();
      document.getElementById("price-val").textContent = formatPrice(state.maxPrice);
    });
  }

  // SFX Toggle
  const sfxBtn = document.getElementById("sfx-toggle");
  if (sfxBtn) {
    sfxBtn.addEventListener("click", () => {
      state.sfxEnabled = !state.sfxEnabled;
      sfxBtn.style.opacity = state.sfxEnabled ? "1" : "0.4";
      showToast(state.sfxEnabled ? "🔊 Futuristic SFX Enabled" : "🔇 SFX Muted");
    });
  }

  // Theme Dots
  document.querySelectorAll(".theme-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      audio.click();
      document.querySelectorAll(".theme-dot").forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      const color = dot.dataset.color;
      state.activeTheme = color;
      document.documentElement.setAttribute("data-theme", color);
      showToast(`RGB Aura Switched: ${color.toUpperCase()}`);
    });
  });

  // Category Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setCategory(btn.dataset.category);
    });
  });

  // Nav link clicks
  document.querySelectorAll(".nav-link, .mobile-link, .category-card").forEach(link => {
    link.addEventListener("click", (e) => {
      const cat = link.dataset.category;
      if (cat) {
        setCategory(cat);
      }
      document.getElementById("mobile-drawer")?.classList.remove("open");
    });
  });

  // Price range slider
  const priceRange = document.getElementById("price-range");
  const priceVal = document.getElementById("price-val");
  if (priceRange) {
    priceRange.addEventListener("input", (e) => {
      state.maxPrice = parseFloat(e.target.value);
      priceVal.textContent = formatPrice(state.maxPrice);
      renderStorefront();
    });
  }

  // Brand filter
  const brandFilter = document.getElementById("brand-filter");
  if (brandFilter) {
    brandFilter.addEventListener("change", (e) => {
      setBrand(e.target.value);
    });
  }

  // Stock only checkbox
  const stockCheck = document.getElementById("stock-only");
  if (stockCheck) {
    stockCheck.addEventListener("change", (e) => {
      toggleStock(e.target.checked);
    });
  }

  // Sort by select
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderStorefront();
    });
  }

  // Reset Filters button
  document.getElementById("reset-filters")?.addEventListener("click", () => {
    audio.click();
    state.activeCategory = "all";
    state.searchQuery = "";
    state.maxPrice = 4500;
    state.selectedBrand = "all";
    state.stockOnly = false;
    state.sortBy = "featured";
    document.getElementById("search-input").value = "";
    document.getElementById("price-range").value = 4500;
    document.getElementById("price-val").textContent = formatPrice(4500);
    document.getElementById("brand-filter").value = "all";
    document.getElementById("stock-only").checked = false;
    document.getElementById("sort-select").value = "featured";
    setCategory("all");
    showToast("Filters reset to default.");
  });

  document.getElementById("empty-reset-btn")?.addEventListener("click", () => {
    document.getElementById("reset-filters").click();
  });

  // Drawer Toggles
  document.getElementById("cart-btn")?.addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
  document.getElementById("cart-drawer-overlay")?.addEventListener("click", closeCartDrawer);

  document.getElementById("wishlist-btn")?.addEventListener("click", openWishlistDrawer);
  document.getElementById("close-wishlist-btn")?.addEventListener("click", closeWishlistDrawer);
  document.getElementById("wishlist-drawer-overlay")?.addEventListener("click", closeWishlistDrawer);

  // Modals close buttons
  document.getElementById("close-quickview-btn")?.addEventListener("click", closeQuickView);
  document.getElementById("quick-view-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "quick-view-modal") closeQuickView();
  });

  document.getElementById("open-checkout-btn")?.addEventListener("click", openCheckoutModal);
  document.getElementById("close-checkout-btn")?.addEventListener("click", closeCheckoutModal);

  // Promo code
  document.getElementById("apply-promo-btn")?.addEventListener("click", applyPromoCode);

  // Mobile Menu Toggle
  document.getElementById("mobile-menu-toggle")?.addEventListener("click", () => {
    audio.click();
    document.getElementById("mobile-drawer").classList.toggle("open");
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-question");
    q?.addEventListener("click", () => {
      audio.click();
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // Hotspot pin click handlers
  document.querySelectorAll(".hotspot-pin").forEach(pin => {
    pin.addEventListener("click", () => {
      const prodId = pin.dataset.productId;
      if (prodId) openQuickView(prodId);
    });
  });
});
