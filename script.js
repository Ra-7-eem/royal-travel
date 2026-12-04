/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Core Interactivity & Luxury UI Experience
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. HERO SLIDER LOGIC (01 — 03)
  // ==========================================
  const slides = document.querySelectorAll('.hero-slide');
  const counterCurrent = document.getElementById('counterCurrent');
  const sliderCounter = document.getElementById('sliderCounter');
  let currentSlideIndex = 0;
  const totalSlides = slides.length;
  let slideInterval = null;

  const slideData = [
    {
      image: "assets/index/slide-1.jpeg",
      tagline: "Royal Travel",
      title: "من نحن؟",
      description: "نحن محمد دويك ومحمد شويكي، مؤسسين Royal Travel، جمعنا شغفنا بالسفر واكتشاف العالم لنقدم لكم تجارب استثنائية. بخبرة شخصية في زيارة أكثر من 18 دولة، وشهادة وكيل سياحة معتمدة، نعمل على تحويل أحلام السفر إلى واقع. نمنحكم حرية تصميم رحلاتكم يوماً بيوم، واختيار وجهاتكم ومغامراتكم وتجاربكم الخاصة. معنا، لا تكتفي باختيار وجهتك، بل تصنع رحلتك بأسلوبك الخاص."
    },
    {
      image: "assets/index/slide-2.jpeg",
      tagline: "Royal Travel",
      title: "رؤيتنا",
      description: "أن نعيد تعريف مفهوم السفر، ونجعل من كل رحلة تجربة شخصية فريدة تتجاوز حدود زيارة الأماكن إلى اكتشاف العالم بكل ما يحمله من ثقافات ومغامرات ولحظات استثنائية. نطمح إلى أن تصبح Royal Travel اسماً يرتبط بالثقة والتميز والابتكار، ووجهة أولى لكل من يبحث عن رحلة تشبه أحلامه وتعكس شخصيته"
    },
    {
      image: "assets/index/slide-3.jpeg",
      tagline: "Royal Travel",
      title: "لماذا تختار Royal Travel؟",
      description: "لأننا نمنحك حرية تصميم رحلتك كما تحلم بها، وليس الاختيار من بين برامج سياحية تقليدية جاهزة. من خلال موقعنا، يمكنك بناء رحلتك يوماً بيوم، واختيار الوجهات والأنشطة والتجارب التي تناسب اهتماماتك، لتصنع برنامجاً سياحياً متكاملاً مليئاً بالمغامرات والخصوصية واللحظات المميزة."
    }
  ];

  const taglineEl = document.getElementById('heroTagline');
  const titleAccentEl = document.querySelector('.title-accent');
  const heroDescEl = document.getElementById('heroDesc');

  // Enforce high-definition JPEG background images for slides
  slides.forEach((slide, idx) => {
    const imgEl = slide.querySelector('.slide-image');
    if (imgEl && slideData[idx] && slideData[idx].image) {
      imgEl.style.backgroundImage = `url('${slideData[idx].image}')`;
    }
  });

  function getSlideData(index) {
    const keys = [
      { title: 'index.slide1.title', desc: 'index.slide1.desc' },
      { title: 'index.slide2.title', desc: 'index.slide2.desc' },
      { title: 'index.slide3.title', desc: 'index.slide3.desc' }
    ];
    const item = slideData[index];
    const keyPair = keys[index] || keys[0];
    const isI18n = typeof window.RoyalI18n !== 'undefined';
    return {
      image: item ? item.image : '',
      tagline: 'Royal Travel',
      title: isI18n ? window.RoyalI18n.t(keyPair.title, item.title) : item.title,
      description: isI18n ? window.RoyalI18n.t(keyPair.desc, item.description) : item.description
    };
  }

  function goToSlide(index, immediate = false) {
    if (!slides.length) return;
    slides[currentSlideIndex].classList.remove('active');
    currentSlideIndex = (index + totalSlides) % totalSlides;
    slides[currentSlideIndex].classList.add('active');

    // Update counter text (padded with 0)
    if (counterCurrent) {
      counterCurrent.textContent = String(currentSlideIndex + 1).padStart(2, '0');
    }

    // Smoothly update texts if available
    const data = getSlideData(currentSlideIndex);
    if (data && titleAccentEl && heroDescEl) {
      const keys = [
        { title: 'index.slide1.title', desc: 'index.slide1.desc' },
        { title: 'index.slide2.title', desc: 'index.slide2.desc' },
        { title: 'index.slide3.title', desc: 'index.slide3.desc' }
      ];
      const kp = keys[currentSlideIndex] || keys[0];
      titleAccentEl.setAttribute('data-i18n', kp.title);
      heroDescEl.setAttribute('data-i18n', kp.desc);

      if (immediate) {
        if (taglineEl) taglineEl.textContent = data.tagline || 'Royal Travel';
        titleAccentEl.textContent = data.title;
        heroDescEl.textContent = data.description;
        titleAccentEl.style.opacity = '1';
        heroDescEl.style.opacity = '1';
        return;
      }

      if (taglineEl) taglineEl.style.opacity = '0';
      titleAccentEl.style.opacity = '0';
      heroDescEl.style.opacity = '0';

      setTimeout(() => {
        if (taglineEl) {
          taglineEl.textContent = data.tagline || 'Royal Travel';
          taglineEl.style.transition = 'opacity 0.4s ease';
          taglineEl.style.opacity = '1';
        }
        titleAccentEl.textContent = data.title;
        heroDescEl.textContent = data.description;
        titleAccentEl.style.transition = 'opacity 0.4s ease';
        heroDescEl.style.transition = 'opacity 0.4s ease';
        titleAccentEl.style.opacity = '1';
        heroDescEl.style.opacity = '1';
      }, 250);
    }
  }

  // Force first slide update immediately on load with correct language
  goToSlide(0, true);

  // Listen to language switch to re-render slide in target language
  window.addEventListener('royal:lang-change', () => {
    goToSlide(currentSlideIndex, true);
  });

  function nextSlide() {
    goToSlide(currentSlideIndex + 1);
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideInterval = setInterval(nextSlide, 14000);
  }

  function stopAutoSlide() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  if (sliderCounter) {
    sliderCounter.addEventListener('click', () => {
      nextSlide();
      startAutoSlide(); // Reset timer on manual click
    });
  }

  // Mobile Touch Swipe Support for Hero Slider
  const heroSection = document.getElementById('home');
  if (heroSection) {
    let touchStartX = 0;
    let touchEndX = 0;
    heroSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    heroSection.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          goToSlide(currentSlideIndex - 1);
        } else {
          nextSlide();
        }
        startAutoSlide();
      }
    }, { passive: true });
  }

  startAutoSlide();

  // ==========================================
  // 2. MOBILE NAVIGATION TOGGLE
  // ==========================================
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking nav links
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
      }
    });
  }

  // ==========================================
  // 3. SMOOTH NAVIGATION & ACTION BUTTONS
  // ==========================================
  const customTripCard = document.getElementById('custom-trip');
  const destContainer = document.getElementById('destinations');

  const heroSecondaryBtn = document.getElementById('heroSecondaryBtn');
  if (heroSecondaryBtn && destContainer) {
    heroSecondaryBtn.addEventListener('click', () => {
      destContainer.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Card 1 Navigation to Custom Trip Planner (صمّم رحلتك الخاصة)
  if (customTripCard) {
    customTripCard.addEventListener('click', (e) => {
      if (!e.target.closest('a')) {
        window.location.href = 'custom-trip.html';
      }
    });
  }

  // Card 2 Navigation to Packages & Offers
  const cardPackages = document.getElementById('cardPackages');
  if (cardPackages) {
    cardPackages.addEventListener('click', (e) => {
      if (!e.target.closest('a')) {
        window.location.href = 'packages.html';
      }
    });
  }

  // Card 3 Navigation to FAQ
  const cardFaq = document.getElementById('cardFaq');
  if (cardFaq) {
    cardFaq.addEventListener('click', (e) => {
      if (!e.target.closest('a')) {
        window.location.href = 'faq.html';
      }
    });
  }

  // Card 4 Navigation to Reviews
  const cardReviews = document.getElementById('cardReviews');
  if (cardReviews) {
    cardReviews.addEventListener('click', (e) => {
      if (!e.target.closest('a')) {
        window.location.href = 'reviews.html';
      }
    });
  }

  // ==========================================
  // 4. SUPPORT & CONTACT WHATSAPP FORM
  // ==========================================
  const supportForm = document.getElementById('supportWhatsappForm');
  const supportName = document.getElementById('supportName');
  const supportPhone = document.getElementById('supportPhone');
  const supportVisitDate = document.getElementById('supportVisitDate');
  const supportVisitTime = document.getElementById('supportVisitTime');
  const supportMessage = document.getElementById('supportMessage');
  const btnSubmitSupport = document.getElementById('btnSubmitSupport');

  // Set min date to today for visit date input
  if (supportVisitDate) {
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      supportVisitDate.min = todayStr;
    } catch (e) {}
  }

  if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = supportName ? supportName.value.trim() : '';
      const phoneVal = supportPhone ? supportPhone.value.trim() : '';
      const visitDateVal = supportVisitDate ? supportVisitDate.value.trim() : '';
      const visitTimeVal = supportVisitTime ? supportVisitTime.value.trim() : '';
      const messageVal = supportMessage ? supportMessage.value.trim() : '';

      // Validation
      if (!nameVal) {
        if (supportName) {
          supportName.focus();
          supportName.style.borderColor = '#e53e3e';
          setTimeout(() => { supportName.style.borderColor = ''; }, 2500);
        }
        return;
      }

      if (!messageVal) {
        if (supportMessage) {
          supportMessage.focus();
          supportMessage.style.borderColor = '#e53e3e';
          setTimeout(() => { supportMessage.style.borderColor = ''; }, 2500);
        }
        return;
      }

      const isEn = typeof window.RoyalI18n !== 'undefined' && window.RoyalI18n.lang === 'en';

      // Format appointment / visit line if specified
      let appointmentWaLine = '';
      if (visitDateVal && visitTimeVal) {
        appointmentWaLine = isEn
          ? `📅 Preferred Consultation: ${visitDateVal} at ${visitTimeVal}`
          : `📅 موعد الزيارة المفضل: ${visitDateVal} في تمام الساعة ${visitTimeVal}`;
      } else if (visitDateVal) {
        appointmentWaLine = isEn
          ? `📅 Preferred Date: ${visitDateVal}`
          : `📅 اليوم المفضل للزيارة: ${visitDateVal}`;
      } else if (visitTimeVal) {
        appointmentWaLine = isEn
          ? `⏰ Preferred Time: ${visitTimeVal}`
          : `⏰ الوقت المفضل للزيارة / التواصل: ${visitTimeVal}`;
      }

      // Format clean luxury message
      const formattedMessage = isEn
        ? `Hello Royal Travel & Tourism,\nI would like to request a travel consultation via the website:\n\n👤 Name: ${nameVal}\n📱 Contact Number: ${phoneVal || 'Not specified'}\n${appointmentWaLine ? `${appointmentWaLine}\n` : ''}💬 Inquiries & Details:\n${messageVal}`
        : `مرحباً رويال للسياحة والسفر،\nأود حجز استشارة سياحية عبر الموقع الإلكتروني:\n\n👤 الاسم: ${nameVal}\n📱 رقم التواصل: ${phoneVal || 'غير محدد'}\n${appointmentWaLine ? `${appointmentWaLine}\n` : ''}💬 تفاصيل الاستفسار والزيارة:\n${messageVal}`;

      // Open in WhatsApp with official business phone number
      const whatsappUrl = `https://wa.me/972535950287?text=${encodeURIComponent(formattedMessage)}`;
      window.open(whatsappUrl, '_blank');

      const inquiryCode = 'RY-INQ-' + Math.floor(1000 + Math.random() * 9000);
      const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);

      // Record lead in MySQL backend
      if (typeof fetch === 'function') {
        fetch('api/requests.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code: inquiryCode,
            type: 'inquiry',
            destination: 'استفسارات واستشارات سياحية',
            customerName: nameVal,
            customerPhone: phoneVal || 'واتساب',
            dateFrom: visitDateVal || null,
            visitDate: visitDateVal || '',
            visitTime: visitTimeVal || '',
            notes: messageVal
          })
        }).catch(() => {});
      }

      // Visual feedback
      if (btnSubmitSupport) {
        const originalContent = btnSubmitSupport.innerHTML;
        btnSubmitSupport.innerHTML = `<span>تم التحويل إلى واتساب ✓</span>`;
        btnSubmitSupport.style.background = '#25D366';
        btnSubmitSupport.style.color = '#ffffff';

        setTimeout(() => {
          btnSubmitSupport.innerHTML = originalContent;
          btnSubmitSupport.style.background = '';
          btnSubmitSupport.style.color = '';
        }, 3000);
      }
    });
  }

});
