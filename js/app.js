/**
 * KANDAN HERITAGE VILLAS & SANCTUARY
 * Standalone Complete Application Script (No CORS / file:/// Compatible)
 * Features: Trilingual i18n, Dynamic Mosaic Gallery, Culinary Explorer, Booking System, Navigation
 */

(function () {
  'use strict';

  // 1. DATA DEFINITIONS
  const RESTAURANT_INFO = {
    name: "Kandan Heritage Villas & Sanctuary",
    tagline: "Where Heritage Meets the Soul of Hospitality",
    address: "Bolgoda Lakefront & Galle Coastal Road, Moratuwa, Sri Lanka",
    phone: "+94 11 265 8900",
    whatsapp: "+94 77 123 4567",
    email: "sanctuary@kandanvillas.com",
    hours: "Dining: 06:30 AM – 11:00 PM | Sanctuary: 24 Hours",
    coordinates: { lat: 6.7725, lng: 79.8912 }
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
    }
  ];

  const MENU_ITEMS = [
    {
      id: "ghee-roast-dosa",
      name: "Golden Ghee Roast Dosai",
      tamilName: "நெய் ரோஸ்ட் தோசை",
      sinhalaName: "ගිතෙල් තෝසේ",
      category: "dosas",
      categoryLabel: { en: "Heritage Dosas", ta: "பாரம்பரிய தோசை", si: "පාරම්පරික තෝසේ" },
      priceFormatted: "LKR 1,250",
      isVeg: true,
      image: "images/ghee_dosa.jpg",
      description: {
        en: "Paper-thin fermented red rice crepe roasted in aromatic country butter ghee. Served with heirloom shallot sambar, fresh coconut chutney, and roasted garlic podi.",
        ta: "நாட்டுப் பசு நெய்யில் மொறுமொறுப்பாக சுடப்பட்ட சிவப்பரிசி தோசை. சின்ன வெங்காய சாம்பார் மற்றும் கெட்டித் தேங்காய் சட்னியுடன்.",
        si: "සුවඳැති ගිතෙල් මිශ්‍ර කර රන්වන් පැහැ වන තුරු පුලුස්සන ලද තෝසේ. සාම්බාර් සහ පොල් චට්නි සමඟ."
      }
    },
    {
      id: "chicken-keema-dosa",
      name: "Slow-Braised Chicken Keema Dosai",
      tamilName: "சிக்கன் கீமா தோசை",
      sinhalaName: "කුකුළු මස් කීමා තෝසේ",
      category: "dosas",
      categoryLabel: { en: "Heritage Dosas", ta: "பாரம்பரிய தோசை", si: "පාරම්පරික තෝසේ" },
      priceFormatted: "LKR 1,850",
      isVeg: false,
      image: "images/chicken_keema_dosa.jpg",
      description: {
        en: "Crisp artisanal crepe generously stuffed with Jaffna roasted curry spiced minced chicken, shallots, and fresh coriander.",
        ta: "யாழ்ப்பாண வறுத்த மசாலாவுடன் சமைத்த சிக்கன் கீமா திணிக்கப்பட்ட சுவையான தோசை.",
        si: "සුවඳැති කුළුබඩු මිශ්‍ර කුකුළු මස් කීමා සහිත රසවත් තෝසේ."
      }
    },
    {
      id: "steamed-idli-platter",
      name: "Jasmine Steamed Idli & Medu Vada Platter",
      tamilName: "மல்லிகைப் பூ இட்லி மற்றும் மெதுவடை",
      sinhalaName: "ඉඩ්ලි සහ වඩේ සංග්‍රහය",
      category: "breakfast",
      categoryLabel: { en: "Royal Breakfast", ta: "காலை உணவு", si: "උදෑසන ආහාර" },
      priceFormatted: "LKR 1,150",
      isVeg: true,
      image: "images/idli_vada.jpg",
      description: {
        en: "Pillow-soft fermented rice cakes steamed to perfection, paired with golden crispy urad dal vada and our signature tri-color chutneys.",
        ta: "பஞ்சு போன்ற மெதுவான மல்லிகைப் பூ இட்லி மற்றும் மொறுமொறுப்பான உளுந்து வடை, மூவகை சட்னியுடன்.",
        si: "මෘදු වාෂ්පයෙන් තැම්බූ ඉඩ්ලි සහ රන්වන් පැහැති උළුඳු වඩේ, චට්නි වර්ග 3ක් සමඟ."
      }
    },
    {
      id: "red-rice-puttu",
      name: "Heritage Red Rice Puttu & Kadala Curry",
      tamilName: "சிவப்பரிசி புட்டு மற்றும் கடலைக் கறி",
      sinhalaName: "රතු කැකුළු පිට්ටු සහ කඩල කරිය",
      category: "breakfast",
      categoryLabel: { en: "Royal Breakfast", ta: "காலை உணவு", si: "උදෑසන ආහාර" },
      priceFormatted: "LKR 1,400",
      isVeg: true,
      image: "images/story_puttu.jpg",
      description: {
        en: "Layered bamboo-steamed heirloom red rice cylinders with freshly grated coconut, accompanied by rich Kerala spiced black chickpea gravy.",
        ta: "பாரம்பரிய மூங்கில் குழலில் அவித்த சிவப்பரிசி புட்டு, காரசாரமான நாட்டுக் கொண்டைக்கடலைக் கறியுடன்.",
        si: "උණ බම්බුවේ තැම්බූ රතු කැකුළු පිට්ටු සහ රසවත් කළු කඩල කරිය."
      }
    },
    {
      id: "string-hopper-feast",
      name: "Ceylon String Hoppers & Kiri Hodi",
      tamilName: "இடியாப்பம் மற்றும் சொதி",
      sinhalaName: "ඉඳිආප්ප සහ කිරි හොදි",
      category: "breakfast",
      categoryLabel: { en: "Royal Breakfast", ta: "காலை உணவு", si: "උදෑසන ආහාර" },
      priceFormatted: "LKR 1,350",
      isVeg: true,
      image: "images/story_string_hoppers.jpg",
      description: {
        en: "Hand-pressed delicate rice noodle nests accompanied by rich coconut milk kiri hodi, tempered shallot sambol, and spicy pol sambol.",
        ta: "மென்மையான கைவினை இடியாப்பம், தேங்காய்ப்பால் சொதி மற்றும் காரசாரமான சம்பலுடன்.",
        si: "නැවුම් ඉඳිආප්ප, පොල්කිරි හොදි සහ පොල් සම්බෝල සමඟ."
      }
    },
    {
      id: "royal-thali-feast",
      name: "The Royal 12-Curry Grand Feast",
      tamilName: "ராஜபோக 12 கறி பெருவிருந்து",
      sinhalaName: "රාජකීය 12 ව්‍යංජන භෝජනය",
      category: "feasts",
      categoryLabel: { en: "Coastal Feasts", ta: "பெருவிருந்து", si: "රාජකීය භෝජන" },
      priceFormatted: "LKR 3,450",
      isVeg: false,
      image: "images/story_feast.jpg",
      description: {
        en: "An opulent multi-course ancestral banquet served with heirloom Samba rice, Jaffna crab curry, slow-cooked mutton, and 9 artisanal vegetarian accompaniments.",
        ta: "சம்பா அரிசி சோறு, யாழ்ப்பாண நண்டுக் கறி, ஆட்டிறைச்சிக் குழம்பு மற்றும் 9 வகை பாரம்பரிய காய்கறி கூட்டுகளுடன் கூடிய பெருவிருந்து.",
        si: "සුවඳැති සම්බා බත්, යාපනය කකුළු කරිය සහ එළවළු ව්‍යංජන 9ක් ඇතුළත් රාජකීය භෝජන සංග්‍රහය."
      }
    },
    {
      id: "jaffna-crab-koththu",
      name: "Artisanal Jaffna Lagoon Crab Koththu",
      tamilName: "யாழ்ப்பாண நண்டு கொத்து ரொட்டி",
      sinhalaName: "යාපනය කකුළු කොත්තු",
      category: "feasts",
      categoryLabel: { en: "Coastal Feasts", ta: "பெருவிருந்து", si: "රාජකීය භෝජන" },
      priceFormatted: "LKR 2,850",
      isVeg: false,
      image: "images/gallery_koththu.jpg",
      description: {
        en: "Handmade godamba roti shredded on heavy cast iron with fresh Bolgoda lagoon crab meat, farm eggs, curry leaves, and rich roasted gravy.",
        ta: "பொரித்த நண்டு இறைச்சி, முட்டை மற்றும் வாசனை மசாலாக்கள் சேர்த்து சூடான தவா மீது கொத்தப்பட்ட ருசியான கொத்து.",
        si: "නැවුම් කකුළු මස් සහ කුළුබඩු මිශ්‍ර කර සාදන ලද සුවිශේෂී කොත්තු."
      }
    },
    {
      id: "royal-payasam",
      name: "Elachi & Cashew Paal Payasam",
      tamilName: "ஏலக்காய் முந்திரி பால் பாயாசம்",
      sinhalaName: "කජු සහ එනසාල් පාල් පායාසම්",
      category: "beverages",
      categoryLabel: { en: "Sweets & Beverages", ta: "பானங்கள் & இனிப்புகள்", si: "පැණිරස සහ බීම" },
      priceFormatted: "LKR 850",
      isVeg: true,
      image: "images/story_payasam.jpg",
      description: {
        en: "Slow-reduced country milk infused with fragrant cardamom pods, roasted cashews, golden raisins, and pure palm sugar.",
        ta: "பசுவின் தூய பால், ஏலக்காய், வறுத்த முந்திரி மற்றும் பனங்கற்கண்டு சேர்த்து காய்ச்சிய தெய்வீக இனிப்பு.",
        si: "එනසාල් සහ බැදපු කජු මිශ්‍ර කර උකු වන තුරු පිසින ලද රසවත් පායාසම්."
      }
    },
    {
      id: "filter-coffee",
      name: "Misty Hills Kumbuk Filter Coffee",
      tamilName: "பாரம்பரிய பில்டர் காபி",
      sinhalaName: "පාරම්පරික ෆිල්ටර් කෝපි",
      category: "beverages",
      categoryLabel: { en: "Sweets & Beverages", ta: "பானங்கள் & இனிப்புகள்", si: "පැණිරස සහ බීම" },
      priceFormatted: "LKR 650",
      isVeg: true,
      image: "images/filter_coffee.jpg",
      description: {
        en: "Dark roasted Ceylon arabica and peaberry beans brewed in traditional brass filters, served frothy in authentic brass dabarah sets.",
        ta: "பித்தளை டபரா செட்டில் நுரை பொங்க பரிமாறப்படும் சுடச்சுட வாசனையான பில்டர் காபி.",
        si: "පිත්තල කෝප්පයක පෙන උතුරන්නට පිළිගන්වන උසස් තත්ත්වයේ ෆිල්ටර් කෝපි."
      }
    }
  ];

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
      title: { en: "Traditional Jaffna Seafood Kottu", ta: "யாழ்ப்பாண கடல் உணவு கொத்து", si: "යාපනය මුහුදු ආහාර කොත්තු" },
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
      navSanctuary: "Sanctuary",
      navFoodStory: "Banana Leaf Story",
      navMenu: "Culinary Menu",
      navExperiences: "Experiences",
      navGallery: "Gallery",
      navHeritage: "Cultural Lineage",
      navContact: "Contact",
      btnReserve: "Reserve a Table / Stay",
      btnExploreGastronomy: "Discover Banana Leaf Gastronomy",
      btnExploreMenu: "Explore Full Menu",
      btnCollapseMenu: "Show Curated Selection",
      btnExploreGallery: "View Full Photography",
      btnCollapseGallery: "Show Featured Moments",
      heroEyebrow: "A SACRED SANCTUARY IN MORATUWA, SRI LANKA",
      heroTitle: "Where Heritage Meets the Soul of Hospitality",
      heroSubtitle: "Immerse in the timeless culinary rituals of Tamil royalty, serene coastal courtyards, and warm Ceylon hospitality.",
      heroScroll: "SCROLL TO DISCOVER",
      introBadge: "THE SANCTUARY",
      introTitle: "An Oasis of Stillness, Living Tradition, and Gastronomy",
      introText1: "Nestled along the tranquil waters of Bolgoda and the historic Galle coastal road, Kandan Villas is more than a luxury hotel — it is a sanctuary dedicated to preserving the sacred art of hospitality.",
      introText2: "From fragrant morning delicacies prepared with stone-ground heirloom spices to courtyard pavilions cooled by tropical breezes, every detail is an homage to our ancestral heritage.",
      statVillas: "Private Pavilions",
      statSpices: "Organic Ceylon Spices",
      statRitual: "Banana Leaf Ritual",
      statRating: "Gastronomic Rating",
      storyBadge: "THE SACRED RITUAL",
      storyTitle: "The Banana Leaf Gastronomy Journey",
      storySubtitle: "Scroll through each stage to witness how ancient royal Tamil & Ceylon delicacies are unveiled upon the living banana leaf.",
      btnReserveBananaLeaf: "Reserve Banana Leaf Table",
      menuBadge: "CURATED GASTRONOMY",
      menuTitle: "Signature Culinary Offerings",
      menuSubtitle: "Handcrafted daily using organic heirloom grains, cold-pressed oils, and stone-ground Ceylon spices.",
      filterAll: "All Offerings",
      filterDosas: "Heritage Dosas",
      filterBreakfast: "Royal Breakfast",
      filterFeasts: "Coastal Feasts",
      filterBeverages: "Sweets & Beverages",
      expBadge: "CURATED RETREAT",
      expTitle: "Sanctuary Experiences & Residences",
      expSubtitle: "Immerse in a sanctuary where architecture, nature, and traditional wellness unite."
    },
    ta: {
      navHome: "முகப்பு",
      navSanctuary: "தங்குமிடம்",
      navFoodStory: "வாழை இலை விருந்து",
      navMenu: "உணவுப் பட்டியல்",
      navExperiences: "அனுபவங்கள்",
      navGallery: "புகைப்படங்கள்",
      navHeritage: "பாரம்பரியம்",
      navContact: "தொடர்புக்கு",
      btnReserve: "முன்பதிவு செய்க",
      btnExploreGastronomy: "வாழை இலை சுவை மரபு",
      btnExploreMenu: "முழு மெனுவை காண்க",
      btnCollapseMenu: "தேர்ந்தெடுத்த உணவுகள்",
      btnExploreGallery: "முழு புகைப்படங்களை காண்க",
      btnCollapseGallery: "சிறப்பு புகைப்படங்கள்",
      heroEyebrow: "மொறட்டுவ, இலங்கையில் அமைந்த பாரம்பரிய சொகுசு இல்லம்",
      heroTitle: "பாரம்பரியமும் விருந்தோம்பலும் இணையும் புனித பூமி",
      heroSubtitle: "ராஜபோக சுவை மரபுகள், கடற்கரை தென்றல் தவழும் முற்றங்கள் மற்றும் தூய இலங்கை விருந்தோம்பலை அனுபவியுங்கள்.",
      heroScroll: "கீழே உருட்டி அறியவும்",
      introBadge: "புனித தங்குமிடம்",
      introTitle: "அமைதியும் பாரம்பரியமும் நிறைந்த சொர்க்கம்",
      introText1: "போல்கொட ஏரிக்கரை மற்றும் வரலாற்று சிறப்புமிக்க காலி வீதியில் அமைந்துள்ள கந்தன் வில்லாஸ், ஒரு உன்னதமான விருந்தோம்பல் தங்குமிடமாகும்.",
      introText2: "அம்மியில் அரைத்த வாசனை மசாலாக்கள் முதல் தென்றல் தவழும் மண்டபங்கள் வரை, அனைத்தும் எங்கள் பாரம்பரியத்தின் சான்றாகும்.",
      statVillas: "தனித்துவ மாளிகைகள்",
      statSpices: "இயற்கை மசாலாக்கள்",
      statRitual: "வாழை இலை மரபு",
      statRating: "சுவை மதிப்பீடு",
      storyBadge: "புனித சுவை மரபு",
      storyTitle: "வாழை இலை உணவுப் பயணம்",
      storySubtitle: "பாரம்பரிய வாழை இலையில் ஒவ்வொன்றாக பரிமாறப்படும் உணவுகளை கீழே உருட்டி கண்டு ரசியுங்கள்.",
      btnReserveBananaLeaf: "வாழை இலை மேஜை முன்பதிவு",
      menuBadge: "உன்னத உணவுகள்",
      menuTitle: "எங்கள் சிறப்பு உணவு வகைகள்",
      menuSubtitle: "பாரம்பரிய தானியங்கள், செக்கு எண்ணெய் மற்றும் தூய இலங்கை மசாலாக்களால் தினமும் தயாரிக்கப்படுகிறது.",
      filterAll: "அனைத்தும்",
      filterDosas: "தோசை வகைகள்",
      filterBreakfast: "காலை உணவுகள்",
      filterFeasts: "பெருவிருந்து",
      filterBeverages: "பானங்கள் & இனிப்புகள்",
      expBadge: "சொகுசு அனுபவங்கள்",
      expTitle: "தங்குமிட அனுபவங்கள் மற்றும் இல்லங்கள்",
      expSubtitle: "கட்டிடக்கலை, இயற்கை மற்றும் பாரம்பரிய ஆயுர்வேத சுகம் இணையும் உன்னத இடம்."
    },
    si: {
      navHome: "ප්‍රධාන පිටුව",
      navSanctuary: "නවාතැන්පොළ",
      navFoodStory: "කෙසෙල් කොළ භෝජන සංග්‍රහය",
      navMenu: "ආහාර මෙනුව",
      navExperiences: "අත්දැකීම්",
      navGallery: "ඡායාරූප",
      navHeritage: "උරුමය",
      navContact: "සම්බන්ධ වන්න",
      btnReserve: "වෙන්කරවා ගන්න",
      btnExploreGastronomy: "කෙසෙල් කොළ භෝජන අත්දැකීම",
      btnExploreMenu: "සම්පූර්ණ මෙනුව බලන්න",
      btnCollapseMenu: "සුවිශේෂී ආහාර පමණක්",
      btnExploreGallery: "සම්පූර්ණ ඡායාරූප එකතුව",
      btnCollapseGallery: "විශේෂිත ඡායාරූප",
      heroEyebrow: "මොරටුව, ශ්‍රී ලංකාවේ පිහිටි පාරම්පරික නිවාඩු නිකේතනය",
      heroTitle: "පාරම්පරික උරුමය සහ ආගන්තුක සත්කාරය",
      heroSubtitle: "රාජකීය රසයන් සහ බෝල්ගොඩ වැව අසබඩ සුන්දර පරිසරය විඳගන්න.",
      heroScroll: "තවදුරටත් දැනගන්න",
      introBadge: "සුවපහසු නවාතැන",
      introTitle: "නිස්කලංක සහ පාරම්පරික සුවපහසුව",
      introText1: "බෝල්ගොඩ වැව සහ ඓතිහාසික ගාලු පාර ආසන්නයේ පිහිටි කන්දන් විලාස් යනු උසස් ආගන්තුක සත්කාරයේ තෝතැන්නකි.",
      introText2: "නැවුම් කුළුබඩු යොදා සකසන ලද ආහාර සහ සිසිල් සුළං රැලි අතර විවේකය සතුටින් ගතකරන්න.",
      statVillas: "පෞද්ගලික විලාස්",
      statSpices: "ස්වභාවික කුළුබඩු",
      statRitual: "කෙසෙල් කොළ චාරිත්‍රය",
      statRating: "පාරිභෝගික ඇගයීම",
      storyBadge: "පාරම්පරික සත්කාරය",
      storyTitle: "කෙසෙල් කොළ ආහාර චාරිකාව",
      storySubtitle: "කෙසෙල් කොළය මත පාරම්පරික ආහාර පිළිගන්වන ආකාරය පහළට scroll කර නරඹන්න.",
      btnReserveBananaLeaf: "කෙසෙල් කොළ මේසයක් වෙන්කරවා ගන්න",
      menuBadge: "විශේෂිත ආහාර",
      menuTitle: "සුවිශේෂී ආහාර වර්ග",
      menuSubtitle: "පාරම්පරික ධාන්‍ය සහ දේශීය කුළුබඩු යොදා දිනපතා නැවුම්ව පිළියෙල කෙරේ.",
      filterAll: "සියල්ල",
      filterDosas: "තෝසේ වර්ග",
      filterBreakfast: "උදෑසන ආහාර",
      filterFeasts: "රාජකීය භෝජන",
      filterBeverages: "පැණිරස සහ බීම",
      expBadge: "අත්දැකීම්",
      expTitle: "සුවිශේෂී නවාතැන් අත්දැකීම්",
      expSubtitle: "ගෘහ නිර්මාණ ශිල්පය, සොබාදහම සහ ආයුර්වේද සුවතාව මුසුවූ අසිරිමත් ස්ථානයක්."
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

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.className = 'lang-btn px-2.5 py-0.5 rounded transition-colors text-[#DFC07D] font-bold border-b border-[#D4AF37] bg-[#162E25]';
      } else {
        btn.className = 'lang-btn px-2.5 py-0.5 rounded transition-colors text-neutral-400 hover:text-white';
      }
    });
  }

  // 3. BANANA LEAF STORYTELLING ENGINE
  function initBananaLeafStory() {
    const stageImgA = document.getElementById('story-stage-img-a');
    const stageImgB = document.getElementById('story-stage-img-b');
    const prevBtn = document.getElementById('story-prev-btn');
    const nextBtn = document.getElementById('story-next-btn');

    if (!stageImgA && !stageImgB) return;

    // Banana leaf is always the base background — show it on layer A
    if (stageImgA) {
      stageImgA.src = 'images/story_leaf_base.jpg';
      stageImgA.style.opacity = '1';
    }
    // Layer B starts with first food item (Idli) ready to fade in
    if (stageImgB) {
      stageImgB.src = FOOD_STORY_STEPS[0].image;
      stageImgB.style.opacity = '0';
    }

    renderFoodStoryPills();
    renderFoodStoryCards();
    updateFoodStoryState(0);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const prev = (activeStoryStep - 1 + FOOD_STORY_STEPS.length) % FOOD_STORY_STEPS.length;
        updateFoodStoryState(prev);
        const card = document.getElementById(`story-card-${prev}`);
        if (card) {
          isNavigating = true;
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => { isNavigating = false; }, 600);
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const next = (activeStoryStep + 1) % FOOD_STORY_STEPS.length;
        updateFoodStoryState(next);
        const card = document.getElementById(`story-card-${next}`);
        if (card) {
          isNavigating = true;
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => { isNavigating = false; }, 600);
        }
      });
    }
  }

  function renderFoodStoryPills() {
    const container = document.getElementById('story-step-pills');
    if (!container) return;

    container.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const shortNames = ['01. Idli', '02. Dosai', '03. Puttu', '04. Idiyappam', '05. Royal Feast'];
      const shortName = shortNames[idx] || `0${idx + 1}. ${step.id}`;
      const isActive = idx === activeStoryStep;

      return `
        <button 
          type="button" 
          data-step-index="${idx}"
          class="story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${isActive ? 'bg-[#D4AF37] text-[#0A1612] shadow-lg scale-105 font-bold' : 'bg-[#10211B] text-neutral-300 hover:text-white border border-neutral-800'}">
          ${shortName}
        </button>
      `;
    }).join('');

    container.querySelectorAll('.story-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetIdx = parseInt(btn.getAttribute('data-step-index'), 10);
        updateFoodStoryState(targetIdx);
        const card = document.getElementById(`story-card-${targetIdx}`);
        if (card) {
          isNavigating = true;
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => { isNavigating = false; }, 600);
        }
      });
    });
  }

  function renderFoodStoryCards() {
    const cardsContainer = document.getElementById('story-cards-container');
    if (!cardsContainer) return;
    const lang = getLanguage();
    const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;

    cardsContainer.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);
      const subtitle = step.subtitle[lang] || step.subtitle.en;
      const desc = step.descriptions[lang] || step.descriptions.en;
      const ritual = step.ritual[lang] || step.ritual.en;
      const isActive = idx === activeStoryStep;

      return `
        <div 
          id="story-card-${idx}" 
          data-step-index="${idx}" 
          class="story-step-card p-6 md:p-9 rounded-3xl border transition-all duration-500 space-y-6 ${isActive ? 'bg-[#10211B] border-[#D4AF37]/60 shadow-2xl scale-[1.01] opacity-100' : 'bg-[#0E1D18]/80 border-neutral-800/80 hover:border-neutral-700 opacity-70 hover:opacity-100'}">
          
          <div class="flex items-center justify-between pb-4 border-b border-neutral-800/80">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full ${isActive ? 'bg-[#D4AF37] animate-ping' : 'bg-emerald-500'}"></span>
              <span class="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                STAGE ${step.number} OF 05
              </span>
            </div>
            <span class="text-[11px] font-medium tracking-wide text-neutral-400 bg-black/40 px-3 py-1 rounded-full border border-neutral-800">
              ${idx === 0 ? 'Foundation' : idx === FOOD_STORY_STEPS.length - 1 ? 'Royal Grand Feast' : 'Fresh Delicacy'}
            </span>
          </div>

          <div class="space-y-2">
            <span class="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]/90 block">
              ${subtitle}
            </span>
            <h3 class="font-serif-luxury text-2xl sm:text-3xl md:text-4xl text-white font-normal leading-snug">
              ${title}
            </h3>
          </div>

          <p class="text-[#FAF7F0]/90 text-sm md:text-base leading-relaxed font-light">
            ${desc}
          </p>

          <div class="flex flex-wrap gap-2 pt-1">
            ${(step.tags || []).map(tag => `
              <span class="px-3 py-1 rounded-full bg-[#162E25] border border-[#3B7032]/40 text-[#E6C875] text-[11px] font-medium tracking-wide">
                ${tag}
              </span>
            `).join('')}
          </div>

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

          <div class="pt-2 flex items-center gap-4">
            <button 
              type="button" 
              data-booking-type="dining" 
              class="open-reservation-btn flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C875] text-[#0A1612] font-bold text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all text-center">
              ${t.btnReserveBananaLeaf || 'Reserve Banana Leaf Table'}
            </button>
          </div>

        </div>
      `;
    }).join('');

    cardsContainer.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openReservationModal('dining');
      });
    });

    setupStoryScrollObserver();
  }

  function updateFoodStoryState(index) {
    if (index < 0 || index >= FOOD_STORY_STEPS.length) return;
    activeStoryStep = index;
    const step = FOOD_STORY_STEPS[index];
    const lang = getLanguage();
    const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);

    const stageImgA = document.getElementById('story-stage-img-a');
    const stageImgB = document.getElementById('story-stage-img-b');
    const stageDishName = document.getElementById('stage-dish-name');
    const counterElem = document.getElementById('story-counter');
    const progressBar = document.getElementById('story-progress-bar');
    const pillsContainer = document.getElementById('story-step-pills');
    const cardsContainer = document.getElementById('story-cards-container');

    // Cross-fade: banana leaf (story_leaf_base.jpg) stays as the persistent base on layer A.
    // Layer B fades in/out with the food item image over the leaf.
    if (stageImgA && stageImgB) {
      stageImgA.src = 'images/story_leaf_base.jpg';
      stageImgA.alt = 'Sacred Banana Leaf';
      stageImgA.style.opacity = '1';
      stageImgB.src = step.image;
      stageImgB.alt = step.name;
      // Brief fade: go to 0 then back to 1 after src change
      stageImgB.style.opacity = '0';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          stageImgB.style.opacity = '1';
        });
      });
      currentStoryLayer = 'B';
    }

    if (stageDishName) stageDishName.textContent = title;
    if (counterElem) counterElem.textContent = `${step.number} / 05`;
    if (progressBar) progressBar.style.width = `${((index + 1) / FOOD_STORY_STEPS.length) * 100}%`;

    // Active Card Highlight
    if (cardsContainer) {
      cardsContainer.querySelectorAll('.story-step-card').forEach((card, idx) => {
        if (idx === index) {
          card.classList.add('bg-[#10211B]', 'border-[#D4AF37]/60', 'shadow-2xl', 'scale-[1.01]', 'opacity-100');
          card.classList.remove('bg-[#0E1D18]/80', 'border-neutral-800/80', 'opacity-70');
        } else {
          card.classList.remove('bg-[#10211B]', 'border-[#D4AF37]/60', 'shadow-2xl', 'scale-[1.01]', 'opacity-100');
          card.classList.add('bg-[#0E1D18]/80', 'border-neutral-800/80', 'opacity-70');
        }
      });
    }

    // Active Pill Highlight & horizontal scroll inside container only (NO window scroll hijacking!)
    if (pillsContainer) {
      pillsContainer.querySelectorAll('.story-pill').forEach((pill, idx) => {
        if (idx === index) {
          pill.className = 'story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#D4AF37] text-[#0A1612] shadow-lg scale-105 font-bold';
          const pillOffset = pill.offsetLeft;
          const pillWidth = pill.offsetWidth;
          const containerWidth = pillsContainer.offsetWidth;
          pillsContainer.scrollTo({
            left: pillOffset - (containerWidth / 2) + (pillWidth / 2),
            behavior: 'smooth'
          });
        } else {
          pill.className = 'story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#10211B] text-neutral-300 hover:text-white border border-neutral-800';
        }
      });
    }
  }

  let storyObserver = null;
  let storyScrollListenerAdded = false;

  function setupStoryScrollObserver() {
    if (storyObserver) {
      storyObserver.disconnect();
    }
    const cards = document.querySelectorAll('.story-step-card');
    if (cards.length > 0 && 'IntersectionObserver' in window) {
      storyObserver = new IntersectionObserver(
        (entries) => {
          if (isNavigating) return;
          let bestEntry = null;
          let bestRatio = 0;
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
              bestRatio = entry.intersectionRatio;
              bestEntry = entry;
            }
          });
          if (bestEntry) {
            const stepIdx = parseInt(bestEntry.target.getAttribute('data-step-index'), 10);
            if (!isNaN(stepIdx) && stepIdx !== activeStoryStep) {
              updateFoodStoryState(stepIdx);
            }
          }
        },
        {
          root: null,
          rootMargin: '-15% 0px -15% 0px',
          threshold: [0.1, 0.3, 0.5, 0.7]
        }
      );
      cards.forEach((c) => storyObserver.observe(c));
    }

    // Add scroll fallback only once to prevent duplicate listeners
    if (!storyScrollListenerAdded) {
      storyScrollListenerAdded = true;
      let scrollTimeout = null;
      window.addEventListener('scroll', () => {
        if (isNavigating) return;
        if (scrollTimeout) return;
        scrollTimeout = setTimeout(() => {
          scrollTimeout = null;
          if (isNavigating) return;
          const stage = document.querySelector('.leaf-stage-container');
          if (!stage) return;
          const stageRect = stage.getBoundingClientRect();
          if (stageRect.bottom < 0 || stageRect.top > window.innerHeight) return;

          const allCards = document.querySelectorAll('.story-step-card');
          const viewportCenter = window.innerHeight * 0.45;
          let closestIdx = activeStoryStep;
          let minDiff = Infinity;

          allCards.forEach((c) => {
            const r = c.getBoundingClientRect();
            const cardCenter = r.top + r.height / 2;
            const diff = Math.abs(cardCenter - viewportCenter);
            if (diff < minDiff && r.bottom > 80 && r.top < window.innerHeight - 80) {
              minDiff = diff;
              closestIdx = parseInt(c.getAttribute('data-step-index'), 10);
            }
          });

          if (!isNaN(closestIdx) && closestIdx !== activeStoryStep && minDiff < 500) {
            updateFoodStoryState(closestIdx);
          }
        }, 40);
      }, { passive: true });
    }
  }

  // 4. FOOD MENU EXPLORER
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

    renderFoodMenu();
  }

  function renderFoodMenu() {
    const container = document.getElementById('food-menu-grid');
    const toggleMenuBtn = document.getElementById('menu-expand-btn');
    if (!container) return;

    const lang = getLanguage();
    let filtered = MENU_ITEMS;
    if (activeCategory !== 'all') {
      filtered = MENU_ITEMS.filter((item) => item.category === activeCategory);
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

            <div class="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
              <a 
                href="menu.html?item=${item.id}" 
                class="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF37] font-semibold hover:text-white transition-colors">
                <span>View Details</span>
                <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
              <button 
                type="button" 
                data-booking-type="dining" 
                class="open-reservation-btn p-2 rounded-full bg-neutral-800 hover:bg-[#D4AF37] text-neutral-300 hover:text-[#07120E] transition-all"
                title="Reserve Table">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openReservationModal('dining');
      });
    });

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
              <button 
                type="button" 
                data-booking-type="stay" 
                class="open-reservation-btn inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#D4AF37] text-[#DFC07D] hover:bg-[#D4AF37] hover:text-[#07120E] font-medium text-xs uppercase tracking-widest transition-all">
                <span>Inquire & Reserve</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openReservationModal('stay');
      });
    });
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

  // 6. RESERVATION MODAL & WHATSAPP
  let currentBookingType = 'dining';
  function initReservationModal() {
    const modal = document.getElementById('reservation-modal');
    const closeBtn = document.getElementById('close-reservation-btn');
    const form = document.getElementById('reservation-form');
    const typeButtons = document.querySelectorAll('.booking-type-btn');

    document.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const type = btn.getAttribute('data-booking-type') || 'dining';
        openReservationModal(type);
      });
    });

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', closeReservationModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeReservationModal();
      });
    }

    typeButtons.forEach((b) => {
      b.addEventListener('click', () => {
        typeButtons.forEach((x) => x.classList.remove('active', 'bg-[#D4AF37]', 'text-[#0A1612]', 'font-bold'));
        b.classList.add('active', 'bg-[#D4AF37]', 'text-[#0A1612]', 'font-bold');
        currentBookingType = b.getAttribute('data-type') || 'dining';
      });
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name')?.value || '';
        const phone = document.getElementById('book-phone')?.value || '';
        const date = document.getElementById('book-date')?.value || '';
        const guests = document.getElementById('book-guests')?.value || '2';
        const notes = document.getElementById('book-notes')?.value || '';

        const whatsappText = `*KANDAN VILLAS RESERVATION REQUEST*%0A` +
          `*Type:* ${currentBookingType === 'dining' ? 'Dining Reservation' : 'Sanctuary Stay'}%0A` +
          `*Name:* ${encodeURIComponent(name)}%0A` +
          `*Phone:* ${encodeURIComponent(phone)}%0A` +
          `*Date:* ${encodeURIComponent(date)}%0A` +
          `*Guests:* ${encodeURIComponent(guests)}%0A` +
          `*Notes:* ${encodeURIComponent(notes)}`;

        const cleanPhone = RESTAURANT_INFO.whatsapp.replace(/[^0-9]/g, '');
        const whatsappUrl = `https://wa.me/${cleanPhone}?text=${whatsappText}`;

        window.open(whatsappUrl, '_blank');
        closeReservationModal();
      });
    }
  }

  function openReservationModal(type) {
    currentBookingType = type || 'dining';
    const modal = document.getElementById('reservation-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';

      const typeBtns = modal.querySelectorAll('.booking-type-btn');
      typeBtns.forEach((b) => {
        if (b.getAttribute('data-type') === currentBookingType) {
          b.classList.add('active', 'bg-[#D4AF37]', 'text-[#0A1612]', 'font-bold');
        } else {
          b.classList.remove('active', 'bg-[#D4AF37]', 'text-[#0A1612]', 'font-bold');
        }
      });
    }
  }

  function closeReservationModal() {
    const modal = document.getElementById('reservation-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    }
  }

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

    const sectionIds = ['sanctuary', 'food-story', 'culinary-menu', 'gallery', 'experiences', 'heritage', 'contact'];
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

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const lang = btn.getAttribute('data-lang');
        if (lang) setLanguage(lang);
      });
    });
  }

  // 9. BOOTSTRAP INITIALIZATION
  function initApp() {
    initNavigation();
    initBananaLeafStory();
    initFoodExplorer();
    initExperiences();
    initGallery();
    initReservationModal();
    initI18n();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

  // Export for external hooks
  window.KandanApp = {
    FOOD_STORY_STEPS,
    MENU_ITEMS,
    RESTAURANT_INFO,
    GALLERY_ITEMS,
    setLanguage,
    openReservationModal
  };

})();
