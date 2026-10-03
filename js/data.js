/**
 * KANDAN VILLAS - MASTER DATA ARCHIVE
 * Photorealistic Storytelling, Authentic Culinary Catalog, Heritage Experiences & Trilingual Dict
 */

export const RESTAURANT_INFO = {
  name: "Kandan Heritage Villas",
  tagline: "Where Heritage Meets the Soul of Hospitality",
  tamilName: "ஸ்ரீ கந்தன் பாரம்பரிய இல்லம் மற்றும் விருந்தோம்பல்",
  sinhalaName: "ශ්‍රී කන්දන් පාරම්පරික නිවාඩු නිකේතනය සහ සත්කාරය",
  location: "532 Galle Rd & Bolgoda Lakefront, Katubedda, Moratuwa 10400, Colombo, Sri Lanka",
  phone: "+94 77 512 4170",
  secondaryPhone: "+94 11 255 8920",
  email: "concierge@kandanvillas.com",
  whatsapp: "94775124170",
  hours: "6:00 AM – 10:30 PM Daily",
  rating: "4.9 ★ Heritage Gastronomy & Luxury Retreat"
};

// 1. SIGNATURE SCROLL BANANA LEAF STORYTELLING STEPS (Photorealistic images)
export const FOOD_STORY_STEPS = [
  {
    id: "leaf",
    number: "01",
    name: "The Sacred Green Banana Leaf",
    tamilName: "புனித பசுமை வாழை இலை மரபு",
    sinhalaName: "පූජනීය කෙසෙල් කොළ සම්ප්‍රදාය",
    subtitle: {
      en: "The Pure Foundation of Ancient Hospitality",
      ta: "பாரம்பரிய விருந்தோம்பலின் திருவுருவம்",
      si: "පුරාණ සත්කාරකත්වයේ පූජනීය පදනම"
    },
    descriptions: {
      en: "In the royal courts of ancient Tamil kingdoms and serene Ceylon coastal estates, every feast commences with a fresh, dew-kissed banana leaf. Naturally rich in polyphenols (EGCG) and subtle waxes, warm delicacies placed upon the leaf release a gentle herbal fragrance that awakens the senses, promotes healthy digestion, and honors nature.",
      ta: "பண்டைய தமிழ் மன்னர்களின் அரச விருந்துகளிலும் இலங்கை கடற்கரை இல்லங்களிலும், ஒவ்வொரு விருந்தும் விடியற்காலை பனித்துளிகள் படிந்த பசுமையான வாழை இலையிலேயே தொடங்குகிறது. இயற்கை நறுமணமும் மருத்துவ குணமும் நிறைந்த வாழை இலை, உணவின் சுவையை பன்மடங்கு கூட்டி மனதிற்கு அமைதி அளிக்கிறது.",
      si: "දෙමළ රාජකීය හා ශ්‍රී ලාංකික සම්ප්‍රදායික සංග්‍රහයන්හි සෑම භෝජනයක්ම ආරම්භ වන්නේ නැවුම් කෙසෙල් කොළයකිනි. එහි අඩංගු ස්වභාවික ඖෂධීය ගුණය උණුසුම් ආහාරවල සුවඳ සහ රසය තවත් ඔප්නංවයි."
    },
    ritual: {
      en: "Ritual Protocol: The leaf is laid with its tapered tip pointing to the diner's left, symbolizing humility, abundance, and reverence for the earth.",
      ta: "பரிமாறும் மரபு: இலையின் குறுகிய நுனிப்பகுதி உண்பவரின் இடதுபுறம் அமையுமாறு விரிப்பது பணிவையும் தூய்மையான செழிப்பையும் குறிக்கும்.",
      si: "චාරිත්‍රය: කෙසෙල් කොළයේ සිහින් කෙළවර වම් පසට තබා සංග්‍රහ කිරීම පාරිශුද්ධත්වය සහ ගෞරවය විදහා දක්වයි."
    },
    image: "images/story_leaf_base.jpg",
    tags: ["Organic Harvest", "Natural Antibacterial", "Ancient Ayurveda"]
  },
  {
    id: "idli",
    number: "02",
    name: "Steamed Mallee Idli with Sambar & Chutney",
    tamilName: "மல்லிகைப் பூ இட்லி மற்றும் சாம்பார்",
    sinhalaName: "මෘදු ඉඩ්ලි සහ සාම්බාර්",
    subtitle: {
      en: "Cloud-Soft Fermented Morning Nectar",
      ta: "ஆவியில் வெந்த மென்மையான காலை அமுது",
      si: "වාෂ්පයෙන් පිසූ මෘදු උදෑසන ආහාරය"
    },
    descriptions: {
      en: "Hand-pounded parboiled rice and de-husked urad dal, slow-fermented overnight in earthen pots and steamed gently inside traditional unbleached muslin cloth. Served piping hot with drumstick shallot sambar and stone-ground coconut chutney.",
      ta: "கல்லுரலில் அரைக்கப்பட்டு மண்பானையில் இயற்கையாக நொதிக்க வைக்கப்பட்ட மாவில், பருத்தித் துணியில் ஆவியில் மென்மையாக அவிக்கப்பட்ட மல்லிகைப் பூ போன்ற இட்லி. மணமணக்கும் முருங்கைக்காய் சாம்பார் மற்றும் கெட்டித் தேங்காய் சட்னியுடன்.",
      si: "ගල් වංගෙඩියේ අඹරා ස්වභාවිකව පැසවූ උඳු සහ සහල් පිටියෙන් වාෂ්පයෙන් පිසින ලද මෘදු ඉඩ්ලි. සුවඳවත් සාම්බාර් සහ නැවුම් පොල් සම්බෝල සමඟ පිළිගන්වයි."
    },
    ritual: {
      en: "Craft: Zero added oils, rich in living gut-friendly cultures, steamed at precisely 100°C for 8 minutes to achieve ethereal softness.",
      ta: "சிறப்பு: எண்ணெய் இன்றி, இயற்கை நுண்ணுயிர் சத்துக்களுடன் 8 நிமிடங்கள் மட்டுமே பக்குவமாக வேகவைக்கப்படுகிறது.",
      si: "විශේෂත්වය: තෙල් රහිත, ස්වභාවික පෝෂ්‍ය පදාර්ථවලින් පිරුණු උසස් ආහාරයකි."
    },
    image: "images/story_idli.jpg",
    tags: ["Zero Oil", "Live Probiotics", "Hand-Ground Batter"]
  },
  {
    id: "dosa",
    number: "03",
    name: "Heritage Golden Ghee Roast Dosai",
    tamilName: "நெய் ரோஸ்ட் பாரம்பரிய தோசை",
    sinhalaName: "රන්වන් ගිතෙල් රෝස්ට් තෝසේ",
    subtitle: {
      en: "Amber Crisp Crepe with Cultured Butter",
      ta: "பொன் நிற மொறுமொறுப்பும் தூய நெய் மணமும்",
      si: "සුවඳැති ගිතෙල් දමා පුළුස්සා ගත් තෝසේ"
    },
    descriptions: {
      en: "Swirled in concentric ripples over heavy seasoned cast-iron griddles, kissed generously with pure grass-fed golden cow ghee. It crisps to an exquisite golden amber shell while preserving a tender, fragrant center, paired with spicy tomato and coriander chutneys.",
      ta: "பாரம்பரிய இரும்புத் தோசைக் கல்லில் மெல்லிய தங்க ஏடு போல வார்த்து, பசும்பால் நெய் ஊற்றி பொன்னிறமாக சுடப்படும் தோசை. தக்காளி காரச் சட்னி மற்றும் கொத்தமல்லி சட்னியுடன் நாவில் கரையும் சுவை.",
      si: "සුවඳැති පිරිසිදු ගිතෙල් දමා වානේ තැටියක රන්වන් පැහැ වන තුරු පුළුස්සා ගත් තුනී තෝසේ. රසවත් තක්කාලි සහ පොල් සම්බෝල සමඟ."
    },
    ritual: {
      en: "Artistry: Poured in fluid spirals from a polished brass ladle, roasted until paper-crisp with an intoxicating nutty aroma.",
      ta: "கலை: பித்தளை கரண்டியால் வட்டமாக சுழற்றி சுடப்படும் பாரம்பரிய கைவண்ணம்.",
      si: "කලාව: පාරම්පරික පිත්තල හැන්දෙන් රවුම් හැඩයට සකස් කරන ලද අලංකාර නිර්මාණයකි."
    },
    image: "images/story_dosa.jpg",
    tags: ["Grass-Fed Cow Ghee", "Cast-Iron Crisp", "Trio Chutneys"]
  },
  {
    id: "puttu",
    number: "04",
    name: "Red Rice Bamboo Cylinder Puttu",
    tamilName: "செவ்வரிசி மூங்கில் குழல் புட்டு",
    sinhalaName: "රතු කැකුළු උණ බම්බු පිට්ටු",
    subtitle: {
      en: "Layered with Fresh Coastal Coconut & Cardamom",
      ta: "தேங்காய்த் துருவலும் ஏலக்காய் மணமும் கமழும் புட்டு",
      si: "නැවුම් පොල් සහ කරඳමුංගු සුවඳැති පිට්ටු"
    },
    descriptions: {
      en: "Indigenous Sri Lankan red raw rice coarse flour layered with freshly grated coconut, steamed gently inside natural mountain bamboo cylinders. Served alongside warm sweetened coconut milk (Theen Paal) or savory Jaffna spiced chickpea sodhi.",
      ta: "பாரம்பரிய இலங்கை செவ்வரிசி மாவில், இளந்தேங்காய் துருவல் சேர்த்து மூங்கில் குழலில் வைத்து ஆவியில் சுடப்படும் புட்டு. நறுமண தேங்காய்ப்பால் அல்லது காரசாரமான கொண்டைக்கடலை கறியுடன் சுவைக்க ஏற்றது.",
      si: "ශ්‍රී ලාංකීය පෝෂණීය රතු කැකුළු පිටි සහ ගා ගත් පොල් ස්ථර උණ බම්බු තුළ වාෂ්පයෙන් පිසිනු ලැබේ. රසවත් පොල් කිරි හෝ කඩල හොදි සමඟ පිළිගන්වයි."
    },
    ritual: {
      en: "Lineage: Celebrated in ancient Sangam literature as a sacred, nutrient-dense breakfast of kings and sages.",
      ta: "பழமை: சங்க இலக்கியங்களில் போற்றப்பட்ட புனிதமான, சத்தான தொன்மை காலை உணவு.",
      si: "ඉතිහාසය: ඈත අතීතයේ සිට පැවත එන ශක්තිජනක පාරම්පරික ආහාරයකි."
    },
    image: "images/story_puttu.jpg",
    tags: ["Heritage Red Rice", "Bamboo Steamed", "Naturally Gluten-Free"]
  },
  {
    id: "string-hoppers",
    number: "05",
    name: "Hand-Pressed String Hoppers (Idiyappam)",
    tamilName: "கைவண்ண இடியாப்பம் மற்றும் தேங்காய்ப்பால் சொதி",
    sinhalaName: "නැවුම් ඉඳිආප්ප සහ කිරි හොදි",
    subtitle: {
      en: "Delicate Nests of Steamed Rice Lace",
      ta: "மெல்லிய பஞ்சு போன்ற பூ இடியாப்பம்",
      si: "මෘදු නූල් වැනි ඉඳිආප්ප"
    },
    descriptions: {
      en: "Intricate filaments of stone-ground Ceylon rice flour, extruded through wooden presses and steamed over woven palmyrah leaf mats. Paired with aromatic Kiri Hodi (coconut milk gently steeped with fenugreek and turmeric) and spicy Pol Sambol pounded on granite.",
      ta: "பனை ஓலைத் தட்டுகளில் மெல்லிய நூலிழைகளாக பிழியப்பட்டு ஆவியில் வேகவைக்கப்படும் இடியாப்பம். வெந்தயம், கறிவேப்பிலை மணக்கும் தேங்காய்ப்பால் சொதி மற்றும் அம்மிக்கல் பொல் சம்பலுடன்.",
      si: "තල් කොළ තට්ටු මත සිහින්ව මිරිකා වාෂ්පයෙන් තම්බා ගත් ඉඳිආප්ප. රසවත් කිරි හොදි සහ ගලේ අඹරන ලද පොල් සම්බෝල සමඟ."
    },
    ritual: {
      en: "Harmony: The delicate threads effortlessly absorb the coconut sodhi, creating a meltingly tender mouthfeel.",
      ta: "பொருத்தம்: மெல்லிய இழைகளில் தேங்காய்ப்பால் சொதி ஊறி நாவில் கரையும் அலாதி சுவை.",
      si: "සුවිශේෂී බව: කිරි හොදි සමඟ මුසු වූ විට ලැබෙන අසමසම රසය."
    },
    image: "images/story_string_hoppers.jpg",
    tags: ["Palmyrah Woven Mats", "Aromatic Kiri Hodi", "Granite Pounded Sambol"]
  },
  {
    id: "feast",
    number: "06",
    name: "The Royal Jaffna Banana Leaf Grand Feast",
    tamilName: "ராஜபோக யாழ்ப்பாண இலைச் சாப்பாடு",
    sinhalaName: "රාජකීය යාපනය කෙසෙල් කොළ බත් සංග්‍රහය",
    subtitle: {
      en: "A Symphony of 12 Traditional Curries & Coastal Flavours",
      ta: "12 வகை பாரம்பரிய கறிகள் மற்றும் நெய்சோறு சங்கமம்",
      si: "ව්‍යංජන 12ක් සහිත පාරම්පරික රාජ භෝජනය"
    },
    descriptions: {
      en: "The pinnacle of Tamil and Sri Lankan hospitality: fragrant steamed Samba rice centered on the leaf, enveloped by slow-simmered Jaffna roasted curries, spiced lentil dal with hot ghee, crispy medu vadai, brinjal moju, mango sweet pachadi, and crunchy papadams.",
      ta: "விருந்தின் உச்சகட்டம்: மணமணக்கும் சம்பா சோறு, வறுத்தரைத்த யாழ்ப்பாண மசாலா கறிகள், வாழைக்காய் வறுவல், மொறுமொறு வடை, மோர் மிளகாய், மாங்காய் பச்சடி மற்றும் அப்பளத்துடன் கூடிய நிறைவான இலை விருந்து.",
      si: "සුවඳැති සම්බා බත් සමඟ යාපනයේ සම්ප්‍රදායික තුනපහ ව්‍යංජන, වම්බටු මෝජු, පරිප්පු, වඩේ, අඹ චට්නි සහ පපඩම් ඇතුළු අංගසම්පූර්ණ භෝජනයකි."
    },
    ritual: {
      en: "Heritage: Spices dry-roasted in seasoned clay pots with Ceylon true cinnamon, highland black pepper, and coriander seeds.",
      ta: "பாரம்பரியம்: மண்பானையில் வறுத்து அரைக்கப்பட்ட தூய இலங்கை கறுவா மற்றும் மிளகு மசாலா.",
      si: "පාරම්පරික කුළුබඩු: මැටි වළංවල බැද අඹරා ගත් සුවඳැති කුළුබඩු මිශ්‍රණය."
    },
    image: "images/story_feast.jpg",
    tags: ["12 Heritage Curries", "Jaffna Roasted Masala", "Clay Pot Cooked"]
  },
  {
    id: "payasam",
    number: "07",
    name: "Cardamom & Kitul Jaggery Paal Payasam",
    tamilName: "ஏலக்காய் வெல்லப் பால் பாயாசம்",
    sinhalaName: "කරඳමුංගු සහ හකුරු පාල් පායසම්",
    subtitle: {
      en: "Slow-Simmered Sweet Finale in Antique Brass Uruli",
      ta: "பித்தளைப் பாத்திரத்தில் காய்ச்சிய இனிய நிறைவு",
      si: "පිත්තල බඳුනක පිසූ රසවත් අතුරුපස"
    },
    descriptions: {
      en: "A sublime finale: fresh creamy farm milk and sago pearls slow-simmered for four hours with organic Kitul palm jaggery, crushed green cardamom pods, golden raisins, and ghee-roasted Ceylon cashews.",
      ta: "தூய பசும்பாலில் ஜவ்வரிசி, கித்துள் வெல்லம், நறுமண ஏலக்காய், நெய்யில் வறுத்த முந்திரி மற்றும் உலர் திராட்சை சேர்த்து மணக்க மணக்க காய்ச்சப்பட்ட அமிர்த பாயாசம்.",
      si: "පිරිසිදු එළකිරි, කිතුල් හකුරු, කරඳමුංගු සහ ගිතෙලින් බැදගත් කජු එක්කර සකස් කළ ඉතා රසවත් සාම්ප්‍රදායික අතුරුපසකි."
    },
    ritual: {
      en: "Celebration: Served in warm heavy brass vessels to bestow sweetness, contentment, and timeless blessing upon the guest.",
      ta: "மகிழ்ச்சி: பித்தளை பாத்திரத்தில் பரிமாறப்படும் மங்களகரமான விருந்தின் இனிய முத்தாய்ப்பு.",
      si: "සතුට: සාමය සහ සතුට සනිටුහන් කරමින් පාරම්පරික පිත්තල බඳුනක පිළිගන්වයි."
    },
    image: "images/story_payasam.jpg",
    tags: ["Organic Kitul Jaggery", "Ceylon Cashews", "Antique Brass Uruli"]
  }
];

// 2. FOOD EXPLORATION MENU CATALOG
export const MENU_ITEMS = [
  {
    id: "ghee-roast-dosa",
    name: "Royal Ghee Roast Dosai",
    tamilName: "நெய் ரோஸ்ட் தோசை",
    sinhalaName: "ගිතෙල් රෝස්ට් තෝසේ",
    category: "dosas",
    categoryLabel: { en: "Heritage Dosas", ta: "பாரம்பரிய தோசைகள்", si: "තෝසේ වර්ග" },
    price: 450,
    priceFormatted: "LKR 450",
    description: {
      en: "Crispy golden crepe roasted with pure cultured ghee, served with three stone-ground chutneys and Jaffna sambar.",
      ta: "பசும்பால் நெய்யில் பொன்னிறமாக சுடப்பட்ட மொறுமொறு தோசை, மூன்று வகை சட்னி மற்றும் சாம்பாருடன்.",
      si: "පිරිසිදු ගිතෙලින් පුළුස්සා ගත් රන්වන් තෝසේ, සම්බෝල තුනක් සහ සාම්බාර් සමඟ."
    },
    isFeatured: true,
    isVeg: true,
    spiceLevel: 1,
    image: "images/story_dosa.jpg",
    ingredients: ["Stone-ground Rice", "Urad Dal", "Grass-fed Cow Ghee", "Curry Leaves", "Shallots", "Fenugreek"],
    heritageStory: "Handcrafted using a 50-year-old sourdough fermentation lineage passed down across generations of Tamil master chefs.",
    servingRitual: "Served steaming hot directly on a washed green banana leaf with side cups of fresh coconut and tomato chutney."
  },
  {
    id: "mallee-idli",
    name: "Steamed Jasmine Idli (4 Pcs)",
    tamilName: "மல்லிகைப் பூ இட்லி (4 துண்டுகள்)",
    sinhalaName: "මෘදු ඉඩ්ලි (කෑලි 4)",
    category: "breakfast",
    categoryLabel: { en: "Royal Breakfast", ta: "காலை விருந்து", si: "උදෑසන ආහාර" },
    price: 380,
    priceFormatted: "LKR 380",
    description: {
      en: "Four ultra-soft, cloud-textured steamed rice cakes accompanied by traditional vegetable sambar and fresh coconut chutney.",
      ta: "நான்கு மல்லிகைப் பூ போன்ற மெல்லிய ஆவி இட்லிகள், காய் சாம்பார் மற்றும் கெட்டித் தேங்காய் சட்னியுடன்.",
      si: "වාෂ්පයෙන් පිසූ ඉතා මෘදු ඉඩ්ලි 4ක්, එළවළු සාම්බාර් සහ පොල් සම්බෝල සමඟ."
    },
    isFeatured: true,
    isVeg: true,
    spiceLevel: 0,
    image: "images/story_idli.jpg",
    ingredients: ["Parboiled Rice", "De-husked Black Gram", "Pure Himalayan Rock Salt", "Filter Well Water"],
    heritageStory: "Steamed in natural unbleached cotton muslin cloth to ensure featherlight texture and optimal moisture balance.",
    servingRitual: "Drizzled with hot melted ghee and fragrant gun powder (idli podi) on the side upon request."
  },
  {
    id: "chicken-keema-dosa",
    name: "Spiced Chicken Keema Dosa",
    tamilName: "சிக்கன் கீமா காரத் தோசை",
    sinhalaName: "චිකන් කීමා තෝසේ",
    category: "dosas",
    categoryLabel: { en: "Heritage Dosas", ta: "பாரம்பரிய தோசைகள்", si: "තෝසේ වර්ග" },
    price: 850,
    priceFormatted: "LKR 850",
    description: {
      en: "Crisp artisanal dosa folded over a rich, slow-braised minced chicken filling scented with Ceylon cinnamon, star anise, and mint.",
      ta: "இலங்கை கறுவா, அன்னாசிப்பூ மற்றும் புதினா மணக்கும் காரசாரமான கோழி இறைச்சி கீமா நிரப்பப்பட்ட மொறுமொறு தோசை.",
      si: "කුළුබඩු මිශ්‍ර රසවත් චිකන් කීමා පිරවූ හැපෙනසුළු තෝසේ."
    },
    isFeatured: true,
    isVeg: false,
    spiceLevel: 2,
    image: "images/chicken_keema_dosa.jpg",
    ingredients: ["Farm Fresh Chicken Mince", "Ceylon Cinnamon", "Star Anise", "Mint", "Shallots", "Crushed Ginger"],
    heritageStory: "An iconic specialty created in coastal Tamil merchant homes, fusing royal Chettinad spices with Sri Lankan fresh poultry.",
    servingRitual: "Served with rich spiced salna gravy and cooling onion raita."
  },
  {
    id: "bamboo-puttu",
    name: "Red Rice Bamboo Puttu",
    tamilName: "செவ்வரிசி மூங்கில் புட்டு",
    sinhalaName: "රතු කැකුළු උණ බම්බු පිට්ටු",
    category: "breakfast",
    categoryLabel: { en: "Royal Breakfast", ta: "காலை விருந்து", si: "උදෑසන ආහාර" },
    price: 420,
    priceFormatted: "LKR 420",
    description: {
      en: "Coarse red rice flour and freshly scraped coconut steamed inside natural bamboo cylinders, served with kadala curry and coconut milk.",
      ta: "செவ்வரிசி மாவு மற்றும் தேங்காய்த் துருவல் சேர்த்து மூங்கில் குழலில் அவித்த புட்டு, கொண்டைக்கடலை கறியுடன்.",
      si: "රතු කැකුළු පිටි සහ ගා ගත් පොල් ස්ථර උණ බම්බු තුළ වාෂ්පයෙන් පිසූ පිට්ටු."
    },
    isFeatured: true,
    isVeg: true,
    spiceLevel: 1,
    image: "images/story_puttu.jpg",
    ingredients: ["Red Samba Rice", "Grated Young Coconut", "Cardamom", "Sea Salt"],
    heritageStory: "Traditional breakfast celebrating ancient indigenous Ceylon red rice varieties.",
    servingRitual: "Served hot with warm sweetened coconut milk and jaggery."
  },
  {
    id: "sizzling-koththu",
    name: "Artisanal Sizzling Chicken Koththu",
    tamilName: "சுடச்சுட சிக்கன் கொத்து ரொட்டி",
    sinhalaName: "චිකන් කොත්තු රොටී",
    category: "feasts",
    categoryLabel: { en: "Coastal Feasts", ta: "இலங்கை விருந்து", si: "විශේෂ රාත්‍රී ආහාර" },
    price: 980,
    priceFormatted: "LKR 980",
    description: {
      en: "Hand-shredded godamba roti chopped rhythmically on hot steel with marinated chicken, garden leeks, farm eggs, and aromatic gravy.",
      ta: "சூடான இரும்புத் தகட்டில் மெல்லிய ரொட்டி, கோழி இறைச்சி, முட்டை மற்றும் கறி சேர்த்து தாள லயத்துடன் கொத்தப்படும் இலங்கை கொத்து.",
      si: "උණුසුම් වානේ තැටිය මත රොටී, රසවත් චිකන්, බිත්තර සහ එළවළු මිශ්‍ර කර සාදන ලද ප්‍රණීත කොත්තු."
    },
    isFeatured: true,
    isVeg: false,
    spiceLevel: 3,
    image: "images/gallery_koththu.jpg",
    ingredients: ["Handcrafted Godamba Roti", "Free-range Chicken", "Farm Eggs", "Crisp Leeks", "Ceylon Curry Gravy", "Green Chilies"],
    heritageStory: "The signature nocturnal rhythm of Sri Lankan street gastronomy, elevated with organic estate poultry and house-pressed spices.",
    servingRitual: "Served sizzling on an antique cast-iron plate with fresh lime wedges."
  },
  {
    id: "filter-coffee",
    name: "Kumbakonam Degree Filter Coffee",
    tamilName: "கும்பகோணம் டிகரி ஃபில்டர் காபி",
    sinhalaName: "සුවඳැති ෆිල්ටර් කෝපි",
    category: "beverages",
    categoryLabel: { en: "Sweets & Beverages", ta: "பானங்கள் & இனிப்புகள்", si: "බීම සහ අතුරුපස" },
    price: 280,
    priceFormatted: "LKR 280",
    description: {
      en: "First-decoction dark roast Arabica beans brewed through traditional brass drip filters, frothed high with creamy farm milk.",
      ta: "பித்தளை ஃபில்டரில் இறக்கப்பட்ட முதல் டிகாஷன் காபி, தூய பசும்பாலில் நுரை பொங்க ஆற்றி வழங்கப்படும் பாரம்பரிய காபி.",
      si: "පිත්තල පෙරනයෙන් ලබාගත් උසස් කෝපි සාරය සහ නැවුම් එළකිරි එකතු කර සකස් කළ ප්‍රණීත කෝපි."
    },
    isFeatured: true,
    isVeg: true,
    spiceLevel: 0,
    image: "images/filter_coffee.jpg",
    ingredients: ["Plantation Arabica & Robusta Beans", "Organic Chicory (15%)", "Fresh Cow Milk", "Palm Sugar or Jaggery"],
    heritageStory: "Served in authentic heavy Davarah and Tumbler brass vessels for heat retention and aroma circulation.",
    servingRitual: "Frothed table-side from a height to create velvety micro-foam."
  },
  {
    id: "jaffna-grand-feast",
    name: "Royal Jaffna 12-Curry Feast",
    tamilName: "ராஜபோக யாழ்ப்பாண இலை விருந்து",
    sinhalaName: "රාජකීය යාපනය කෙසෙල් කොළ බත් සංග්‍රහය",
    category: "feasts",
    categoryLabel: { en: "Coastal Feasts", ta: "இலங்கை விருந்து", si: "විශේෂ රාත්‍රී ආහාර" },
    price: 1650,
    priceFormatted: "LKR 1,650",
    description: {
      en: "Full traditional banana leaf banquet featuring heirloom Samba rice, 12 regional curries, vadai, rasam, and dessert.",
      ta: "சம்பா சோறு, 12 வகை கறிகள், வடை, ரசம் மற்றும் பாயாசத்துடன் கூடிய நிறைவான அரச இலை விருந்து.",
      si: "සම්බා බත්, ව්‍යංජන 12ක්, වඩේ, රසම් සහ අතුරුපස ඇතුළු සම්පූර්ණ කෙසෙල් කොළ භෝජනය."
    },
    isFeatured: false,
    isVeg: true,
    spiceLevel: 2,
    image: "images/story_feast.jpg",
    ingredients: ["Organic Samba Rice", "Jaffna Roasted Masala", "Brinjal Moju", "Dhal & Ghee", "Crispy Appalam"],
    heritageStory: "The gold standard of Tamil and Sri Lankan celebratory banquets.",
    servingRitual: "Served course-by-course on a fresh green banana leaf."
  },
  {
    id: "royal-payasam",
    name: "Cardamom & Kitul Paal Payasam",
    tamilName: "ஏலக்காய் வெல்லப் பால் பாயாசம்",
    sinhalaName: "කරඳමුංගු සහ හකුරු පාල් පායසම්",
    category: "beverages",
    categoryLabel: { en: "Sweets & Beverages", ta: "பானங்கள் & இனிப்புகள்", si: "බීම සහ අතුරුපස" },
    price: 360,
    priceFormatted: "LKR 360",
    description: {
      en: "Slow-simmered milk and sago pudding sweetened with organic Kitul palm jaggery, cardamom, and ghee-roasted cashews.",
      ta: "பசும்பால், ஜவ்வரிசி, கித்துள் வெல்லம், ஏலக்காய் மற்றும் நெய் முந்திரி சேர்த்து காய்ச்சிய இனிய பாயாசம்.",
      si: "එළකිරි, කිතුල් හකුරු, කරඳමුංගු සහ කජු මුසු කර සැකසූ රසවත් පාරම්පරික අතුරුපසක්."
    },
    isFeatured: false,
    isVeg: true,
    spiceLevel: 0,
    image: "images/story_payasam.jpg",
    ingredients: ["Farm Cow Milk", "Sago Pearls", "Kitul Palm Jaggery", "Cardamom", "Cashews & Raisins"],
    heritageStory: "An auspicious sweet served in traditional South Indian brass bowls.",
    servingRitual: "Served warm in heavy brass urulis."
  }
];

// 3. HOTEL EXPERIENCES & RESIDENCES
export const EXPERIENCES = [
  {
    number: "01",
    id: "veranda-dining",
    title: {
      en: "The Veranda & Water Lily Dining",
      ta: "தாமரைத் தடாக முகப்பு விருந்து",
      si: "දියනෙළුම් පොකුණ අසබඩ භෝජන ශාලාව"
    },
    subtitle: {
      en: "Open-Air Gastronomy under Tropical Canopies",
      ta: "இயற்கை தென்றல் தவழும் திறந்தவெளி விருந்து",
      si: "ස්වභාවික සුළං රැලි අතර විවෘත භෝජනය"
    },
    description: {
      en: "Dine on cool hand-cut granite tables surrounded by swaying coconut palms and blooming water lily ponds. Every meal is accompanied by the tranquil sound of coastal breezes and gentle sitar acoustics at twilight.",
      ta: "தென்னந்தோப்புகளும் தாமரை தடாகங்களும் சூழ, சில்லென்ற தென்றல் காற்றில் அமர்ந்து பாரம்பரிய சுவைகளை ரசிக்கும் உன்னதமான திறந்தவெளி அனுபவம்.",
      si: "පොල් රුප්පාව සහ දියනෙළුම් පොකුණු මැද සිසිල් සුළඟ විඳිමින් පාරම්පරික රසයන් අත්විඳින්න."
    },
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    highlight: "Daily twilight lighting of brass oil lamps"
  },
  {
    number: "02",
    id: "heritage-villas",
    title: {
      en: "Courtyard Pavilions & Private Pool Villas",
      ta: "பாரம்பரிய முற்றம் மற்றும் நீச்சல் குளம் கொண்ட இல்லங்கள்",
      si: "පෞද්ගලික පිහිනුම් තටාක සහිත පාරම්පරික විලාස්"
    },
    subtitle: {
      en: "Geoffrey Bawa-Inspired Tropical Architecture",
      ta: "பழங்கால கட்டிடக்கலை நயம் கொண்ட சொகுசு தங்குமிடங்கள்",
      si: "පාරම්පරික ගෘහ නිර්මාණ ශිල්පයට අනුව නිමවූ නිවාඩු නිකේතන"
    },
    description: {
      en: "28 private sanctuary pavilions crafted from reclaimed teakwood, terracotta tiles, and indigenous stone. Featuring open-sky rain showers, private plunge pools overlooking Bolgoda lakefront, and organic handwoven linen.",
      ta: "தேக்கு மரம், சுடுமண் ஓடுகள் மற்றும் இயற்கைக் கற்களால் கட்டப்பட்ட 28 தனித்துவமான மாளிகைகள். திறந்தவெளி மழைக்குளியல் மற்றும் தனிநபர் நீச்சல் குளத்துடன்.",
      si: "තේක්ක ලී සහ මැටි උළු යොදා නිමවන ලද සුඛෝපභෝගී කාමර 28ක්. පෞද්ගලික පිහිනුම් තටාක සහ විවෘත නාන කාමර සහිතයි."
    },
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    highlight: "Private butler service & customized dining"
  },
  {
    number: "03",
    id: "ayurvedic-wellness",
    title: {
      en: "Ayurvedic Sanctuary & Herbal Therapies",
      ta: "ஆயுர்வேத மூலிகை நல்வாழ்வு மையம்",
      si: "ආයුර්වේද සහ ඖෂධීය සුවතා මධ්‍යස්ථානය"
    },
    subtitle: {
      en: "Ancient Healing with Ceylon Botanical Oils",
      ta: "பாரம்பரிய மூலிகை எண்ணெய்கள் கொண்ட சுகமளிக்கும் சிகிச்சை",
      si: "දේශීය ඖෂධීය තෙල් මඟින් සිදුකරන ප්‍රතිකාර"
    },
    description: {
      en: "Rejuvenate your senses with time-honored Ayurvedic wellness rituals guided by resident Vaidyas. Experience warm herbal oil Abhyanga massages, steam baths infused with wild medicinal leaves, and sunrise yoga in our lotus pavilion.",
      ta: "ஆயுர்வேத மருத்துவர்களின் வழிகாட்டலில் உடலையும் மனதையும் புத்துணர்ச்சி பெறச் செய்யும் மூலிகை மசாஜ், ஆவிக்குளியல் மற்றும் காலைநேர யோகா பயிற்சிகள்.",
      si: "ප්‍රවීණ ආයුර්වේද වෛද්‍යවරුන්ගේ මඟපෙන්වීම යටතේ සිදුකරන ඖෂධීය තෙල් සම්බාහන සහ යෝග අභ්‍යාස."
    },
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    highlight: "Custom herbal preparations from our organic botanical garden"
  },
  {
    number: "04",
    id: "culinary-masterclass",
    title: {
      en: "The Spice Trail & Master Culinary Studio",
      ta: "மசாலாப் பயணம் மற்றும் சமையல் பயிலரங்கம்",
      si: "කුළුබඩු චාරිකාව සහ සූපවේදී පුහුණුව"
    },
    subtitle: {
      en: "Learn the Sacred Art of Stone-Grinding & Banana Leaf Feasting",
      ta: "பாரம்பரிய அம்மியரைப்பு மற்றும் இலை விருந்து சமையல் கலை",
      si: "පාරම්පරික ආහාර පිසීමේ කලාව ප්‍රගුණ කරන්න"
    },
    description: {
      en: "Join our Executive Tamil and Sinhalese chefs on a morning spice foraging walk through our herb garden, grind curry masalas on heavy granite stones, and master the delicate art of tossing golden dosas on antique cast-iron skillets.",
      ta: "தலைமை சமையல் கலைஞர்களுடன் இணைந்து மூலிகைத் தோட்டத்தில் மசாலா சேகரித்து, அம்மிக்கல்லில் அரைத்து, தோசை மற்றும் கறிகள் சமைக்கக் கற்றுக்கொள்ளுங்கள்.",
      si: "අපගේ ප්‍රවීණ සූපවේදීන් සමඟ කුළුබඩු උයනේ සංචාරය කරමින් පාරම්පරික ලෙස ආහාර පිසීමට ඉගෙන ගන්න."
    },
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80",
    highlight: "Personalized certification & handcrafted spice kit gift"
  }
];

// 4. EDITORIAL GALLERY DATA
export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: { en: "Morning Dew on Fresh Banana Leaf", ta: "வாழை இலையில் விடியற்காலை பனித்துளிகள்", si: "කෙසෙල් කොළයේ උදෑසන පිනි බිඳු" },
    category: "gastronomy",
    image: "images/story_leaf_base.jpg",
    aspect: "tall"
  },
  {
    id: "gal-2",
    title: { en: "Golden Ghee Roast on Banana Leaf", ta: "வாழை இலையில் பொன்னிற நெய் தோசை", si: "රන්වන් පැහැති ගිතෙල් තෝසේ" },
    category: "gastronomy",
    image: "images/story_dosa.jpg",
    aspect: "wide"
  },
  {
    id: "gal-3",
    title: { en: "Handcrafted Teak Courtyard Suite", ta: "தேக்கு மர பாரம்பரிய சொகுசு அறை", si: "තේක්ක ලීයෙන් නිමවූ සුවපහසු කාමරය" },
    category: "villas",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
    aspect: "square"
  },
  {
    id: "gal-4",
    title: { en: "Jasmine Steamed Idli & Sambar Ritual", ta: "மல்லிகைப் பூ இட்லி மற்றும் சாம்பார்", si: "මෘදු ඉඩ්ලි සහ සාම්බාර් සංග්‍රහය" },
    category: "gastronomy",
    image: "images/story_idli.jpg",
    aspect: "square"
  },
  {
    id: "gal-5",
    title: { en: "The Royal 12-Curry Banana Leaf Feast", ta: "ராஜபோக 12 கறி இலை விருந்து", si: "රාජකීය 12 ව්‍යංජන කෙසෙල් කොළ භෝජනය" },
    category: "gastronomy",
    image: "images/story_feast.jpg",
    aspect: "wide"
  },
  {
    id: "gal-6",
    title: { en: "Lakefront Plunge Pool at Golden Hour", ta: "ஏரிக்கரை அந்திநேர நீச்சல் குளம்", si: "වැව අසබඩ සුන්දර සන්ධ්‍යා දසුන" },
    category: "sanctuary",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    aspect: "tall"
  },
  {
    id: "gal-7",
    title: { en: "Hand-Pressed String Hoppers & Kiri Hodi", ta: "கைவண்ண இடியாப்பம் மற்றும் சொதி", si: "නැවුම් ඉඳිආප්ප සහ කිරි හොදි" },
    category: "gastronomy",
    image: "images/story_string_hoppers.jpg",
    aspect: "square"
  },
  {
    id: "gal-8",
    title: { en: "Cardamom & Jaggery Payasam in Brass", ta: "பித்தளைப் பாத்திரத்தில் ஏலக்காய் பாயாசம்", si: "පිත්තල බඳුනේ කරඳමුංගු පායසම්" },
    category: "gastronomy",
    image: "images/story_payasam.jpg",
    aspect: "wide"
  },
  {
    id: "gal-9",
    title: { en: "Twilight Brass Oil Lamp Lighting", ta: "அந்திநேர பித்தளை விளக்கேற்றுதல்", si: "සන්ධ්‍යා කාලයේ පහන් දැල්වීම" },
    category: "culture",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
    aspect: "tall"
  }
];

// 5. TRILINGUAL UI TRANSLATIONS
export const UI_TRANSLATIONS = {
  en: {
    navHome: "Home",
    navSanctuary: "Sanctuary",
    navGastronomy: "Gastronomy",
    navFoodStory: "Banana Leaf Ritual",
    navMenu: "Culinary Menu",
    navExperiences: "Experiences",
    navGallery: "Gallery",
    navHeritage: "Cultural Lineage",
    navContact: "Contact",
    btnReserve: "Reserve a Table / Stay",
    btnExploreGastronomy: "Discover Gastronomy",
    btnExploreMenu: "Explore Full Menu",
    btnCollapseMenu: "Show Curated Selection",
    btnExploreGallery: "View Full Photography",
    btnCollapseGallery: "Show Featured Moments",
    btnViewRecipe: "Explore Heritage & Ritual",
    heroEyebrow: "A SACRED SANCTUARY IN MORATUWA, SRI LANKA",
    heroTitle: "Where Heritage Meets the Soul of Hospitality",
    heroSubtitle: "Immerse in the timeless culinary rituals of Tamil royalty, serene coastal courtyards, and warm Ceylon hospitality.",
    heroScroll: "SCROLL TO DISCOVER",
    introBadge: "THE SANCTUARY",
    introTitle: "An Oasis of Stillness, Living Tradition, and Gastronomy",
    introText1: "Nestled along the tranquil waters of Bolgoda and the historic Galle coastal road, Kandan Villas is more than a luxury hotel — it is a sanctuary dedicated to preserving the sacred art of hospitality.",
    introText2: "From fragrant morning idlis steamed on banana leaves to courtyard pavilions cooled by tropical breezes, every detail is an homage to our ancestral heritage.",
    statVillas: "28 Private Pavilions",
    statSpices: "100% Organic Ceylon Spices",
    statRitual: "Living Banana Leaf Tradition",
    statRating: "4.9★ Gastronomic Excellence",
    storyBadge: "THE SACRED RITUAL",
    storyTitle: "The Banana Leaf Gastronomy Journey",
    storySubtitle: "Scroll through each stage to witness how ancient royal Tamil & Ceylon delicacies are unveiled upon the living banana leaf.",
    menuBadge: "CURATED GASTRONOMY",
    menuTitle: "Signature Culinary Offerings",
    menuSubtitle: "Handcrafted daily using organic heirloom grains, cold-pressed oils, and stone-ground Ceylon spices.",
    filterAll: "All Offerings",
    filterBreakfast: "Royal Breakfast",
    filterDosas: "Heritage Dosas",
    filterCurries: "Ceylon Curries",
    filterFeasts: "Coastal Feasts",
    filterBeverages: "Sweets & Beverages",
    expBadge: "CURATED RETREAT",
    expTitle: "Sanctuary Experiences & Residences",
    expSubtitle: "Immerse in a sanctuary where architecture, nature, and traditional wellness unite.",
    heritageBadge: "CULTURAL LINEAGE",
    heritageTitle: "A Living Tribute to Tamil & Ceylon Lineage",
    heritageText1: "For over two millennia, the dining table across Tamil Nadu and Sri Lanka has been a sacred temple of nourishment. The banana leaf represents purity, generosity, and harmonious balance with nature.",
    heritageText2: "Our master chefs source black pepper from the hills of Kandy, pure cinnamon from Matara, and heirloom rice from sustainable paddy fields, honoring the ancient spice routes that made this island famous worldwide.",
    modalTitle: "Reserve Your Experience",
    modalSubtitle: "Select dining pavilion reservation or private villa sanctuary stay.",
    tabDining: "Dining Table Reservation",
    tabStay: "Sanctuary Stay & Villa",
    lblFullName: "Full Name",
    lblEmail: "Email Address",
    lblPhone: "Phone / WhatsApp",
    lblDate: "Date of Visit",
    lblGuests: "Number of Guests",
    lblTime: "Preferred Time / Seating",
    lblExperience: "Select Experience / Villa Type",
    lblSpecialRequests: "Special Dietary / Heritage Requests",
    btnConfirmBooking: "Request Reservation via Concierge",
    bookingSuccess: "Thank you. Our luxury concierge will contact you immediately via WhatsApp/Phone to confirm your private reservation.",
    footerTagline: "Where ancient heritage, timeless gastronomy, and warm Sri Lankan hospitality embrace.",
    footerCopyright: "© 2026 Kandan Heritage Villas & Sanctuary. All rights reserved."
  },
  ta: {
    navHome: "முகப்பு",
    navSanctuary: "இல்லம்",
    navGastronomy: "உணவு கலை",
    navFoodStory: "வாழை இலை விருந்து",
    navMenu: "உணவுப் பட்டியல்",
    navExperiences: "அனுபவங்கள்",
    navGallery: "புகைப்படங்கள்",
    navHeritage: "பாரம்பரியம்",
    navContact: "தொடர்பு",
    btnReserve: "முன்பதிவு செய்க",
    btnExploreGastronomy: "உணவுக்கலையை அறிக",
    btnExploreMenu: "முழு மெனுவை பார்க்க",
    btnCollapseMenu: "சிறப்பு உணவுகளை மட்டும் பார்க்க",
    btnExploreGallery: "முழு புகைப்பட தொகுப்பு",
    btnCollapseGallery: "சிறப்பு படங்களை மட்டும் பார்க்க",
    btnViewRecipe: "பாரம்பரியத்தை அறிக",
    heroEyebrow: "இலங்கை மொறட்டுவையில் அமைந்துள்ள புனித பாரம்பரிய இல்லம்",
    heroTitle: "பாரம்பரியமும் மென்மையான விருந்தோம்பலும் இணையும் இடம்",
    heroSubtitle: "தமிழ் மன்னர்களின் உணவு மரபும், அமைதியான கடற்கரை தென்றலும், இலங்கை அன்பும் சங்கமிக்கும் உன்னத சொர்க்கம்.",
    heroScroll: "கீழே உருட்டி அறியவும்",
    introBadge: "புனித இல்லம்",
    introTitle: "அமைதி, வாழும் மரபு மற்றும் சுவைகளின் சங்கமம்",
    introText1: "பொல்கொட ஏரிக்கரையிலும் புகழ்பெற்ற காலி வீதியிலும் அமைந்துள்ள கந்தன் விலாஸ், பாரம்பரிய விருந்தோம்பலின் புனித கலையைப் பாதுகாக்கும் ஒரு சொர்க்கமாகும்.",
    introText2: "வாழை இலையில் மணக்கும் காலை இட்லி முதல் தென்றல் தவழும் தேக்குமர மாளிகைகள் வரை, ஒவ்வொன்றும் நமது முன்னோர்களின் பாரம்பர்யத்தைப் போற்றுகின்றன.",
    statVillas: "28 சொகுசு மாளிகைகள்",
    statSpices: "100% தூய இலங்கை மசாலா",
    statRitual: "வாழும் வாழை இலை மரபு",
    statRating: "4.9★ உன்னத உணவு மதிப்பீடு",
    storyBadge: "புனித மரபு",
    storyTitle: "வாழை இலை உணவு கதைப் பயணம்",
    storySubtitle: "வாழை இலையில் ஒவ்வோர் உணவும் எவ்வாறு வரிசையாகப் பரிமாறப்படுகிறது என்பதை மெதுவாக உருட்டிப் பாருங்கள்.",
    menuBadge: "சுவையான உணவுகள்",
    menuTitle: "எங்கள் சிறப்பு உணவு வகைகள்",
    menuSubtitle: "பாரம்பரிய தானியங்கள், செக்கு எண்ணெய்கள் மற்றும் அம்மிக்கல் மசாலாக்களால் தினசரி புதிதாக சமைக்கப்படுபவை.",
    filterAll: "அனைத்து உணவுகள்",
    filterBreakfast: "காலை விருந்து",
    filterDosas: "பாரம்பரிய தோசைகள்",
    filterCurries: "இலங்கைக் கறிகள்",
    filterFeasts: "இலங்கை விருந்து",
    filterBeverages: "பானங்கள் & இனிப்புகள்",
    expBadge: "சிறப்பு அனுபவம்",
    expTitle: "சொகுசு தங்குமிடங்கள் & சுகாதாரம்",
    expSubtitle: "கட்டிடக்கலை, இயற்கை மற்றும் பாரம்பரிய நல்வாழ்வு இணையும் உன்னத தங்குமிடங்கள்.",
    heritageBadge: "கலாச்சார வேர்கள்",
    heritageTitle: "தமிழ் மற்றும் இலங்கை பாரம்பரியத்தின் வாழும் சாட்சி",
    heritageText1: "இரண்டாயிரம் ஆண்டுகளுக்கும் மேலாக, தமிழர்களின் உணவு மேசை என்பது உடலுக்கும் மனதுக்கும் ஊட்டமளிக்கும் புனித இடமாக போற்றப்படுகிறது.",
    heritageText2: "எங்கள் சமையல் கலைஞர்கள் கண்டி மிளகு, மாத்தறை கறுவா மற்றும் பாரம்பரிய சம்பா அரிசியை நேரடியாக இயற்கை விவசாயிகளிடமிருந்து பெறுகின்றனர்.",
    modalTitle: "முன்பதிவு செய்க",
    modalSubtitle: "உணவு மேசை அல்லது சொகுசு மாளிகை தங்குதலை தேர்வு செய்யவும்.",
    tabDining: "உணவு மேசை முன்பதிவு",
    tabStay: "சொகுசு மாளிகை தங்குதல்",
    lblFullName: "முழுப் பெயர்",
    lblEmail: "மின்னஞ்சல் முகவரி",
    lblPhone: "தொலைபேசி / வாட்ஸ்அப்",
    lblDate: "வருகை தரும் தேதி",
    lblGuests: "விருந்தினர்கள் எண்ணிக்கை",
    lblTime: "விருப்பமான நேரம்",
    lblExperience: "அனுபவம் / அறை வகை",
    lblSpecialRequests: "சிறப்பு உணவு / கலாச்சார விருப்பங்கள்",
    btnConfirmBooking: "முன்பதிவை உறுதி செய்க",
    bookingSuccess: "நன்றி! எங்கள் நிர்வாகக் குழு உடனடியாக உங்கள் வாட்ஸ்அப்/தொலைபேசி மூலம் தொடர்புகொண்டு முன்பதிவை உறுதி செய்யும்.",
    footerTagline: "தொன்மைப் பாரம்பரியமும், நறுமண உணவுகளும், மனமார்ந்த இலங்கை விருந்தோம்பலும்.",
    footerCopyright: "© 2026 கந்தன் பாரம்பரிய இல்லம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
  },
  si: {
    navHome: "මුල් පිටුව",
    navSanctuary: "නිවාඩු නිකේතනය",
    navGastronomy: "ආහාර සංස්කෘතිය",
    navFoodStory: "කෙසෙල් කොළ භෝජන සංග්‍රහය",
    navMenu: "ආහාර මෙනුව",
    navExperiences: "අත්දැකීම්",
    navGallery: "ඡායාරූප",
    navHeritage: "පාරම්පරික උරුමය",
    navContact: "සම්බන්ධ වන්න",
    btnReserve: "වෙන්කරවා ගැනීම්",
    btnExploreGastronomy: "ආහාර කලාව සොයායන්න",
    btnExploreMenu: "සම්පූර්ණ මෙනුව බලන්න",
    btnCollapseMenu: "සුවිශේෂී ආහාර පමණක් බලන්න",
    btnExploreGallery: "සම්පූර්ණ ඡායාරූප බලන්න",
    btnCollapseGallery: "විශේෂිත ඡායාරූප පමණක් බලන්න",
    btnViewRecipe: "උරුමය සහ සූපවේදය",
    heroEyebrow: "මොරටුවේ පිහිටි පූජනීය නිවාඩු නිකේතනය, ශ්‍රී ලංකාව",
    heroTitle: "පාරම්පරික උරුමය සහ උසස් සත්කාරකත්වය",
    heroSubtitle: "රාජකීය දෙමළ ආහාර සංස්කෘතිය, සන්සුන් වෙරළබඩ පරිසරය සහ උණුසුම් ශ්‍රී ලාංකික සත්කාරකත්වය අත්විඳින්න.",
    heroScroll: "තවදුරටත් ගවේෂණය කරන්න",
    introBadge: "සුවිශේෂී නිකේතනය",
    introTitle: "සන්සුන් බව, සජීවී සම්ප්‍රදාය සහ ප්‍රණීත ආහාර",
    introText1: "බොල්ගොඩ වැව සහ ඓතිහාසික ගාලු පාර අසබඩ පිහිටි කන්දන් විලාස් යනු උසස් සත්කාරකත්වයේ පූජනීය කලාව සුරකින සුවිශේෂී ස්ථානයකි.",
    introText2: "නැවුම් කෙසෙල් කොළයේ පිළිගන්වන උදෑසන ඉඩ්ලි සිට තේක්ක ලීයෙන් නිමවූ සුඛෝපභෝගී කාමර දක්වා සෑම අංගයක්ම අපගේ පාරම්පරික උරුමය විදහා දක්වයි.",
    statVillas: "පෞද්ගලික විලාස් 28ක්",
    statSpices: "100% පිරිසිදු සිලෝන් කුළුබඩු",
    statRitual: "කෙසෙල් කොළ භෝජන සම්ප්‍රදාය",
    statRating: "4.9★ උසස් ආහාර ඇගයීම",
    storyBadge: "පූජනීය චාරිත්‍රය",
    storyTitle: "කෙසෙල් කොළ ආහාර වෘත්තාන්තය",
    storySubtitle: "නැවුම් කෙසෙල් කොළය මත එක් එක් ආහාර පිළිගන්වන අයුරු සෙමින් පහළට ගොස් නරඹන්න.",
    menuBadge: "ප්‍රණීත ආහාර",
    menuTitle: "අපගේ සුවිශේෂී ආහාර වර්ග",
    menuSubtitle: "ස්වභාවික ධාන්‍ය, පිරිසිදු තෙල් සහ දේශීය කුළුබඩු යොදා දිනපතා නැවුම්ව සකස් කෙරේ.",
    filterAll: "සියලුම ආහාර",
    filterBreakfast: "උදෑසන ආහාර",
    filterDosas: "තෝසේ වර්ග",
    filterCurries: "ව්‍යංජන වර්ග",
    filterFeasts: "රාත්‍රී විශේෂ ආහාර",
    filterBeverages: "බීම සහ අතුරුපස",
    expBadge: "විශේෂ අත්දැකීම්",
    expTitle: "සුවපහසු නවාතැන් සහ සුවතාවය",
    expSubtitle: "ගෘහ නිර්මාණ ශිල්පය, සොබාදහම සහ සාම්ප්‍රදායික සුවතාවය එක්වන සුන්දර නිකේතනය.",
    heritageBadge: "සංස්කෘතික උරුමය",
    heritageTitle: "ශ්‍රී ලාංකික සහ දෙමළ සංස්කෘතික සබඳතාවය",
    heritageText1: "වසර දෙදහසකට වැඩි කාලයක් පුරා කෙසෙල් කොළයේ ආහාර ගැනීම පාරිශුද්ධත්වය සහ සොබාදහම සමඟ ඇති සහජීවනය විදහා දක්වයි.",
    heritageText2: "අපගේ සූපවේදීන් මහනුවර ගම්මිරිස්, මාතර කුරුඳු සහ සාම්ප්‍රදායික සම්බා සහල් යොදා ගනිමින් ආහාර පිසීම සිදු කරයි.",
    modalTitle: "වෙන්කරවා ගැනීම් සිදුකරන්න",
    modalSubtitle: "භෝජන මේසයක් හෝ නිවාඩු නිකේතන කාමරයක් තෝරාගන්න.",
    tabDining: "ආහාර මේසයක් වෙන්කිරීම",
    tabStay: "කාමරයක් වෙන්කිරීම",
    lblFullName: "සම්පූර්ණ නම",
    lblEmail: "විද්‍යුත් තැපෑල",
    lblPhone: "දුරකථන / WhatsApp",
    lblDate: "දිනය",
    lblGuests: "අමුත්තන් ගණන",
    lblTime: "වේලාව",
    lblExperience: "අත්දැකීම / කාමර වර්ගය",
    lblSpecialRequests: "විශේෂ ඉල්ලීම්",
    btnConfirmBooking: "වෙන්කිරීම තහවුරු කරන්න",
    bookingSuccess: "ස්තූතියි! අපගේ කළමනාකාරීත්වය ඔබගේ වෙන්කිරීම තහවුරු කිරීම සඳහා දුරකථනයෙන් හෝ WhatsApp මඟින් සම්බන්ධ වනු ඇත.",
    footerTagline: "පාරම්පරික උරුමය, රසවත් ආහාර සහ උණුසුම් ශ්‍රී ලාංකික ආගන්තුක සත්කාරය.",
    footerCopyright: "© 2026 කන්දන් විලාස් නිවාඩු නිකේතනය. සියලුම හිමිකම් ඇවිරිණි."
  }
};
