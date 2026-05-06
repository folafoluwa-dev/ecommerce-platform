// src/data/data.js
// ─────────────────────────────────────────────────────────────────
// Central data store for NaijaExports.
// Every exported constant maps to one backend API endpoint.
// Swap the hardcoded arrays for fetch() calls when your backend is ready.
// ─────────────────────────────────────────────────────────────────

// ── ABOUT PAGE DATA ──────────────────────────────────────────────

// API: GET /api/about/stats
export const ABOUT_STATS = [
  { number: "30+", label: "Countries Served" },
  { number: "500+", label: "Bulk Orders Fulfilled" },
  { number: "5,000+", label: "Happy Customers" },
  { number: "8+", label: "Years of Experience" },
];

// API: GET /api/about/values
export const OUR_VALUES = [
  {
    id: 1,
    icon: "🌱",
    title: "Farm-First Sourcing",
    text: "We go directly to Nigerian farmers and cooperatives — no middlemen, no compromises. Every product is traceable to its origin.",
  },
  {
    id: 2,
    icon: "🔬",
    title: "Uncompromising Quality",
    text: "Every batch passes NAFDAC approval, moisture testing, and export-grade inspection before it leaves our warehouse.",
  },
  {
    id: 3,
    icon: "🌍",
    title: "Diaspora-Driven",
    text: "We exist because of the diaspora. We understand what it means to crave the taste of home — that's why we ship worldwide.",
  },
  {
    id: 4,
    icon: "🤝",
    title: "Long-Term Partnership",
    text: "We don't just process orders. We build relationships with both our farmers and our customers for mutual, lasting growth.",
  },
];

// API: GET /api/about/team
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Chidinma Okafor",
    role: "Founder & CEO",
    bio: "Former supply chain manager with 12 years in Nigerian agri-export. Built NaijaExports to bridge the gap between local farmers and the diaspora.",
    initials: "CO",
    bg: "bg-green-100",
    text: "text-green-800",
  },
  {
    id: 2,
    name: "Emeka Adeyemi",
    role: "Head of Export Logistics",
    bio: "Certified customs broker with deep expertise in phytosanitary compliance, international freight, and last-mile delivery across 3 continents.",
    initials: "EA",
    bg: "bg-amber-100",
    text: "text-amber-800",
  },
  {
    id: 3,
    name: "Ngozi Nwachukwu",
    role: "Quality Assurance Lead",
    bio: "Food scientist and NAFDAC compliance specialist. Ngozi ensures every product meets both Nigerian and international food safety standards.",
    initials: "NN",
    bg: "bg-sky-100",
    text: "text-sky-800",
  },
  {
    id: 4,
    name: "Tunde Fashola",
    role: "Customer Success Manager",
    bio: "The voice our customers know and trust. Tunde manages wholesale accounts and makes sure every diaspora household gets exactly what they ordered.",
    initials: "TF",
    bg: "bg-purple-100",
    text: "text-purple-800",
  },
];

// API: GET /api/about/certifications
export const CERTIFICATIONS = [
  { id: 1, badge: "✅", title: "NAFDAC Approved", sub: "National Agency for Food & Drug Admin" },
  { id: 2, badge: "📋", title: "Phytosanitary Certified", sub: "International plant health compliance" },
  { id: 3, badge: "🚢", title: "Export Registered", sub: "Nigerian Export Promotion Council" },
  { id: 4, badge: "🔒", title: "HACCP Compliant", sub: "Hazard analysis food safety standard" },
  { id: 5, badge: "🌐", title: "ISO 22000", sub: "International food safety management" },
  { id: 6, badge: "📦", title: "Customs Bonded", sub: "Licensed by Nigerian Customs Service" },
];

// ── SHOP PAGE DATA ────────────────────────────────────────────────

// API: GET /api/products  (full list, unpaginated for now)
export const ALL_PRODUCTS = [
  // Grains & Seeds
  { id: 1, emoji: "🌰", name: "Premium Egusi Seeds", category: "Grains & Seeds", price: 18.00, oldPrice: 22.00, rating: 4.9, reviews: 142, tag: "Bestseller", tagBg: "bg-green-700", from: "from-green-50", to: "to-green-100", inStock: true, weight: "500g" },
  { id: 2, emoji: "🥜", name: "Ofada Rice", category: "Grains & Seeds", price: 11.00, oldPrice: 13.50, rating: 4.8, reviews: 119, tag: "Bestseller", tagBg: "bg-green-700", from: "from-lime-50", to: "to-lime-100", inStock: true, weight: "2kg" },
  { id: 3, emoji: "🫘", name: "Black-Eyed Beans (Ewa)", category: "Grains & Seeds", price: 8.50, oldPrice: null, rating: 4.6, reviews: 54, tag: "New", tagBg: "bg-green-700", from: "from-stone-50", to: "to-stone-100", inStock: true, weight: "1kg" },
  { id: 4, emoji: "🌽", name: "Corn Flour (Ogi)", category: "Grains & Seeds", price: 6.00, oldPrice: null, rating: 4.5, reviews: 38, tag: "New", tagBg: "bg-green-700", from: "from-yellow-50", to: "to-yellow-100", inStock: true, weight: "500g" },
  // Dried Seafood
  { id: 5, emoji: "🦐", name: "Dried Crayfish", category: "Dried Seafood", price: 12.50, oldPrice: null, rating: 4.8, reviews: 98, tag: "Export Ready", tagBg: "bg-amber-500 text-amber-950", from: "from-amber-50", to: "to-amber-100", inStock: true, weight: "200g" },
  { id: 6, emoji: "🐟", name: "Stockfish Medium", category: "Dried Seafood", price: 32.00, oldPrice: 38.00, rating: 4.9, reviews: 61, tag: "Export Ready", tagBg: "bg-amber-500 text-amber-950", from: "from-sky-50", to: "to-sky-100", inStock: true, weight: "1kg" },
  { id: 7, emoji: "🐚", name: "Dried Periwinkle Meat", category: "Dried Seafood", price: 15.00, oldPrice: null, rating: 4.7, reviews: 43, tag: "New", tagBg: "bg-green-700", from: "from-teal-50", to: "to-teal-100", inStock: false, weight: "200g" },
  { id: 8, emoji: "🦑", name: "Smoked Catfish", category: "Dried Seafood", price: 22.00, oldPrice: 26.00, rating: 4.8, reviews: 77, tag: "Sale", tagBg: "bg-red-600", from: "from-orange-50", to: "to-orange-100", inStock: true, weight: "500g" },
  // Spices & Peppers
  { id: 9, emoji: "🌶️", name: "Tatashe Pepper", category: "Spices & Peppers", price: 9.00, oldPrice: 11.00, rating: 4.7, reviews: 75, tag: "Sale", tagBg: "bg-red-600", from: "from-red-50", to: "to-orange-100", inStock: true, weight: "500g" },
  { id: 10, emoji: "🫙", name: "Suya Spice Mix", category: "Spices & Peppers", price: 7.50, oldPrice: null, rating: 4.9, reviews: 132, tag: "Bestseller", tagBg: "bg-green-700", from: "from-red-50", to: "to-red-100", inStock: true, weight: "200g" },
  { id: 11, emoji: "🧅", name: "Iru (Locust Bean)", category: "Spices & Peppers", price: 5.00, oldPrice: null, rating: 4.6, reviews: 29, tag: "New", tagBg: "bg-green-700", from: "from-amber-50", to: "to-yellow-100", inStock: true, weight: "100g" },
  { id: 12, emoji: "🫚", name: "Ehuru (Calabash Nutmeg)", category: "Spices & Peppers", price: 6.50, oldPrice: null, rating: 4.5, reviews: 21, tag: "New", tagBg: "bg-green-700", from: "from-orange-50", to: "to-amber-100", inStock: true, weight: "100g" },
  // Oils & Pastes
  { id: 13, emoji: "🫙", name: "Red Palm Oil", category: "Oils & Pastes", price: 14.00, oldPrice: null, rating: 5.0, reviews: 203, tag: "Top Rated", tagBg: "bg-green-700", from: "from-yellow-50", to: "to-yellow-100", inStock: true, weight: "1L" },
  { id: 14, emoji: "🥥", name: "Coconut Oil (Cold-Pressed)", category: "Oils & Pastes", price: 16.00, oldPrice: 19.00, rating: 4.8, reviews: 88, tag: "Sale", tagBg: "bg-red-600", from: "from-stone-50", to: "to-stone-100", inStock: true, weight: "500ml" },
  { id: 15, emoji: "🌰", name: "Groundnut Paste", category: "Oils & Pastes", price: 9.00, oldPrice: null, rating: 4.7, reviews: 55, tag: "New", tagBg: "bg-green-700", from: "from-amber-50", to: "to-orange-100", inStock: true, weight: "300g" },
  // Herbs & Leaves
  { id: 16, emoji: "🍃", name: "Uziza Leaves (Dried)", category: "Herbs & Leaves", price: 7.00, oldPrice: null, rating: 4.7, reviews: 57, tag: "New", tagBg: "bg-green-700", from: "from-green-50", to: "to-emerald-100", inStock: true, weight: "50g" },
  { id: 17, emoji: "🌿", name: "Ogiri Locust Bean", category: "Herbs & Leaves", price: 6.50, oldPrice: null, rating: 4.6, reviews: 44, tag: "New", tagBg: "bg-green-700", from: "from-emerald-50", to: "to-teal-100", inStock: true, weight: "100g" },
  { id: 18, emoji: "🫛", name: "Dried Ugu (Fluted Pumpkin)", category: "Herbs & Leaves", price: 8.00, oldPrice: 10.00, rating: 4.8, reviews: 66, tag: "Sale", tagBg: "bg-red-600", from: "from-green-50", to: "to-green-100", inStock: false, weight: "100g" },
];

// API: GET /api/categories  (used in sidebar filter)
export const SHOP_CATEGORIES = [
  { id: "all", label: "All Products", count: 18 },
  { id: "Grains & Seeds", label: "Grains & Seeds", count: 4 },
  { id: "Dried Seafood", label: "Dried Seafood", count: 4 },
  { id: "Spices & Peppers", label: "Spices & Peppers", count: 4 },
  { id: "Oils & Pastes", label: "Oils & Pastes", count: 3 },
  { id: "Herbs & Leaves", label: "Herbs & Leaves", count: 3 },
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low → High" },
  { value: "price-desc", label: "Price: High → Low" },
  { value: "rating", label: "Top Rated" },
  { value: "newest", label: "Newest" },
];

// ── SHARED / LAYOUT DATA ──────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Export Services", href: "/export" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const FOOTER_LINKS = [
  { title: "Shop", links: [["All Products", "/shop"], ["Grains & Seeds", "/shop/Grains"], ["Seasonings", "/shop/seasonings"], ["Snacks & Drink", "/shop/snack"]] },
  { title: "Company", links: [["About Us", "/about"], ["Export Services", "/export"], ["Blog", "/blog"], ["Contact Us", "/contact"]] },
  { title: "Support", links: [["FAQs", "/export"], ["Shipping Info", "/export"], ["Returns Policy", "/export"], ["Track Order", "/export"]] },
];

export const TRUST_ITEMS = [
  { icon: "🚚", title: "Worldwide Shipping", sub: "Express & standard options" },
  { icon: "🔒", title: "Secure Checkout", sub: "SSL & encrypted payments" },
  { icon: "✅", title: "NAFDAC Certified", sub: "Quality guaranteed" },
  { icon: "↩️", title: "Easy Returns", sub: "14-day return policy" },
];
// src/data/data.js
// Clean static data for NaijaExports
import peppersImg from "../assets/peppers.jpg";
import aisleImg from "../assets/store-aisle.jpg";
import womanImg from "../assets/shopping-woman.jpg";
import basketImg from "../assets/grocery-basket.png";
import veggiesImg from "../assets/veggies-basket.png";

// ── Export images ─────────────────────────────────────
export const IMG_PEPPERS = peppersImg;
export const IMG_AISLE = aisleImg;
export const IMG_WOMAN = womanImg;
export const IMG_BASKET = basketImg;
export const IMG_VEGGIES = veggiesImg;

// ── Slides ────────────────────────────────────────────
export const SLIDES = [
  {
    id: 1,
    image: IMG_BASKET,
    position: "center center",
    badge: "🛒 Fresh & Export-Ready",
    headline: ["Fresh From Nigeria,", "Delivered", "Worldwide"],
    sub: "Farm-fresh produce, dried staples, and authentic spices sourced directly from Nigerian farmers.",
    primaryCTA: { label: "Shop Now", href: "/shop" },
    secondaryCTA: { label: "Export Services", href: "/export" },
    overlay: "from-black/80 via-black/50 to-transparent",
  },
  {
    id: 2,
    image: IMG_PEPPERS,
    position: "center 40%",
    badge: "🌶️ Spices & Peppers",
    headline: ["Bold Flavours,", "Authentic", "Nigerian Taste"],
    sub: "Hand-selected peppers and spice blends for authentic Nigerian cuisine.",
    primaryCTA: { label: "Shop Spices", href: "/shop/spices" },
    secondaryCTA: { label: "View All", href: "/shop" },
    overlay: "from-green-950/85 via-green-900/50 to-transparent",
  },
  {
    id: 3,
    image: IMG_VEGGIES,
    position: "center center",
    badge: "🌿 Farm to Table",
    headline: ["Straight From", "Nigerian Farms", "to Your Kitchen"],
    sub: "Every product passes strict quality checks and export standards.",
    primaryCTA: { label: "See Produce", href: "/shop/fresh" },
    secondaryCTA: { label: "Our Standards", href: "/about" },
    overlay: "from-black/75 via-black/40 to-transparent",
  },
  {
    id: 4,
    image: IMG_AISLE,
    position: "center center",
    badge: "📦 Wholesale Available",
    headline: ["Supplying Stores", "& Restaurants", "Globally"],
    sub: "Bulk sourcing and export documentation handled for you.",
    primaryCTA: { label: "Request a Quote", href: "/export" },
    secondaryCTA: { label: "Learn More", href: "/about" },
    overlay: "from-gray-950/85 via-gray-800/55 to-transparent",
  },
  {
    id: 5,
    image: IMG_WOMAN,
    position: "center 25%",
    badge: "🇳🇬 Trusted by the Diaspora",
    headline: ["The Taste of Home,", "Wherever", "You Are"],
    sub: "Trusted by Nigerians worldwide for authentic ingredients.",
    primaryCTA: { label: "Start Shopping", href: "/shop" },
    secondaryCTA: { label: "Customer Stories", href: "/testimonials" },
    overlay: "from-green-950/80 via-green-900/45 to-transparent",
  },
];

// ── Announcement ─────────────────────────────────────────────
export const ANNOUNCEMENT = {
  message: "Worldwide Export Available",
  minOrder: "$200",
  code: "NAIJA2025",
  discount: "10% off",
};


// ── Categories ───────────────────────────────────────────────
// export const CATEGORIES = [
//   { id:1, emoji:"🌰", name:"Grains & Seeds",   count:24, href:"/shop/grains",   from:"from-green-100",   to:"to-green-200",  wide:true },
//   { id:2, emoji:"🦐", name:"Dried Seafood",    count:18, href:"/shop/seafood",  from:"from-amber-100",   to:"to-amber-200",  wide:false },
//   { id:3, emoji:"🌶️", name:"Spices & Peppers", count:31, href:"/shop/spices",   from:"from-red-100",     to:"to-orange-200", wide:false },
//   { id:4, emoji:"🫙", name:"Oils & Pastes",    count:12, href:"/shop/oils",     from:"from-yellow-100",  to:"to-yellow-200", wide:false },
//   { id:5, emoji:"🐟", name:"Stockfish",         count:9,  href:"/shop/fish",     from:"from-sky-100",     to:"to-sky-200",    wide:false },
//   { id:6, emoji:"🌿", name:"Herbs & Leaves",   count:15, href:"/shop/herbs",    from:"from-emerald-100", to:"to-teal-200",   wide:true },
// ];

// ── Products ─────────────────────────────────────────────────
export const PRODUCTS = [
  { id: 1, emoji: "🌰", name: "Premium Egusi Seeds", category: "Grains & Seeds", price: 18.00, oldPrice: 22.00, rating: 4.9, reviews: 142, tag: "Bestseller" },
  { id: 2, emoji: "🦐", name: "Dried Crayfish (200g)", category: "Dried Seafood", price: 12.50, rating: 4.8, reviews: 98, tag: "Export Ready" },
  { id: 3, emoji: "🌶️", name: "Tatashe Pepper (500g)", category: "Spices", price: 9.00, oldPrice: 11.00, rating: 4.7, reviews: 75, tag: "Sale" },
  { id: 4, emoji: "🫙", name: "Red Palm Oil (1L)", category: "Oils & Pastes", price: 14.00, rating: 5.0, reviews: 203, tag: "Top Rated" },
];

// ── Export Features ──────────────────────────────────────────
export const EXPORT_FEATURES = [
  "Phytosanitary certificates included",
  "Custom labeling available",
  "MOQ from 50kg",
  "Wholesale pricing tiers",
  "Ships to 30+ countries",
];

// ── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    id: 1,
    name: "Adaeze O.",
    location: "London, UK",
    stars: 5,
    text: "Excellent quality products. Everything arrived fresh!"
  },
  {
    id: 2,
    name: "Emeka T.",
    location: "Houston, TX",
    stars: 5,
    text: "Perfect for my restaurant supply. Highly reliable."
  },
];

export const EXPORT_STATS = [
  { num: "30+", label: "Countries We Export To" },
  { num: "500+", label: "Bulk Orders Fulfilled" },
  { num: "5★", label: "Average Rating" },
  { num: "3–5", label: "Day Dispatch Time" },
];

export const WHY_ITEMS = [
  { icon: "🏅", title: "Direct from Source", text: "We work directly with Nigerian farmers and cooperatives, cutting out middlemen for fresher produce at better prices." },
  { icon: "📦", title: "Export-Grade Packaging", text: "All products are vacuum-sealed, moisture-protected, and comply with international food export standards." },
  { icon: "🌍", title: "Global Delivery Network", text: "We ship to over 30 countries with full tracking and customs documentation handled for you." },
  { icon: "📋", title: "Certified & Compliant", text: "Every product is NAFDAC-approved and passes phytosanitary inspections for smooth customs clearance." },
  { icon: "🤝", title: "Wholesale Available", text: "Bulk pricing, custom labeling, and recurring order management for restaurants and grocery stores." },
  { icon: "💬", title: "24/7 Support", text: "Get help in English, Yoruba, Igbo or Hausa via WhatsApp, email, or live chat." },
];

export const samplePosts = [
  {
    id: 1,
    title: "The Ultimate Guide to Nigerian Egusi Soup",
    excerpt: "Learn how to make the perfect Egusi soup with our step-by-step guide. From selecting the best egusi seeds to achieving that rich, nutty flavor.",
    content: "...",
    category: "Recipes",
    categoryColor: "bg-green-100 text-green-800",
    author: "Chef Amara Okonkwo",
    authorAvatar: "👩🏾‍🍳",
    date: "April 1, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: true,
    likes: 234,
    comments: 45,
    tags: ["Nigerian Cuisine", "Soup Recipes", "Traditional Food"]
  },
  {
    id: 2,
    title: "5 Health Benefits of African Superfoods You Need to Know",
    excerpt: "Discover the incredible health benefits of moringa, tiger nuts, baobab fruit, and other African superfoods that are taking the wellness world by storm.",
    content: "...",
    category: "Health & Wellness",
    categoryColor: "bg-blue-100 text-blue-800",
    author: "Dr. Ifeanyi Okoro",
    authorAvatar: "👨🏾‍⚕️",
    date: "March 28, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: true,
    likes: 189,
    comments: 32,
    tags: ["Superfoods", "Health", "Nutrition"]
  },
  {
    id: 3,
    title: "How to Start Your Own African Food Export Business",
    excerpt: "A comprehensive guide to exporting African food products internationally. Learn about certifications, shipping, and finding buyers.",
    content: "...",
    category: "Business",
    categoryColor: "bg-purple-100 text-purple-800",
    author: "Chidi Okafor",
    authorAvatar: "👨🏾‍💼",
    date: "March 25, 2026",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: true,
    likes: 312,
    comments: 67,
    tags: ["Export", "Business", "Entrepreneurship"]
  },
  {
    id: 4,
    title: "Traditional vs Modern: The Evolution of Jollof Rice",
    excerpt: "Explore the rich history of West Africa's most famous dish and learn how modern chefs are reinventing this classic.",
    content: "...",
    category: "Food Culture",
    categoryColor: "bg-orange-100 text-orange-800",
    author: "Zainab Bello",
    authorAvatar: "👩🏾‍🍳",
    date: "March 22, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: false,
    likes: 456,
    comments: 89,
    tags: ["Jollof Rice", "Food History", "West African Cuisine"]
  },
  {
    id: 5,
    title: "Preserving African Heritage Through Food",
    excerpt: "How young entrepreneurs are using traditional recipes and modern technology to preserve African culinary heritage.",
    content: "...",
    category: "Culture",
    categoryColor: "bg-red-100 text-red-800",
    author: "Ngozi Adeyemi",
    authorAvatar: "👩🏾‍💻",
    date: "March 20, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: false,
    likes: 167,
    comments: 28,
    tags: ["Heritage", "Culture", "Tradition"]
  },
  {
    id: 6,
    title: "10 Must-Have Spices for Your African Kitchen",
    excerpt: "Stock your pantry with these essential African spices and transform your everyday cooking into something extraordinary.",
    content: "...",
    category: "Kitchen Tips",
    categoryColor: "bg-yellow-100 text-yellow-800",
    author: "Tunde Fashola",
    authorAvatar: "👨🏾‍🍳",
    date: "March 18, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: false,
    likes: 234,
    comments: 41,
    tags: ["Spices", "Cooking Tips", "Pantry Essentials"]
  },
  {
    id: 7,
    title: "Sustainable Farming Practices in Nigeria",
    excerpt: "Meet the farmers revolutionizing agriculture with sustainable practices that protect the environment while increasing yield.",
    content: "...",
    category: "Sustainability",
    categoryColor: "bg-emerald-100 text-emerald-800",
    author: "Grace Okafor",
    authorAvatar: "👩🏾‍🌾",
    date: "March 15, 2026",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: false,
    likes: 145,
    comments: 23,
    tags: ["Farming", "Sustainability", "Agriculture"]
  },
  {
    id: 8,
    title: "Festive Season: Traditional Nigerian Dishes for Celebrations",
    excerpt: "Planning a celebration? Here are the must-have traditional dishes that make Nigerian parties unforgettable.",
    content: "...",
    category: "Holiday Special",
    categoryColor: "bg-pink-100 text-pink-800",
    author: "Adaobi Eze",
    authorAvatar: "👩🏾‍🍳",
    date: "March 12, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
    featured: false,
    likes: 278,
    comments: 52,
    tags: ["Festive", "Celebration", "Traditional Dishes"]
  }
];