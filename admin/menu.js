/**
 * Sri Kandan Villas - Menu Data & Configuration
 * 532 Galle Rd, Katubedda, Moratuwa 10400, Colombo
 * Phone / WhatsApp: 077 512 4170
 * 
 * NOTE FOR RESTAURANT OWNER:
 * You can edit items and prices directly in this file!
 * Alternatively, if you use SheetDB.io with Google Sheets,
 * set SHEETDB_API_URL below with your API endpoint.
 */

const RESTAURANT_CONFIG = {
  name: "Sri Kandan Villas",
  tagline: "Authentic South Indian & Sri Lankan Flavours, Served Fresh",
  tamilTitle: "ஸ்ரீ கந்தன் விலாஸ் சைவம் மற்றும் அசைவ உணவகம்",
  type: "Vegetarian & Non-Vegetarian Hotel",
  address: "532 Galle Rd, Katubedda, Moratuwa 10400",
  city: "Colombo / Katubedda, Moratuwa",
  phone: "077 512 4170",
  phoneRaw: "tel:+94775124170",
  secondaryPhone: "011 255 8920",
  whatsappNumber: "94775124170",
  whatsappUrl: "https://wa.me/94775124170",
  rating: 4.9,
  reviewsCount: "1,480+ Google Reviews",
  openingHours: "6:00 AM – 10:00 PM",
  openingHour24: 6,
  closingHour24: 22,
  established: 1998,
  googleMapsUrl: "https://maps.app.goo.gl/DDL94U6jZL4suUqe8",
  googleMapsEmbed: "https://maps.google.com/maps?q=Sri+Kandan+Villas+Vegetarian+Hotel,+Katubedda,+Moratuwa&t=&z=16&ie=UTF8&iwloc=&output=embed",
  // Optional: Set to your SheetDB endpoint (e.g., 'https://sheetdb.io/api/v1/YOUR_KEY') to load dynamically from Google Sheets
  publicApiBaseUrl: "https://srikandanvilas-sms-api.srikandanvilas1.workers.dev",
  publicMenuApiUrl: "https://srikandanvilas-sms-api.srikandanvilas1.workers.dev/api/public/menu",
  liveSiteUrl: "https://srikandanvilas.vercel.app",
  sheetDbApiUrl: "https://sheetdb.io/api/v1/bn6f6pggiikm5?sheet=menu"
};

const MENU_CATEGORIES = [
  { id: "all", label: "All Items", icon: "fa-utensils" },
  { id: "breads-starters", label: "Breads & Starters", icon: "fa-bread-slice" },
  { id: "meals-rice", label: "Meals & Rice", icon: "fa-bowl-rice" },
  { id: "non-veg-dosas", label: "Non-Veg Dosas", icon: "fa-fire-burner" },
  { id: "curries", label: "Curry Portions", icon: "fa-pepper-hot" },
  { id: "fried-rice", label: "Nasi & Basmathi Fried Rice", icon: "fa-fire" },
  { id: "koththu-noodles", label: "Koththu & Noodles", icon: "fa-drumstick-bite" },
  { id: "beverages", label: "Beverages", icon: "fa-mug-hot" }
];

// Dynamic menu items loaded from Google Sheet via SheetDB
const MENU_ITEMS = [];

const TESTIMONIALS = [];

const VALUE_PILLARS = [
  {
    icon: "fa-mortar-pestle",
    title: "Fresh Stone-Ground Batter",
    tamil: "பாரம்பரிய மாவு",
    description: "Slow stone-ground idly and dosa batter made daily and naturally fermented to achieve iconic feather-light texture and crisp golden edges."
  },
  {
    icon: "fa-fire-flame-curved",
    title: "100% Pure Cow Ghee",
    tamil: "தூய பசு நெய்",
    description: "Lavishly roasted in authentic golden cow ghee and cold-pressed gingelly oil with zero artificial colorings or preservatives."
  },
  {
    icon: "fa-scroll",
    title: "Heritage Jaffna Recipes",
    tamil: "யாழ்ப்பாண பாரம்பரியம்",
    description: "Passed down through generations, utilizing slow-roasted Jaffna curry powders, fresh coconut milk, and hand-pounded Ceylon spices."
  },
  {
    icon: "fa-shield-halved",
    title: "Spotless Open Kitchen",
    tamil: "சுத்தமும் சுகாதாரமும்",
    description: "Immaculately clean live preparation counters with highest hygiene standards and daily sourced farm-fresh ingredients."
  }
];

const GALLERY_PHOTOS = [
  {
    title: "Traditional Banana Leaf Feast",
    category: "Signature Food",
    image: "images/hero.jpg",
    desc: "Authentic multi-dish South Indian and Sri Lankan feast served on fresh organic banana leaves."
  },
  {
    title: "Live Sizzling Dosa Tawa",
    category: "Craftsmanship",
    image: "images/gallery_dosa.jpg",
    desc: "Our master tawa chef swirling paper-thin ghee dosas to golden perfection."
  },
  {
    title: "Artisan Koththu Rhythms",
    category: "Street Legend",
    image: "images/gallery_koththu.jpg",
    desc: "High-energy rhythmic dual blade chopping of piping hot spicy Chicken and Cheese Koththu."
  },
  {
    title: "Golden Cone Ghee Roast",
    category: "Customer Favorite",
    image: "images/ghee_dosa.jpg",
    desc: "Aromatic cone dosa basted with farm-fresh cow ghee, served with 3 coconut chutneys and Jaffna sambar."
  },
  {
    title: "Signature Chicken Keema Dosa",
    category: "Specialty",
    image: "images/chicken_keema_dosa.jpg",
    desc: "Stuffed with savory, slow-cooked minced chicken infused with dark roasted curry spices."
  },
  {
    title: "Podi Idly & Medu Vadai",
    category: "Breakfast Classics",
    image: "images/idli_vada.jpg",
    desc: "Steaming pillow-soft idlis paired with crispy golden lentil vadas and spicy gunpowder podi."
  }
];

// Global attachment for browsers
if (typeof window !== "undefined") {
  window.MENU_DATA = {
    RESTAURANT_CONFIG,
    MENU_CATEGORIES,
    MENU_ITEMS,
    TESTIMONIALS,
    VALUE_PILLARS,
    GALLERY_PHOTOS
  };
}

// Module export for Node/bundlers if needed
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    RESTAURANT_CONFIG,
    MENU_CATEGORIES,
    MENU_ITEMS,
    TESTIMONIALS,
    VALUE_PILLARS,
    GALLERY_PHOTOS
  };
}
