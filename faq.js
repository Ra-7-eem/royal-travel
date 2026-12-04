/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * FAQ Page Interactive Engine & Knowledge Base Controller
 * Dynamic client engine connected directly to the MySQL FAQ API
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. DEFAULT KNOWLEDGE BASE (used only as in-memory structure before API load)
  // =========================================================================
  // Static dictionary completely removed in favor of direct database fields and live translations
  const DEFAULT_FAQ_DESTINATIONS = {};
  /*
  const UNUSED_DEFAULT_FAQ_DESTINATIONS = {
    bali: {
      id: "bali",
      nameAr: "بالي",
      nameEn: "Bali",
      tagline: "معابد وشواطئ وحقول أرز",
      taglineEn: "Temples, beaches, and rice terraces",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى بالي",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Bali",
      countryCode: "indonesia",
      ctaTitle: "هل تخطط لزيارة بالي؟",
      ctaTitleEn: "Planning a Visit to Bali?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "ما هي إجراءات الدخول إلى بالي؟",
          qEn: "What are the entry requirements for Bali?",
          a: "يتطلب الدخول جواز سفر ساري المفعول لمدة لا تقل عن 6 أشهر من تاريخ السفر، وتعبئة الإقرار الجمركي الإلكتروني الإندونيسي (e-CD) عبر الإنترنت قبل الوصول بـ 3 أيام، مع سداد ضريبة السياحة في بالي (حوالي 150,000 روبية) عبر البوابة الرسمية Love Bali.",
          aEn: "Entry requires a passport valid for at least 6 months from the date of travel, completing the Indonesian electronic customs declaration (e-CD) online within 3 days prior to arrival, and paying the Bali tourism levy (approx. 150,000 IDR) via the official Love Bali portal."
        },
        {
          q: "هل يوجد طيران مباشر إلى بالي؟",
          qEn: "Are there direct flights to Bali?",
          a: "تتوفر رحلات موسمية مباشرة من بعض مطارات الخليج، بالإضافة إلى رحلات ترانزيت منتظمة ويومية ممتازة ومريحة جداً عبر الخطوط القطرية، طيران الإمارات، أو الخطوط السنغافورية بتوقف قصير وخدمات فاخرة.",
          aEn: "Seasonal direct flights are available from select Gulf hubs, alongside excellent, comfortable daily transit connections via Qatar Airways, Emirates, or Singapore Airlines with short layovers and premium service."
        },
        {
          q: "هل أحتاج إلى تأشيرة؟",
          qEn: "Do I need a visa for Bali?",
          a: "يحصل مواطنو دول مجلس التعاون الخليجي والعديد من الدول العربية على تأشيرة سياحية فورية عند الوصول (Visa on Arrival - VoA) في المطار لمدة 30 يوماً قابلة للتمديد، أو التقديم المسبق عبر البوابة الإلكترونية الرسمية (e-VoA).",
          aEn: "Citizens of GCC nations and numerous countries are eligible for a 30-day Visa on Arrival (VoA) at the airport (extendable), or can apply in advance via the official electronic visa portal (e-VoA)."
        },
        {
          q: "ما أفضل وقت لزيارة بالي؟",
          qEn: "When is the best time to visit Bali?",
          a: "الفترة من أبريل إلى أكتوبر تُعتبر الموسم الجاف والمثالي، حيث تتميز بأجواء مشمسة وممتعة ورطوبة معتدلة، وهي الأنسب للاستمتاع بالشواطئ والأنشطة والمنتجعات الفاخرة وحقول الأرز الخضراء.",
          aEn: "April through October is the dry season and ideal period, offering sunny skies, pleasant temperatures, and moderate humidity—perfect for beaches, excursions, luxury resorts, and emerald rice terraces."
        },
        {
          q: "ما الفنادق التي توفرها رويال للسياحة والسفر في بالي؟",
          qEn: "What accommodations does Royal Travel offer in Bali?",
          a: "نوفر اختيارات حصرية من أرقى المنتجعات العالمية والفلل الخاصة الفاخرة (5 نجوم) المجهزة بمسابح خاصة في أشهر مناطق بالي: أوبود (وسط الطبيعة والغابات)، وسيمينياك، ونوسا دوا، وأولواتو مع إطلالات المحيط البانورامية.",
          aEn: "We provide exclusive selections of 5-star international luxury resorts and private pool villas in Bali's most coveted destinations: Ubud (lush nature and rainforests), Seminyak, Nusa Dua, and Uluwatu with panoramic ocean vistas."
        },
        {
          q: "هل النقل من المطار مشمول؟",
          qEn: "Are airport transfers included?",
          a: "نعم، تتضمن جميع باقات رويال للسياحة والسفر استقبالاً VIP خاصاً في مطار نجوراه راي بسيارة حديثة فاخرة وسائق خاص يتولى نقلك مباشرة إلى مقر إقامتك بأعلى معايير الراحة والخصوصية.",
          aEn: "Yes, all Royal Travel packages feature private VIP meet-and-greet at Ngurah Rai International Airport with a modern luxury vehicle and dedicated chauffeur transferring you directly to your accommodation."
        },
        {
          q: "هل يمكن إضافة برنامج رحلات إلى الباقة؟",
          qEn: "Can guided tours and excursions be added to the package?",
          a: "بكل تأكيد، نصمم لك برنامج رحلات يومي مخصص يشمل معبد تانا لوت، مزارع أرز تيجالالانج، شلالات تيجينونجان، تجربة الأرجوحة الشهيرة (Bali Swing)، والرياضات المائية في نوسا دوا.",
          aEn: "Certainly. We curate personalized daily itineraries featuring iconic highlights like Tanah Lot Temple, Tegalalang Rice Terraces, Tegenungan Waterfall, the famous Bali Swing, and water sports in Nusa Dua."
        },
        {
          q: "ما العملة المستخدمة في بالي؟",
          qEn: "What currency is used in Bali?",
          a: "الروبية الإندونيسية (IDR). وتُقبل بطاقات الائتمان الدولية (Visa و Mastercard) في غالبية الفنادق والمطاعم الكبرى، وننصح بحمل مبالغ نقدية للمشتريات من الأسواق الشعبية.",
          aEn: "The Indonesian Rupiah (IDR). Major international credit cards (Visa and Mastercard) are widely accepted across leading hotels and upscale restaurants. Carrying cash is advisable for traditional local markets."
        },
        {
          q: "هل السعر يشمل جميع الوجبات؟",
          qEn: "Does the rate include all meals?",
          a: "تشمل الباقات الأساسية بوفيه إفطار يومي فاخر في الفندق. كما يمكننا ترقية الحجز ليشمل نصف إقامة أو إقامة كاملة، وترتيب تجارب عشاء رومانسية خاصة على شاطئ البحر أو وسط الطبيعة.",
          aEn: "Standard packages include a lavish daily breakfast buffet at your hotel. We can readily upgrade bookings to half board or full board, and arrange private romantic candlelight dinners on the beach."
        }
      ]
    },
    thailand: {
      id: "thailand",
      nameAr: "تايلند",
      nameEn: "Thailand",
      tagline: "جزر استوائية ومدن نابضة",
      taglineEn: "Tropical islands and vibrant cities",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى تايلند",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Thailand",
      countryCode: "thailand",
      ctaTitle: "هل تخطط لزيارة تايلند؟",
      ctaTitleEn: "Planning a Visit to Thailand?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "ما شروط وتأشيرة السفر إلى تايلند؟",
          qEn: "What are the visa and travel requirements for Thailand?",
          a: "يحصل مواطنو المملكة العربية السعودية ومعظم دول الخليج على إعفاء كامل من التأشيرة لمدة تصل إلى 60 يوماً، مع اشتراط صلاحية الجواز لمدة لا تقل عن 6 أشهر وتذكرة عودة مؤكدة.",
          aEn: "Citizens of Saudi Arabia and most GCC nations enjoy visa exemption for up to 60 days, requiring only a passport valid for at least 6 months and a confirmed return flight ticket."
        },
        {
          q: "ما أفضل وقت لزيارة تايلند؟",
          qEn: "When is the best time to visit Thailand?",
          a: "الفترة من نوفمبر إلى أوائل أبريل هي الفترة الذهبية؛ حيث الطقس جاف ومعتدل ودرجات الحرارة لطيفة، وهي الأنسب لزيارة الجزر والشواطئ الاستوائية.",
          aEn: "November through early April is the prime season, featuring dry, pleasant weather and comfortable temperatures—ideal for exploring islands, marine national parks, and tropical beaches."
        },
        {
          q: "ما أفضل المدن والجزر التي تنصحون بدمجها في جدول الرحلة؟",
          qEn: "Which destinations and islands are best combined in an itinerary?",
          a: "نوصي ببرنامج سياحي متكامل يجمع بين جزيرة بوكيت (للشواطئ والجزر البحرية وجزر بي بي)، وكوه ساموي (للفخامة والاستجمام والهدوء)، والعاصمة بانكوك (للتسوق والمعالم العصرية الفخمة).",
          aEn: "We recommend an integrated itinerary combining Phuket (beaches, island-hopping, and Phi Phi Islands), Koh Samui (luxury, tranquil relaxation, and private villas), and Bangkok (world-class shopping and modern heritage)."
        },
        {
          q: "ما هي مستويات الفنادق والمنتجعات التي توفرونها في تايلند؟",
          qEn: "What accommodation tiers do you provide in Thailand?",
          a: "نختار لك نخبة من المنتجعات والفلل الشاطئية الخاصة 5 نجوم (مثل أنانتارا، فور سيزونز، وبانيان تري) ذات المسابح الخاصة والإطلالات المباشرة على بحر أندامان.",
          aEn: "We handpick elite 5-star beachfront resorts and private pool villas (such as Anantara, Four Seasons, and Banyan Tree) offering private pools and unhindered Andaman Sea views."
        },
        {
          q: "هل يتوفر سائق ومرشد خاص يتحدث العربية؟",
          qEn: "Are Arabic-speaking private drivers and guides available?",
          a: "نعم، نوفر سيارات خاصة فارهة مع سائقين محترفين ومرشدين يتحدثون العربية لمرافقتك في الجولات وتسهيل كافة تنقلاتك بمنتهى الراحة والاطمئنان.",
          aEn: "Yes, we arrange luxury private vehicles with seasoned professional chauffeurs and Arabic-speaking guides to accompany you on excursions and ensure effortless, comfortable transit."
        },
        {
          q: "هل الأكل الحلال متوفر بسهولة؟",
          qEn: "Is Halal food easily accessible?",
          a: "نعم، يتوفر الطعام الحلال والمطاعم العربية والعالمية الراقية بكثرة في بوكيت وبانكوك وكوه ساموي، كما توفر غالبية المنتجعات الفاخرة خيارات طعام حلال معتمدة.",
          aEn: "Yes, certified Halal cuisine, Arabic restaurants, and fine international dining are widely accessible in Phuket, Bangkok, and Koh Samui, with most luxury resorts providing certified Halal options."
        },
        {
          q: "ما العملة الرسمية في تايلند؟",
          qEn: "What is the official currency in Thailand?",
          a: "البات التايلندي (THB). تتوفر أجهزة الصراف الآلي ومكاتب الصرافة الرسمية في كل مكان، وتُقبل البطاقات البنكية الدولية في أغلب المتاجر والمنتجعات.",
          aEn: "The Thai Baht (THB). ATMs and authorized currency exchange booths are abundant, and major international credit cards are widely honored across hotels, malls, and restaurants."
        }
      ]
    },
    mauritius: {
      id: "mauritius",
      nameAr: "موريشيوس",
      nameEn: "Mauritius",
      tagline: "بحيرات فيروزية وهدوء راقٍ",
      taglineEn: "Turquoise lagoons and upscale serenity",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى موريشيوس",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Mauritius",
      countryCode: "mauritius",
      ctaTitle: "هل تخطط لزيارة موريشيوس؟",
      ctaTitleEn: "Planning a Visit to Mauritius?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "هل يحتاج مواطنو الخليج والدول العربية إلى تأشيرة لموريشيوس؟",
          qEn: "Do GCC and Arab citizens require a visa for Mauritius?",
          a: "يُعفى مواطنو دول الخليج والعديد من الدول العربية من تأشيرة الدخول المسبقة، ويُمنحون ختماً سياحياً مجانياً فورياً في المطار لمدة تصل إلى 90 يوماً.",
          aEn: "Citizens of GCC nations and numerous countries are exempt from pre-entry visas and receive a complimentary tourist entry stamp at the airport valid for up to 90 days."
        },
        {
          q: "ما أفضل شهور السنة لزيارة موريشيوس؟",
          qEn: "What are the best months to visit Mauritius?",
          a: "من مايو إلى ديسمبر تكون الأجواء معتدلة ولطيفة جداً، مع نسيم بحري عليل ومعدلات رطوبة منخفضة، وتعتبر وجهة استجمام راقية على مدار العام.",
          aEn: "May through December delivers pleasant, mild weather with refreshing ocean breezes and low humidity. Mauritius remains a world-class luxury retreat year-round."
        },
        {
          q: "ما هي أبرز الأنشطة والتجارب السياحية في موريشيوس؟",
          qEn: "What are the signature excursions and experiences in Mauritius?",
          a: "السباحة مع الدلافين في خليج تامارين، رحلات اليخوت الخاصة إلى جزيرة إيل أو سيرف، زيارة أرض السبعة ألوان وشلالات تشاماريل، وجولات طائرات الهليكوبتر لمشاهدة الشلال الغارق تحت الماء.",
          aEn: "Swimming with dolphins in Tamarin Bay, private catamaran cruises to Île aux Cerfs, visiting the Seven Colored Earth and Chamarel Waterfalls, and scenic helicopter flights over the Underwater Waterfall."
        },
        {
          q: "ما الذي يميز باقات شهر العسل والعائلات مع رويال في موريشيوس؟",
          qEn: "What distinguishes Royal Travel honeymoon and family packages in Mauritius?",
          a: "نوفر مزايا ملكية حصرية تشمل ترقيات مجانية للغرف والفلل الشاطئية، جلسات مساج وسبا للأزواج، عشاء رومانسي خاص على الشاطئ، وسيارات مرسيدس خاصة للتنقلات.",
          aEn: "We offer bespoke VIP privileges including complimentary room and beachfront villa upgrades, couple's spa rituals, private candlelit beach dining, and private Mercedes-Benz transfers."
        }
      ]
    },
    zanzibar: {
      id: "zanzibar",
      nameAr: "زنجبار",
      nameEn: "Zanzibar",
      tagline: "ستون تاون وشواطئ البهارات",
      taglineEn: "Stone Town and spice beaches",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى زنجبار",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Zanzibar",
      countryCode: "tanzania",
      ctaTitle: "هل تخطط لزيارة زنجبار؟",
      ctaTitleEn: "Planning a Visit to Zanzibar?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "هل يحتاج المسافر إلى تأشيرة لدخول زنجبار وتنزانيا؟",
          qEn: "Do travelers need a visa to enter Zanzibar and Tanzania?",
          a: "يمكن استخراج التأشيرة السياحية بسهولة عبر البوابة الإلكترونية الرسمية، أو الحصول عليها فوراً عند الوصول في مطار زنجبار الدولي لمعظم الجنسيات العربية.",
          aEn: "Tourist visas are conveniently obtained online through the official electronic visa portal, or granted upon arrival at Zanzibar International Airport for most nationalities."
        },
        {
          q: "ما أفضل أوقات السفر إلى زنجبار؟",
          qEn: "When is the optimal time to travel to Zanzibar?",
          a: "الفترة من يونيو إلى أكتوبر، وكذلك من ديسمبر إلى فبراير؛ حيث تتميز بأجواء مشمسة وجافة والشواطئ الفيروزية تكون في أبهى حالاتها الساحرة.",
          aEn: "June through October and December through February offer brilliant sunshine, dry days, and crystal-clear turquoise waters at their most captivating."
        },
        {
          q: "أين تقع أفضل شواطئ زنجبار للإقامة الفاخرة؟",
          qEn: "Where are the best beaches in Zanzibar for luxury accommodation?",
          a: "تتركز أرقى المنتجعات العالمية في شواطئ نونغوي (Nungwi) وكينغوا (Kendwa) في شمال الجزيرة، حيث لا تتأثر بحركة المد والجزر ويتسنى للضيوف السباحة طوال اليوم.",
          aEn: "The northern beaches of Nungwi and Kendwa host the premier luxury resorts, virtually immune to dramatic tidal shifts and allowing swimming throughout the entire day."
        },
        {
          q: "ما أهم المعالم التي يتضمنها البرنامج السياحي؟",
          qEn: "What are the key attractions included in the tour program?",
          a: "زيارة المدينة التاريخية ستون تاون، جزيرة السلاحف العملاقة (Prison Island)، رحلات السنوركلينج في جزيرة منيمبا الخاصة، ومزارع التوابل والبهارات الزنجبارية الشهيرة.",
          aEn: "Exploring historic UNESCO-listed Stone Town, the giant tortoise sanctuary at Prison Island, snorkeling excursions around Mnemba Atoll, and aromatic spice farm plantation tours."
        }
      ]
    },
    dubai: {
      id: "dubai",
      nameAr: "دبي",
      nameEn: "Dubai",
      tagline: "أفق حديث وصحراء ذهبية",
      taglineEn: "Modern skyline and golden desert",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى دبي",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Dubai",
      countryCode: "uae",
      ctaTitle: "هل تخطط لزيارة دبي؟",
      ctaTitleEn: "Planning a Visit to Dubai?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "ما الفنادق والمنتجعات التي توفرها رويال في دبي؟",
          qEn: "What luxury stays does Royal Travel offer in Dubai?",
          a: "نوفر حجوزات حصرية في أرقى أيقونات الضيافة: أتلانتس ذا رويال، برج العرب، منتجع ون آند أونلي رويال ميراج، وفنادق بولغري وبولمان ونخلة جميرا بأسعار ومزايا كونسيرج خاصة.",
          aEn: "We arrange privileged bookings at hospitality icons including Atlantis The Royal, Burj Al Arab, One&Only Royal Mirage, Bvlgari Resort, and luxury Palm Jumeirah retreats with dedicated concierge perks."
        },
        {
          q: "ما أفضل فترة لزيارة دبي؟",
          qEn: "What is the best time of year to visit Dubai?",
          a: "من أكتوبر إلى أبريل؛ حيث تكون درجات الحرارة معتدلة وممتعة للغاية ومناسبة للفعاليات المفتوحة، الشواطئ، رحلات السفاري الصحراوية، واليخوت الفاخرة.",
          aEn: "October through April offers pleasant, balmy weather ideal for outdoor festivals, pristine beach clubs, desert adventures, and private yacht charters."
        },
        {
          q: "هل تنظمون رحلات وتجارب حصرية في دبي؟",
          qEn: "Do you arrange private and exclusive VIP experiences in Dubai?",
          a: "نعم، ننظم رحلات سفاري صحراوية VIP بسيارات رنج روفر خاصة وعشاء ملكي تحت النجوم، وتأجير يخوت خاصة بجولات المارينا ونخلة جميرا، وتذاكر الصالات الخاصة لأبرز المعالم.",
          aEn: "Yes, we organize VIP desert safaris with private Range Rovers and starlit royal dinners, private yacht charters around Dubai Marina and Palm Jumeirah, and VIP lounge access to world landmarks."
        },
        {
          q: "هل تشمل الباقة الاستقبال في صالات الطيران الخاص والمطار؟",
          qEn: "Does the package include VIP airport greeting and private aviation lounge transfers?",
          a: "نعم، نقدم خدمة الاستقبال والتوديع VIP من باب الطائرة (خدمة أهلاً ومرحباً)، والتنقل بسيارات فارهة (مرسيدس S-Class أو رولز رويس) مع سائق خاص على مدار الساعة.",
          aEn: "Yes, we provide curbside or tarmac VIP meet-and-assist (Ahlan Service) and private 24/7 transfers in flagship vehicles (Mercedes-Benz S-Class or Rolls-Royce) with private chauffeurs."
        }
      ]
    },
    srilanka: {
      id: "srilanka",
      nameAr: "سريلانكا",
      nameEn: "Sri Lanka",
      tagline: "شاي ومنارات وتراث عريق",
      taglineEn: "Tea, lighthouses, and ancient heritage",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى سريلانكا",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Sri Lanka",
      countryCode: "srilanka",
      ctaTitle: "هل تخطط لزيارة سريلانكا؟",
      ctaTitleEn: "Planning a Visit to Sri Lanka?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "ما طريقة استخراج تأشيرة سريلانكا السياحية؟",
          qEn: "How do I obtain a tourist visa for Sri Lanka?",
          a: "التقديم يتم إلكترونياً وبكل سهولة عبر نظام التأشيرة الإلكترونية (ETA)، وتصدر الموافقة السريعة خلال فترة وجيزة لجميع الجنسيات.",
          aEn: "Applications are processed quickly and seamlessly online via the official Electronic Travel Authorization (ETA) system, with fast approvals granted for most nationalities."
        },
        {
          q: "ما أجمل الأماكن والمدن لزيارتها في سريلانكا؟",
          qEn: "What are the most scenic cities and regions to visit in Sri Lanka?",
          a: "كاندي (بحيرتها وطبيعتها الجبلية)، ونوراليا (عاصمة الضباب ومزارع الشاي والشلالات)، وبينتوتة (الشواطئ والرياضات النهرية والبحرية)، وحديقة يالا الوطنية لرحلات السفاري.",
          aEn: "Kandy (scenic lakeside culture), Nuwara Eliya (misty hill capital, tea plantations, and waterfalls), Bentota (coastal beaches and water sports), and Yala National Park for wildlife safaris."
        },
        {
          q: "كيف يتم التنقل بين المدن الجبلية والشاطئية في سريلانكا؟",
          qEn: "How are transfers arranged between mountain and coastal regions?",
          a: "نخصص لك سيارة حديثة ومريحة مع سائق خبير طوال الرحلة، بالإضافة إلى ترتيب مقاعد الدرجة الأولى في قطار الشاي الجبلي الشهير بين كاندي وإيلا الذي يُعد من أروع رحلات القطار في العالم.",
          aEn: "We assign a modern, air-conditioned vehicle with a dedicated chauffeur-guide for your entire trip, alongside first-class observation car seats on the iconic scenic hill-country train between Kandy and Ella."
        },
        {
          q: "ما نوع المنتجعات والفنادق المتاحة؟",
          qEn: "What types of resorts and hotels are provided?",
          a: "نختار لك منتجعات بوتيك فاخرة وسط مزارع الشاي التاريخية، وفنادق 5 نجوم شاطئية راقية على المحيط الهندي مع خدمات سبا متخصصة واستجمام استثنائي.",
          aEn: "We curate luxury colonial tea planter bungalows, boutique rainforest sanctuaries, and 5-star beachfront resorts on the Indian Ocean with holistic Ayurvedic spas."
        }
      ]
    },
    azerbaijan: {
      id: "azerbaijan",
      nameAr: "أذربيجان",
      nameEn: "Azerbaijan",
      tagline: "باكو الحديثة وجبال القوقاز",
      taglineEn: "Modern Baku and Caucasus mountains",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى أذربيجان",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Azerbaijan",
      countryCode: "azerbaijan",
      ctaTitle: "هل تخطط لزيارة أذربيجان؟",
      ctaTitleEn: "Planning a Visit to Azerbaijan?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "كيف يتم استخراج تأشيرة أذربيجان؟",
          qEn: "How do I obtain a visa for Azerbaijan?",
          a: "يحصل مواطنو دول مجلس التعاون الخليجي على تأشيرة فورية عند الوصول في مطار حيدر علييف الدولي، كما تتوفر التأشيرة الإلكترونية الميسرة (ASAN Visa) لبقية الجنسيات وتصدر خلال ساعات معدودة.",
          aEn: "Citizens of GCC nations receive a visa on arrival at Heydar Aliyev International Airport. Other eligible nationalities can readily obtain the expedited electronic ASAN Visa online within hours."
        },
        {
          q: "ما هي أفضل المدن التي ننصح بزيارتها في أذربيجان؟",
          qEn: "Which cities and mountain destinations do you recommend?",
          a: "العاصمة باكو (أبراج الشعلة، المدينة القديمة، البوليفارد البحري)، ومنتجع قبالا الجبلي الساحر (شلالات وتلفريك)، ومنطقة شاهداغ الجبلية المتميزة بالأنشطة الترفيهية والتزلج شتاءً.",
          aEn: "The capital Baku (Flame Towers, Old City Icherisheher, Caspian Boulevard), the picturesque mountain resort of Gabala (waterfalls and cable cars), and Shahdag Mountain Resort for year-round recreation and winter skiing."
        },
        {
          q: "هل الوجهة ملائمة للعائلات والأطفال؟",
          qEn: "Is Azerbaijan family- and child-friendly?",
          a: "أذربيجان من أكثر الوجهات أماناً وملاءمة للعائلات؛ الطعام جميعه حلال وشهي ومتنوع، والأسعار مناسبة جداً، والشعب مضياف ودود يرحب بالزوار العرب بحفاوة.",
          aEn: "Azerbaijan is exceptionally safe, hospitable, and family-friendly. Certified Halal dining is ubiquitous, prices are highly reasonable, and locals welcome travelers with warmth."
        },
        {
          q: "هل توفرون سيارات عائلية وسائقين يتحدثون العربية؟",
          qEn: "Do you offer private family vans and Arabic-speaking drivers?",
          a: "نعم، نوفر فانات وسيارات VIP عائلية حديثة ومكيفة مع سائقين محترفين يتحدثون العربية ومرشدين سياحيين لمرافقتك في كافة الجولات والتنقلات الجبلية.",
          aEn: "Yes, we provide modern VIP Mercedes-Benz vans and luxury SUVs with professional Arabic-speaking chauffeurs and licensed tour guides for all city and mountain excursions."
        }
      ]
    },
    georgia: {
      id: "georgia",
      nameAr: "جورجيا",
      nameEn: "Georgia",
      tagline: "أديرة جبلية وطبيعة خضراء",
      taglineEn: "Mountain monasteries and verdant nature",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى جورجيا",
      heroDescEn: "Essential questions and comprehensive answers to help you plan your journey to Georgia",
      countryCode: "georgia",
      ctaTitle: "هل تخطط لزيارة جورجيا؟",
      ctaTitleEn: "Planning a Visit to Georgia?",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaDescEn: "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.",
      ctaWhatsapp: "972535950287",
      questions: [
        {
          q: "هل يتطلب السفر إلى جورجيا تأشيرة مسبقة؟",
          qEn: "Does traveling to Georgia require a prior visa?",
          a: "يدخل مواطنو دول الخليج ومقيمو الإقامات الخليجية السارية جورجيا بدون أي تأشيرة مسبقة لمدة تصل إلى 90 يوماً بكل سهولة ويسر.",
          aEn: "Citizens of GCC countries and holders of valid GCC residency permits enter Georgia visa-free for stays of up to 90 days with straightforward entry procedures."
        },
        {
          q: "ما أفضل خطة لبرنامج سياحي متكامل في جورجيا؟",
          qEn: "What is the recommended comprehensive itinerary for Georgia?",
          a: "برنامج 8 إلى 10 أيام يجمع بين العاصمة تبليسي وتلفريك ناريكالا، جبال القوقاز الشامخة في كازبيجي وجوداوري، غابات ومنتجعات بورجومي العلاجية، وشواطئ باتومي على البحر الأسود.",
          aEn: "An 8-to-10 day tour combining the capital Tbilisi and Narikala cable car, the soaring Greater Caucasus peaks of Kazbegi and Gudauri, the verdant spa retreats of Borjomi, and coastal Batumi on the Black Sea."
        },
        {
          q: "ما هو أفضل وقت للزيارة؟",
          qEn: "When is the best season to visit Georgia?",
          a: "من مايو حتى سبتمبر للتمتع بالطبيعة الخضراء الخلابة والأجواء العائلية المعتدلة، بينما الفترة من ديسمبر إلى مارس لعشاق الثلوج والرياضات الشتوية في منتجعات جوداوري وبكورياني.",
          aEn: "May through September offers emerald green valleys and pleasant mountain weather for families. December through March is ideal for skiing and winter sports in Gudauri and Bakuriani."
        },
        {
          q: "هل السيارات مجهزة للمناطق الجبلية والعائلات؟",
          qEn: "Are vehicles equipped for mountain routes and family travel?",
          a: "نعم، نوفر سيارات دفع رباعي وفانات مرسيدس فيتو وسبرنتر حديثة ومجهزة بأعلى درجات الأمان والراحة للرحلات الجبلية، مع سائقين أمناء ومرشدين يتحدثون العربية.",
          aEn: "Yes, we provide modern 4x4 vehicles, Mercedes Vito, and Sprinter vans equipped with top-tier safety specifications for alpine roads, driven by trusted chauffeurs and Arabic-speaking guides."
        }
      ]
    }
  };
  */

  // State
  let destinationData = {};
  let currentCountryId = null;

  // =========================================================================
  // 2. DATABASE SYNC (Direct from MySQL Database)
  // =========================================================================
  async function loadAllDataFromDatabase() {
    try {
      const response = await fetch('api/faq.php', { cache: 'no-store' });
      if (!response.ok) throw new Error(`FAQ request failed: ${response.status}`);
      const parsed = await response.json();
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Invalid FAQ response');
      }
      destinationData = parsed;
      renderCountriesGrid();
      checkUrlRoute();
    } catch (error) {
      console.warn('تعذر تحميل الأسئلة الشائعة من قاعدة البيانات:', error);
      destinationData = {};
      renderCountriesGrid();
      checkUrlRoute();
    }
  }

  // Helper: HTML Escaper
  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  // Helper: Get Clean Region or Country Name (Direct from database fields with Arabic fallback)
  function getDestRegionOrCountryName(dest, key) {
    const isEn = typeof window.RoyalI18n !== 'undefined' && window.RoyalI18n.lang === 'en';
    if (!dest) return "";
    if (isEn) {
      const enRegion = (dest.regionEn && dest.regionEn.trim()) || 
                       (dest.taglineEn && dest.taglineEn.trim()) || 
                       (dest.region_en && dest.region_en.trim()) || 
                       (dest.tagline_en && dest.tagline_en.trim());
      if (enRegion) return enRegion;
      // Fallback to Arabic field until English is filled
      return (dest.region && dest.region.trim()) || (dest.tagline && dest.tagline.trim()) || (dest.nameAr || "");
    }
    return (dest.region && dest.region.trim()) || (dest.tagline && dest.tagline.trim()) || (dest.nameAr || "");
  }

  // =========================================================================
  // 3. FLAG SVG / IMAGE GENERATOR (High-fidelity vector flags & custom uploaded flags)
  // =========================================================================
  function getCountryFlagSvg(destOrCode, name = '') {
    let c = '';
    let customFlag = '';
    let label = '';

    if (destOrCode && typeof destOrCode === 'object') {
      customFlag = destOrCode.customFlag || destOrCode.flag || destOrCode.flagImage || '';
      c = String(destOrCode.countryCode || destOrCode.id || '').toLowerCase().trim();
      label = escapeHtml(name || destOrCode.nameAr || destOrCode.id || '');
    } else {
      c = String(destOrCode || '').toLowerCase().trim();
      label = escapeHtml(name || destOrCode || '');
      if (c.startsWith('data:image/') || c.startsWith('http://') || c.startsWith('https://') || c.includes('/') || c.endsWith('.png') || c.endsWith('.svg') || c.endsWith('.jpg') || c.endsWith('.webp')) {
        customFlag = destOrCode;
      }
    }

    if (customFlag) {
      if (customFlag.startsWith('<svg')) return customFlag;
      if (!customFlag.includes('/') && !customFlag.includes('.') && !customFlag.includes(':') && customFlag.length <= 8) {
        return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1;" aria-label="علم ${label}">${escapeHtml(customFlag)}</div>`;
      }
      return `<img src="${escapeHtml(customFlag)}" alt="علم ${label}" class="country-flag-svg" style="width:100%;height:100%;object-fit:cover;display:block;">`;
    }

    switch (c) {
      case 'indonesia':
      case 'bali':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم إندونيسيا">
          <rect width="36" height="12" fill="#CE1126"/>
          <rect y="12" width="36" height="12" fill="#FFFFFF"/>
        </svg>`;

      case 'thailand':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم تايلاند">
          <rect width="36" height="24" fill="#A51931"/>
          <rect y="4" width="36" height="16" fill="#FFFFFF"/>
          <rect y="8" width="36" height="8" fill="#2D2A4A"/>
        </svg>`;

      case 'mauritius':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم موريشيوس">
          <rect y="0" width="36" height="6" fill="#EA2839"/>
          <rect y="6" width="36" height="6" fill="#1A206D"/>
          <rect y="12" width="36" height="6" fill="#FFD500"/>
          <rect y="18" width="36" height="6" fill="#00A551"/>
        </svg>`;

      case 'tanzania':
      case 'zanzibar':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم زنجبار وتنزانيا">
          <polygon points="0,0 36,0 0,24" fill="#1EB53A"/>
          <polygon points="36,0 36,24 0,24" fill="#00A3DD"/>
          <polygon points="0,24 0,15.5 36,0 36,8.5" fill="#FFD500"/>
          <polygon points="0,22 0,17.5 36,2 36,6.5" fill="#000000"/>
        </svg>`;

      case 'uae':
      case 'dubai':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم الإمارات">
          <rect x="9" y="0" width="27" height="8" fill="#00732F"/>
          <rect x="9" y="8" width="27" height="8" fill="#FFFFFF"/>
          <rect x="9" y="16" width="27" height="8" fill="#000000"/>
          <rect x="0" y="0" width="9" height="24" fill="#FF0000"/>
        </svg>`;

      case 'srilanka':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم سريلانكا">
          <rect width="36" height="24" fill="#FFBE29"/>
          <rect x="1" y="1" width="34" height="22" fill="#000000" opacity="0.1"/>
          <rect x="3.2" y="2.2" width="3" height="19.6" rx="0.5" fill="#005F41"/>
          <rect x="6.8" y="2.2" width="3" height="19.6" rx="0.5" fill="#EB7A28"/>
          <rect x="10.8" y="2.2" width="22" height="19.6" rx="0.5" fill="#8D153A"/>
          <circle cx="12.5" cy="4" r="0.9" fill="#FFBE29"/>
          <circle cx="31" cy="4" r="0.9" fill="#FFBE29"/>
          <circle cx="12.5" cy="20" r="0.9" fill="#FFBE29"/>
          <circle cx="31" cy="20" r="0.9" fill="#FFBE29"/>
          <path fill="#FFBE29" d="M20 14.5c-.6-1.5 0-3 1.5-3.5 1-.3 2.5.2 3.5 1 .8-.8 1.5-1.8 2-2.5.5.8.5 2-.2 2.8.8.5 1.7 1.2 2.2 2.2.3 0 .7-.3 1-.7v2c-.7.5-1.5.7-2.5.7l.5 1.5-1 .5-.5-1.5c-1.5.2-3-.3-4.5-1l-1 1-1-.5.5-1.5zm7-4.5v-3h1v3h-1z"/>
        </svg>`;

      case 'azerbaijan':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم أذربيجان">
          <rect y="0" width="36" height="8" fill="#00B9E4"/>
          <rect y="8" width="36" height="8" fill="#ED1B34"/>
          <rect y="16" width="36" height="8" fill="#3F9C35"/>
          <circle cx="16.5" cy="12" r="3.2" fill="#FFFFFF"/>
          <circle cx="17.3" cy="12" r="2.6" fill="#ED1B34"/>
          <polygon fill="#FFFFFF" points="20.5,10.2 21.1,11.3 22.3,11.3 21.4,12 21.8,13.1 20.5,12.5 19.2,13.1 19.6,12 18.7,11.3 19.9,11.3"/>
        </svg>`;

      case 'georgia':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم جورجيا">
          <rect width="36" height="24" fill="#FFFFFF"/>
          <rect x="15" y="0" width="6" height="24" fill="#DA291C"/>
          <rect x="0" y="9" width="36" height="6" fill="#DA291C"/>
          <path d="M7.5 2.5v4M5.5 4.5h4" stroke="#DA291C" stroke-width="1.8" stroke-linecap="square"/>
          <path d="M28.5 2.5v4M26.5 4.5h4" stroke="#DA291C" stroke-width="1.8" stroke-linecap="square"/>
          <path d="M7.5 17.5v4M5.5 19.5h4" stroke="#DA291C" stroke-width="1.8" stroke-linecap="square"/>
          <path d="M28.5 17.5v4M26.5 19.5h4" stroke="#DA291C" stroke-width="1.8" stroke-linecap="square"/>
        </svg>`;

      case 'maldives':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم المالديف">
          <rect width="36" height="24" fill="#D21034"/>
          <rect x="6" y="4" width="24" height="16" fill="#007E3A"/>
          <path d="M19.5 7.5a4.5 4.5 0 0 0 0 9 4.8 4.8 0 0 1-2.2-4.5 4.8 4.8 0 0 1 2.2-4.5z" fill="#FFFFFF"/>
        </svg>`;

      case 'turkey':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم تركيا">
          <rect width="36" height="24" fill="#E30A17"/>
          <circle cx="14" cy="12" r="6" fill="#FFFFFF"/>
          <circle cx="15.5" cy="12" r="4.8" fill="#E30A17"/>
          <polygon fill="#FFFFFF" points="19.5,12 23,10.8 21,13.8 21,10.2 23,13.2"/>
        </svg>`;

      case 'italy':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم إيطاليا">
          <rect width="12" height="24" fill="#009246"/>
          <rect x="12" width="12" height="24" fill="#FFFFFF"/>
          <rect x="24" width="12" height="24" fill="#CE2B37"/>
        </svg>`;

      case 'spain':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم إسبانيا">
          <rect width="36" height="6" fill="#AA151B"/>
          <rect y="6" width="36" height="12" fill="#F1BF00"/>
          <rect y="18" width="36" height="6" fill="#AA151B"/>
        </svg>`;

      case 'greece':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم اليونان">
          <rect width="36" height="24" fill="#0D5EAF"/>
          <rect y="2.67" width="36" height="2.67" fill="#FFFFFF"/>
          <rect y="8" width="36" height="2.67" fill="#FFFFFF"/>
          <rect y="13.33" width="36" height="2.67" fill="#FFFFFF"/>
          <rect y="18.67" width="36" height="2.67" fill="#FFFFFF"/>
          <rect width="13.33" height="13.33" fill="#0D5EAF"/>
          <rect x="5.33" width="2.67" height="13.33" fill="#FFFFFF"/>
          <rect y="5.33" width="13.33" height="2.67" fill="#FFFFFF"/>
        </svg>`;

      case 'switzerland':
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="علم سويسرا">
          <rect width="36" height="24" fill="#DA291C"/>
          <rect x="15" y="5" width="6" height="14" fill="#FFFFFF"/>
          <rect x="11" y="9" width="14" height="6" fill="#FFFFFF"/>
        </svg>`;

      default:
        // Elegant travel globe emblem for custom or other destinations
        return `<svg class="country-flag-svg" viewBox="0 0 36 24" aria-label="${label}">
          <rect width="36" height="24" fill="#0e1f33"/>
          <circle cx="18" cy="12" r="7.5" fill="none" stroke="#dfb46e" stroke-width="1.4"/>
          <ellipse cx="18" cy="12" rx="3.5" ry="7.5" fill="none" stroke="#dfb46e" stroke-width="1.2"/>
          <line x1="10.5" y1="12" x2="25.5" y2="12" stroke="#dfb46e" stroke-width="1.2"/>
        </svg>`;
    }
  }

  // Chevron SVG for Accordion
  const chevronSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>`;

  // =========================================================================
  // 4. DOM ELEMENTS
  // =========================================================================
  const gridView = document.getElementById('destinationsGridView');
  const detailView = document.getElementById('countryDetailView');
  const countriesGrid = document.getElementById('countriesGrid');
  const heroMainHeading = document.getElementById('heroMainHeading');
  const heroCountryBadge = document.getElementById('heroCountryBadge');
  const heroSubheading = document.getElementById('heroSubheading');
  const heroBgLayer = document.getElementById('heroBgLayer');
  const btnBackCountries = document.getElementById('btnBackCountries');
  const btnHomeLink = document.querySelector('.btn-home-link');
  const countryAccordionList = document.getElementById('countryAccordionList');
  const btnOtherDestinations = document.getElementById('btnOtherDestinations');
  const ctaCountryTitle = document.getElementById('ctaCountryTitle');
  const ctaCountryDesc = document.getElementById('ctaCountryDesc');
  const ctaWhatsappBtn = document.getElementById('ctaWhatsappBtn');

  // =========================================================================
  // 5. RENDER FUNCTIONS
  // =========================================================================

  // Render Horizontal Destination Cards Grid (View 1)
  function renderCountriesGrid() {
    if (!countriesGrid) return;
    const isEn = typeof window.RoyalI18n !== 'undefined' && window.RoyalI18n.lang === 'en';

    const destKeys = Object.keys(destinationData);
    if (destKeys.length === 0) {
      countriesGrid.innerHTML = `
        <div style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-dark-muted); font-size: 1.05rem;">
          ${isEn ? 'No destinations currently registered in the FAQ section.' : 'لا توجد وجهات مسجلة حالياً في قسم الأسئلة الشائعة.'}
        </div>
      `;
      return;
    }

    countriesGrid.innerHTML = destKeys.map(key => {
      const dest = destinationData[key] || {};
      const name = (isEn && dest.nameEn && dest.nameEn.trim()) ? dest.nameEn.trim() : (dest.nameAr || key);
      const flagSvg = getCountryFlagSvg(dest, name);
      const regionText = getDestRegionOrCountryName(dest, key);
      const ariaLabel = isEn ? `View FAQ for ${escapeHtml(name)}` : `عرض الأسئلة الشائعة لوجهة ${escapeHtml(dest.nameAr || key)}`;
      const title = isEn ? 'View FAQ' : 'عرض الأسئلة';

      return `
        <article class="dest-card-box banner-card card-theme-clean-white" data-dest="${key}" tabindex="0" role="button" aria-label="${ariaLabel}">
          <div class="card-content">
            <div class="faq-dest-row-right">
              <div class="faq-dest-circle-flag" title="${isEn ? 'Flag of ' + escapeHtml(name) : 'علم ' + escapeHtml(dest.nameAr || key)}">
                ${flagSvg}
              </div>
              <div class="faq-dest-row-info">
                <h2 class="faq-dest-row-name">${escapeHtml(name)}</h2>
                <p class="faq-dest-row-sub">${escapeHtml(regionText)}</p>
              </div>
            </div>

            <div class="faq-dest-circle-btn" aria-hidden="true" title="${title}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach click and keyboard listeners to newly rendered cards
    countriesGrid.querySelectorAll('[data-dest]').forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        const destId = card.getAttribute('data-dest');
        showCountry(destId);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const destId = card.getAttribute('data-dest');
          showCountry(destId);
        }
      });
    });
  }

  // Render Destination Specific Questions (View 2)
  function renderCountryQuestions(data) {
    if (!countryAccordionList) return;
    countryAccordionList.innerHTML = '';
    const isEn = typeof window.RoyalI18n !== 'undefined' && window.RoyalI18n.lang === 'en';

    const qList = Array.isArray(data.questions) ? data.questions : [];

    if (qList.length === 0) {
      countryAccordionList.innerHTML = `
        <div style="padding: 32px; text-align: center; background: #ffffff; border-radius: 14px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); color: var(--text-dark-muted); font-size: 0.95rem;">
          ${isEn ? 'No FAQs are currently registered for this destination. They will be updated shortly by the Royal concierge.' : 'لا توجد أسئلة شائعة مسجلة لهذه الوجهة حالياً. سيتم تحديثها قريباً من قبل إدارة رويال.'}
        </div>
      `;
      return;
    }

    qList.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'faq-acc-card';
      const questionNum = String(index + 1).padStart(2, '0');
      // When English: display English text if present; if not present, display Arabic text until English is written
      const qText = (isEn && item.qEn && item.qEn.trim()) ? item.qEn.trim() : (item.q || '');
      const aText = (isEn && item.aEn && item.aEn.trim()) ? item.aEn.trim() : (item.a || '');

      card.innerHTML = `
        <button type="button" class="faq-acc-header" aria-expanded="false">
          <div class="faq-acc-header-left">
            <span class="faq-number-badge">${questionNum}</span>
            <span class="faq-acc-title">${escapeHtml(qText)}</span>
          </div>
          <span class="faq-acc-chevron">${chevronSvg}</span>
        </button>
        <div class="faq-acc-body">
          <div class="faq-acc-content-box">
            <p>${escapeHtml(aText)}</p>
          </div>
        </div>
      `;

      // Accordion click listener
      const headerBtn = card.querySelector('.faq-acc-header');
      headerBtn.addEventListener('click', () => {
        const isOpen = card.classList.contains('open');
        
        // Close other questions in this view
        countryAccordionList.querySelectorAll('.faq-acc-card').forEach(c => {
          c.classList.remove('open');
          c.querySelector('.faq-acc-header')?.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          card.classList.add('open');
          headerBtn.setAttribute('aria-expanded', 'true');
        }
      });

      countryAccordionList.appendChild(card);
    });
  }

  // =========================================================================
  // 6. VIEW CONTROLLER (Overview vs Country Detail)
  // =========================================================================
  function showOverview(smoothScroll = true) {
    currentCountryId = null;
    const isEn = typeof window.RoyalI18n !== 'undefined' && window.RoyalI18n.lang === 'en';

    // Toggle views
    if (detailView) detailView.classList.add('hidden');
    if (gridView) gridView.classList.remove('hidden');

    // Update Top Nav
    if (btnBackCountries) {
      btnBackCountries.style.display = 'none';
    }
    if (btnHomeLink) {
      btnHomeLink.style.display = 'inline-flex';
    }

    // Reset Hero Content (Static Header)
    if (heroMainHeading) heroMainHeading.textContent = isEn ? "Frequently Asked Questions" : "الأسئلة الشائعة";
    if (heroCountryBadge) {
      heroCountryBadge.textContent = "";
      heroCountryBadge.style.display = "none";
    }
    if (heroSubheading) heroSubheading.textContent = isEn ? "Essential questions and comprehensive answers to assist you before embarking" : "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك قبل الانطلاق";
    if (heroBgLayer) heroBgLayer.style.backgroundImage = "url('assets/index/faq-section.jpeg')";

    // Clear hash without page reload
    if (window.location.hash) {
      history.pushState(null, null, ' ');
    }

    if (smoothScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function showCountry(countryId, smoothScroll = true) {
    const data = destinationData[countryId];
    if (!data) {
      showOverview(false);
      return;
    }

    currentCountryId = countryId;
    const isEn = typeof window.RoyalI18n !== 'undefined' && window.RoyalI18n.lang === 'en';
    const cName = (isEn && data.nameEn && data.nameEn.trim()) ? data.nameEn.trim() : (data.nameAr || countryId);

    // Toggle views
    if (gridView) gridView.classList.add('hidden');
    if (detailView) detailView.classList.remove('hidden');

    // Update Top Nav
    if (btnBackCountries) {
      btnBackCountries.style.display = 'inline-flex';
    }
    if (btnHomeLink) {
      btnHomeLink.style.display = 'none';
    }

    // Update Hero Content
    if (heroMainHeading) heroMainHeading.textContent = isEn ? "Frequently Asked Questions" : "الأسئلة الشائعة";
    if (heroCountryBadge) {
      heroCountryBadge.textContent = cName;
      heroCountryBadge.style.display = "block";
    }
    const defaultSub = isEn ? `Essential questions and answers to help plan your trip to ${cName}` : `أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى ${data.nameAr || countryId}`;
    if (heroSubheading) {
      const heroDesc = isEn 
        ? ((data.heroDescEn && data.heroDescEn.trim()) || defaultSub) 
        : ((data.heroDesc && data.heroDesc.trim()) || defaultSub);
      heroSubheading.textContent = heroDesc;
    }

    // Update Hero Background
    const coverImg = data.image || 'assets/index/faq-section.jpeg';
    if (heroBgLayer) {
      heroBgLayer.style.backgroundImage = `url('${coverImg}')`;
    }

    // Render Country Questions
    renderCountryQuestions(data);

    // Fixed / Static WhatsApp CTA Banner
    if (ctaCountryTitle) {
      const defaultTitle = isEn ? `Planning a Visit to ${cName}?` : `هل تخطط لزيارة ${data.nameAr || ''}؟`;
      const customTitle = isEn 
        ? ((data.ctaTitleEn && data.ctaTitleEn.trim()) || defaultTitle) 
        : ((data.ctaTitle && data.ctaTitle.trim()) || defaultTitle);
      ctaCountryTitle.textContent = customTitle;
    }
    if (ctaCountryDesc) {
      const defaultDesc = isEn 
        ? "Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience." 
        : "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.";
      const customDesc = isEn 
        ? ((data.ctaDescEn && data.ctaDescEn.trim()) || defaultDesc) 
        : ((data.ctaDesc && data.ctaDesc.trim()) || defaultDesc);
      ctaCountryDesc.textContent = customDesc;
    }
    if (ctaWhatsappBtn) {
      const waMsg = isEn ? `Hello Royal Travel, I would like assistance planning my trip to ${cName}` : `مرحباً رويال ترافل، أود المساعدة في تصميم رحلتي إلى ${data.nameAr || ''}`;
      ctaWhatsappBtn.href = `https://wa.me/972535950287?text=${encodeURIComponent(waMsg)}`;
    }

    // Update URL hash
    window.location.hash = countryId;

    if (smoothScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // 7. EVENT LISTENERS & URL ROUTING
  // =========================================================================
  if (btnBackCountries) {
    btnBackCountries.addEventListener('click', (e) => {
      e.preventDefault();
      showOverview();
    });
  }

  if (btnOtherDestinations) {
    btnOtherDestinations.addEventListener('click', (e) => {
      e.preventDefault();
      showOverview();
    });
  }

  const heroScrollDown = document.getElementById('heroScrollDown');
  if (heroScrollDown) {
    heroScrollDown.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector('.faq-content-container') || document.getElementById('destinationsGridView');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Listen to Language Change from i18n switcher
  window.addEventListener('royal:lang-change', () => {
    if (currentCountryId) {
      showCountry(currentCountryId, false);
    } else {
      showOverview(false);
      renderCountriesGrid();
    }
  });

  // Check URL Route (Param & Hash support)
  function checkUrlRoute() {
    const urlParams = new URLSearchParams(window.location.search);
    const queryDest = urlParams.get('dest') || urlParams.get('country');
    const hashDest = window.location.hash.replace('#', '').toLowerCase();

    const targetDest = queryDest || hashDest;

    if (targetDest && destinationData[targetDest]) {
      showCountry(targetDest, false);
    } else {
      showOverview(false);
    }
  }

  // Handle browser back/forward buttons
  window.addEventListener('popstate', () => {
    checkUrlRoute();
  });

  // =========================================================================
  // 8. INITIALIZE PAGE
  // =========================================================================
  loadAllDataFromDatabase();

});
