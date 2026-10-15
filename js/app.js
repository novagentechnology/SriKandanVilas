/**
 * KANDAN HERITAGE VILLAS & SANCTUARY
 * Standalone Complete Application Script (No CORS / file:/// Compatible)
 * Features: Trilingual i18n, Dynamic Mosaic Gallery, Culinary Explorer, Booking System, Navigation
 */

(function () {
  'use strict';

  // 1. DATA DEFINITIONS
  const RESTAURANT_INFO = {
    name: "Sri Kandan Villas",
    tagline: "Authentic Tamil & South Indian Food · Veg & Non-Veg",
    address: "532 Galle Rd, Katubedda, Moratuwa 10400, Sri Lanka",
    phone: "+94 77 512 4170",
    secondaryPhone: "+94 11 255 8920",
    whatsapp: "94775124170",
    email: "info@srikandanvillas.com",
    hours: "Dining: 06:00 AM – 10:00 PM Daily",
    uberEatsUrl: "https://www.ubereats.com/store-browse-uuid/79885798-c403-4971-b2c2-c5571fb58d66?diningMode=DELIVERY",
    pickMeUrl: "https://pickme-app-sl.onelink.me/Fore/xlpguh0n",
    directWhatsAppUrl: "https://wa.me/94775124170?text=Hello%20Sri%20Kandan%20Villas%2C%20I%20would%20like%20to%20place%20a%20takeout%20%2F%20direct%20food%20order.",
    coordinates: { lat: 6.7725, lng: 79.8912 },
    sheetDbApiUrl: "https://sheetdb.io/api/v1/vg2tonpiqw1vf",
    sheetDbSheetName: "customers",
    sheetDbReviewsSheetName: "reviews",
    sheetDbMenuSheetName: "menu",
    googleRating: 4.9,
    googleReviewCount: 8,
    googleMapsUrl: "https://maps.app.goo.gl/DDL94U6jZL4suUqe8"
  };

  const FOOD_STORY_STEPS = [
    {
      id: "idli",
      number: "01",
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
      number: "02",
      name: "Heritage Golden Ghee Roast Dosai",
      tamilName: "நெய் ரோஸ்ட் பாரம்பரிய தோசை",
      sinhalaName: "රන්වන් ගිතෙල් රෝස්ට් තෝසේ",
      subtitle: {
        en: "Amber Crisp Crepe with Cultured Butter",
        ta: "பொன் நிற மொறுமொறுப்பும் தூய நெய் மணமும்",
        si: "සුවඳැති ගිතෙල් දමා පුළුස්සා ගත් තෝසේ"
      },
      descriptions: {
        en: "Slow-fermented rice and lentil batter swirled over seasoned cast iron, crisped to golden perfection with artisanal grass-fed cow ghee. Filled with gently tempered mustard-seed potato masala and flanked by our signature trio of chutneys.",
        ta: "இயற்கையாக நொதித்த மாவினை பாரம்பரிய இரும்பு தவா மீது சுழற்றி, சுத்தமான பசு நெய் ஊற்றி மொறுமொறுப்பாக சுடப்படும் பொன்னிற தோசை. நறுமண உருளைக்கிழங்கு மசாலா மற்றும் முப்பெரும் சட்னிகளுடன் பரிமாறப்படுகிறது.",
        si: "පදම් කළ යකඩ තාච්චියක පිරිසිදු එළඟිතෙල් යොදා රන්වන් පැහැ වන තුරු පුළුස්සා ගත් හැපෙනසුළු තෝසේ. රසවත් අල මෝජු සහ චට්නි වර්ග සමඟ."
      },
      ritual: {
        en: "Aroma: As hot ghee touches the heated leaf, it releases sweet nutty notes, transforming dining into a celestial feast.",
        ta: "மண அனுபவம்: சூடான நெய் தோசை வாழை இலையில் படும் போது எழும் நறுமணம் பசியைத் தூண்டி பரவசமடையச் செய்யும்.",
        si: "සුවඳ: උණුසුම් ගිතෙල් කෙසෙල් කොළයේ ස්පර්ශ වන විට නැගෙන සුවඳ ආහාර රුචිය වඩවයි."
      },
      image: "images/story_dosa.jpg",
      tags: ["Grass-Fed Cow Ghee", "Cast-Iron Crisp", "Trio Chutneys"]
    },
    {
      id: "puttu",
      number: "03",
      name: "Red Rice Bamboo Cylinder Puttu",
      tamilName: "செவ்வரிசி மூங்கில் குழல் புட்டு",
      sinhalaName: "රතු කැකුළු උණ බම්බු පිට්ටු",
      subtitle: {
        en: "Layered with Fresh Coastal Coconut & Cardamom",
        ta: "தேங்காய்த் துருவலும் ஏலக்காய் மணமும் கமழும் புட்டு",
        si: "නැවුම් පොල් සහ කරඳමුංගු සුවඳැති පිට්ටු"
      },
      descriptions: {
        en: "Indigenous Sri Lankan red raw rice coarse flour layered with freshly grated coconut, steamed gently inside natural mountain bamboo cylinders. Served alongside warm sweetened coconut milk (Theen Paal) or savory South Indian spiced chickpea sodhi.",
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
      number: "04",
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
      number: "05",
      name: "The Royal Banana Leaf Grand Feast",
      tamilName: "ராஜபோக பாரம்பரிய இலைச் சாப்பாடு",
      sinhalaName: "රාජකීය කෙසෙල් කොළ බත් සංග්‍රහය",
      subtitle: {
        en: "A Symphony of 12 Traditional Curries & Coastal Flavours",
        ta: "12 வகை பாரம்பரிய கறிகள் மற்றும் நெய்சோறு சங்கமம்",
        si: "ව්‍යංජන 12ක් සහිත පාරම්පරික රාජ භෝජනය"
      },
      descriptions: {
        en: "The pinnacle of Tamil and South Indian hospitality: fragrant steamed Samba rice centered on the leaf, enveloped by slow-simmered South Indian roasted curries, spiced lentil dal with hot ghee, crispy medu vadai, brinjal moju, mango sweet pachadi, and crunchy papadams.",
        ta: "விருந்தின் உச்சகட்டம்: மணமணக்கும் சம்பா சோறு, வறுத்தரைத்த தென்னிந்திய மசாலா கறிகள், வாழைக்காய் வறுவல், மொறுமொறு வடை, மோர் மிளகாய், மாங்காய் பச்சடி மற்றும் அப்பளத்துடன் கூடிய நிறைவான இலை விருந்து.",
        si: "සුවඳැති සම්බා බත් සමඟ දකුණු ඉන්දීය සම්ප්‍රදායික තුනපහ ව්‍යංජන, වම්බටු මෝජු, පරිප්පු, වඩේ, අඹ චට්නි සහ පපඩම් ඇතුළු අංගසම්පූර්ණ භෝජනයකි."
      },
      ritual: {
        en: "Heritage: Spices dry-roasted in seasoned clay pots with Ceylon true cinnamon, highland black pepper, and coriander seeds.",
        ta: "பாரம்பரியம்: மண்பானையில் வறுத்து அரைக்கப்பட்ட தூய இலங்கை கறுவா மற்றும் மிளகு மசாலா.",
        si: "පාරම්පරික කුළුබඩු: මැටි වළංවල බැද අඹරා ගත් සුවඳැති කුළුබඩු මිශ්‍රණය."
      },
      image: "images/story_feast.jpg",
      tags: ["12 Heritage Curries", "South Indian Roasted Masala", "Clay Pot Cooked"]
    }
  ];

  // No hardcoded menu items — all data comes from Google Sheet via SheetDB
  const MENU_ITEMS = [];

  const EXPERIENCES = [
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
      image: "images/story_feast.jpg",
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
      image: "images/hero.jpg",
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
      image: "images/story_leaf_base.jpg",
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
        en: "Learn the Sacred Art of Stone-Grinding & Feasting",
        ta: "பாரம்பரிய அம்மியரைப்பு மற்றும் விருந்து சமையல் கலை",
        si: "පාරම්පරික ආහාර පිසීමේ කලාව ප්‍රගුණ කරන්න"
      },
      description: {
        en: "Join our Executive Tamil and Sinhalese chefs on a morning spice foraging walk through our herb garden, grind curry masalas on heavy granite stones, and master the delicate art of tossing golden dosas on antique cast-iron skillets.",
        ta: "தலைமை சமையல் கலைஞர்களுடன் இணைந்து மூலிகைத் தோட்டத்தில் மசாலா சேகரித்து, அம்மிக்கல்லில் அரைத்து, தோசை மற்றும் கறிகள் சமைக்கக் கற்றுக்கொள்ளுங்கள்.",
        si: "අපගේ ප්‍රවීණ සූපවේදීන් සමඟ කුළුබඩු උයනේ සංචාරය කරමින් පාරම්පරික ලෙස ආහාර පිසීමට ඉගෙන ගන්න."
      },
      image: "images/story_payasam.jpg",
      highlight: "Personalized certification & handcrafted spice kit gift"
    }
  ];

  const GALLERY_ITEMS = [
    {
      id: "gal-1",
      title: { en: "Heritage Sanctuary Atmosphere", ta: "பாரம்பரிய தங்குமிட சூழல்", si: "උරුමික නවාතැන් වාතාවරණය" },
      category: "Sanctuary",
      spanClass: "sm:col-span-2 lg:col-span-8 lg:row-span-2",
      image: "images/hero.jpg"
    },
    {
      id: "gal-2",
      title: { en: "Golden Ghee Roast Heritage Dosai", ta: "பொன்னிற நெய் தோசை விருந்து", si: "රන්වන් පැහැති ගිතෙල් තෝසේ" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/story_dosa.jpg"
    },
    {
      id: "gal-3",
      title: { en: "Crispy Ghee Roast Dosai", ta: "நெய் ரோஸ்ட் தோசை", si: "ගිතෙල් තෝසේ" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/ghee_dosa.jpg"
    },
    {
      id: "gal-4",
      title: { en: "The Royal 12-Curry Grand Feast", ta: "ராஜபோக 12 கறி விருந்து", si: "රාජකීය 12 ව්‍යංජන භෝජනය" },
      category: "Gastronomy",
      spanClass: "sm:col-span-2 lg:col-span-6 lg:row-span-2",
      image: "images/story_feast.jpg"
    },
    {
      id: "gal-5",
      title: { en: "Slow-Braised Chicken Keema Dosai", ta: "சிக்கன் கீமா தோசை", si: "කුකුළු මස් කීමා තෝසේ" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-6 lg:row-span-1",
      image: "images/chicken_keema_dosa.jpg"
    },
    {
      id: "gal-6",
      title: { en: "Traditional Seafood Kottu", ta: "கடல் உணவு கொத்து", si: "මුහුදු ආහාර කොත්තු" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-6 lg:row-span-1",
      image: "images/gallery_koththu.jpg"
    },
    {
      id: "gal-7",
      title: { en: "Jasmine Steamed Idli & Sambar Ritual", ta: "மல்லிகைப் பூ இட்லி சாம்பார் விருந்து", si: "මෘදු ඉඩ්ලි සහ සාම්බාර් සංග්‍රහය" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/story_idli.jpg"
    },
    {
      id: "gal-8",
      title: { en: "Heritage Red Rice Puttu", ta: "சிவப்பரிசி புட்டு", si: "රතු කැකුළු පිට්ටු" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/story_puttu.jpg"
    },
    {
      id: "gal-9",
      title: { en: "Ceylon String Hoppers & Kiri Hodi", ta: "இடியாப்பம் மற்றும் சொதி", si: "ඉඳිආප්ප සහ කිරි හොදි" },
      category: "Gastronomy",
      spanClass: "sm:col-span-2 lg:col-span-4 lg:row-span-1",
      image: "images/story_string_hoppers.jpg"
    },
    {
      id: "gal-10",
      title: { en: "Elachi & Cashew Paal Payasam", ta: "ஏலக்காய் முந்திரி பால் பாயாசம்", si: "කජු සහ එනසාල් පායාසම්" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/story_payasam.jpg"
    },
    {
      id: "gal-11",
      title: { en: "Misty Hills Kumbuk Filter Coffee", ta: "பாரம்பரிய பில்டர் காபி", si: "පාරම්පරික ෆිල්ටර් කෝපි" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/filter_coffee.jpg"
    },
    {
      id: "gal-12",
      title: { en: "Kandan Heritage Sanctuary Grounds", ta: "கந்தன் பாரம்பரிய வளாகம்", si: "කන්දන් උරුම භූමිය" },
      category: "Sanctuary",
      spanClass: "sm:col-span-2 lg:col-span-8 lg:row-span-2",
      image: "images/hero.jpg"
    },
    {
      id: "gal-13",
      title: { en: "Heritage Gallery Dosa", ta: "பாரம்பரிய தோசை", si: "උරුමික තෝසේ" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/gallery_dosa.jpg"
    },
    {
      id: "gal-14",
      title: { en: "Steamed Idli & Medu Vada Platter", ta: "இட்லி வடை தட்டு", si: "ඉඩ්ලි වඩේ තැටිය" },
      category: "Gastronomy",
      spanClass: "sm:col-span-1 lg:col-span-4 lg:row-span-1",
      image: "images/idli_vada.jpg"
    },
    {
      id: "gal-15",
      title: { en: "Jasmine Steamed Heritage Idli", ta: "மல்லிகைப் பூ இட்லி", si: "මල්ලි මල් ඉඩ්ලි" },
      category: "Gastronomy",
      spanClass: "sm:col-span-2 lg:col-span-6 lg:row-span-1",
      image: "images/hero_idli.jpg"
    }
  ];

  const UI_TRANSLATIONS = {
    en: {
      navHome: "Home",
      navSanctuary: "About Us",
      navFoodStory: "Banana Leaf Feast",
      navMenu: "Menu",
      navLoyalty: "Offers Club",
      navReviews: "Reviews",
      navExperiences: "Experiences",
      navGallery: "Gallery",
      navHeritage: "Our Tradition",
      navContact: "Contact",
      loyaltyBadge: "Customer Loyalty & Offers Club",
      loyaltyTitle: "Join Sri Kandan Villas Club",
      loyaltySubtitle: "Be the first to receive our special weekend South Indian food offers, secret festive recipes, and exclusive loyalty discounts directly via SMS text message.",
      btnReserve: "Call Us Today",
      btnExploreGastronomy: "Explore Banana Leaf Meals",
      btnExploreMenu: "Explore Full Menu",
      btnCollapseMenu: "Show Curated Selection",
      btnExploreGallery: "View Full Photography",
      btnCollapseGallery: "Show Featured Moments",
      heroEyebrow: "WELCOME TO SRI KANDAN VILLAS • MORATUWA",
      heroTitle: "Authentic Tamil & South Indian Food",
      heroSubtitle: "Serving Pure Vegetarian & Rich Non-Vegetarian Specialities. Enjoy ghee dosas, banana leaf meals, South Indian curries, and warm hospitality every day.",
      heroScroll: "SCROLL DOWN",
      introBadge: "ABOUT US",
      introTitle: "Tamil & South Indian Cuisine – Veg & Non-Veg",
      introText1: "Conveniently located along Galle Road in Katubedda, Moratuwa, Sri Kandan Villas brings authentic Tamil & South Indian cuisine – both Pure Vegetarian and Rich Non-Vegetarian – to Colombo.",
      introText2: "From crispy golden dosas and soft steamed idlis to flavorful non-veg curries, koththu, and fresh fruit juices, we serve delicious wholesome food daily in a clean, welcoming atmosphere.",
      statVillas: "Comfortable Dining Area",
      statSpices: "Pure Spices & Fresh Ghee",
      statRitual: "Authentic South Indian Recipes",
      statRating: "Google Maps Rating",
      storyBadge: "TRADITIONAL MEALS",
      storyTitle: "Our Banana Leaf Meals",
      storySubtitle: "Enjoy authentic South Indian curries and traditional delicacies served fresh on a real banana leaf.",
      btnReserveBananaLeaf: "Order Banana Leaf Meal",
      menuBadge: "OUR MENU",
      menuTitle: "Popular Dishes & Specials",
      menuSubtitle: "Freshly prepared daily with quality ingredients, pure cow ghee, and traditional spices.",
      filterAll: "All Dishes",
      filterDosas: "Dosas",
      filterBreakfast: "Breakfast",
      filterFeasts: "Meals & Rice",
      filterBeverages: "Drinks & Desserts",
      expBadge: "OUR RESTAURANT",
      expTitle: "Dining & Experiences",
      expSubtitle: "A welcoming place to enjoy authentic food with family and friends.",
      heritageTitle: "Authentic South Indian Taste & Traditional Cooking",
      heritageText1: "In traditional South Indian & Tamil culinary culture, good food is prepared with care, pure spices, and wholesome ingredients. Our recipes are passed down to give you authentic home-cooked flavor.",
      heritageText2: "We use pure Ceylon spices, fresh vegetables, and quality ingredients every day, ensuring every meal is healthy, tasty, and satisfying."
    },
    ta: {
      navHome: "முகப்பு",
      navSanctuary: "எங்களைப் பற்றி",
      navFoodStory: "வாழை இலை விருந்து",
      navMenu: "மெனு",
      navLoyalty: "சலுகைகள்",
      navReviews: "மதிப்புரைகள்",
      navExperiences: "அனுபவங்கள்",
      navGallery: "புகைப்படங்கள்",
      navHeritage: "பாரம்பரியம்",
      navContact: "தொடர்புக்கு",
      loyaltyBadge: "வாடிக்கையாளர் சலுகை மன்றம்",
      loyaltyTitle: "ஸ்ரீ கந்தன் விலாஸ் சலுகை மன்றத்தில் இணையுங்கள்",
      loyaltySubtitle: "எங்களின் சிறப்பு வார இறுதி தென்னிந்திய உணவுச் சலுகைகள் மற்றும் தள்ளுபடிகளை நேரடியாக எஸ்.எம்.எஸ் (SMS) மூலம் பெறுங்கள்.",
      btnReserve: "தொடர்பு கொள்க",
      btnExploreGastronomy: "வாழை இலை விருந்து",
      btnExploreMenu: "முழு மெனுவை காண்க",
      btnCollapseMenu: "தேர்ந்தெடுத்த உணவுகள்",
      btnExploreGallery: "முழு புகைப்படங்களை காண்க",
      btnCollapseGallery: "சிறப்பு புகைப்படங்கள்",
      heroEyebrow: "ஸ்ரீ கந்தன் விலாஸ் • மொறட்டுவ, இலங்கை",
      heroTitle: "உண்மையான தமிழ் & தென்னிந்திய உணவு",
      heroSubtitle: "சுவையான நெய் தோசைகள், வாழை இலை சாப்பாடு, மணக்கும் தென்னிந்திய கறிகள் மற்றும் அன்பான உபசரிப்பு.",
      heroScroll: "கீழே உருட்டி அறியவும்",
      introBadge: "எங்களைப் பற்றி",
      introTitle: "தமிழ் & தென்னிந்திய உணவு – சைவம் & அசைவம்",
      introText1: "மொறட்டுவ காலி வீதியில் அமைந்துள்ள ஸ்ரீ கந்தன் விலாஸ், சுவையான பாரம்பரிய தென்னிந்திய மற்றும் தமிழ் சைவ, அசைவ உணவுகளை வழங்குகிறது.",
      introText2: "சுடச்சுட நெய் தோசை, மெதுவான இட்லி முதல் மணமணக்கும் கறிகள் வரை, சுத்தமான முறையில் அன்புடன் தயாரிக்கப்படுகிறது.",
      statVillas: "வசதியான இருக்கைகள்",
      statSpices: "தூய மசாலா & நெய்",
      statRitual: "பாரம்பரிய தென்னிந்திய சமையல்",
      statRating: "கூகிள் மதிப்பீடு",
      storyBadge: "வாழை இலை உணவு",
      storyTitle: "வாழை இலை விருந்து முறை",
      storySubtitle: "பாரம்பரிய வாழை இலையில் சுடச்சுட பரிமாறப்படும் தென்னிந்திய உணவுகளை கண்டு சுவையுங்கள்.",
      btnReserveBananaLeaf: "வாழை இலை சாப்பாடு",
      menuBadge: "எங்கள் மெனு",
      menuTitle: "சிறப்பு உணவு வகைகள்",
      menuSubtitle: "பாரம்பரிய முறையிலும் தூய நெய் மற்றும் இயற்கை மசாலாக்களாலும் தினமும் தயாரிக்கப்படுகிறது.",
      filterAll: "அனைத்தும்",
      filterDosas: "தோசை வகைகள்",
      filterBreakfast: "காலை உணவு",
      filterFeasts: "முழு சாப்பாடு",
      filterBeverages: "பானங்கள் & இனிப்புகள்",
      expBadge: "விருந்தோம்பல்",
      expTitle: "உணவக அனுபவம்",
      expSubtitle: "குடும்பத்தோடு அமர்ந்து சுவையான உணவை நிம்மதியாக ருசிக்க ஏற்ற இடம்.",
      heritageTitle: "உண்மையான தென்னிந்திய சுவை & பாரம்பரிய சமையல்",
      heritageText1: "பாரம்பரிய தென்னிந்திய மற்றும் தமிழ் உணவுப் பழக்கத்தில், தூய மசாலாப் பொருட்கள் மற்றும் தரமான மூலப்பொருட்களுடன் உணவு தயாரிக்கப்படுகிறது.",
      heritageText2: "நாங்கள் தூய மசாலாக்கள், புதிய காய்கறிகள் மற்றும் தரமான பொருட்களைப் பயன்படுத்தி, தினமும் ஆரோக்கியமான, சுவையான உணவை வழங்குகிறோம்."
    },
    si: {
      navHome: "ප්‍රධාන පිටුව",
      navSanctuary: "අප ගැන",
      navFoodStory: "කෙසෙල් කොළ ආහාර සංග්‍රහය",
      navMenu: "මෙනුව",
      navLoyalty: "විශේෂ දීමනා",
      navReviews: "ප්‍රතිචාර",
      navExperiences: "අත්දැකීම්",
      navGallery: "ඡායාරූප",
      navHeritage: "පාරම්පරික උරුමය",
      navContact: "සම්බන්ධ වන්න",
      loyaltyBadge: "පාරිභෝගික වට්ටම් සහ දීමනා",
      loyaltyTitle: "ශ්‍රී කන්දන් විලාස් සමාජයට එක්වන්න",
      loyaltySubtitle: "අපගේ සති අන්ත විශේෂ දකුණු ඉන්දීය ආහාර දීමනා සහ වට්ටම් කෙලින්ම කෙටි පණිවිඩ (SMS) හරහා ලබාගන්න.",
      btnReserve: "අමතන්න",
      btnExploreGastronomy: "කෙසෙල් කොළ ආහාර අත්දැකීම",
      btnExploreMenu: "සම්පූර්ණ මෙනුව බලන්න",
      btnCollapseMenu: "සුවිශේෂී ආහාර පමණක්",
      btnExploreGallery: "සම්පූර්ණ ඡායාරූප එකතුව",
      btnCollapseGallery: "විශේෂිත ඡායාරූප",
      heroEyebrow: "ශ්‍රී කන්දන් විලාස් • මොරටුව, ශ්‍රී ලංකාව",
      heroTitle: "සුවිශේෂී දකුණු ඉන්දීය ආහාර සහ ආගන්තුක සත්කාරය",
      heroSubtitle: "රසවත් තෝසේ, කෙසෙල් කොළ බත්, නැවුම් දකුණු ඉන්දීය ව්‍යංජන සහ සුහද සත්කාරය දිනපතා විඳගන්න.",
      heroScroll: "තවදුරටත් බලන්න",
      introBadge: "අප ගැන",
      introTitle: "සුවිශේෂී දකුණු ඉන්දීය ආහාර සහ ආගන්තුක සත්කාරය",
      introText1: "මොරටුව ගාලු පාරේ පිහිටි ශ්‍රී කන්දන් විලාස්, රසවත් සහ පාරම්පරික දකුණු ඉන්දීය ආහාර අත්දැකීමක් ඔබ වෙත ගෙන එයි.",
      introText2: "රන්වන් තෝසේ, මෘදු ඉඩ්ලි සහ සුවඳවත් ව්‍යංජන පිරිසිදුව හා නැවුම්ව දිනපතා පිළියෙල කෙරේ.",
      statVillas: "සුවපහසු ඉඩකඩ",
      statSpices: "පිරිසිදු කුළුබඩු සහ එළඟිතෙල්",
      statRitual: "පාරම්පරික දකුණු ඉන්දීය වට්ටෝරු",
      statRating: "Google Maps ඇගයීම",
      storyBadge: "කෙසෙල් කොළ බත්",
      storyTitle: "කෙසෙල් කොළ භෝජන සංග්‍රහය",
      storySubtitle: "නැවුම් කෙසෙල් කොළයක පිළිගන්වන උණුසුම් දකුණු ඉන්දීය රසවත් ආහාර.",
      btnReserveBananaLeaf: "කෙසෙල් කොළ බත් ඇණවුම් කරන්න",
      menuBadge: "අපගේ මෙනුව",
      menuTitle: "විශේෂ ආහාර වර්ග",
      menuSubtitle: "නැවුම් අමුද්‍රව්‍ය, පිරිසිදු එළඟිතෙල් සහ කුළුබඩු යොදා දිනපතා සකසන ආහාර.",
      filterAll: "සියල්ල",
      filterDosas: "තෝසේ වර්ග",
      filterBreakfast: "උදෑසන ආහාර",
      filterFeasts: "බත් සහ ව්‍යංජන",
      filterBeverages: "බීම සහ අතුරුපස",
      expBadge: "ආගන්තුක සත්කාරය",
      expTitle: "ආපනශාලා අත්දැකීම",
      expSubtitle: "පවුලේ සැමට එකට එක්ව රසවත් ආහාර විඳගැනීමට සුදුසුම තැනක්.",
      heritageTitle: "සැබෑ දකුණු ඉන්දීය රසය සහ පාරම්පරික ඉවුම් පිහුම්",
      heritageText1: "පාරම්පරික දකුණු ඉන්දීය සහ දෙමළ ආහාර සංස්කෘතිය තුළ, පිරිසිදු කුළුබඩු සහ ගුණාත්මක අමුද්‍රව්‍ය සමඟින් ආහාර ඉතා සැලකිල්ලෙන් පිළියෙල කෙරේ.",
      heritageText2: "අප දිනපතා නැවුම් එළවළු, පිරිසිදු කුළුබඩු සහ උසස් තත්ත්වයේ අමුද්‍රව්‍ය භාවිතයෙන් සෞඛ්‍යාරක්ෂිත හා රසවත් ආහාර ලබාදෙන්නෙමු."
    }
  };

  // 2. STATE MANAGEMENT
  let currentLanguage = 'en';
  let activeStoryStep = 0;
  let currentStoryLayer = 'A';
  let activeCategory = 'all';
  let isMenuExpanded = false;
  let isGalleryExpanded = false;
  let currentLightboxIdx = 0;
  let isNavigating = false;

  function getLanguage() {
    return currentLanguage;
  }

  function setLanguage(lang) {
    if (!UI_TRANSLATIONS[lang]) return;
    currentLanguage = lang;
    localStorage.setItem('kandan_lang', lang);
    applyLanguage(lang);
    renderFoodStoryPills();
    renderFoodStoryCards();
    updateFoodStoryState(activeStoryStep);
    renderFoodMenu();
    renderExperiences();
    renderGallery();
  }

  function applyLanguage(lang) {
    const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    document.querySelectorAll('[data-i18n]').forEach((elem) => {
      const key = elem.getAttribute('data-i18n');
      if (t[key]) {
        elem.textContent = t[key];
      }
    });

    const langNames = {
      en: 'English',
      ta: 'தமிழ்',
      si: 'සිංහල'
    };
    const currentLangLabel = document.getElementById('current-lang-label');
    if (currentLangLabel) {
      currentLangLabel.textContent = langNames[lang] || 'English';
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang');
      const isDropdownItem = btn.closest('#lang-dropdown-menu');
      if (isDropdownItem) {
        if (btnLang === lang) {
          btn.className = 'lang-btn w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-all bg-[#162E25] text-[#E6C875] font-bold border border-[#D4AF37]/40';
        } else {
          btn.className = 'lang-btn w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left transition-all text-neutral-300 hover:text-white hover:bg-[#162E25]/60';
        }
      } else {
        if (btnLang === lang) {
          btn.className = 'lang-btn px-3 py-1 rounded transition-colors text-[#DFC07D] font-bold border-b border-[#D4AF37] bg-[#162E25]';
        } else {
          btn.className = 'lang-btn px-3 py-1 rounded transition-colors text-neutral-400 hover:text-white';
        }
      }
    });
  }

  // 3. BANANA LEAF STORYTELLING ENGINE (NORMAL NATURAL SCROLL)
  function initBananaLeafStory() {
    renderFoodStoryPills();
    renderFoodStoryCards();
  }

  function renderFoodStoryPills() {
    const container = document.getElementById('story-step-pills');
    if (!container) return;

    container.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const shortNames = ['01. Idli', '02. Dosai', '03. Puttu', '04. Idiyappam', '05. Royal Feast'];
      const shortName = shortNames[idx] || `0${idx + 1}. ${step.id}`;

      return `
        <button 
          type="button" 
          data-step-index="${idx}"
          class="story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#10211B] text-neutral-300 hover:text-[#DFC07D] hover:border-[#D4AF37] border border-neutral-800">
          ${shortName}
        </button>
      `;
    }).join('');

    container.querySelectorAll('.story-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.getAttribute('data-step-index'), 10);
        const card = document.getElementById(`story-card-${targetIdx}`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  function renderFoodStoryCards() {
    const cardsContainer = document.getElementById('story-cards-container');
    if (!cardsContainer) return;
    const lang = getLanguage();

    cardsContainer.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);
      const subtitle = step.subtitle[lang] || step.subtitle.en;
      const desc = step.descriptions[lang] || step.descriptions.en;
      const ritual = step.ritual[lang] || step.ritual.en;
      const isReversed = idx % 2 !== 0;

      return `
        <article 
          id="story-card-${idx}" 
          class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center p-6 sm:p-8 md:p-10 rounded-3xl bg-[#10211B] border border-neutral-800/90 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-2xl">
          
          <!-- Image Column -->
          <div class="lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'}">
            <div class="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 shadow-2xl group bg-[#0A1612]">
              <img 
                src="${step.image}" 
                alt="${title}" 
                loading="lazy" 
                class="w-full h-64 sm:h-80 md:h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              
              <div class="absolute top-4 left-4">
                <span class="font-mono text-xs uppercase tracking-widest text-[#DFC07D] font-bold bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30">
                  STAGE ${step.number} OF 05
                </span>
              </div>
              
              <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span class="text-xs uppercase tracking-wider text-[#E6C875] font-serif-luxury font-medium bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg border border-[#D4AF37]/30">
                  ${idx === 0 ? 'Foundation' : idx === FOOD_STORY_STEPS.length - 1 ? 'Royal Grand Feast' : 'Ancestral Delicacy'}
                </span>
              </div>
            </div>
          </div>

          <!-- Content Column -->
          <div class="lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'} space-y-5">
            <div class="space-y-1.5">
              <span class="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block">
                ${subtitle}
              </span>
              <h3 class="font-serif-luxury text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-snug">
                ${title}
              </h3>
            </div>

            <p class="text-[#FAF7F0]/90 text-sm md:text-base leading-relaxed font-light">
              ${desc}
            </p>

            <div class="p-5 rounded-2xl bg-[#0A1612] border border-[#3B7032]/40 space-y-2">
              <div class="flex items-center gap-2 text-xs font-semibold text-[#E6C875] uppercase tracking-wider">
                <svg class="w-4 h-4 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span>Ancestral Serving Ritual</span>
              </div>
              <p class="text-xs md:text-sm text-neutral-300 font-light leading-relaxed">
                ${ritual}
              </p>
            </div>

            <div class="flex flex-wrap gap-2 pt-1">
              ${(step.tags || []).map(tag => `
                <span class="px-3 py-1 rounded-full bg-[#162E25] border border-[#3B7032]/40 text-[#E6C875] text-[11px] font-medium tracking-wide">
                  ${tag}
                </span>
              `).join('')}
            </div>
          </div>

        </article>
      `;
    }).join('');
  }

  function updateFoodStoryState(index) {
    activeStoryStep = index;
  }

  function setupStoryScrollObserver() {}

  // 4. FOOD MENU EXPLORER & GOOGLE SHEETS SYNC (SHEETDB)
  let currentMenuItems = [];

  // Fetch Menu Items from Google Sheet via SheetDB
  async function loadMenu() {
    try {
      const response = await fetch('https://sheetdb.io/api/v1/vg2tonpiqw1vf?sheet=menu&_t=' + Date.now(), {
        cache: 'no-store'
      });
      const menuData = await response.json();
      console.log('Fetched menuData from SheetDB:', menuData);

      if (Array.isArray(menuData) && menuData.length > 0) {
        const catMap = {
          dosas: { en: "Dosas", ta: "தோசை", si: "තෝසේ" },
          'non-veg-dosas': { en: "Non-Veg Dosas", ta: "அசைவ தோசை", si: "තෝසේ වර්ග" },
          breakfast: { en: "Breads & Starters", ta: "காலை உணவு", si: "උදෑසන ආහාර" },
          'breads-starters': { en: "Breads & Starters", ta: "சிற்றுண்டிகள்", si: "ආරම්භක ආහාර" },
          feasts: { en: "Meals & Rice", ta: "சாப்பாடு", si: "බත් සහ ව්‍යංජන" },
          curries: { en: "Curries", ta: "கறிகள்", si: "ව්‍යංජන" },
          'fried-rice': { en: "Nasi & Fried Rice", ta: "வறுத்த சோறு", si: "ෆ්‍රයිඩ් රයිස්" },
          'koththu-noodles': { en: "Koththu & Noodles", ta: "கொத்து ரொட்டி", si: "කොත්තු" },
          beverages: { en: "Drinks & Desserts", ta: "பானங்கள்", si: "බීම සහ අතුරුපස" }
        };

        const defaultImages = {
          dosas: 'images/ghee_dosa.jpg',
          'non-veg-dosas': 'images/chicken_keema_dosa.jpg',
          breakfast: 'images/idli_vada.jpg',
          'breads-starters': 'images/idli_vada.jpg',
          feasts: 'images/story_feast.jpg',
          curries: 'images/gallery_koththu.jpg',
          'fried-rice': 'images/story_feast.jpg',
          'koththu-noodles': 'images/gallery_koththu.jpg',
          beverages: 'images/filter_coffee.jpg'
        };

        const validItems = menuData
          .filter((row) => row.name && String(row.name).trim() !== '')
          .map((row, idx) => {
            const rawCat = (row.category || 'dosas').toLowerCase().trim();
            const rawPrice = String(row.price || '').trim();
            const formattedPrice = rawPrice.startsWith('LKR') ? rawPrice : (rawPrice ? `LKR ${rawPrice}` : 'LKR 950');

            return {
              id: row.id || `sheet-item-${idx}`,
              name: row.name,
              tamilName: row.tamil_name || row.name,
              sinhalaName: row.sinhala_name || row.name,
              category: rawCat,
              categoryLabel: catMap[rawCat] || { en: "Special", ta: "சிறப்பு", si: "විශේෂ" },
              priceFormatted: formattedPrice,
              isVeg: row.is_veg !== undefined ? (String(row.is_veg).toLowerCase() === 'true' || String(row.is_veg) === '1') : true,
              image: (row.image_url && String(row.image_url).trim() !== '') ? row.image_url.trim() : (defaultImages[rawCat] || 'images/ghee_dosa.jpg'),
              description: {
                en: row.description || 'Prepared fresh daily with authentic ingredients and traditional spices.',
                ta: row.description_ta || row.description || 'சுவையான பாரம்பரிய உணவு.',
                si: row.description_si || row.description || 'නැවුම් රසවත් ආහාරයක්.'
              }
            };
          });

        if (validItems.length > 0) {
          currentMenuItems = validItems;
          renderFoodMenu();
        }
      }
    } catch (error) {
      console.warn('Notice: Using default menu items, error fetching from SheetDB:', error);
    }
  }

  function initFoodExplorer() {
    const filterButtons = document.querySelectorAll('.menu-filter-btn');
    const toggleMenuBtn = document.getElementById('menu-expand-btn');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const cat = btn.getAttribute('data-category');
        if (!cat) return;
        activeCategory = cat;

        filterButtons.forEach((b) => {
          b.classList.remove('bg-[#D4AF37]', 'text-[#0A1612]', 'font-bold');
          b.classList.add('bg-[#0A1612]', 'text-neutral-300', 'border', 'border-neutral-800');
        });
        btn.classList.add('bg-[#D4AF37]', 'text-[#0A1612]', 'font-bold');
        btn.classList.remove('bg-[#0A1612]', 'text-neutral-300', 'border', 'border-neutral-800');

        renderFoodMenu();
      });
    });

    if (toggleMenuBtn) {
      toggleMenuBtn.addEventListener('click', () => {
        isMenuExpanded = !isMenuExpanded;
        renderFoodMenu();
        if (isMenuExpanded) {
          toggleMenuBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    // Show loading state first, then load from Google Sheet
    loadMenu();
  }

  function renderFoodMenu() {
    const container = document.getElementById('food-menu-grid');
    const toggleMenuBtn = document.getElementById('menu-expand-btn');
    if (!container) return;

    const lang = getLanguage();
    let filtered = currentMenuItems;
    if (activeCategory !== 'all') {
      filtered = currentMenuItems.filter((item) => item.category === activeCategory);
    }

    const itemsToShow = isMenuExpanded ? filtered : filtered.slice(0, 6);

    container.innerHTML = itemsToShow.map((item) => {
      const title = lang === 'ta' ? item.tamilName : (lang === 'si' ? item.sinhalaName : item.name);
      const desc = item.description[lang] || item.description.en;
      const catLabel = item.categoryLabel[lang] || item.categoryLabel.en;

      return `
        <div class="menu-card group relative bg-[#0D1F18] border border-neutral-800/80 rounded-2xl overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-500 hover:-translate-y-1 shadow-lg hover:shadow-2xl flex flex-col justify-between">
          <div class="relative h-60 overflow-hidden">
            <img 
              src="${item.image}" 
              alt="${item.name}" 
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#0D1F18] via-transparent to-transparent opacity-80"></div>
            <div class="absolute top-4 left-4 flex gap-2">
              <span class="px-3 py-1 bg-[#07120E]/80 backdrop-blur-md border border-[#D4AF37]/40 text-[#DFC07D] text-[11px] font-semibold tracking-wider uppercase rounded-full">
                ${catLabel}
              </span>
              ${item.isVeg ? `
                <span class="px-2.5 py-1 bg-[#2C5E3B]/80 backdrop-blur-md text-emerald-200 text-[11px] font-medium rounded-full flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Pure Veg
                </span>
              ` : `
                <span class="px-2.5 py-1 bg-amber-900/80 backdrop-blur-md text-amber-200 text-[11px] font-medium rounded-full flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Non-Veg
                </span>
              `}
            </div>
            <div class="absolute bottom-3 right-4">
              <span class="text-[#DFC07D] font-serif-luxury text-xl font-bold bg-[#07120E]/85 backdrop-blur-sm px-3 py-1 rounded-lg border border-[#D4AF37]/30">
                ${item.priceFormatted}
              </span>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-serif-luxury text-2xl text-white group-hover:text-[#DFC07D] transition-colors mb-2">
                ${title}
              </h3>
              <p class="text-neutral-400 text-sm leading-relaxed mb-4 font-light">
                ${desc}
              </p>
            </div>

            <div class="pt-4 border-t border-neutral-800/80 flex items-center justify-between gap-2 flex-wrap">
              <a 
                href="https://wa.me/94775124170?text=${encodeURIComponent(`Hello Sri Kandan Villas, I would like to order: ${item.name} (${item.priceFormatted}). Please confirm availability and delivery.`)}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C875] text-[#0A1612] font-bold text-xs uppercase tracking-wider shadow-md hover:scale-105 transition-all flex items-center gap-1.5 whitespace-nowrap">
                <span>💬 Order on WhatsApp</span>
              </a>
              <a 
                href="menu.html?item=${item.id}" 
                class="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D4AF37] font-semibold hover:text-white transition-colors">
                <span>Details</span>
                <svg class="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (toggleMenuBtn) {
      const span = toggleMenuBtn.querySelector('span');
      if (span) {
        span.textContent = isMenuExpanded ? 'Show Curated Selection' : 'Explore Full Menu';
      }
    }
  }

  // 4. EXPERIENCES
  function initExperiences() {
    renderExperiences();
  }

  function renderExperiences() {
    const container = document.getElementById('experiences-container');
    if (!container) return;
    const lang = getLanguage();

    container.innerHTML = EXPERIENCES.map((exp, idx) => {
      const isReversed = idx % 2 !== 0;
      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div class="lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}">
            <div class="relative group overflow-hidden rounded-3xl border border-neutral-800 shadow-2xl">
              <img 
                src="${exp.image}" 
                alt="${exp.title.en}" 
                loading="lazy" 
                class="w-full h-80 md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div class="absolute top-6 left-6">
                <span class="font-serif-luxury text-4xl font-bold text-[#DFC07D]/90 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl border border-[#D4AF37]/30">
                  ${exp.number}
                </span>
              </div>
              <div class="absolute bottom-6 left-6 right-6">
                <span class="text-xs uppercase tracking-widest text-[#DFC07D] font-medium">Highlight</span>
                <p class="text-white text-sm font-medium mt-1">${exp.highlight}</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'} space-y-5">
            <span class="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
              ${exp.subtitle[lang] || exp.subtitle.en}
            </span>
            <h3 class="font-serif-luxury text-3xl md:text-4xl text-white leading-tight">
              ${exp.title[lang] || exp.title.en}
            </h3>
            <p class="text-neutral-300 leading-relaxed font-light text-base">
              ${exp.description[lang] || exp.description.en}
            </p>
            <div class="pt-2">
              <a 
                href="#contact" 
                class="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#D4AF37] text-[#DFC07D] hover:bg-[#D4AF37] hover:text-[#07120E] font-medium text-xs uppercase tracking-widest transition-all">
                <span>Contact Us</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // 5. ASYMMETRICAL MOSAIC GALLERY & LIGHTBOX
  let activeGalleryItems = [];

  function initGallery() {
    const toggleBtn = document.getElementById('gallery-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isGalleryExpanded = !isGalleryExpanded;
        renderGallery();
        const span = toggleBtn.querySelector('span');
        if (span) {
          span.textContent = isGalleryExpanded ? 'Show Featured Moments' : 'View Full Photography';
        }
      });
    }

    const modal = document.getElementById('gallery-lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => {
      if (activeGalleryItems.length === 0) return;
      currentLightboxIdx = (currentLightboxIdx - 1 + activeGalleryItems.length) % activeGalleryItems.length;
      updateLightbox();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      if (activeGalleryItems.length === 0) return;
      currentLightboxIdx = (currentLightboxIdx + 1) % activeGalleryItems.length;
      updateLightbox();
    });

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!modal || modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (activeGalleryItems.length > 0) {
        if (e.key === 'ArrowLeft') {
          currentLightboxIdx = (currentLightboxIdx - 1 + activeGalleryItems.length) % activeGalleryItems.length;
          updateLightbox();
        }
        if (e.key === 'ArrowRight') {
          currentLightboxIdx = (currentLightboxIdx + 1) % activeGalleryItems.length;
          updateLightbox();
        }
      }
    });

    renderGallery();
  }

  // Fisher-Yates shuffle for randomizing gallery
  function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Predefined span patterns for visual variety
  const SPAN_PATTERNS = [
    'sm:col-span-2 lg:col-span-8 lg:row-span-2',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-2 lg:col-span-6 lg:row-span-2',
    'sm:col-span-1 lg:col-span-6 lg:row-span-1',
    'sm:col-span-1 lg:col-span-6 lg:row-span-1',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-2 lg:col-span-4 lg:row-span-1',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-2 lg:col-span-8 lg:row-span-2',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-1 lg:col-span-4 lg:row-span-1',
    'sm:col-span-2 lg:col-span-6 lg:row-span-1',
  ];

  function renderGallery() {
    const container = document.getElementById('editorial-gallery-grid');
    if (!container) return;
    const lang = getLanguage();
    const isGalleryPage = !document.getElementById('gallery-toggle-btn');

    // Shuffle gallery items randomly each time
    const shuffled = shuffleArray(GALLERY_ITEMS);
    // Reassign span patterns to shuffled items for variety
    shuffled.forEach((item, idx) => {
      item.spanClass = SPAN_PATTERNS[idx % SPAN_PATTERNS.length];
    });
    activeGalleryItems = (isGalleryExpanded || isGalleryPage) ? shuffled : shuffled.slice(0, 9);

    container.innerHTML = activeGalleryItems.map((item, idx) => `
      <div 
        data-gallery-idx="${idx}"
        class="${item.spanClass || 'sm:col-span-1 lg:col-span-4 lg:row-span-1'} gallery-item group relative overflow-hidden rounded-2xl cursor-pointer bg-[#0D1F18] border border-neutral-800 shadow-xl transition-all duration-500 hover:border-[#D4AF37]/60 hover:shadow-2xl">
        <img 
          src="${item.image}" 
          alt="${item.title.en}" 
          loading="lazy" 
          class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <span class="text-[11px] uppercase tracking-widest text-[#D4AF37] font-semibold mb-1">
            ${item.category}
          </span>
          <h4 class="font-serif-luxury text-xl md:text-2xl text-white font-normal leading-snug">
            ${item.title[lang] || item.title.en}
          </h4>
          <div class="mt-2 flex items-center gap-1.5 text-xs text-[#DFC07D] font-medium">
            <span>View Fullscreen</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
            </svg>
          </div>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.gallery-item').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-gallery-idx'), 10);
        openLightbox(idx);
      });
    });
  }

  function openLightbox(idx) {
    currentLightboxIdx = idx;
    updateLightbox();
    const modal = document.getElementById('gallery-lightbox');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    const modal = document.getElementById('gallery-lightbox');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }
  }

  function updateLightbox() {
    const item = activeGalleryItems[currentLightboxIdx];
    if (!item) return;
    const lang = getLanguage();
    const img = document.getElementById('lightbox-image');
    const caption = document.getElementById('lightbox-caption');
    const counter = document.getElementById('lightbox-counter');

    if (img) img.src = item.image;
    if (caption) caption.textContent = item.title[lang] || item.title.en;
    if (counter) counter.textContent = `${String(currentLightboxIdx + 1).padStart(2, '0')} / ${String(activeGalleryItems.length).padStart(2, '0')}`;
  }

  // 6. RESERVATION MODAL (REMOVED)
  function initReservationModal() {}
  function openReservationModal() {}
  function closeReservationModal() {}

  // 7. NAVIGATION & SCROLL
  function initNavigation() {
    const navbar = document.getElementById('main-navbar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileMenuClose = document.getElementById('mobile-menu-close');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        if (navbar) {
          navbar.classList.add('bg-[#0A1612]/95', 'backdrop-blur-md', 'border-neutral-900', 'shadow-2xl', 'py-3');
          navbar.classList.remove('bg-transparent', 'border-transparent', 'py-4', 'md:py-6');
        }
      } else {
        if (navbar) {
          navbar.classList.remove('bg-[#0A1612]/95', 'backdrop-blur-md', 'border-neutral-900', 'shadow-2xl', 'py-3');
          navbar.classList.add('bg-transparent', 'border-transparent', 'py-4', 'md:py-6');
        }
      }
    });

    if (mobileMenuToggle && mobileDrawer) {
      mobileMenuToggle.addEventListener('click', () => {
        mobileDrawer.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
      });
    }

    if (mobileMenuClose && mobileDrawer) {
      mobileMenuClose.addEventListener('click', () => {
        mobileDrawer.classList.add('translate-x-full');
        document.body.style.overflow = '';
      });
    }

    // SCROLL SPY — highlight active section nav link as user scrolls
    function setActiveNavLink(sectionId) {
      document.querySelectorAll('.nav-link').forEach((link) => {
        const isActive = link.getAttribute('href') === `#${sectionId}`;
        if (isActive) {
          link.classList.add('nav-active');
          link.classList.remove('text-[#FAF7F0]/80');
        } else {
          link.classList.remove('nav-active');
          link.classList.add('text-[#FAF7F0]/80');
        }
      });
    }

    const sectionIds = ['sanctuary', 'culinary-menu', 'loyalty-club', 'reviews', 'heritage', 'location-delivery', 'contact'];
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sectionElements.length > 0) {
      const navSpyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNavLink(entry.target.id);
            }
          });
        },
        {
          root: null,
          rootMargin: '-30% 0px -60% 0px',
          threshold: 0
        }
      );
      sectionElements.forEach((sec) => navSpyObserver.observe(sec));
    }

    // Handle all internal navigation links with smooth scrolling and navbar offset
    const navAnchors = document.querySelectorAll('a[href^="#"]');
    navAnchors.forEach((link) => {
      link.addEventListener('click', (e) => {
        const hash = link.getAttribute('href');
        if (!hash || hash === '#') return;
        const targetElement = document.querySelector(hash);
        if (targetElement) {
          e.preventDefault();

          // Close mobile drawer
          if (mobileDrawer) {
            mobileDrawer.classList.add('translate-x-full');
          }
          document.body.style.overflow = '';

          const navHeight = navbar ? navbar.offsetHeight : 70;
          const targetY = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

          window.scrollTo({
            top: Math.max(0, targetY),
            behavior: 'smooth'
          });

          if (history.pushState) {
            history.pushState(null, null, hash);
          }

          // Active indicator highlight
          document.querySelectorAll('.nav-link').forEach((nl) => {
            if (nl.getAttribute('href') === hash) {
              nl.classList.add('text-[#E6C875]');
              nl.classList.remove('text-[#FAF7F0]/80');
            } else {
              nl.classList.remove('text-[#E6C875]');
              nl.classList.add('text-[#FAF7F0]/80');
            }
          });
          // Also highlight mobile nav links
          document.querySelectorAll('.mobile-nav-link').forEach((nl) => {
            if (nl.getAttribute('href') === hash) {
              nl.classList.add('text-[#E6C875]');
            } else {
              nl.classList.remove('text-[#E6C875]');
            }
          });

          // Set isNavigating briefly to prevent scroll observer from fighting
          isNavigating = true;
          setTimeout(() => {
            isNavigating = false;
          }, 1200);
        }
      });
    });
  }

  // 8. I18N CONTROLLER
  function initI18n() {
    const saved = localStorage.getItem('kandan_lang') || 'en';
    setLanguage(saved);

    const toggle = document.getElementById('lang-dropdown-toggle');
    const menu = document.getElementById('lang-dropdown-menu');
    const chevron = document.getElementById('lang-dropdown-chevron');
    const wrapper = document.getElementById('lang-dropdown-wrapper');

    function openDropdown() {
      if (menu) menu.classList.remove('hidden');
      if (chevron) chevron.classList.add('rotate-180');
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
    }

    function closeDropdown() {
      if (menu) menu.classList.add('hidden');
      if (chevron) chevron.classList.remove('rotate-180');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }

    if (toggle && menu) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
          openDropdown();
        } else {
          closeDropdown();
        }
      });

      document.addEventListener('click', (e) => {
        if (wrapper && !wrapper.contains(e.target)) {
          closeDropdown();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDropdown();
      });
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const lang = btn.getAttribute('data-lang');
        if (lang) {
          setLanguage(lang);
          closeDropdown();
        }
      });
    });
  }

  // 8. CUSTOMER LOYALTY & OFFERS CLUB (SHEETDB & SMS)
  function initLoyaltyClub() {
    const form = document.getElementById('loyalty-signup-form');
    const nameInput = document.getElementById('loyalty-name');
    const phoneInput = document.getElementById('loyalty-phone');
    const submitBtn = document.getElementById('loyalty-submit-btn');
    const btnText = document.getElementById('loyalty-btn-text');
    const btnSpinner = document.getElementById('loyalty-btn-spinner');
    const feedbackEl = document.getElementById('loyalty-form-feedback');
    const modal = document.getElementById('loyalty-success-modal');
    const modalName = document.getElementById('loyalty-modal-name');
    const modalPhone = document.getElementById('loyalty-modal-phone');
    const smsActionBtn = document.getElementById('loyalty-sms-action-btn');
    const closeBtn = document.getElementById('close-loyalty-modal-btn');
    const continueBtn = document.getElementById('loyalty-modal-continue-btn');

    const formModal = document.getElementById('loyalty-form-modal');
    const openFormBtn = document.getElementById('open-loyalty-modal-btn');
    const closeFormBtn = document.getElementById('close-loyalty-form-modal-btn');

    if (!form) return;

    function openLoyaltyFormModal() {
      if (formModal) {
        formModal.classList.remove('hidden');
        formModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        if (nameInput) setTimeout(() => nameInput.focus(), 100);
      }
    }

    function closeLoyaltyFormModal() {
      if (formModal) {
        formModal.classList.add('hidden');
        formModal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    }

    if (openFormBtn) openFormBtn.addEventListener('click', openLoyaltyFormModal);
    if (closeFormBtn) closeFormBtn.addEventListener('click', closeLoyaltyFormModal);
    if (formModal) {
      formModal.addEventListener('click', (e) => {
        if (e.target === formModal) closeLoyaltyFormModal();
      });
    }

    // Also support any element with [data-open-loyalty-modal]
    document.querySelectorAll('[data-open-loyalty-modal]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openLoyaltyFormModal();
      });
    });

    function openSuccessModal(name, phone) {
      if (modalName) modalName.textContent = name;
      if (modalPhone) modalPhone.textContent = phone;

      if (smsActionBtn) {
        const conciergePhone = '+94775124170';
        const smsBody = `Hi Sri Kandan Villas, I just joined the Loyalty & Offers Club (${name}, ${phone}). Please send me your weekend food offers!`;
        smsActionBtn.href = `sms:${conciergePhone}?body=${encodeURIComponent(smsBody)}`;
      }

      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeSuccessModal() {
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeSuccessModal);
    if (continueBtn) continueBtn.addEventListener('click', closeSuccessModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSuccessModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modal && !modal.classList.contains('hidden')) {
          closeSuccessModal();
        } else if (formModal && !formModal.classList.contains('hidden')) {
          closeLoyaltyFormModal();
        }
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = nameInput?.value?.trim() || '';
      let rawPhone = phoneInput?.value?.trim() || '';

      if (!name || !rawPhone) return;

      // Normalize phone number
      let formattedPhone = rawPhone;
      const digitsOnly = rawPhone.replace(/[^0-9]/g, '');
      if (digitsOnly.startsWith('94') && digitsOnly.length >= 11) {
        formattedPhone = `+${digitsOnly}`;
      } else if (digitsOnly.startsWith('0') && digitsOnly.length === 10) {
        formattedPhone = `+94 ${digitsOnly.substring(1)}`;
      } else if (digitsOnly.length === 9) {
        formattedPhone = `+94 ${digitsOnly}`;
      } else {
        formattedPhone = rawPhone.startsWith('+') ? rawPhone : `+94 ${rawPhone}`;
      }

      const signupDate = new Date().toISOString().replace('T', ' ').substring(0, 19);

      // Loading state
      if (submitBtn) submitBtn.disabled = true;
      if (btnSpinner) btnSpinner.classList.remove('hidden');
      if (btnText) btnText.textContent = 'Enrolling in Club...';

      // 1. Save locally to guarantee zero data loss
      try {
        const stored = JSON.parse(localStorage.getItem('sri_kandan_loyalty_members') || '[]');
        stored.push({
          name: name,
          phone: formattedPhone,
          signup_date: signupDate,
          sheet: RESTAURANT_INFO.sheetDbSheetName || 'customers'
        });
        localStorage.setItem('sri_kandan_loyalty_members', JSON.stringify(stored));
      } catch (err) {
        console.warn('LocalStorage save error:', err);
      }

      // 2. Submit to SheetDB (Google Sheets)
      const sheetDbUrl = RESTAURANT_INFO.sheetDbApiUrl || 'https://sheetdb.io/api/v1/vg2tonpiqw1vf';
      let sheetName = RESTAURANT_INFO.sheetDbSheetName || 'customers';

      // Auto-detect matching sheet tab if user created it under a related name
      try {
        const sheetsCheck = await fetch(`${sheetDbUrl}/sheets`, { cache: 'no-store' });
        if (sheetsCheck.ok) {
          const sheetsInfo = await sheetsCheck.json();
          const sheetsList = sheetsInfo.sheets || [];
          const match = sheetsList.find(s => ['customers', 'Customers', 'loyalty', 'Loyalty', 'SriKandanVillas_Customers'].includes(s));
          if (match) sheetName = match;
        }
      } catch (e) {
        // Continue with default sheetName
      }

      const fullEndpoint = `${sheetDbUrl}?sheet=${encodeURIComponent(sheetName)}`;
      const displayDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

      const postData = {
        data: [
          {
            name: name,
            phone: formattedPhone,
            date: displayDate,
            signup_date: signupDate
          }
        ]
      };

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);

        const response = await fetch(fullEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(postData),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (response.ok) {
          console.log(`Successfully saved customer loyalty to Google Sheet tab: ${sheetName}`);
        } else {
          console.warn('SheetDB customer response code:', response.status);
        }
      } catch (networkErr) {
        console.info('SheetDB notice (stored in local backup):', networkErr.message);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (btnSpinner) btnSpinner.classList.add('hidden');
        if (btnText) btnText.textContent = 'Join Offers Club & Unlock Rewards';

        form.reset();
        closeLoyaltyFormModal();
        openSuccessModal(name, formattedPhone);
      }
    });
  }

  // 9. GOOGLE REVIEWS - Fetch from Sheet & Submit to Sheet
  function initCustomerReviews() {
    const starPicker = document.getElementById('star-picker');
    const ratingInput = document.getElementById('selected-rating-value');
    const captionEl = document.getElementById('star-rating-caption');
    const form = document.getElementById('customer-review-form');
    const nameInput = document.getElementById('review-author-name');
    const commentInput = document.getElementById('review-comment-text');
    const submitBtn = document.getElementById('review-submit-btn');
    const btnText = document.getElementById('review-btn-text');
    const btnSpinner = document.getElementById('review-btn-spinner');
    const dynamicContainer = document.getElementById('dynamic-reviews-container');
    const loadingEl = document.getElementById('reviews-loading');

    const modal = document.getElementById('review-success-modal');
    const modalAuthor = document.getElementById('review-modal-author');
    const modalRating = document.getElementById('review-modal-rating');
    const modalComment = document.getElementById('review-modal-comment');
    const closeBtn = document.getElementById('close-review-modal-btn');
    const continueBtn = document.getElementById('review-modal-continue-btn');

    const ratingDescriptions = {
      1: "1 / 5 (Needs Improvement)",
      2: "2 / 5 (Fair)",
      3: "3 / 5 (Good)",
      4: "4 / 5 (Very Good)",
      5: "5 / 5 (Excellent)"
    };

    // SheetDB endpoint for reviews sheet
    const REVIEWS_SHEET_URL = 'https://sheetdb.io/api/v1/vg2tonpiqw1vf?sheet=reviews';

    let currentRating = 5;

    // Helper: get initials from name
    function getInitials(name) {
      const parts = (name || '').trim().split(/\s+/);
      if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
      return (name || 'KV').substring(0, 2).toUpperCase();
    }

    // Helper: escape HTML to prevent XSS
    function escapeHtml(str) {
      return (str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    // Render one review card into the container
    function renderReviewCard(rev, isNew = false) {
      if (!dynamicContainer) return;
      const card = document.createElement('div');
      const ratingNum = parseInt(rev.rating, 10) || 5;
      const starFull = '★'.repeat(Math.min(ratingNum, 5));
      const starEmpty = '☆'.repeat(Math.max(0, 5 - ratingNum));
      const initials = getInitials(rev.name);
      const source = rev.source || 'Website';
      const isGoogle = source === 'Google';

      card.className = `p-6 rounded-2xl bg-[#0E1D18]/90 border ${isNew ? 'border-[#D4AF37]/60 ring-1 ring-[#D4AF37]' : 'border-neutral-800 hover:border-[#D4AF37]/40'} transition-all shadow-xl space-y-3`;
      card.innerHTML = `
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-[#162E25] to-[#25503F] border border-[#D4AF37]/50 flex items-center justify-center font-serif-luxury text-sm font-bold text-[#E6C875]">
              ${initials}
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h4 class="font-bold text-sm text-white">${escapeHtml(rev.name)}</h4>
                <span class="px-2 py-0.5 rounded-full ${isGoogle ? 'bg-blue-900/40 text-blue-300 border-blue-700/40' : 'bg-[#162E25] text-[#E6C875] border-[#3B7032]'} text-[10px] font-mono border">${isGoogle ? 'Google' : 'Website'}</span>
              </div>
              <div class="flex items-center gap-1.5 text-[10px] text-neutral-400">
                <span class="text-[#06C167]">✓</span>
                <span>Verified Diner • ${escapeHtml(rev.date || 'Recent')}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1">
            <div class="text-[#D4AF37] text-sm">${starFull}<span class="text-neutral-600">${starEmpty}</span></div>
            <span class="text-xs font-mono text-neutral-400 font-semibold ml-1">${ratingNum}.0</span>
          </div>
        </div>
        <p class="text-neutral-200 text-sm font-light leading-relaxed italic">
          "${escapeHtml(rev.review)}"
        </p>
      `;

      if (isNew) {
        // New reviews go to top
        if (loadingEl) loadingEl.remove();
        dynamicContainer.prepend(card);
      } else {
        dynamicContainer.appendChild(card);
      }
    }

    // Load all reviews from Google Sheet on page load
    async function loadReviews() {
      try {
        const url = REVIEWS_SHEET_URL + '&_t=' + Date.now();
        const res = await fetch(url, { cache: 'no-store' });
        const data = await res.json();

        // Hide loading spinner
        if (loadingEl) loadingEl.remove();

        if (Array.isArray(data) && data.length > 0) {
          // Show newest first
          const sorted = [...data].reverse();
          sorted.forEach((row) => {
            if (row.name && (row.comment || row.review)) {
              renderReviewCard({
                name: row.name,
                rating: row.rating || 5,
                review: row.comment || row.review || '',
                date: row.date || '',
                source: row.source || 'Website'
              }, false);
            }
          });
        } else {
          // No reviews yet
          if (dynamicContainer) {
            dynamicContainer.innerHTML = '<p class="text-neutral-400 text-sm py-4">No reviews yet. Be the first to review!</p>';
          }
        }
      } catch (err) {
        console.warn('Could not load reviews from Google Sheet:', err);
        if (loadingEl) loadingEl.remove();
        if (dynamicContainer) {
          dynamicContainer.innerHTML = '<p class="text-neutral-400 text-sm py-4">Could not load reviews right now.</p>';
        }
      }
    }

    // Star picker UI
    function updateStarDisplay(val) {
      if (!starPicker) return;
      const stars = starPicker.querySelectorAll('.star-btn');
      stars.forEach((btn) => {
        const btnVal = parseInt(btn.getAttribute('data-value'), 10);
        if (btnVal <= val) {
          btn.classList.add('text-[#D4AF37]');
          btn.classList.remove('text-neutral-600');
        } else {
          btn.classList.remove('text-[#D4AF37]');
          btn.classList.add('text-neutral-600');
        }
      });
      if (captionEl) captionEl.textContent = ratingDescriptions[val] || `${val} / 5`;
    }

    if (starPicker) {
      starPicker.querySelectorAll('.star-btn').forEach((btn) => {
        const val = parseInt(btn.getAttribute('data-value'), 10);
        btn.addEventListener('mouseenter', () => updateStarDisplay(val));
        btn.addEventListener('click', () => {
          currentRating = val;
          if (ratingInput) ratingInput.value = val;
          updateStarDisplay(val);
        });
      });
      starPicker.addEventListener('mouseleave', () => updateStarDisplay(currentRating));
      updateStarDisplay(currentRating);
    }

    // Review Form Modal Overlay controls
    const formModal = document.getElementById('review-form-modal');
    const openFormBtn = document.getElementById('open-review-form-btn');
    const openFormBtnBottom = document.getElementById('open-review-form-btn-bottom');
    const closeFormBtn = document.getElementById('close-review-form-modal-btn');

    function openReviewFormModal() {
      if (formModal) {
        formModal.classList.remove('hidden');
        formModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        if (nameInput) setTimeout(() => nameInput.focus(), 100);
      }
    }

    function closeReviewFormModal() {
      if (formModal) {
        formModal.classList.add('hidden');
        formModal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    }

    if (openFormBtn) openFormBtn.addEventListener('click', openReviewFormModal);
    if (openFormBtnBottom) openFormBtnBottom.addEventListener('click', openReviewFormModal);
    if (closeFormBtn) closeFormBtn.addEventListener('click', closeReviewFormModal);
    if (formModal) {
      formModal.addEventListener('click', (e) => {
        if (e.target === formModal) closeReviewFormModal();
      });
    }

    // Modal helpers (Thank you / Success Modal)
    function openModal(author, rating, comment) {
      closeReviewFormModal();
      if (modalAuthor) modalAuthor.textContent = author;
      if (modalRating) modalRating.textContent = '★'.repeat(rating) + ' ' + `${rating}.0 / 5.0`;
      if (modalComment) modalComment.textContent = `"${comment}"`;
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
      }
    }
    function closeModal() {
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
      }
    }
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (continueBtn) continueBtn.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (formModal && !formModal.classList.contains('hidden')) closeReviewFormModal();
        if (modal && !modal.classList.contains('hidden')) closeModal();
      }
    });

    // Form submit → POST to Google Sheet
    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = nameInput?.value?.trim() || '';
        const comment = commentInput?.value?.trim() || '';
        const rating = parseInt(ratingInput?.value || currentRating, 10) || 5;
        if (!name || !comment) return;

        const now = new Date();
        const submissionDate = now.toISOString().replace('T', ' ').substring(0, 19);
        const displayDate = now.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

        // Show loading state
        if (submitBtn) submitBtn.disabled = true;
        if (btnSpinner) btnSpinner.classList.remove('hidden');
        if (btnText) btnText.textContent = 'Saving Review...';

        // POST to Google Sheet via SheetDB
        try {
          const res = await fetch('https://sheetdb.io/api/v1/vg2tonpiqw1vf?sheet=reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              data: [{
                name: name,
                rating: rating,
                comment: comment,
                date: displayDate,
                submission_date: submissionDate,
                source: 'Website'
              }]
            })
          });
          if (res.ok) {
            console.log('Review saved to Google Sheet successfully.');
          } else {
            console.warn('SheetDB review POST status:', res.status);
          }
        } catch (err) {
          console.warn('Could not save review to Google Sheet:', err.message);
        }

        // Show review in UI immediately (no need to reload)
        renderReviewCard({ name, rating, review: comment, date: displayDate, source: 'Website' }, true);

        // Reset form
        if (submitBtn) submitBtn.disabled = false;
        if (btnSpinner) btnSpinner.classList.add('hidden');
        if (btnText) btnText.textContent = 'Submit Review';
        form.reset();
        currentRating = 5;
        if (ratingInput) ratingInput.value = 5;
        updateStarDisplay(5);

        // Show success popup
        openModal(name, rating, comment);
      });
    }

    // Load existing reviews from Google Sheet
    loadReviews();
  }

  // 10. BOOTSTRAP INITIALIZATION
  function initApp() {
    initNavigation();
    initBananaLeafStory();
    initFoodExplorer();
    initLoyaltyClub();
    initCustomerReviews();
    initReservationModal();
    initI18n();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  // Export for external hooks
  window.loadMenu = loadMenu;
  window.KandanApp = {
    FOOD_STORY_STEPS,
    MENU_ITEMS,
    RESTAURANT_INFO,
    GALLERY_ITEMS,
    setLanguage,
    openReservationModal,
    loadMenu
  };

})();
