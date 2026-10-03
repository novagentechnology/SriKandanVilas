/**
 * KANDAN HERITAGE VILLAS & SANCTUARY - MASTER APPLICATION SCRIPT
 * Standalone, zero-dependency engine with full offline & file:// protocol support
 */

(function () {
  'use strict';

  // Master Data Definitions
  const RESTAURANT_INFO = {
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

  const FOOD_STORY_STEPS = [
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

  const MENU_ITEMS = [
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
      image: "images/story_dosa.jpg",
      ingredients: ["Stone-ground Rice", "Urad Dal", "Grass-fed Cow Ghee", "Curry Leaves", "Shallots", "Fenugreek"]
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
      image: "images/story_idli.jpg",
      ingredients: ["Parboiled Rice", "De-husked Black Gram", "Pure Himalayan Rock Salt", "Filter Well Water"]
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
      image: "images/chicken_keema_dosa.jpg",
      ingredients: ["Farm Fresh Chicken Mince", "Ceylon Cinnamon", "Star Anise", "Mint", "Shallots", "Crushed Ginger"]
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
      image: "images/story_puttu.jpg",
      ingredients: ["Red Samba Rice", "Grated Young Coconut", "Cardamom", "Sea Salt"]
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
      image: "images/gallery_koththu.jpg",
      ingredients: ["Handcrafted Godamba Roti", "Free-range Chicken", "Farm Eggs", "Crisp Leeks", "Ceylon Curry Gravy"]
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
      image: "images/filter_coffee.jpg",
      ingredients: ["Plantation Arabica Beans", "Organic Chicory", "Fresh Cow Milk", "Palm Sugar"]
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
      image: "images/story_feast.jpg",
      ingredients: ["Organic Samba Rice", "Jaffna Roasted Masala", "Brinjal Moju", "Dhal & Ghee", "Crispy Appalam"]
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
      image: "images/story_payasam.jpg",
      ingredients: ["Farm Cow Milk", "Sago Pearls", "Kitul Palm Jaggery", "Cardamom", "Cashews & Raisins"]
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

  const GALLERY_ITEMS = [
    {
      id: "gal-1",
      title: { en: "Morning Dew on Fresh Banana Leaf", ta: "வாழை இலையில் விடியற்காலை பனித்துளிகள்", si: "කෙසෙල් කොළයේ උදෑසන පිනි බිඳු" },
      category: "Gastronomy",
      image: "images/story_leaf_base.jpg"
    },
    {
      id: "gal-2",
      title: { en: "Golden Ghee Roast on Banana Leaf", ta: "வாழை இலையில் பொன்னிற நெய் தோசை", si: "රන්වන් පැහැති ගිතෙල් තෝසේ" },
      category: "Gastronomy",
      image: "images/story_dosa.jpg"
    },
    {
      id: "gal-3",
      title: { en: "Handcrafted Teak Courtyard Suite", ta: "தேக்கு மர பாரம்பரிய சொகுசு அறை", si: "තේක්ක ලීයෙන් නිමවූ සුවපහසු කාමරය" },
      category: "Sanctuary",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
    },
    {
      id: "gal-4",
      title: { en: "Jasmine Steamed Idli & Sambar Ritual", ta: "மல்லிகைப் பூ இட்லி மற்றும் சாம்பார்", si: "මෘදු ඉඩ්ලි සහ සාම්බාර් සංග්‍රහය" },
      category: "Gastronomy",
      image: "images/story_idli.jpg"
    },
    {
      id: "gal-5",
      title: { en: "The Royal 12-Curry Banana Leaf Feast", ta: "ராஜபோக 12 கறி இலை விருந்து", si: "රාජකීය 12 ව්‍යංජන කෙසෙල් කොළ භෝජනය" },
      category: "Gastronomy",
      image: "images/story_feast.jpg"
    },
    {
      id: "gal-6",
      title: { en: "Lakefront Plunge Pool at Golden Hour", ta: "ஏரிக்கரை அந்திநேர நீச்சல் குளம்", si: "වැව අසබඩ සුන්දර සන්ධ්‍යා දසුන" },
      category: "Sanctuary",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
    }
  ];

  const UI_TRANSLATIONS = {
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
      filterFeasts: "Coastal Feasts",
      filterBeverages: "Sweets & Beverages",
      expBadge: "CURATED RETREAT",
      expTitle: "Sanctuary Experiences & Residences",
      expSubtitle: "Immerse in a sanctuary where architecture, nature, and traditional wellness unite."
    },
    ta: {
      navHome: "முகப்பு",
      navSanctuary: "இல்லம்",
      navGastronomy: "உணவு கலை",
      navFoodStory: "வாழை இலை விருந்து",
      navMenu: "உணவுப் பட்டியல்",
      navExperiences: "அனுபவங்கள்",
      navGallery: "புகைப்படங்கள்",
      navHeritage: "பாரம்பரிய மரபு",
      navContact: "தொடர்பு",
      btnReserve: "இடத்தை முன்பதிவு செய்ய",
      btnExploreGastronomy: "உணவுப் பயணம் தொடங்கு",
      btnExploreMenu: "முழு மெனுவை பார்க்க",
      btnCollapseMenu: "சிறப்பு மெனுவை பார்க்க",
      btnExploreGallery: "முழு புகைப்பட தொகுப்பு",
      btnCollapseGallery: "சிறப்பு படங்கள்",
      btnViewRecipe: "பாரம்பரிய செய்முறை",
      heroEyebrow: "இலங்கை மொரட்டுவையின் புனித பாரம்பரிய விருந்தோம்பல்",
      heroTitle: "பாரம்பரியமும் ஆன்ம விருந்தோம்பலும் இணையும் புனித இல்லம்",
      heroSubtitle: "தமிழ் மன்னர்களின் வாழை இலை உணவு மரபுகள், கடற்கரை தென்றல் தவழும் மாளிகைகள் மற்றும் அன்பான உபசரிப்பு.",
      heroScroll: "கீழே செல்லவும்",
      introBadge: "புனித இல்லம்",
      introTitle: "அமைதி, பாரம்பரியம் மற்றும் சுவையின் உன்னத சங்கமம்",
      introText1: "பொல்கொட ஏரிக்கரையிலும் வரலாற்று சிறப்புமிக்க காலி வீதியிலும் அமைந்த கந்தன் இல்லம், விருந்தோம்பலின் புனித கலையை போற்றும் சொர்க்கமாகும்.",
      introText2: "வாழை இலையில் ஆவி பறக்கும் இட்லி முதல் குளிர் தென்றல் தவழும் மர முற்றங்கள் வரை, அனைத்தும் தூய பாரம்பரியத்தின் வெளிப்பாடு.",
      statVillas: "28 சொகுசு மாளிகைகள்",
      statSpices: "100% இயற்கை இலங்கை மசாலா",
      statRitual: "வாழை இலை விருந்து மரபு",
      statRating: "4.9★ உணவுச் சிறப்பு",
      storyBadge: "புனித மரபு",
      storyTitle: "வாழை இலை உணவுப் பயணம்",
      storySubtitle: "வாழை இலையில் தமிழ் மற்றும் இலங்கை பாரம்பரிய உணவுகள் ஒவ்வொன்றாக பரிமாறப்படும் புனித காட்சியை காணுங்கள்.",
      menuBadge: "பாரம்பரிய சுவைகள்",
      menuTitle: "கந்தன் இல்லத்தின் சிறப்பு உணவுகள்",
      menuSubtitle: "பாரம்பரிய தானியங்கள், செக்கு எண்ணெய் மற்றும் அம்மிக்கல் மசாலா கொண்டு தினமும் தயாரிக்கப்படும் உணவுகள்.",
      filterAll: "அனைத்தும்",
      filterBreakfast: "காலை விருந்து",
      filterDosas: "பாரம்பரிய தோசைகள்",
      filterFeasts: "இலங்கை விருந்து",
      filterBeverages: "பானங்கள் & இனிப்புகள்",
      expBadge: "சொகுசு அனுபவங்கள்",
      expTitle: "இல்லத்தின் சிறப்பு அனுபவங்கள்",
      expSubtitle: "இயற்கை, சுகவாழ்வு மற்றும் பழங்கால கட்டிடக்கலை இணையும் உன்னத சூழல்."
    },
    si: {
      navHome: "මුල් පිටුව",
      navSanctuary: "නිකේතනය",
      navGastronomy: "ආහාර කලාව",
      navFoodStory: "කෙසෙල් කොළ භෝජනය",
      navMenu: "ආහාර මෙනුව",
      navExperiences: "අත්දැකීම්",
      navGallery: "ඡායාරූප",
      navHeritage: "පාරම්පරික උරුමය",
      navContact: "සම්බන්ධ වන්න",
      btnReserve: "වෙන්කරවා ගැනීම",
      btnExploreGastronomy: "ආහාර කලාව ගවේෂණය",
      btnExploreMenu: "සම්පූර්ණ මෙනුව",
      btnCollapseMenu: "කෙටි මෙනුව",
      btnExploreGallery: "සියලු ඡායාරූප",
      btnCollapseGallery: "විශේෂ ඡායාරූප",
      btnViewRecipe: "සාම්ප්‍රදායික විස්තරය",
      heroEyebrow: "මොරටුවේ පිහිටි පාරම්පරික සත්කාරක නිකේතනය",
      heroTitle: "පාරම්පරික උරුමය සහ හෘදයාංගම සත්කාරය",
      heroSubtitle: "රාජකීය දෙමළ හා ලාංකේය ආහාර සංස්කෘතිය සහ සුවපහසු නිවාඩු අත්දැකීම.",
      heroScroll: "පහළට යන්න",
      introBadge: "පාරම්පරික නිකේතනය",
      introTitle: "සන්සුන් බව සහ පාරම්පරික සත්කාරකත්වයේ තෝතැන්න",
      introText1: "බොල්ගොඩ වැව් තීරයේ පිහිටි කන්දන් විලාස් යනු අභිමානවත් සත්කාරක කලාව සුරකින සුවිශේෂී නවාතැනකි.",
      introText2: "නැවුම් කෙසෙල් කොළයේ පිළිගන්වන උණුසුම් ඉඩ්ලි සහ සිසිල් සුළං රැලි සහිත කාමර ඔබේ මනස සනසයි.",
      statVillas: "පෞද්ගලික විලාස් 28ක්",
      statSpices: "100% ස්වභාවික කුළුබඩු",
      statRitual: "කෙසෙල් කොළ සම්ප්‍රදාය",
      statRating: "4.9★ විශිෂ්ට සත්කාරය",
      storyBadge: "පූජනීය චාරිත්‍රය",
      storyTitle: "කෙසෙල් කොළ ආහාර චාරිකාව",
      storySubtitle: "නැවුම් කෙසෙල් කොළය මත පාරම්පරික ප්‍රණීත ආහාර පිළිගන්වන අයුරු දැකබලා ගන්න.",
      menuBadge: "ප්‍රණීත ආහාර",
      menuTitle: "අපගේ සුවිශේෂී ආහාර",
      menuSubtitle: "ස්වභාවික ධාන්‍ය සහ දේශීය කුළුබඩු යොදා නැවුම්ව සකස් කරන ලද ආහාර.",
      filterAll: "සියල්ල",
      filterBreakfast: "උදෑසන ආහාර",
      filterDosas: "තෝසේ වර්ග",
      filterFeasts: "විශේෂ රාත්‍රී ආහාර",
      filterBeverages: "බීම සහ අතුරුපස",
      expBadge: "සුවිශේෂී අත්දැකීම්",
      expTitle: "නිකේතනයේ අත්දැකීම් සහ නවාතැන්",
      expSubtitle: "ස්වභාව සෞන්දර්යය සහ පාරම්පරික සුවතා අත්දැකීම් එක්තැන් වූ පාරාදීසයක්."
    }
  };

  // State Management
  let currentLanguage = localStorage.getItem('kandan_lang') || 'en';
  let activeCategory = 'all';
  let isMenuExpanded = false;
  let activeStoryStep = 0;
  let currentStoryLayer = 'A';
  let isGalleryExpanded = false;

  // Language Switcher Helper
  function getLanguage() {
    return currentLanguage;
  }

  function setLanguage(lang) {
    if (!UI_TRANSLATIONS[lang]) lang = 'en';
    currentLanguage = lang;
    localStorage.setItem('kandan_lang', lang);
    document.documentElement.lang = lang;

    // Apply standard data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (UI_TRANSLATIONS[lang] && UI_TRANSLATIONS[lang][key]) {
        el.textContent = UI_TRANSLATIONS[lang][key];
      }
    });

    // Update active state on language switcher buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === lang) {
        btn.className = 'lang-btn px-2 py-0.5 rounded text-[#D4AF37] font-bold border-b border-[#D4AF37]';
      } else {
        btn.className = 'lang-btn px-2 py-0.5 rounded text-neutral-400 hover:text-white border-b border-transparent';
      }
    });

    // Re-render dynamic sections
    renderFoodStoryCards();
    updateFoodStoryState(activeStoryStep);
    renderFoodMenu();
    renderExperiences();
    renderGallery();
  }

  // 1. BANANA LEAF STORYTELLING ENGINE
  function initBananaLeafStory() {
    const stageImgA = document.getElementById('story-stage-img-a');
    const stageImgB = document.getElementById('story-stage-img-b');
    const prevBtn = document.getElementById('story-prev-btn');
    const nextBtn = document.getElementById('story-next-btn');

    if (stageImgA) {
      stageImgA.src = FOOD_STORY_STEPS[0].image;
      stageImgA.style.opacity = '1';
    }
    if (stageImgB) {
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
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const next = (activeStoryStep + 1) % FOOD_STORY_STEPS.length;
        updateFoodStoryState(next);
        const card = document.getElementById(`story-card-${next}`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  function renderFoodStoryPills() {
    const container = document.getElementById('story-step-pills');
    if (!container) return;
    const lang = getLanguage();

    container.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const shortName = idx === 0 ? '01. Banana Leaf' : 
                        idx === 1 ? '02. Idli' :
                        idx === 2 ? '03. Dosai' :
                        idx === 3 ? '04. Puttu' :
                        idx === 4 ? '05. Idiyappam' :
                        idx === 5 ? '06. Royal Feast' : '07. Payasam';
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
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  function renderFoodStoryCards() {
    const container = document.getElementById('story-cards-container');
    if (!container) return;
    const lang = getLanguage();

    container.innerHTML = FOOD_STORY_STEPS.map((step, idx) => {
      const title = lang === 'ta' ? step.tamilName : (lang === 'si' ? step.sinhalaName : step.name);
      const subtitle = step.subtitle[lang] || step.subtitle.en;
      const desc = step.descriptions[lang] || step.descriptions.en;
      const ritual = step.ritual[lang] || step.ritual.en;
      const isActive = idx === activeStoryStep;

      return `
        <div 
          id="story-card-${idx}" 
          data-step-index="${idx}" 
          class="story-step-card p-6 md:p-9 rounded-3xl border transition-all duration-500 space-y-6 ${isActive ? 'bg-[#10211B] border-[#D4AF37]/60 shadow-2xl scale-[1.01]' : 'bg-[#0E1D18]/80 border-neutral-800/80 hover:border-neutral-700 opacity-80 hover:opacity-100'}">
          
          <div class="flex items-center justify-between pb-4 border-b border-neutral-800/80">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full ${isActive ? 'bg-[#D4AF37] animate-ping' : 'bg-emerald-500'}"></span>
              <span class="font-mono text-xs uppercase tracking-widest text-[#D4AF37] font-bold">
                STAGE ${step.number} OF 07
              </span>
            </div>
            <span class="text-[11px] font-medium tracking-wide text-neutral-400 bg-black/40 px-3 py-1 rounded-full border border-neutral-800">
              ${idx === 0 ? 'Foundation' : idx === 6 ? 'Sweet Finale' : 'Fresh Delicacy'}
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
            ${(step.tags || []).map(t => `
              <span class="px-3 py-1 rounded-full bg-[#162E25] border border-[#3B7032]/40 text-[#E6C875] text-[11px] font-medium tracking-wide">
                ${t}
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
              Reserve Banana Leaf Table
            </button>
          </div>

        </div>
      `;
    }).join('');

    // Re-bind booking triggers
    container.querySelectorAll('.open-reservation-btn').forEach((btn) => {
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

    // Cross fade images
    if (stageImgA && stageImgB) {
      if (currentStoryLayer === 'A') {
        stageImgB.src = step.image;
        stageImgB.alt = step.name;
        stageImgB.style.opacity = '1';
        stageImgA.style.opacity = '0';
        currentStoryLayer = 'B';
      } else {
        stageImgA.src = step.image;
        stageImgA.alt = step.name;
        stageImgA.style.opacity = '1';
        stageImgB.style.opacity = '0';
        currentStoryLayer = 'A';
      }
    }

    if (stageDishName) stageDishName.textContent = title;
    if (counterElem) counterElem.textContent = `${step.number} / 0${FOOD_STORY_STEPS.length}`;
    if (progressBar) progressBar.style.width = `${((index + 1) / FOOD_STORY_STEPS.length) * 100}%`;

    // Active Card Highlight
    if (cardsContainer) {
      cardsContainer.querySelectorAll('.story-step-card').forEach((card, idx) => {
        if (idx === index) {
          card.classList.add('bg-[#10211B]', 'border-[#D4AF37]/60', 'shadow-2xl', 'scale-[1.01]', 'opacity-100');
          card.classList.remove('bg-[#0E1D18]/80', 'border-neutral-800/80', 'opacity-80');
        } else {
          card.classList.remove('bg-[#10211B]', 'border-[#D4AF37]/60', 'shadow-2xl', 'scale-[1.01]', 'opacity-100');
          card.classList.add('bg-[#0E1D18]/80', 'border-neutral-800/80', 'opacity-80');
        }
      });
    }

    // Active Pill Highlight
    if (pillsContainer) {
      pillsContainer.querySelectorAll('.story-pill').forEach((pill, idx) => {
        if (idx === index) {
          pill.className = 'story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#D4AF37] text-[#0A1612] shadow-lg scale-105 font-bold';
        } else {
          pill.className = 'story-pill whitespace-nowrap px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 bg-[#10211B] text-neutral-300 hover:text-white border border-neutral-800';
        }
      });
    }
  }

  let storyObserver = null;
  function setupStoryScrollObserver() {
    if (storyObserver) storyObserver.disconnect();
    const cards = document.querySelectorAll('.story-step-card');
    if (cards.length > 0 && 'IntersectionObserver' in window) {
      storyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const stepIdx = parseInt(entry.target.getAttribute('data-step-index'), 10);
              if (!isNaN(stepIdx) && stepIdx !== activeStoryStep) {
                updateFoodStoryState(stepIdx);
              }
            }
          });
        },
        {
          root: null,
          rootMargin: '-25% 0px -25% 0px',
          threshold: [0.1, 0.4]
        }
      );
      cards.forEach((c) => storyObserver.observe(c));
    }
  }

  // 2. FOOD MENU EXPLORER
  function initFoodExplorer() {
    const filterButtons = document.querySelectorAll('.menu-filter-btn');
    const toggleMenuBtn = document.getElementById('menu-expand-btn');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => {
          b.className = 'menu-filter-btn px-4 py-2 rounded-full text-xs uppercase tracking-wider bg-[#0A1612] text-neutral-300 hover:text-white border border-neutral-800 transition-all';
        });
        btn.className = 'menu-filter-btn px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold bg-[#D4AF37] text-[#0A1612] transition-all';
        activeCategory = btn.getAttribute('data-category') || 'all';
        renderFoodMenu();
      });
    });

    if (toggleMenuBtn) {
      toggleMenuBtn.addEventListener('click', () => {
        isMenuExpanded = !isMenuExpanded;
        renderFoodMenu();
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
              <p class="text-neutral-400 text-sm leading-relaxed mb-4">
                ${desc}
              </p>
            </div>

            <div class="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
              <a 
                href="menu.html?item=${item.id}" 
                class="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF37] font-semibold hover:text-white transition-colors">
                <span>Explore Heritage & Ritual</span>
                <svg class="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                </svg>
              </a>
              <button 
                type="button" 
                data-booking-type="dining" 
                class="open-reservation-btn p-2 rounded-full bg-neutral-800 hover:bg-[#D4AF37] text-neutral-300 hover:text-[#07120E] transition-all"
                title="Reserve Table for this dish">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Rebind booking buttons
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

  // 3. EXPERIENCES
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
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center reveal-on-scroll">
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

  // 4. GALLERY & LIGHTBOX
  let currentLightboxIdx = 0;
  function initGallery() {
    const toggleBtn = document.getElementById('gallery-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isGalleryExpanded = !isGalleryExpanded;
        renderGallery();
      });
    }

    const modal = document.getElementById('gallery-lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightbox();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      currentLightboxIdx = (currentLightboxIdx + 1) % GALLERY_ITEMS.length;
      updateLightbox();
    });

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
      });
    }

    renderGallery();
  }

  function renderGallery() {
    const container = document.getElementById('editorial-gallery-grid');
    if (!container) return;
    const lang = getLanguage();
    const items = isGalleryExpanded ? GALLERY_ITEMS : GALLERY_ITEMS.slice(0, 6);

    container.innerHTML = items.map((item, idx) => `
      <div 
        data-gallery-idx="${idx}"
        class="gallery-item group relative overflow-hidden rounded-2xl cursor-pointer bg-neutral-900 border border-neutral-800 shadow-xl h-72 reveal-on-scroll">
        <img 
          src="${item.image}" 
          alt="${item.title.en}" 
          loading="lazy" 
          class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
          <span class="text-xs uppercase tracking-widest text-[#D4AF37] font-medium mb-1">
            ${item.category}
          </span>
          <h4 class="font-serif-luxury text-xl md:text-2xl text-white">
            ${item.title[lang] || item.title.en}
          </h4>
          <div class="mt-2 flex items-center text-xs text-[#DFC07D] font-medium">
            <span>View Fullscreen</span>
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
    const item = GALLERY_ITEMS[currentLightboxIdx];
    const lang = getLanguage();
    const img = document.getElementById('lightbox-image');
    const caption = document.getElementById('lightbox-caption');
    const counter = document.getElementById('lightbox-counter');

    if (img) img.src = item.image;
    if (caption) caption.textContent = item.title[lang] || item.title.en;
    if (counter) counter.textContent = `0${currentLightboxIdx + 1} / 0${GALLERY_ITEMS.length}`;
  }

  // 5. RESERVATION MODAL
  let currentBookingType = 'dining';
  function initReservationModal() {
    const modal = document.getElementById('reservation-modal');
    const closeBtn = document.getElementById('close-reservation-btn');
    const tabDining = document.getElementById('tab-dining');
    const tabStay = document.getElementById('tab-stay');
    const form = document.getElementById('reservation-form');

    document.querySelectorAll('.open-reservation-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const type = btn.getAttribute('data-booking-type') || 'dining';
        openReservationModal(type);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeReservationModal);

    if (tabDining) {
      tabDining.addEventListener('click', () => {
        currentBookingType = 'dining';
        updateModalTabs();
      });
    }

    if (tabStay) {
      tabStay.addEventListener('click', () => {
        currentBookingType = 'stay';
        updateModalTabs();
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeReservationModal();
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name')?.value || '';
        const phone = document.getElementById('book-phone')?.value || '';
        const date = document.getElementById('book-date')?.value || '';
        const guests = document.getElementById('book-guests')?.value || '';
        const notes = document.getElementById('book-notes')?.value || '';

        const whatsappText = `*KANDAN VILLAS RESERVATION REQUEST*%0A` +
          `*Type:* ${currentBookingType === 'dining' ? 'Banana Leaf Dining' : 'Sanctuary Stay'}%0A` +
          `*Name:* ${encodeURIComponent(name)}%0A` +
          `*Phone:* ${encodeURIComponent(phone)}%0A` +
          `*Date:* ${encodeURIComponent(date)}%0A` +
          `*Guests:* ${encodeURIComponent(guests)}%0A` +
          `*Special Requests:* ${encodeURIComponent(notes)}`;

        const waUrl = `https://wa.me/${RESTAURANT_INFO.whatsapp}?text=${whatsappText}`;
        window.open(waUrl, '_blank');
      });
    }
  }

  function openReservationModal(type = 'dining') {
    currentBookingType = type;
    updateModalTabs();
    const modal = document.getElementById('reservation-modal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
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

  function updateModalTabs() {
    const tabDining = document.getElementById('tab-dining');
    const tabStay = document.getElementById('tab-stay');
    if (currentBookingType === 'dining') {
      if (tabDining) tabDining.className = 'flex-1 py-3 text-sm font-semibold text-center border-b-2 border-[#D4AF37] text-[#D4AF37] transition-colors';
      if (tabStay) tabStay.className = 'flex-1 py-3 text-sm font-medium text-center border-b-2 border-transparent text-neutral-400 hover:text-white transition-colors';
    } else {
      if (tabStay) tabStay.className = 'flex-1 py-3 text-sm font-semibold text-center border-b-2 border-[#D4AF37] text-[#D4AF37] transition-colors';
      if (tabDining) tabDining.className = 'flex-1 py-3 text-sm font-medium text-center border-b-2 border-transparent text-neutral-400 hover:text-white transition-colors';
    }
  }

  // 6. NAVIGATION & SCROLL REVEAL
  function initNavigation() {
    const navbar = document.getElementById('main-navbar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileDrawer = document.getElementById('mobile-drawer');

    window.addEventListener('scroll', () => {
      if (navbar) {
        if (window.scrollY > 40) {
          navbar.classList.add('bg-[#07120E]/95', 'backdrop-blur-md', 'border-b', 'border-[#D4AF37]/20', 'shadow-2xl');
          navbar.classList.remove('bg-transparent', 'border-transparent');
        } else {
          navbar.classList.remove('bg-[#07120E]/95', 'backdrop-blur-md', 'border-b', 'border-[#D4AF37]/20', 'shadow-2xl');
          navbar.classList.add('bg-transparent', 'border-transparent');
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

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileDrawer) {
          mobileDrawer.classList.add('translate-x-full');
          document.body.style.overflow = '';
        }
      });
    });

    // Language buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = btn.getAttribute('data-lang');
        if (lang) setLanguage(lang);
      });
    });
  }

  function initScrollAnimations() {
    document.documentElement.classList.add('js-scroll-animate');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    }
  }

  // BOOTSTRAP INITIALIZATION
  function initApp() {
    initNavigation();
    initBananaLeafStory();
    initFoodExplorer();
    initExperiences();
    initGallery();
    initReservationModal();
    initScrollAnimations();
    setLanguage(currentLanguage);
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
    setLanguage,
    getLanguage
  };

})();
