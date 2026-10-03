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
  sheetDbApiUrl: ""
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

const MENU_ITEMS = [
  // 1. BREADS & STARTERS
  {
    id: "bs-1",
    name: "Ulundu Vadai",
    tamilName: "உளுந்து வடை",
    category: "breads-starters",
    price: 140,
    description: "Crispy golden urad dal fritters infused with curry leaves, crushed black pepper and ginger, served with coconut chutney.",
    isVeg: true,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    portion: "1 Piece"
  },
  {
    id: "bs-2",
    name: "Masala Vadai",
    tamilName: "மசாலா வடை",
    category: "breads-starters",
    price: 120,
    description: "Crunchy chana dal patties seasoned with whole spices, fennel seeds, dried red chillies and finely chopped shallots.",
    isVeg: true,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    portion: "1 Piece"
  },
  {
    id: "bs-3",
    name: "Alo Bonda",
    tamilName: "ஆலு போண்டா",
    category: "breads-starters",
    price: 140,
    description: "Spiced mashed potato filling encased in a light, crispy chickpea flour batter and fried to golden perfection.",
    isVeg: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    portion: "1 Piece"
  },
  {
    id: "bs-4",
    name: "Plain Dosa",
    tamilName: "பிளேன் தோசை",
    category: "breads-starters",
    price: 140,
    description: "Traditional fermented rice and urad dal crepe, naturally thin, crisp, served with Jaffna vegetable sambar and chutney.",
    isVeg: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    portion: "1 Piece"
  },
  {
    id: "bs-5",
    name: "Paper Dosa",
    tamilName: "பேப்பர் தோசை",
    category: "breads-starters",
    price: 260,
    description: "Extra thin, paper-crisp extra large dosa roasted with light sesame oil, delivering an irresistible crunch.",
    isVeg: true,
    isPopular: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    portion: "Extra Large"
  },
  {
    id: "bs-6",
    name: "Ghee Masala Dosa",
    tamilName: "நெய் மசாலா தோசை",
    category: "breads-starters",
    price: 420,
    description: "Golden crispy crepe lavishly roasted in pure cow ghee and stuffed with spiced Jaffna turmeric potato masala.",
    isVeg: true,
    isPopular: true,
    isSignature: true,
    spiceLevel: 1,
    image: "images/ghee_dosa.jpg",
    portion: "Signature Roll"
  },
  {
    id: "bs-7",
    name: "Ghee Dosa",
    tamilName: "நெய் தோசை",
    category: "breads-starters",
    price: 380,
    description: "Signature crispy cone crepe generously basted with fragrant pure melted cow ghee, served with 3 kinds of chutneys and sambar.",
    isVeg: true,
    isPopular: true,
    isSignature: true,
    spiceLevel: 0,
    image: "images/ghee_dosa.jpg",
    portion: "Cone Roast"
  },
  {
    id: "bs-8",
    name: "Masala Dosa",
    tamilName: "மசாலா தோசை",
    category: "breads-starters",
    price: 380,
    description: "Classic crisp dosa filled with savory tempered potato, mustard seeds, green chilies, and curry leaves.",
    isVeg: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    portion: "Folded Masala"
  },
  {
    id: "bs-9",
    name: "Idly (Steamed Rice Cakes)",
    tamilName: "இட்லி",
    category: "breads-starters",
    price: 140,
    description: "Steaming hot, pillow-soft fermented rice cakes served with aromatic vegetable sambar and authentic grated coconut chutney.",
    isVeg: true,
    isPopular: true,
    isSignature: true,
    spiceLevel: 0,
    image: "images/idli_vada.jpg",
    portion: "2 Pieces"
  },
  {
    id: "bs-10",
    name: "Pittu",
    tamilName: "பிட்டு",
    category: "breads-starters",
    price: 200,
    description: "Traditional Sri Lankan red rice and freshly scraped coconut cylinders steamed to aromatic perfection.",
    isVeg: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    portion: "1 Roll Portion"
  },
  {
    id: "bs-11",
    name: "Parotta (Godamba)",
    tamilName: "பரோட்டா",
    category: "breads-starters",
    price: 140,
    description: "Flaky, multi-layered Sri Lankan style flatbread freshly kneaded and cooked on a hot cast iron griddle.",
    isVeg: true,
    isPopular: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    portion: "1 Piece"
  },
  {
    id: "bs-12",
    name: "Ghee Parotta",
    tamilName: "நெய் பரோட்டா",
    category: "breads-starters",
    price: 210,
    description: "Flaky multi-layered parotta toasted with generous amounts of pure cow ghee for extra aroma and tenderness.",
    isVeg: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    portion: "1 Piece"
  },
  {
    id: "bs-13",
    name: "Chilli Parotta",
    tamilName: "மிளகாய் பரோட்டா",
    category: "breads-starters",
    price: 400,
    description: "Crispy shredded paratta tossed in a sizzling wok with green chillies, capsicums, onions and spicy Jaffna masala.",
    isVeg: true,
    spiceLevel: 3,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    portion: "1 Plate"
  },

  // 2. MEALS & RICE
  {
    id: "mr-1",
    name: "Rice and Curry Meal",
    tamilName: "சோறும் கறியும்",
    category: "meals-rice",
    price: 400,
    description: "Traditional Sri Lankan home-style lunch plate with fragrant rice, dhal curry, 3 seasonal vegetable curries, and papadam.",
    isVeg: true,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    portion: "Full Lunch Plate"
  },
  {
    id: "mr-2",
    name: "Poori Set",
    tamilName: "பூரி செட்",
    category: "meals-rice",
    price: 420,
    description: "Golden puffed whole-wheat pooris served with hearty spiced potato bhaji and fresh coconut chutney.",
    isVeg: true,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    portion: "3 Pieces + Potato Bhaji"
  },
  {
    id: "mr-3",
    name: "Chapathi Set",
    tamilName: "சப்பாத்தி செட்",
    category: "meals-rice",
    price: 350,
    description: "Soft, healthy dry-roasted whole wheat rotis served with rich vegetable kurma and dhal.",
    isVeg: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    portion: "2 Pieces + Kurma"
  },
  {
    id: "mr-4",
    name: "Pure Veg Rice & Curry Feast",
    tamilName: "மரக்கறி சோறு கறி",
    category: "meals-rice",
    price: 350,
    description: "Full vegetarian lunch meal with samba rice, tempered dhal, beetroot curry, greens mallum, rasam, and fried chillies.",
    isVeg: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    portion: "Full Plate"
  },
  {
    id: "mr-5",
    name: "Fish Rice & Curry Meal",
    tamilName: "மீன் சோறு கறி",
    category: "meals-rice",
    price: 400,
    description: "Signature Jaffna red fish curry simmered with goraka, fenugreek, and roasted curry powder served over steamed rice and veggies.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    portion: "Fish Curry + Full Rice"
  },
  {
    id: "mr-6",
    name: "Chicken Rice & Curry Meal",
    tamilName: "கோழி இறைச்சி சோறு",
    category: "meals-rice",
    price: 500,
    description: "Tender chicken pieces braised in thick Sri Lankan roasted spice gravy, accompanied by rice, dhal, and seasonal sides.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    portion: "Chicken Curry + Full Rice"
  },
  {
    id: "mr-7",
    name: "Prawns Rice & Curry Meal",
    tamilName: "இறால் சோறு கறி",
    category: "meals-rice",
    price: 700,
    description: "Fresh ocean lagoon prawns cooked in rich coconut milk gravy infused with Jaffna spices, paired with full rice and curry meal.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80",
    portion: "Prawns Curry + Full Rice"
  },
  {
    id: "mr-8",
    name: "Jaffna Mutton Rice & Curry",
    tamilName: "ஆட்டிறைச்சி சோறு",
    category: "meals-rice",
    price: 900,
    description: "Slow-cooked succulent tender mutton pieces simmered in dark, aromatic Jaffna curry powder with steaming rice and accompaniments.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 3,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    portion: "Mutton Curry + Full Rice"
  },

  // 3. NON-VEGETARIAN DOSA VARIETIES
  {
    id: "nvd-1",
    name: "Egg Dosa",
    tamilName: "முட்டை தோசை",
    category: "non-veg-dosas",
    price: 500,
    description: "Crisp dosa topped with a farm-fresh egg spread evenly, sprinkled with cracked black pepper, salt and curry leaves.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    portion: "1 Portion"
  },
  {
    id: "nvd-2",
    name: "Seman (Salmon Fish) Dosa",
    tamilName: "சமன் தோசை",
    category: "non-veg-dosas",
    price: 650,
    description: "Crispy dosa loaded with savory spiced canned fish (salmon/mackerel) devilled with onions, green chillies, and crushed pepper.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
    portion: "1 Portion"
  },
  {
    id: "nvd-3",
    name: "Chicken Keema Dosa",
    tamilName: "கோழி கீமா தோசை",
    category: "non-veg-dosas",
    price: 750,
    description: "Our top customer favorite! Golden dosa stuffed with rich, savory minced chicken keema slow-cooked in Ceylon roasted spices.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 2,
    image: "images/chicken_keema_dosa.jpg",
    portion: "Chef's Special"
  },
  {
    id: "nvd-4",
    name: "Chicken Devilled Dosa",
    tamilName: "சிக்கன் டெவில் தோசை",
    category: "non-veg-dosas",
    price: 850,
    description: "Spicy stir-fried devilled chicken chunks folded inside a crispy dosa with onions, banana peppers and tangy chili sauce.",
    isVeg: false,
    spiceLevel: 3,
    image: "images/chicken_keema_dosa.jpg",
    portion: "1 Portion"
  },
  {
    id: "nvd-5",
    name: "Chicken Pepper Keema Dosa",
    tamilName: "சிக்கன் மிளகு கீமா தோசை",
    category: "non-veg-dosas",
    price: 850,
    description: "Minced chicken keema infused with fiery freshly ground black peppercorns, roasted garlic, and toasted curry leaves.",
    isVeg: false,
    spiceLevel: 3,
    image: "images/chicken_keema_dosa.jpg",
    portion: "1 Portion"
  },
  {
    id: "nvd-6",
    name: "Mutton Keema Dosa",
    tamilName: "மட்டன் கீமா தோசை",
    category: "non-veg-dosas",
    price: 1050,
    description: "Rich and hearty minced tender mutton keema braised in Jaffna masala layered inside a golden crisp South Indian dosa.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 2,
    image: "images/chicken_keema_dosa.jpg",
    portion: "Royal Special"
  },
  {
    id: "nvd-7",
    name: "Mutton Pepper Keema Dosa",
    tamilName: "மட்டன் மிளகு கீமா தோசை",
    category: "non-veg-dosas",
    price: 1200,
    description: "Finely minced mutton cooked with crushed dark pepper and aromatic spices, wrapped in a large ghee-basted crepe.",
    isVeg: false,
    spiceLevel: 3,
    image: "images/chicken_keema_dosa.jpg",
    portion: "1 Portion"
  },
  {
    id: "nvd-8",
    name: "Golden Prawns Keema Dosa",
    tamilName: "இறால் கீமா தோசை",
    category: "non-veg-dosas",
    price: 1100,
    description: "Juicy chopped prawns tossed with shallots, crushed fennel, ginger and turmeric stuffed into a crispy golden crepe.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80",
    portion: "Seafood Delight"
  },
  {
    id: "nvd-9",
    name: "Cuttlefish Varuval Dosa",
    tamilName: "கணவாய் வறுவல் தோசை",
    category: "non-veg-dosas",
    price: 1250,
    description: "Jaffna coastal style spicy dry-fried cuttlefish (squid) with caramelized onions and roasted spices folded inside a hot dosa.",
    isVeg: false,
    spiceLevel: 3,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    portion: "Coastal Specialty"
  },

  // 4. NON-VEGETARIAN CURRY PORTIONS
  {
    id: "cp-1",
    name: "Mutton Masala Curry",
    tamilName: "மட்டன் மசாலா கறி",
    category: "curries",
    price: 1150,
    description: "Thick, deeply flavorful gravy with tender chunks of bone-in mutton slow-cooked with Jaffna roasted curry powder.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    portion: "Curry Bowl"
  },
  {
    id: "cp-2",
    name: "Mutton Pepper Fry",
    tamilName: "மட்டன் பெப்பர் ஃப்ரை",
    category: "curries",
    price: 1250,
    description: "Succulent mutton cubes dry-roasted on high heat with crushed black pepper, fennel, shallots, and fragrant curry leaves.",
    isVeg: false,
    spiceLevel: 3,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    portion: "Fry Portion"
  },
  {
    id: "cp-3",
    name: "Chicken Masala Curry",
    tamilName: "சிக்கன் மசாலா கறி",
    category: "curries",
    price: 500,
    description: "Classic Sri Lankan chicken curry prepared with fresh coconut milk, lemongrass, cardamoms, and aromatic chili paste.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    portion: "Curry Portion"
  },
  {
    id: "cp-4",
    name: "Chicken Devilled",
    tamilName: "சிக்கன் டெவில்",
    category: "curries",
    price: 650,
    description: "Crispy fried chicken tossed in sweet, sour and fiery chilli sauce with bell peppers, big onions, and fresh tomatoes.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 3,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    portion: "Full Portion"
  },
  {
    id: "cp-5",
    name: "Chicken Pepper Fry",
    tamilName: "சிக்கன் மிளகு வறுவல்",
    category: "curries",
    price: 750,
    description: "Pan-fried chicken pieces glazed with heavy coarse black pepper, caramelized garlic, and toasted mustard seeds.",
    isVeg: false,
    spiceLevel: 3,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    portion: "Fry Portion"
  },
  {
    id: "cp-6",
    name: "Fish Curry (Jaffna Red Curry)",
    tamilName: "மீன் கறி",
    category: "curries",
    price: 350,
    description: "Traditional sea fish steak simmered in tangy tamarind and spicy Jaffna red gravy. Perfect with paratta or rice.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    portion: "1 Portion"
  },
  {
    id: "cp-7",
    name: "Prawns Curry",
    tamilName: "இறால் கறி",
    category: "curries",
    price: 700,
    description: "Plump ocean prawns cooked in a creamy spiced coconut gravy with coriander, fenugreek, and green chilies.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=600&q=80",
    portion: "Curry Bowl"
  },
  {
    id: "cp-8",
    name: "Cuttlefish Curry",
    tamilName: "கணவாய் கறி",
    category: "curries",
    price: 800,
    description: "Tender squid rings simmered in a dark, robust roasted curry sauce with Jaffna spices and fresh curry leaves.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    portion: "Curry Bowl"
  },
  {
    id: "cp-9",
    name: "Sri Lankan Omelette",
    tamilName: "ஆம்லெட்",
    category: "curries",
    price: 150,
    description: "Sri Lankan style two-egg fluffy omelette pan-fried with diced red onions, fiery green chilies, and black pepper.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
    portion: "2 Eggs"
  },
  {
    id: "cp-10",
    name: "Egg Masala Curry",
    tamilName: "முட்டை மசாலா கறி",
    category: "curries",
    price: 300,
    description: "Hard-boiled eggs scored and gently simmered in a rich tomato, onion, and roasted coriander gravy.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
    portion: "2 Eggs with Gravy"
  },

  // 5. NASI GORENG & BASMATHI FRIED RICE
  {
    id: "fr-1",
    name: "Chicken Nasi Goreng",
    tamilName: "சிக்கன் நாசி கோரெங்",
    category: "fried-rice",
    price: 1000,
    description: "Indonesian-Sri Lankan fusion wok-tossed basmathi rice with chicken, sweet soy, chilli paste, topped with a fried bullseye egg & chicken skewer.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Full Plate with Egg"
  },
  {
    id: "fr-2",
    name: "Prawns Nasi Goreng",
    tamilName: "இறால் நாசி கோரெங்",
    category: "fried-rice",
    price: 1200,
    description: "Aromatic wok-fried basmathi rice with tiger prawns, sambal oelek, vegetables, served with a runny fried egg and prawn crackers.",
    isVeg: false,
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Full Plate with Egg"
  },
  {
    id: "fr-3",
    name: "Egg Fried Rice (Standard)",
    tamilName: "முட்டை பொரித்த சோறு (ஸ்டாண்டர்ட்)",
    category: "fried-rice",
    price: 650,
    description: "Fragrant basmathi rice stir-fried in a roaring wok with scrambled eggs, shredded carrots, leeks, and soya seasoning.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Standard Portion"
  },
  {
    id: "fr-4",
    name: "Egg Fried Rice (Full)",
    tamilName: "முட்டை பொரித்த சோறு (முழு)",
    category: "fried-rice",
    price: 800,
    description: "Generous sharing portion of basmathi egg fried rice with crisp wok vegetables and homemade chili paste.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Full Portion (Serves 2)"
  },
  {
    id: "fr-5",
    name: "Chicken Fried Rice (Standard)",
    tamilName: "சிக்கன் பொரித்த சோறு (ஸ்டாண்டர்ட்)",
    category: "fried-rice",
    price: 800,
    description: "Steaming basmathi rice wok-tossed with marinated chicken breast bites, eggs, scallions, and Chinese five-spice undertones.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Standard Portion"
  },
  {
    id: "fr-6",
    name: "Chicken Fried Rice (Full)",
    tamilName: "சிக்கன் பொரித்த சோறு (முழு)",
    category: "fried-rice",
    price: 1000,
    description: "Large portion of our best-selling chicken fried rice, loaded with seasoned chicken, egg, veggies, and chili paste.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Full Portion (Serves 2)"
  },
  {
    id: "fr-7",
    name: "Prawns Fried Rice (Standard)",
    tamilName: "இறால் பொரித்த சோறு (ஸ்டாண்டர்ட்)",
    category: "fried-rice",
    price: 1000,
    description: "Fresh ocean prawns tossed with high-flame basmathi rice, eggs, carrots, and spring onions.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Standard Portion"
  },
  {
    id: "fr-8",
    name: "Prawns Fried Rice (Full)",
    tamilName: "இறால் பொரித்த சோறு (முழு)",
    category: "fried-rice",
    price: 1200,
    description: "Substantial portion of wok-fried basmathi rice heaped with succulent prawns and aromatic seasonings.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Full Portion (Serves 2)"
  },
  {
    id: "fr-9",
    name: "Mixed Fried Rice (Standard)",
    tamilName: "மிக்ஸ் பொரித்த சோறு (ஸ்டாண்டர்ட்)",
    category: "fried-rice",
    price: 1150,
    description: "Deluxe combination of chicken, prawns, cuttlefish, and egg tossed in aromatic long-grain basmathi rice.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Standard Portion"
  },
  {
    id: "fr-10",
    name: "Mixed Fried Rice (Full)",
    tamilName: "மிக்ஸ் பொரித்த சோறு (முழு)",
    category: "fried-rice",
    price: 1400,
    description: "The ultimate feast! Extra large basmathi rice loaded with chicken, prawns, cuttlefish, and egg. Ideal for sharing.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    portion: "Full Portion (Serves 2-3)"
  },

  // 6. KOTHTHU & NOODLES
  {
    id: "kn-1",
    name: "Chicken Noodles",
    tamilName: "சிக்கன் நூடுல்ஸ்",
    category: "koththu-noodles",
    price: 800,
    description: "Wok-tossed noodles with tender chicken pieces, crisp shredded vegetables, egg ribbons, and savory sauce.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    portion: "Standard Portion"
  },
  {
    id: "kn-2",
    name: "Prawns Noodles",
    tamilName: "இறால் நூடுல்ஸ்",
    category: "koththu-noodles",
    price: 1200,
    description: "Stir-fried noodles loaded with juicy prawns, garden-fresh vegetables, and Ceylon spicy seasoning.",
    isVeg: false,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    portion: "Standard Portion"
  },
  {
    id: "kn-3",
    name: "Mix Special Noodles",
    tamilName: "மிக்ஸ் நூடுல்ஸ்",
    category: "koththu-noodles",
    price: 1400,
    description: "Chef special assortment of chicken, prawns, cuttlefish, and egg tossed with seasoned noodles and vegetables.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    portion: "Full Portion"
  },
  {
    id: "kn-4",
    name: "Egg Koththu (Standard)",
    tamilName: "முட்டை கொத்து (ஸ்டாண்டர்ட்)",
    category: "koththu-noodles",
    price: 700,
    description: "Chopped flaky Godamba paratta rhythmically chopped with farm eggs, onions, green chillies, and aromatic curry gravy.",
    isVeg: false,
    spiceLevel: 2,
    image: "images/gallery_koththu.jpg",
    portion: "Standard Portion"
  },
  {
    id: "kn-5",
    name: "Egg Koththu (Full)",
    tamilName: "முட்டை கொத்து (முழு)",
    category: "koththu-noodles",
    price: 850,
    description: "Full hearty portion of our classic egg koththu prepared on a smoking cast iron griddle.",
    isVeg: false,
    spiceLevel: 2,
    image: "images/gallery_koththu.jpg",
    portion: "Full Portion"
  },
  {
    id: "kn-6",
    name: "Chicken Koththu (Standard)",
    tamilName: "சிக்கன் கொத்து (ஸ்டாண்டர்ட்)",
    category: "koththu-noodles",
    price: 800,
    description: "Famous Sri Lankan street classic! Shredded paratta, spicy braised chicken, egg, leeks, onions, and rich spicy curry gravy.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 2,
    image: "images/gallery_koththu.jpg",
    portion: "Standard Portion"
  },
  {
    id: "kn-7",
    name: "Chicken Koththu (Full)",
    tamilName: "சிக்கன் கொத்து (முழு)",
    category: "koththu-noodles",
    price: 1000,
    description: "Heaping full plate of sizzling chicken koththu chopped to perfection with dual blades on the hot iron griddle.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 2,
    image: "images/gallery_koththu.jpg",
    portion: "Full Portion"
  },
  {
    id: "kn-8",
    name: "Cheese Koththu (Standard)",
    tamilName: "சீஸ் கொத்து (ஸ்டாண்டர்ட்)",
    category: "koththu-noodles",
    price: 1000,
    description: "Creamy melted cheese folded into sizzling chicken & egg koththu with fresh milk for a gooey, decadent treat.",
    isVeg: false,
    isPopular: true,
    spiceLevel: 1,
    image: "images/gallery_koththu.jpg",
    portion: "Standard Portion"
  },
  {
    id: "kn-9",
    name: "Cheese Koththu (Full)",
    tamilName: "சீஸ் கொத்து (முழு)",
    category: "koththu-noodles",
    price: 1200,
    description: "The ultimate comfort meal! Full plate of sizzling koththu smothered in rich creamy melted cheese and butter.",
    isVeg: false,
    isPopular: true,
    isSignature: true,
    spiceLevel: 1,
    image: "images/gallery_koththu.jpg",
    portion: "Full Portion (Best Seller)"
  },

  // 7. BEVERAGES
  {
    id: "bev-1",
    name: "Fresh Hot Milk",
    tamilName: "சுத்தமான பால்",
    category: "beverages",
    price: 200,
    description: "Warm, pure, fresh dairy cow milk boiled with cardamoms and served steaming hot in traditional tumbler.",
    isVeg: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
    portion: "1 Tumbler"
  },
  {
    id: "bev-2",
    name: "Ceylon Milk Tea (Chai)",
    tamilName: "பால் தேநீர்",
    category: "beverages",
    price: 140,
    description: "Classic Ceylon milk tea pulled frothy with rich brewed highland tea leaves and creamy milk. Sweet, aromatic, and invigorating.",
    isVeg: true,
    isPopular: true,
    isSignature: true,
    spiceLevel: 0,
    image: "images/filter_coffee.jpg",
    portion: "1 Hot Cup"
  },
  {
    id: "bev-3",
    name: "Ceylon Black Tea (Plain Tea)",
    tamilName: "பிளைன் டீ",
    category: "beverages",
    price: 50,
    description: "Crisp, hot Ceylon black tea brewed from fresh highland tea leaves. Served with optional sugar or ginger slice.",
    isVeg: true,
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
    portion: "1 Hot Cup"
  }
];

const TESTIMONIALS = [
  {
    id: "t-1",
    name: "Aroganan Gunaseelan",
    role: "Local Guide · 45 reviews",
    rating: 5,
    date: "3 weeks ago",
    comment: "Hands down the most authentic Jaffna style cuisine around Galle Road. The Mutton Keema Dosa and Fish Curry are bursting with flavor. Fluffy parattas and amazing piping hot sambar! Highly recommended for anyone craving real Northern Sri Lankan taste.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    verified: true
  },
  {
    id: "t-2",
    name: "Ketheeswaran Ramakrishnan",
    role: "Verified Google Reviewer",
    rating: 5,
    date: "1 month ago",
    comment: "A must-visit for traditional South Indian and Sri Lankan Tamil food lovers. The Ghee Masala Dosa is crispy, golden, and heavenly with pure aromatic cow ghee. Quick service and welcoming staff even during rush hours.",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80",
    verified: true
  },
  {
    id: "t-3",
    name: "Selvanathan Sarankan",
    role: "Verified Google Reviewer",
    rating: 5,
    date: "2 months ago",
    comment: "Outstanding quality and incredible value for money. The Chicken Koththu and fresh Milk Tea are unmatched anywhere around Katubedda. Great hygiene, steaming hot dishes, and authentic banana leaf dining experience!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    verified: true
  }
];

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
