/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Core Internationalization (i18n) Engine
 * Arabic (ar) <-> English (en) Full Site Support
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'royal_lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'ar';

  const DICTIONARY = {
    ar: {
      // Common Navigation
      'nav.home': 'الرئيسية',
      'nav.destinations': 'الوجهات',
      'nav.customTrip': 'رحلتك الخاصة',
      'nav.packages': 'باقات وعروض',
      'nav.faq': 'الأسئلة الشائعة',
      'nav.reviews': 'آراء العملاء',
      'nav.startPlanning': 'ابدأ التخطيط',
      'nav.switchLang': 'English',
      'nav.back': 'العودة',
      'nav.backToHome': 'العودة للصفحة الرئيسية',

      // Hero / Common
      'brand.name': 'رويال للسياحة والسفر',
      'brand.sub': 'ROYAL TRAVEL',
      'brand.signature': 'Your Journey, Our Signature',
      'brand.signatureAr': 'رويال للسياحة والسفر — رحلتك، بصمتنا الخاصة.',
      'brand.devCredit': 'تصميم وتطوير Growth Upsell',
      'trip.brandAr': 'رويال للسياحة والسفر',
      'packages.slogan': 'وجهتك علينا... وتجربتك رويال.',
      'common.exploreMore': 'اكتشف المزيد',
      'common.contactUs': 'تواصل معنا',
      'common.whatsapp': 'واتساب',
      'common.send': 'إرسال',
      'common.next': 'التالي',
      'common.prev': 'السابق',
      'common.days': 'أيام',
      'common.nights': 'ليالٍ',

      // Index Page
      'index.heroTagline': 'Royal Travel',
      'index.slide1.title': 'من نحن؟',
      'index.slide1.desc': 'نحن محمد دويك ومحمد شويكي، مؤسسين Royal Travel، جمعنا شغفنا بالسفر واكتشاف العالم لنقدم لكم تجارب استثنائية. بخبرة شخصية في زيارة أكثر من 18 دولة، وشهادة وكيل سياحة معتمدة، نعمل على تحويل أحلام السفر إلى واقع. نمنحكم حرية تصميم رحلاتكم يوماً بيوم، واختيار وجهاتكم ومغامراتكم وتجاربكم الخاصة. معنا، لا تكتفي باختيار وجهتك، بل تصنع رحلتك بأسلوبك الخاص.',
      'index.slide2.title': 'رؤيتنا',
      'index.slide2.desc': 'أن نعيد تعريف مفهوم السفر، ونجعل من كل رحلة تجربة شخصية فريدة تتجاوز حدود زيارة الأماكن إلى اكتشاف العالم بكل ما يحمله من ثقافات ومغامرات ولحظات استثنائية. نطمح إلى أن تصبح Royal Travel اسماً يرتبط بالثقة والتميز والابتكار، ووجهة أولى لكل من يبحث عن رحلة تشبه أحلامه وتعكس شخصيته',
      'index.slide3.title': 'لماذا تختار Royal Travel؟',
      'index.slide3.desc': 'لأننا نمنحك حرية تصميم رحلتك كما تحلم بها، وليس الاختيار من بين برامج سياحية تقليدية جاهزة. من خلال موقعنا، يمكنك بناء رحلتك يوماً بيوم، واختيار الوجهات والأنشطة والتجارب التي تناسب اهتماماتك، لتصنع برنامجاً سياحياً متكاملاً مليئاً بالمغامرات والخصوصية واللحظات المميزة.',
      'index.heroBtnPlan': 'اكتشف رحلتك الخاصة',
      'index.heroBtnExplore': 'تصفح الوجهات',
      'index.heroBottomTag': 'اكتشف عالماً من التفاصيل',

      // Index Cards
      'index.card1.title': 'صمّم رحلتك الخاصة',
      'index.card1.desc': 'اختر وجهتك، وخصص تفاصيل رحلتك كما تحب.',
      'index.card2.title': 'باقات وعروض',
      'index.card2.desc': 'اكتشف أفضل الباقات والعروض الحصرية لرحلاتك حول العالم.',
      'index.card3.title': 'أسئلة شائعة',
      'index.card3.desc': 'كل ما تحتاج إلى معرفته عن رحلتك، في مكان واحد.',
      'index.card4.title': 'آراء العملاء',
      'index.card4.desc': 'تجارب حقيقية وانطباعات استثنائية من مسافري رويال للسياحة والسفر.',

      // Index Contact Form
      'index.support.badge': 'تواصل معنا — الدعم والمساعدة',
      'index.support.heading': 'استفساراتك واستشاراتك<br><span class="heading-gold">السياحية</span>',
      'index.support.desc': 'هل ترغب بمعرفة المزيد عن إحدى وجهاتنا السياحية أو باقاتنا؟ أو تود حجز استشارة خاصة لمناقشة تفاصيل رحلتك القادمة؟<br><br>يسعد فريق Royal Travel بالإجابة عن استفساراتك، وتقديم المشورة المناسبة، ومساعدتك في اختيار التجربة السياحية التي تلبي تطلعاتك.',
      'index.support.locationLabel': 'مقر الشركة',
      'index.support.locationVal': 'القدس - الاصفهاني 15 - طابق 3',
      'index.support.emailLabel': 'البريد الإلكتروني',
      'index.support.formIntro': 'تواصل مع مستشارينا، ودعنا نساعدك في التخطيط لرحلتك القادمة.',
      'index.support.name': 'الاسم',
      'index.support.namePlh': 'اسمك الكريم',
      'index.support.phone': 'رقم الهاتف',
      'index.support.phonePlh': 'رقم هاتفك أو الواتساب',
      'index.support.date': 'اليوم المفضل للزيارة / الاستشارة',
      'index.support.time': 'الوقت المفضل',
      'index.support.msg': 'كيف نقدر نساعدك؟',
      'index.support.msgPlh': 'اكتب سؤالك أو تفاصيل استفسارك حول وجهتك ورحلتك...',
      'index.support.submitBtn': 'تواصل مع الدعم عبر واتساب',
      'index.copyright': '© رويال للسياحة والسفر — جميع الحقوق محفوظة',

      // Reviews Page
      'reviews.heroBadge': 'آراء وتجارب العملاء',
      'reviews.heroTitle': 'آراء العملاء',
      'reviews.heroSub': 'تجارب حقيقية ورسائل صادقة شاركنا إياها مسافرونا بعد عودتهم من رحلاتهم',
      'reviews.chatHeaderTitle': 'رويال للسياحة والسفر',
      'reviews.chatHeaderSub': 'متصل الآن • آراء المسافرين بعد الرحلة',
      'reviews.datePill': 'رسائل وتجارب العملاء الموثقة عبر واتساب',
      'reviews.r1.sender': 'هوديا وعائلتها',
      'reviews.r1.tag': 'رحلة عائلية مثالية',
      'reviews.r1.text': 'يسلم إيديك خيا، بارك الله فيك ع كل شي، الله يرزقك يا رب.\nعنجد كل إشي كان مثالي وروعة، الطقس، الأوتيل وكل الفعاليات، والناس اللي بتشتغل معهم هي وأولادها.\nأحلى عن هيك منلاقيش.\nهوديا بتشكرك كتير كتير. ❤',
      'reviews.r2.sender': 'عميل رويال',
      'reviews.r2.tag': 'مصداقية وخدمة راقية',
      'reviews.r2.text': 'الحمدلله اشي كان بيجنن الله يباركلك بكل قرش اخدتو شكرا كتير على المصداقية وعلى الخدمة.',
      'reviews.r3.sender': 'مسافرة رويال',
      'reviews.r3.tag': 'خدمة VIP وأوتيل وفيلا',
      'reviews.r3.text': 'حابه أحكيلكم يسلمو إيديكم جدا، الرحله كتير حلوه ومميزه وانتو كتير متعاونين، وكل اشي كان حلو وتنظيم مرتب، وأكيد إذا راح نسافر بس معكم. جدا رحله حلوه ومميزه بكل اشي فيها أوتيل وفيلا والخدمه VIP كانت 🌸',
      'reviews.r4.sender': 'مسافر رويال',
      'reviews.r4.tag': 'تجربة ممتازة 100%',
      'reviews.r4.text': 'الحمدلله الصراحة، كلو كان تمام الحمدلله.\nبارك الله فيك على كلشي يا غالي، بتستاهل كل شيكل حلال زلال عليك ❤️',
      'reviews.r5.sender': 'مسافر رويال',
      'reviews.r5.tag': 'فندق Riu وشوفير خاص',
      'reviews.r5.text': 'الرحلة كانت بتجنّن\nكل إشي كان منظم ومرتب وعلى أعلى مستوى! انبسطنا كثير وكانت تجربة بتفوق التوقعات.\nوشكر خاص للشوفير على لطفه وتعاونه 🙏🏻🙏🏻🙏🏻\nوالفنادق اللي أخدناها كانت واو وبالذات الـ Riu بهبل وكلشي بيرفكت فيه.\nعنجد فوق التوقعات مش كلمة.',
      'reviews.r6.sender': 'مسافر رويال',
      'reviews.r6.tag': 'تنظيم طيران وفنادق وإرشاد',
      'reviews.r6.text': 'لاااا تعليق صراحة، أول إشي حجز طيران مرتب، لأنه مكاتب تانية بحجزوا بدون حجز كرسي عند بعض.\nوالمرشد صراحة عنجد هيك معاملة واحترام فش.\nوبالنسبة إلك عنجد شكراً عالترتيب والاهتمام لآخر نقطة.\nاختيار الفندق، نظافة والأكل، احترام العمال، النا، كل إشي مرتب. كان الرحلات ما عليها تعليق سلبي بالمرة، عنجد تسلم ❤️',
      'reviews.ctaTitle': 'أعجبتك تجارب عملائنا؟ <span>خطط لرحلتك القادمة معنا</span>',
      'reviews.ctaDesc': 'تواصل مع مستشار السفر في رويال مباشرة لمناقشة وجهتك وتصميم برنامج سياحي خاص يلبي رغباتك بأعلى معايير الراحة والاهتمام.',
      'reviews.ctaWhatsapp': 'تواصل عبر واتساب',
      'reviews.ctaPlan': 'صمّم رحلتك الخاصة',

      // Packages Page
      'packages.topTag': 'باقات وعروض',
      'packages.heroTitle': 'اكتشف أجمل الرحلات',
      'packages.heroSub': 'وجهات جاهزة بتفاصيل واضحة، اختر رحلتك واحجز بخطوة واحدة.',
      'packages.scrollDown': 'استكشف الباقات والعروض',
      'packages.feat1': 'دعم فني 24 ساعة',
      'packages.feat2': 'طيران مريح ومباشر',
      'packages.feat3': 'فنادق مختارة بعناية',
      'packages.feat4': 'تنقلات خاصة ومريحة',
      'packages.filterAll': 'جميع الوجهات',
      'packages.currentOffers': 'العروض الحالية',
      'packages.disclaimer': 'تفاصيل العرض كما هي موضحة في نافذة الرحلة. الأسعار والتواريخ قابلة للتغيير حسب التوفّر.',
      'packages.royalPick': 'مختارة من رويال',
      'packages.accDates': 'التواريخ',
      'packages.accHotel': 'الفندق والإقامة',
      'packages.accStayDates': 'تاريخ الإقامة',
      'packages.accFlight': 'الطيران',
      'packages.accServices': 'خدمات أخرى',
      'packages.bookNow': 'احجز الآن',
      'packages.bookBtn': 'احجز هذه الباقة',
      'packages.detailsBtn': 'عرض التفاصيل',
      'packages.priceFrom': 'ابتداءً من',
      'packages.perPerson': 'للشخص',

      // FAQ Page
      'faq.heroTitle': 'الأسئلة الشائعة',
      'faq.heroSub': 'أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك قبل الانطلاق',
      'faq.scrollDown': 'استكشف الوجهات والأسئلة',
      'faq.searchPlh': 'ابحث عن سؤال أو معلومة...',
      'faq.exploreOther': 'استكشاف وجهات أخرى',
      'faq.cardBtn': 'الأسئلة الشائعة',
      'faq.emptyDestinations': 'لا توجد وجهات مسجلة حالياً في قسم الأسئلة الشائعة.',
      'faq.emptyQuestions': 'لا توجد أسئلة شائعة مسجلة لهذه الوجهة حالياً. سيتم تحديثها قريباً من قبل إدارة رويال.',
      'faq.ctaDesc': 'دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.',
      'faq.waMessage': 'مرحباً رويال ترافل، أود المساعدة في تصميم رحلتي إلى ',

      // Custom Trip Page
      'trip.topTag': 'ROYAL - رويال للسياحة والسفر',
      'trip.heroTitle': 'صمّم رحلتك الخاصة',
      'trip.heroSub': 'اختر وجهتك وفندقك وأنشطة كل يوم، ونحن نرتّب لك تجربة ملكية متكاملة بأدق التفاصيل.',
      'trip.step1': 'بيانات الرحلة',
      'trip.step2': 'برنامج رحلتك',
      'trip.step3': 'صمّم رحلتك',
      'trip.step4': 'مراجعة وتأكيد',
      'trip.pickDest': 'اختر الوجهة',
      'trip.duration': 'مدة الرحلة (الأيام والليالي)',
      'trip.dates': 'موعد السفر المقترح',
      'trip.budget': 'مستوى الميزانية التقديرية للفرد',
      'trip.travelers': 'عدد المسافرين',
      'trip.adults': 'البالغون',
      'trip.kids': 'الأطفال',
      'trip.passport': 'جواز السفر',
      'trip.suggestedProg': 'البرنامج المقترح',
      'trip.customProg': 'صمّم رحلتك بنفسك',
      'trip.addHotel': 'إضافة مكان إقامة آخر',
      'trip.sendOrder': 'إرسال تفاصيل الرحلة عبر واتساب'
    },

    en: {
      // Common Navigation
      'nav.home': 'Home',
      'nav.destinations': 'Destinations',
      'nav.customTrip': 'Custom Trip',
      'nav.packages': 'Packages & Offers',
      'nav.faq': 'FAQ',
      'nav.reviews': 'Client Reviews',
      'nav.startPlanning': 'Plan Your Trip',
      'nav.switchLang': 'العربية',
      'nav.back': 'Back',
      'nav.backToHome': 'Back to Homepage',

      // Hero / Common
      'brand.name': 'Royal Travel & Tourism',
      'brand.sub': 'ROYAL TRAVEL',
      'brand.signature': 'Your Journey, Our Signature',
      'brand.signatureAr': 'Royal Travel — Your Journey, Our Signature',
      'brand.devCredit': 'Designed & Developed by Growth Upsell',
      'trip.brandAr': 'Travel & Tourism',
      'packages.slogan': 'Your destination with us... Your experience is Royal.',
      'common.exploreMore': 'Explore More',
      'common.contactUs': 'Contact Us',
      'common.whatsapp': 'WhatsApp',
      'common.send': 'Send',
      'common.next': 'Next',
      'common.prev': 'Previous',
      'common.days': 'Days',
      'common.nights': 'Nights',

      // Index Page
      'index.heroTagline': 'Royal Travel',
      'index.slide1.title': 'About Us',
      'index.slide1.desc': 'We are Mohammad Dweik and Mohammad Shweiki, founders of Royal Travel. Driven by our lifelong passion for world exploration, with personal travel experience across 18+ nations and certified travel agency licensure, we turn your travel dreams into reality. We grant you complete freedom to tailor your journeys day by day, handpick adventures, and craft private experiences tailored to your distinctive taste.',
      'index.slide2.title': 'Our Vision',
      'index.slide2.desc': 'To redefine the concept of travel, transforming every trip into an exquisite, deeply personalized experience. Travel transcends merely visiting destinations—it is about discovering diverse cultures, embracing thrill, and making lifetime memories. We aspire for Royal Travel to be the first name in trust, elegance, and distinction.',
      'index.slide3.title': 'Why Choose Royal Travel?',
      'index.slide3.desc': 'Because we give you full creative freedom to design your vacation exactly as you envision it, rather than settling for rigid standard tours. Through our platform, you can customize itineraries day-by-day, selecting accommodations, excursions, and activities that match your desires with peerless luxury and privacy.',
      'index.heroBtnPlan': 'Design Your Custom Trip',
      'index.heroBtnExplore': 'Browse Destinations',
      'index.heroBottomTag': 'Discover A World of Details',

      // Index Cards
      'index.card1.title': 'Design Your Custom Trip',
      'index.card1.desc': 'Choose your destination and tailor your itinerary exactly as you desire.',
      'index.card2.title': 'Packages & Offers',
      'index.card2.desc': 'Discover premier packages and exclusive curated offers worldwide.',
      'index.card3.title': 'Frequently Asked Questions',
      'index.card3.desc': 'Everything you need to know about your journey in one place.',
      'index.card4.title': 'Client Reviews',
      'index.card4.desc': 'Authentic stories and genuine experiences from Royal Travel travelers.',

      // Index Contact Form
      'index.support.badge': 'Contact Us — Support & Assistance',
      'index.support.heading': 'Your Inquiries & Travel<br><span class="heading-gold">Consultations</span>',
      'index.support.desc': 'Would you like to know more about our destinations or packages? Or schedule a consultation to plan your upcoming trip?<br><br>Our expert advisors at Royal Travel are always here to provide dedicated assistance and answer all your inquiries.',
      'index.support.locationLabel': 'Headquarters',
      'index.support.locationVal': 'Jerusalem - Al-Asfahani 15 - 3rd Floor',
      'index.support.emailLabel': 'Email Address',
      'index.support.formIntro': 'Connect with our advisors, and let us help you plan your next journey.',
      'index.support.name': 'Full Name',
      'index.support.namePlh': 'Your full name',
      'index.support.phone': 'Phone Number',
      'index.support.phonePlh': 'Your phone or WhatsApp number',
      'index.support.date': 'Preferred Consultation Date',
      'index.support.time': 'Preferred Time',
      'index.support.msg': 'How Can We Assist You?',
      'index.support.msgPlh': 'Write your questions or vacation details...',
      'index.support.submitBtn': 'Connect with Support on WhatsApp',
      'index.copyright': '© Royal Travel & Tourism — All Rights Reserved',

      // Reviews Page
      'reviews.heroBadge': 'Client Stories & Feedback',
      'reviews.heroTitle': 'Client Reviews',
      'reviews.heroSub': 'Authentic feedback and heartfelt messages shared by our travelers after returning from their journeys',
      'reviews.chatHeaderTitle': 'Royal Travel & Tourism',
      'reviews.chatHeaderSub': 'Online • Post-Trip Customer Feedback',
      'reviews.datePill': 'Verified WhatsApp Traveler Reviews',
      'reviews.r1.sender': 'Hodia & Her Family',
      'reviews.r1.tag': 'Perfect Family Vacation',
      'reviews.r1.text': 'Bless your hands brother, thank you so much for everything, may God grant you abundant blessings.\nTruly everything was flawless and magnificent: the weather, the hotel, all activities, and the lovely team you work with.\nWe could never find anything more wonderful.\nHodia thanks you very very much! ❤',
      'reviews.r2.sender': 'Royal Traveler',
      'reviews.r2.tag': 'Integrity & Luxury Service',
      'reviews.r2.text': 'Praise be to God, everything was breathtaking. May God bless every penny you earned. Thank you so much for your complete honesty and top-notch service.',
      'reviews.r3.sender': 'Royal Traveler',
      'reviews.r3.tag': 'VIP Service, Hotel & Villa',
      'reviews.r3.text': 'I wanted to thank you wholeheartedly. The journey was remarkably sweet and unique, and you were extremely helpful. Organization was immaculate, and we will definitely travel exclusively with you. A truly special journey in every aspect: the hotel, private villa, and genuine VIP service 🌸',
      'reviews.r4.sender': 'Royal Traveler',
      'reviews.r4.tag': '100% Exceptional Experience',
      'reviews.r4.text': 'Praise be to God, honestly everything was completely flawless.\nMay God bless you for everything dear brother, you truly deserve every Shekel fair and square ❤️',
      'reviews.r5.sender': 'Royal Traveler',
      'reviews.r5.tag': 'Riu Luxury Resort & Private Chauffeur',
      'reviews.r5.text': 'The trip was simply astonishing!\nEverything was meticulously organized to the highest standard. We had so much joy and the experience exceeded all expectations.\nSpecial gratitude to the chauffeur for his utmost kindness and cooperation 🙏🏻🙏🏻🙏🏻\nThe hotels chosen were phenomenal, especially the Riu—simply mind-blowing and every detail was perfect.\nTruly far beyond expectations!',
      'reviews.r6.sender': 'Royal Traveler',
      'reviews.r6.tag': 'Flights, Luxury Stays & Private Guide',
      'reviews.r6.text': 'Honestly, no words can do justice! First, the flight booking was pristine, unlike other agencies that book separated seats.\nThe private guide provided unmatched courtesy and respect.\nAnd as for you, heartfelt thanks for the organization and attention down to the very last detail.\nHotel selection, cleanliness, gourmet food, hospitality—everything was top tier without a single negative remark. Truly thank you ❤️',
      'reviews.ctaTitle': 'Inspired by our travelers\' stories? <span>Plan your next journey with us</span>',
      'reviews.ctaDesc': 'Connect directly with a Royal Travel concierge to discuss your preferred destination and design a custom itinerary with uncompromised comfort and prestige.',
      'reviews.ctaWhatsapp': 'Chat on WhatsApp',
      'reviews.ctaPlan': 'Design Your Custom Trip',

      // Packages Page
      'packages.topTag': 'Packages & Offers',
      'packages.heroTitle': 'Discover Exceptional Journeys',
      'packages.heroSub': 'Ready-curated destinations with transparent details. Choose your journey and reserve with confidence.',
      'packages.scrollDown': 'Explore Packages & Offers',
      'packages.feat1': '24/7 Concierge Support',
      'packages.feat2': 'Direct & Comfortable Flights',
      'packages.feat3': 'Handpicked Luxury Hotels',
      'packages.feat4': 'Private VIP Transfers',
      'packages.filterAll': 'All Destinations',
      'packages.currentOffers': 'Current Offers',
      'packages.disclaimer': 'Offer details as displayed in the trip overview. Prices and dates are subject to availability.',
      'packages.royalPick': 'Selected by Royal',
      'packages.accDates': 'Dates & Itinerary',
      'packages.accHotel': 'Hotel & Stay',
      'packages.accStayDates': 'Stay Dates',
      'packages.accFlight': 'Flight Details',
      'packages.accServices': 'Included Services',
      'packages.bookNow': 'Book Now',
      'packages.bookBtn': 'Book This Package',
      'packages.detailsBtn': 'View Details',
      'packages.priceFrom': 'Starting From',
      'packages.perPerson': 'Per Person',

      // FAQ Page
      'faq.heroTitle': 'Frequently Asked Questions',
      'faq.heroSub': 'Essential questions and comprehensive answers to assist you before embarking',
      'faq.scrollDown': 'Explore Destinations & Questions',
      'faq.searchPlh': 'Search for a question or information...',
      'faq.exploreOther': 'Explore Other Destinations',
      'faq.cardBtn': 'FAQ',
      'faq.emptyDestinations': 'No destinations currently registered in the FAQ section.',
      'faq.emptyQuestions': 'No FAQs are currently registered for this destination. They will be updated shortly by the Royal concierge.',
      'faq.ctaDesc': 'Let the Royal Travel team help design your itinerary and select premier hotels, villas, and activities for a seamless royal experience.',
      'faq.waMessage': 'Hello Royal Travel, I would like assistance planning my trip to ',

      // Custom Trip Page
      'trip.topTag': 'ROYAL - Travel & Tourism',
      'trip.heroTitle': 'Design Your Custom Trip',
      'trip.heroSub': 'Select your destination, hotel, and daily activities, while we curate a seamless royal experience down to the finest detail.',
      'trip.step1': 'Trip Details',
      'trip.step2': 'Trip Program',
      'trip.step3': 'Design Your Itinerary',
      'trip.step4': 'Review & Confirm',
      'trip.pickDest': 'Select Destination',
      'trip.duration': 'Duration (Days & Nights)',
      'trip.dates': 'Proposed Travel Dates',
      'trip.budget': 'Estimated Budget Tier Per Person',
      'trip.travelers': 'Travelers Count',
      'trip.adults': 'Adults',
      'trip.kids': 'Children',
      'trip.passport': 'Passport Type',
      'trip.suggestedProg': 'Suggested Program',
      'trip.customProg': 'Design It Yourself',
      'trip.addHotel': 'Add Another Accommodation',
      'trip.sendOrder': 'Submit Trip Details via WhatsApp'
    }
  };

  /**
   * Get translation for a key
   */
  function t(key, fallback) {
    const dict = DICTIONARY[currentLang] || DICTIONARY.ar;
    return dict[key] !== undefined ? dict[key] : (fallback || key);
  }

  /**
   * Apply language to DOM
   */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    localStorage.setItem(STORAGE_KEY, currentLang);

    const isLtr = currentLang === 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = isLtr ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('data-lang', currentLang);

    if (isLtr) {
      document.body.classList.add('royal-ltr');
    } else {
      document.body.classList.remove('royal-ltr');
    }

    // 1. Text elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) {
        if (val.includes('<') && val.includes('>')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // 2. Placeholder elements with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    // 3. Title / Aria elements with data-i18n-title
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      const val = t(key);
      if (val) {
        el.setAttribute('title', val);
        el.setAttribute('aria-label', val);
      }
    });

    // 4. Update any Language Switch Button code & tooltip in navbar
    document.querySelectorAll('.lang-switch-btn').forEach(btn => {
      const codeSpan = btn.querySelector('.lang-switch-code');
      const langCode = currentLang === 'ar' ? 'AR' : 'EN';
      if (codeSpan) {
        codeSpan.textContent = langCode;
      }
      btn.setAttribute('title', currentLang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية');
      btn.setAttribute('aria-label', currentLang === 'ar' ? 'Switch to English' : 'التحويل إلى العربية');
    });

    // 5. Dispatch global event for page-specific JS modules
    window.dispatchEvent(new CustomEvent('royal:lang-change', { detail: { lang: currentLang } }));
  }

  /**
   * Toggle between Arabic and English
   */
  function toggleLanguage() {
    const nextLang = currentLang === 'ar' ? 'en' : 'ar';
    applyLanguage(nextLang);
  }

  // Auto-init once DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      applyLanguage(currentLang);
    });
  } else {
    applyLanguage(currentLang);
  }

  // Global click delegator for lang switch button
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.lang-switch-btn');
    if (btn) {
      e.preventDefault();
      toggleLanguage();
    }
  });

  // Expose API globally
  window.RoyalI18n = {
    get lang() { return currentLang; },
    set lang(l) { applyLanguage(l); },
    t: t,
    apply: applyLanguage,
    toggle: toggleLanguage,
    dictionary: DICTIONARY
  };
})();
