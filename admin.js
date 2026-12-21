/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Admin Dashboard Controller (admin.js) - v9.0
 * Handles published offers view, edit/delete actions, transit fields toggle, and modal popup form
 */

document.addEventListener('DOMContentLoaded', () => {

  // HTML escaping helper to prevent XSS and template injection
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Default Seed Offers with complete rich flight & hotel details
  const DEFAULT_ADMIN_OFFERS = [
    {
      id: 'batumi',
      offer_key: 'batumi',
      destName: 'باتومي، جورجيا',
      region: 'جورجيا',
      dateFrom: '2026-12-02',
      dateTo: '2026-12-07',
      days: '6',
      nights: '5',
      hotelName: 'Euphoria Hotel',
      stars: 5,
      roomType: 'غرفة ستاندر',
      price: '2850',
      currency: 'ILS',
      priceSub: 'للفرد الواحد بالغرفة الزوجية',
      flightType: 'مباشر',
      airline: 'الخطوط الجورجية',
      coverImg: '',
      directDeptFrom: 'TLV',
      directDeptTo: 'BUS',
      directDeptDate: '2 ديسمبر',
      directDeptTime: '10:30',
      directDeptDuration: 'ساعتان و 20 دقيقة',
      directRetFrom: 'BUS',
      directRetTo: 'TLV',
      directRetDate: '7 ديسمبر',
      directRetTime: '16:45',
      directRetDuration: 'ساعتان و 20 دقيقة',
      directFlightDuration: 'ساعتان و 20 دقيقة',
      baggage: '20',
      handBaggage: '7',
      transfer: 'ذهاب وإياب',
      hotelImages: [],
      servicesList: ['فطور يومي مشمول', 'تنقلات خاصة من وإلى المطار', 'تأمين سفر متكامل', 'مرشد سياحي باللغة العربية'],
      cancelTerms: []
    },
    {
      id: 'mauritius',
      offer_key: 'mauritius',
      destName: 'موريشيوس',
      region: 'المحيط الهندي',
      dateFrom: '2026-12-12',
      dateTo: '2026-12-19',
      days: '8',
      nights: '7',
      hotelName: 'Veranda Palmar Beach Hotel',
      stars: 4,
      roomType: 'غرفة كومفورت',
      price: '8900',
      currency: 'ILS',
      priceSub: 'شامل الإيواء بالفندق والضريبة',
      flightType: 'ترانزيت',
      airline: 'طيران الإمارات',
      coverImg: '',
      transitLeg1From: 'TLV',
      transitLeg1To: 'DXB',
      transitLeg1Date: '12 ديسمبر',
      transitLeg1Time: '18:00',
      transitLeg1Duration: '3 ساعات',
      transitLeg2From: 'DXB',
      transitLeg2To: 'MRU',
      transitLeg2Date: '12 ديسمبر',
      transitLeg2Time: '02:30',
      transitLeg2Duration: '6 ساعات',
      transitLeg3From: 'MRU',
      transitLeg3To: 'DXB',
      transitLeg3Date: '19 ديسمبر',
      transitLeg3Time: '11:00',
      transitLeg3Duration: '6 ساعات',
      transitLeg4From: 'DXB',
      transitLeg4To: 'TLV',
      transitLeg4Date: '19 ديسمبر',
      transitLeg4Time: '20:15',
      transitLeg4Duration: '3 ساعات',
      transitTotalLayover: 'ساعتان و 30 دقيقة',
      transitTotalFlight: '9 ساعات',
      baggage: '23',
      handBaggage: '7',
      transfer: 'ذهاب وإياب',
      hotelImages: [],
      servicesList: ['إقامة شاملة كلياً All Inclusive', 'رياضات مائية شاطئية مجانية', 'استقبال وتوديع VIP'],
      cancelTerms: []
    },
    {
      id: 'zanzibar',
      offer_key: 'zanzibar',
      destName: 'زنجبار',
      region: 'تنزانيا',
      dateFrom: '2026-12-15',
      dateTo: '2026-12-22',
      days: '8',
      nights: '7',
      hotelName: 'Riu Jambo Resort',
      stars: 4,
      roomType: 'غرفة مطلة على المحيط',
      price: '7800',
      currency: 'ILS',
      priceSub: 'شامل كلياً وجبات ومشروبات 24 ساعة',
      flightType: 'ترانزيت',
      airline: 'الخطوط الإثيوبية',
      coverImg: '',
      transitLeg1From: 'TLV',
      transitLeg1To: 'ADD',
      transitLeg1Date: '15 ديسمبر',
      transitLeg1Time: '00:55',
      transitLeg1Duration: '4 ساعات',
      transitLeg2From: 'ADD',
      transitLeg2To: 'ZNZ',
      transitLeg2Date: '15 ديسمبر',
      transitLeg2Time: '08:50',
      transitLeg2Duration: 'ساعتان و 40 دقيقة',
      transitLeg3From: 'ZNZ',
      transitLeg3To: 'ADD',
      transitLeg3Date: '22 ديسمبر',
      transitLeg3Time: '17:00',
      transitLeg3Duration: 'ساعتان و 40 دقيقة',
      transitLeg4From: 'ADD',
      transitLeg4To: 'TLV',
      transitLeg4Date: '22 ديسمبر',
      transitLeg4Time: '23:30',
      transitLeg4Duration: '4 ساعات',
      transitTotalLayover: 'ساعتان',
      transitTotalFlight: '6 ساعات و 40 دقيقة',
      baggage: '23',
      handBaggage: '7',
      transfer: 'ذهاب وإياب',
      hotelImages: [],
      servicesList: ['وجبات ومشروبات مفتوحة 24 ساعة', 'شاطئ فيروزي خاص', 'أنشطة ترفيهية يومية'],
      cancelTerms: []
    }
  ];

  function toInputDateFormat(dateStr) {
    if (!dateStr) return '';
    const str = String(dateStr).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const match = str.match(/^(\d{1,2})[./\-](\d{1,2})[./\-](\d{4})$/);
    if (match) {
      const day = match[1].padStart(2, '0');
      const month = match[2].padStart(2, '0');
      const year = match[3];
      return `${year}-${month}-${day}`;
    }
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
      const y = parsed.getFullYear();
      const m = String(parsed.getMonth() + 1).padStart(2, '0');
      const d = String(parsed.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    return '';
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return '';
    const str = String(dateStr).trim();
    const m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) {
      return `${parseInt(m[3], 10)}.${parseInt(m[2], 10)}.${m[1]}`;
    }
    return str;
  }

  function mergeWithDefaultOffer(o) {
    if (!o || typeof o !== 'object') return o;
    return { ...o };
    /*
     * Legacy local defaults intentionally kept unreachable for reference during
     * the migration to database-only offer data.
     */

    const merged = { ...def, ...o };
    // Clear out any legacy assets/views references so custom uploaded images or clean placeholder are used
    if (merged.coverImg && merged.coverImg.includes('assets/views')) {
      merged.coverImg = '';
    }
    if (Array.isArray(merged.hotelImages)) {
      merged.hotelImages = merged.hotelImages.filter(img => !img.includes('assets/views'));
    }
    if (!merged.coverImg || merged.coverImg === '') {
      merged.coverImg = def.coverImg || '';
    }
    if (!Array.isArray(merged.hotelImages) || merged.hotelImages.length === 0) {
      merged.hotelImages = [...(def.hotelImages || [])];
    }
    if (!Array.isArray(merged.servicesList) || merged.servicesList.length === 0) {
      merged.servicesList = [...(def.servicesList || [])];
    }
    // Cancellation Terms: respect user's data (even if empty []) and never resurrect deleted terms
    if (Array.isArray(o.cancelTerms)) {
      merged.cancelTerms = [...o.cancelTerms];
    } else if (Array.isArray(o.cancel_terms)) {
      merged.cancelTerms = [...o.cancel_terms];
    } else if (typeof o.cancelTerms === 'string') {
      try {
        const p = JSON.parse(o.cancelTerms);
        merged.cancelTerms = Array.isArray(p) ? p : [];
      } catch (e) {
        merged.cancelTerms = [];
      }
    } else if (typeof o.cancel_terms === 'string') {
      try {
        const p = JSON.parse(o.cancel_terms);
        merged.cancelTerms = Array.isArray(p) ? p : [];
      } catch (e) {
        merged.cancelTerms = [];
      }
    } else {
      merged.cancelTerms = [];
    }
    if (!merged.airline && def.airline) {
      merged.airline = def.airline;
    }
    if (def.flightType === 'مباشر') {
      if (!merged.directDeptTo && def.directDeptTo) merged.directDeptTo = def.directDeptTo;
      if (!merged.directDeptDate && def.directDeptDate) merged.directDeptDate = def.directDeptDate;
      if (!merged.directDeptTime && def.directDeptTime) merged.directDeptTime = def.directDeptTime;
      if (!merged.directDeptDuration && def.directDeptDuration) merged.directDeptDuration = def.directDeptDuration;
      if (!merged.directRetFrom && def.directRetFrom) merged.directRetFrom = def.directRetFrom;
      if (!merged.directRetDate && def.directRetDate) merged.directRetDate = def.directRetDate;
      if (!merged.directRetTime && def.directRetTime) merged.directRetTime = def.directRetTime;
      if (!merged.directRetDuration && def.directRetDuration) merged.directRetDuration = def.directRetDuration;
      if (!merged.directFlightDuration && def.directFlightDuration) merged.directFlightDuration = def.directFlightDuration;
    } else {
      if (!merged.transitLeg1To && def.transitLeg1To) merged.transitLeg1To = def.transitLeg1To;
      if (!merged.transitLeg1Date && def.transitLeg1Date) merged.transitLeg1Date = def.transitLeg1Date;
      if (!merged.transitLeg1Time && def.transitLeg1Time) merged.transitLeg1Time = def.transitLeg1Time;
      if (!merged.transitLeg1Duration && def.transitLeg1Duration) merged.transitLeg1Duration = def.transitLeg1Duration;
      if (!merged.transitLeg2From && def.transitLeg2From) merged.transitLeg2From = def.transitLeg2From;
      if (!merged.transitLeg2To && def.transitLeg2To) merged.transitLeg2To = def.transitLeg2To;
      if (!merged.transitLeg2Date && def.transitLeg2Date) merged.transitLeg2Date = def.transitLeg2Date;
      if (!merged.transitLeg2Time && def.transitLeg2Time) merged.transitLeg2Time = def.transitLeg2Time;
      if (!merged.transitLeg2Duration && def.transitLeg2Duration) merged.transitLeg2Duration = def.transitLeg2Duration;
      if (!merged.transitLeg3From && def.transitLeg3From) merged.transitLeg3From = def.transitLeg3From;
      if (!merged.transitLeg3To && def.transitLeg3To) merged.transitLeg3To = def.transitLeg3To;
      if (!merged.transitLeg3Date && def.transitLeg3Date) merged.transitLeg3Date = def.transitLeg3Date;
      if (!merged.transitLeg3Time && def.transitLeg3Time) merged.transitLeg3Time = def.transitLeg3Time;
      if (!merged.transitLeg3Duration && def.transitLeg3Duration) merged.transitLeg3Duration = def.transitLeg3Duration;
      if (!merged.transitLeg4From && def.transitLeg4From) merged.transitLeg4From = def.transitLeg4From;
      if (!merged.transitLeg4To && def.transitLeg4To) merged.transitLeg4To = def.transitLeg4To;
      if (!merged.transitLeg4Date && def.transitLeg4Date) merged.transitLeg4Date = def.transitLeg4Date;
      if (!merged.transitLeg4Time && def.transitLeg4Time) merged.transitLeg4Time = def.transitLeg4Time;
      if (!merged.transitLeg4Duration && def.transitLeg4Duration) merged.transitLeg4Duration = def.transitLeg4Duration;
      if (!merged.transitTotalLayover && def.transitTotalLayover) merged.transitTotalLayover = def.transitTotalLayover;
      if (!merged.transitTotalFlight && def.transitTotalFlight) merged.transitTotalFlight = def.transitTotalFlight;
    }
    return merged;
  }

  // State: offers are loaded from MySQL backend
  let offers = [];

  async function saveOffersToDatabase() {
    const response = await fetch('api/offers.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(offers)
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.error || 'فشل حفظ العروض في قاعدة البيانات');
    }
  }

  async function loadOffersFromDatabase() {
    try {
      const response = await fetch('api/offers.php?all=1');
      const result = await response.json();
      if (response.ok && result.success && Array.isArray(result.data)) {
        offers = result.data;
        renderPublishedOffers();
      }
    } catch (err) {
      console.error('Failed to load offers from MySQL:', err);
    }
  }

  // Load published offers from MySQL Database on page initialization
  loadOffersFromDatabase();

  // DOM Elements
  const publishedGrid = document.getElementById('publishedOffersGrid');
  const emptyState = document.getElementById('offersEmptyState');
  const offersCountEl = document.getElementById('offersCountNumber');
  const btnScrollToAdd = document.getElementById('btnScrollToAddForm');

  const offerForm = document.getElementById('adminOfferForm');
  const editingIdInput = document.getElementById('editingOfferId');
  const formHeaderTitle = document.getElementById('formHeaderTitle');
  const formModeBadge = document.getElementById('formModeBadge');
  const btnSubmitText = document.getElementById('btnSubmitText');
  const btnCancelEdit = document.getElementById('btnCancelEdit');

  // Form Fields
  const destNameInput = document.getElementById('destNameInput');
  const destNameEnInput = document.getElementById('destNameEnInput');
  const regionInput = document.getElementById('regionInput');
  const regionEnInput = document.getElementById('regionEnInput');
  const dateFromInput = document.getElementById('dateFromInput');
  const dateToInput = document.getElementById('dateToInput');
  const daysCountInput = document.getElementById('daysCountInput');
  const nightsCountInput = document.getElementById('nightsCountInput');
  const hotelNameInput = document.getElementById('hotelNameInput');
  const hotelNameEnInput = document.getElementById('hotelNameEnInput');
  const roomTypeInput = document.getElementById('roomTypeInput');
  const roomTypeEnInput = document.getElementById('roomTypeEnInput');
  const flightTypeSelect = document.getElementById('flightTypeSelect');
  const airlineNameInput = document.getElementById('airlineNameInput');
  const airlineNameEnInput = document.getElementById('airlineNameEnInput');

  // Direct Flight Fields
  const directFlightBlock = document.getElementById('directFlightBlock');
  const directDeptFromAirport = document.getElementById('directDeptFromAirport');
  const directDeptToAirport = document.getElementById('directDeptToAirport');
  const directDeptDate = document.getElementById('directDeptDate');
  const directDeptDateEn = document.getElementById('directDeptDateEn');
  const directDeptTime = document.getElementById('directDeptTime');
  const directDeptDuration = document.getElementById('directDeptDuration');
  const directDeptDurationEn = document.getElementById('directDeptDurationEn');
  const directRetFromAirport = document.getElementById('directRetFromAirport');
  const directRetToAirport = document.getElementById('directRetToAirport');
  const directRetDate = document.getElementById('directRetDate');
  const directRetDateEn = document.getElementById('directRetDateEn');
  const directRetTime = document.getElementById('directRetTime');
  const directRetDuration = document.getElementById('directRetDuration');
  const directRetDurationEn = document.getElementById('directRetDurationEn');
  const directFlightDurationInput = document.getElementById('directFlightDurationInput');
  const directFlightDurationEnInput = document.getElementById('directFlightDurationEnInput');

  // Transit Details Fields (Matching Screenshot 2)
  const transitDetailsBlock = document.getElementById('transitDetailsBlock');
  const transitTotalLayoverDuration = document.getElementById('transitTotalLayoverDuration');
  const transitTotalLayoverDurationEn = document.getElementById('transitTotalLayoverDurationEn');
  const transitTotalFlightDuration = document.getElementById('transitTotalFlightDuration');
  const transitTotalFlightDurationEn = document.getElementById('transitTotalFlightDurationEn');

  // Transit Legs Fields
  const transitLeg1From = document.getElementById('transitLeg1From');
  const transitLeg1To = document.getElementById('transitLeg1To');
  const transitLeg1Date = document.getElementById('transitLeg1Date');
  const transitLeg1DateEn = document.getElementById('transitLeg1DateEn');
  const transitLeg1Time = document.getElementById('transitLeg1Time');
  const transitLeg1Duration = document.getElementById('transitLeg1Duration');
  const transitLeg1DurationEn = document.getElementById('transitLeg1DurationEn');

  const transitLeg2From = document.getElementById('transitLeg2From');
  const transitLeg2To = document.getElementById('transitLeg2To');
  const transitLeg2Date = document.getElementById('transitLeg2Date');
  const transitLeg2DateEn = document.getElementById('transitLeg2DateEn');
  const transitLeg2Time = document.getElementById('transitLeg2Time');
  const transitLeg2Duration = document.getElementById('transitLeg2Duration');
  const transitLeg2DurationEn = document.getElementById('transitLeg2DurationEn');

  const transitLeg3From = document.getElementById('transitLeg3From');
  const transitLeg3To = document.getElementById('transitLeg3To');
  const transitLeg3Date = document.getElementById('transitLeg3Date');
  const transitLeg3DateEn = document.getElementById('transitLeg3DateEn');
  const transitLeg3Time = document.getElementById('transitLeg3Time');
  const transitLeg3Duration = document.getElementById('transitLeg3Duration');
  const transitLeg3DurationEn = document.getElementById('transitLeg3DurationEn');

  const transitLeg4From = document.getElementById('transitLeg4From');
  const transitLeg4To = document.getElementById('transitLeg4To');
  const transitLeg4Date = document.getElementById('transitLeg4Date');
  const transitLeg4DateEn = document.getElementById('transitLeg4DateEn');
  const transitLeg4Time = document.getElementById('transitLeg4Time');
  const transitLeg4Duration = document.getElementById('transitLeg4Duration');
  const transitLeg4DurationEn = document.getElementById('transitLeg4DurationEn');

  // Shared Services & Baggage Fields
  const baggageWeightInput = document.getElementById('baggageWeightInput');
  const handBaggageInput = document.getElementById('handBaggageInput');
  const airportTransferVal = document.getElementById('airportTransferVal');
  const hotelStarsVal = document.getElementById('hotelStarsVal');
  const currencySelect = document.getElementById('currencySelect');
  const packagePriceInput = document.getElementById('packagePriceInput');
  const packagePriceSubInput = document.getElementById('packagePriceSubInput');
  const packagePriceSubEnInput = document.getElementById('packagePriceSubEnInput');

  // Card 4: خدمات أخرى Elements (Dual Arabic / English separated)
  const newServiceTextInput = document.getElementById('newServiceTextInput');
  const newServiceEnTextInput = document.getElementById('newServiceEnTextInput');
  const btnAddServiceItemAr = document.getElementById('btnAddServiceItemAr');
  const btnAddServiceItemEn = document.getElementById('btnAddServiceItemEn');
  const adminServicesListAr = document.getElementById('adminServicesListAr');
  const adminServicesListEn = document.getElementById('adminServicesListEn');
  const countServicesAr = document.getElementById('countServicesAr');
  const countServicesEn = document.getElementById('countServicesEn');
  const serviceSuggestBtnsAr = document.querySelectorAll('.chip-suggest-btn:not(.chip-suggest-btn-en)');
  const serviceSuggestBtnsEn = document.querySelectorAll('.chip-suggest-btn-en');
  let currentServicesListAr = [];
  let currentServicesListEn = [];

  // Card 5: شروط الإلغاء Elements (Dual Arabic / English separated)
  const newCancelTermInput = document.getElementById('newCancelTermInput');
  const newCancelTermEnInput = document.getElementById('newCancelTermEnInput');
  const btnAddCancelTermBtnAr = document.getElementById('btnAddCancelTermBtnAr');
  const btnAddCancelTermBtnEn = document.getElementById('btnAddCancelTermBtnEn');
  const adminCancelTermsListAr = document.getElementById('adminCancelTermsListAr');
  const adminCancelTermsListEn = document.getElementById('adminCancelTermsListEn');
  const countCancelAr = document.getElementById('countCancelAr');
  const countCancelEn = document.getElementById('countCancelEn');
  let currentCancelTermsListAr = [];
  let currentCancelTermsListEn = [];

  // Legacy Hotel Images references (safe declarations to prevent ReferenceError)
  let currentHotelImagesList = [];
  const hotelImagesUploadBox = document.getElementById('hotelImagesUploadBox');
  const hotelImagesFileInput = document.getElementById('hotelImagesFileInput');
  const hotelThumbnailsGrid = document.getElementById('hotelThumbnailsGrid');

  // Modal DOM Elements
  const offerModal = document.getElementById('offerFormModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const btnCloseModal = document.getElementById('btnCloseModal');
  const adminModalScroll = document.getElementById('adminModalScroll');

  // Open & Close Modal Functions
  function openOfferModal(isEdit = false) {
    if (!offerModal) return;
    offerModal.classList.add('is-active');
    offerModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (adminModalScroll) adminModalScroll.scrollTop = 0;
  }

  function closeOfferModal() {
    if (!offerModal) return;
    offerModal.classList.remove('is-active');
    offerModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  window.openNewOfferModal = function() {
    resetFormToAddMode();
    openOfferModal(false);
  };
  window.closeOfferModal = closeOfferModal;

  if (btnCloseModal) btnCloseModal.addEventListener('click', closeOfferModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeOfferModal);

  // Close on Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (offerModal && offerModal.classList.contains('is-active')) {
        closeOfferModal();
      }
      const cModal = document.getElementById('customItemModal');
      if (cModal && (cModal.classList.contains('is-active') || cModal.classList.contains('active'))) {
        if (typeof closeCustomItemModal === 'function') closeCustomItemModal();
      }
      if (typeof closeAddDestModal === 'function') {
        closeAddDestModal();
      }
    }
  });

  // Function to show/hide Transit & Direct Details blocks dynamically
  function toggleTransitBlock() {
    if (!flightTypeSelect) return;
    const isTransit = (flightTypeSelect.value === 'ترانزيت');
    if (transitDetailsBlock) transitDetailsBlock.style.display = isTransit ? 'flex' : 'none';
    if (directFlightBlock) directFlightBlock.style.display = isTransit ? 'none' : 'flex';
  }

  if (flightTypeSelect) {
    flightTypeSelect.addEventListener('change', toggleTransitBlock);
  }

  // Single Destination Image Elements
  const destImageUploadBox = document.getElementById('destImageUploadBox');
  const destImageFileInput = document.getElementById('destImageFileInput');
  const destUploadContent = document.getElementById('destUploadContent');
  const destImagePreviewWrap = document.getElementById('destImagePreviewWrap');
  const destImagePreviewImg = document.getElementById('destImagePreviewImg');
  const btnRemoveDestImg = document.getElementById('btnRemoveDestImg');
  let currentDestCoverUrl = '';

  // Dynamic Multi-Hotel Management Elements
  const adminHotelsListContainer = document.getElementById('adminHotelsListContainer');
  const btnAddHotelBlock = document.getElementById('btnAddHotelBlock');
  const hotelImagesMultipleInput = document.getElementById('hotelImagesMultipleInput');
  let currentAdminHotelsList = [
    { nameAr: '', nameEn: '', roomTypeAr: '', roomTypeEn: '', dateFrom: '', dateTo: '', stars: 5, images: [] }
  ];
  let activeHotelUploadIdx = 0;

  function renderAdminHotelsList() {
    if (!adminHotelsListContainer) return;
    if (!currentAdminHotelsList || currentAdminHotelsList.length === 0) {
      currentAdminHotelsList = [
        { nameAr: '', nameEn: '', roomTypeAr: '', roomTypeEn: '', dateFrom: '', dateTo: '', stars: 5, images: [] }
      ];
    }

    adminHotelsListContainer.innerHTML = currentAdminHotelsList.map((h, idx) => {
      const isPrimary = (idx === 0);
      const stars = parseInt(h.stars, 10) || 5;
      const images = Array.isArray(h.images) ? h.images : [];

      return `
        <div class="admin-hotel-block" data-hotel-idx="${idx}">
          <div class="hotel-block-header">
            <div class="hotel-block-title">
              <span class="hotel-idx-badge">${idx + 1}</span>
              <span>${isPrimary ? 'الفندق الرئيسي (الأساسي)' : `فندق إضافي (${idx + 1})`}</span>
            </div>
            ${currentAdminHotelsList.length > 1 ? `
              <button type="button" class="btn-del-hotel-block" data-del-hotel="${idx}" title="حذف هذا الفندق">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
                <span>حذف الفندق</span>
              </button>
            ` : ''}
          </div>

          <div class="hotel-block-fields">
            <!-- Row: اسم الفندق بالعربية والإنجليزية -->
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">اسم الفندق (بالعربية) *</label>
                <input type="text" class="form-input hotel-field-name-ar" data-hotel-idx="${idx}" value="${escapeHtml(h.nameAr || '')}" placeholder="مثال: فندق إيفوريا باتومي" required>
              </div>
              <div class="form-group">
                <label class="form-label">اسم الفندق (بالإنجليزية - English)</label>
                <input type="text" class="form-input hotel-field-name-en" data-hotel-idx="${idx}" value="${escapeHtml(h.nameEn || '')}" placeholder="e.g. Euphoria Hotel Batumi" dir="ltr">
              </div>
            </div>

            <!-- Row: نوع الغرفة بالعربية والإنجليزية -->
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">نوع الغرفة (بالعربية) *</label>
                <input type="text" class="form-input hotel-field-room-ar" data-hotel-idx="${idx}" value="${escapeHtml(h.roomTypeAr || '')}" placeholder="مثال: غرفة مزدوجة مطلة على البحر" required>
              </div>
              <div class="form-group">
                <label class="form-label">نوع الغرفة (بالإنجليزية - English)</label>
                <input type="text" class="form-input hotel-field-room-en" data-hotel-idx="${idx}" value="${escapeHtml(h.roomTypeEn || '')}" placeholder="e.g. Standard Sea View Room" dir="ltr">
              </div>
            </div>

            <!-- Row: تاريخ الإقامة بالفندق (من وإلى) -->
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">تاريخ الإقامة - من (تاريخ الدخول)</label>
                <input type="date" class="form-input hotel-field-date-from" data-hotel-idx="${idx}" value="${toInputDateFormat(h.dateFrom || '')}">
              </div>
              <div class="form-group">
                <label class="form-label">تاريخ الإقامة - إلى (تاريخ المغادرة)</label>
                <input type="date" class="form-input hotel-field-date-to" data-hotel-idx="${idx}" value="${toInputDateFormat(h.dateTo || '')}">
              </div>
            </div>

            <!-- Field: تقييم الفندق (Interactive Golden Stars) -->
            <div class="form-group">
              <label class="form-label">تقييم الفندق</label>
              <div class="star-rating-picker" data-hotel-idx="${idx}">
                <button type="button" class="star-btn ${stars >= 1 ? 'active' : ''}" data-star="1">★</button>
                <button type="button" class="star-btn ${stars >= 2 ? 'active' : ''}" data-star="2">★</button>
                <button type="button" class="star-btn ${stars >= 3 ? 'active' : ''}" data-star="3">★</button>
                <button type="button" class="star-btn ${stars >= 4 ? 'active' : ''}" data-star="4">★</button>
                <button type="button" class="star-btn ${stars >= 5 ? 'active' : ''}" data-star="5">★</button>
                <span class="star-count-label" style="margin-right: 8px;">${stars} نجوم</span>
              </div>
            </div>

            <!-- Field: صور هذا الفندق -->
            <div class="form-group">
              <label class="form-label">معرض صور الفندق (${images.length} صور)</label>
              <div class="dashed-upload-box btn-upload-hotel-imgs" data-upload-hotel="${idx}" tabindex="0" role="button" aria-label="اضغط لإضافة صور الفندق">
                <div class="upload-box-content">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="upload-icon">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <span class="upload-text">اضغط لإضافة صور لهذا الفندق (يمكن اختيار أكثر من صورة)</span>
                </div>
              </div>
              <div class="hotel-thumbnails-grid">
                ${images.map((imgUrl, imgIdx) => `
                  <div class="hotel-thumb-item">
                    <img src="${imgUrl}" alt="صورة الفندق" class="hotel-thumb-img">
                    <button type="button" class="btn-del-thumb" data-hotel-idx="${idx}" data-img-idx="${imgIdx}" title="حذف الصورة">×</button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach input event listeners for live updates
    adminHotelsListContainer.querySelectorAll('.hotel-field-name-ar').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const idx = parseInt(e.target.getAttribute('data-hotel-idx'), 10);
        if (currentAdminHotelsList[idx]) currentAdminHotelsList[idx].nameAr = e.target.value;
      });
    });

    adminHotelsListContainer.querySelectorAll('.hotel-field-name-en').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const idx = parseInt(e.target.getAttribute('data-hotel-idx'), 10);
        if (currentAdminHotelsList[idx]) currentAdminHotelsList[idx].nameEn = e.target.value;
      });
    });

    adminHotelsListContainer.querySelectorAll('.hotel-field-room-ar').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const idx = parseInt(e.target.getAttribute('data-hotel-idx'), 10);
        if (currentAdminHotelsList[idx]) currentAdminHotelsList[idx].roomTypeAr = e.target.value;
      });
    });

    adminHotelsListContainer.querySelectorAll('.hotel-field-room-en').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const idx = parseInt(e.target.getAttribute('data-hotel-idx'), 10);
        if (currentAdminHotelsList[idx]) currentAdminHotelsList[idx].roomTypeEn = e.target.value;
      });
    });

    // Date From & Date To listeners
    adminHotelsListContainer.querySelectorAll('.hotel-field-date-from').forEach(inp => {
      const handler = (e) => {
        const idx = parseInt(e.target.getAttribute('data-hotel-idx'), 10);
        if (currentAdminHotelsList[idx]) currentAdminHotelsList[idx].dateFrom = e.target.value;
      };
      inp.addEventListener('input', handler);
      inp.addEventListener('change', handler);
    });

    adminHotelsListContainer.querySelectorAll('.hotel-field-date-to').forEach(inp => {
      const handler = (e) => {
        const idx = parseInt(e.target.getAttribute('data-hotel-idx'), 10);
        if (currentAdminHotelsList[idx]) currentAdminHotelsList[idx].dateTo = e.target.value;
      };
      inp.addEventListener('input', handler);
      inp.addEventListener('change', handler);
    });

    // Star rating buttons
    adminHotelsListContainer.querySelectorAll('.star-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const picker = btn.closest('.star-rating-picker');
        if (!picker) return;
        const hIdx = parseInt(picker.getAttribute('data-hotel-idx'), 10);
        const star = parseInt(btn.getAttribute('data-star'), 10);
        if (currentAdminHotelsList[hIdx]) {
          currentAdminHotelsList[hIdx].stars = star;
          renderAdminHotelsList();
        }
      });
    });

    // Delete hotel button
    adminHotelsListContainer.querySelectorAll('.btn-del-hotel-block').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(btn.getAttribute('data-del-hotel'), 10);
        if (currentAdminHotelsList.length > 1) {
          currentAdminHotelsList.splice(idx, 1);
          renderAdminHotelsList();
          showToast('تم حذف الفندق من القائمة');
        }
      });
    });

    // Upload box click
    adminHotelsListContainer.querySelectorAll('.btn-upload-hotel-imgs').forEach(box => {
      box.addEventListener('click', (e) => {
        activeHotelUploadIdx = parseInt(box.getAttribute('data-upload-hotel'), 10);
        if (hotelImagesMultipleInput) hotelImagesMultipleInput.click();
      });
    });

    // Delete image button
    adminHotelsListContainer.querySelectorAll('.btn-del-thumb').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const hIdx = parseInt(btn.getAttribute('data-hotel-idx'), 10);
        const imgIdx = parseInt(btn.getAttribute('data-img-idx'), 10);
        if (currentAdminHotelsList[hIdx] && Array.isArray(currentAdminHotelsList[hIdx].images)) {
          currentAdminHotelsList[hIdx].images.splice(imgIdx, 1);
          renderAdminHotelsList();
          showToast('تم حذف صورة الفندق');
        }
      });
    });
  }

  // Add Hotel Button
  if (btnAddHotelBlock) {
    btnAddHotelBlock.addEventListener('click', () => {
      currentAdminHotelsList.push({
        nameAr: '',
        nameEn: '',
        roomTypeAr: '',
        roomTypeEn: '',
        dateFrom: '',
        dateTo: '',
        stars: 5,
        images: []
      });
      renderAdminHotelsList();
      showToast('تمت إضافة فندق جديد للقائمة');
    });
  }

  // Handle file uploads for the active hotel
  if (hotelImagesMultipleInput) {
    hotelImagesMultipleInput.addEventListener('change', () => {
      const files = Array.from(hotelImagesMultipleInput.files);
      if (!files || files.length === 0) return;

      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (!currentAdminHotelsList[activeHotelUploadIdx]) return;
          if (!Array.isArray(currentAdminHotelsList[activeHotelUploadIdx].images)) {
            currentAdminHotelsList[activeHotelUploadIdx].images = [];
          }
          currentAdminHotelsList[activeHotelUploadIdx].images.push(e.target.result);
          renderAdminHotelsList();
        };
        reader.readAsDataURL(file);

        if (typeof fetch === 'function') {
          const fd = new FormData();
          fd.append('file', file);
          fetch('api/upload.php', { method: 'POST', body: fd })
            .then(r => r.ok ? r.json() : null)
            .then(res => {
              if (res && res.success && res.data && res.data.url) {
                if (currentAdminHotelsList[activeHotelUploadIdx]) {
                  const imgs = currentAdminHotelsList[activeHotelUploadIdx].images;
                  const idx = imgs.indexOf(file.name);
                  if (idx !== -1) imgs[idx] = res.data.url;
                }
              }
            })
            .catch(err => console.error('Hotel image upload error:', err));
        }
      });

      hotelImagesMultipleInput.value = '';
    });
  }

  // Initial render of Admin hotels list
  renderAdminHotelsList();

  // Toast Notification
  const toastEl = document.getElementById('adminToast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer = null;

  function showToast(msg, isSuccess = true) {
    if (!toastEl) return;
    if (toastMsg) toastMsg.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  // =========================================================================
  // RENDER PUBLISHED OFFERS
  // =========================================================================
  function renderPublishedOffers() {
    if (!publishedGrid || !offersCountEl || !emptyState) return;

    if (!Array.isArray(offers)) {
      offers = [];
    }

    offersCountEl.textContent = offers.length;
    const tabOffersCountBadge = document.getElementById('tabOffersCountBadge');
    if (tabOffersCountBadge) {
      const oCount = offers.length;
      if (oCount === 0) tabOffersCountBadge.textContent = '0 عروض';
      else if (oCount === 1) tabOffersCountBadge.textContent = 'وجهة واحدة';
      else if (oCount === 2) tabOffersCountBadge.textContent = 'وجهتان';
      else if (oCount >= 3 && oCount <= 10) tabOffersCountBadge.textContent = `${oCount} وجهات`;
      else tabOffersCountBadge.textContent = `${oCount} وجهة`;
    }

    if (offers.length === 0) {
      publishedGrid.style.display = 'none';
      emptyState.style.display = 'block';
      return;
    }

    emptyState.style.display = 'none';
    publishedGrid.style.display = 'grid';

    publishedGrid.innerHTML = offers.map(item => {
      const starsString = '★'.repeat(item.stars || 5);
      const coverHtml = item.coverImg ? `
        <img src="${item.coverImg}" alt="${item.destName || ''}" class="offer-cover-img">
      ` : `
        <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 35%, #162438 0%, #0d1624 100%);color:var(--gold-primary);gap:6px;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600;">بانتظار رفع الصورة</span>
        </div>
      `;

      return `
        <div class="offer-item-card" data-id="${item.id}">
          <div class="offer-item-cover">
            ${coverHtml}
            <span class="offer-item-badge">${item.flightType || 'مباشر'}</span>
          </div>

          <div class="offer-item-content">
            <h3 class="offer-item-dest">${item.destName}</h3>
            <div class="offer-item-hotel">
              <span>${item.hotelName}${Array.isArray(item.hotelsList) && item.hotelsList.length > 1 ? ` (+${item.hotelsList.length - 1} فنادق أخرى)` : ''}</span>
              <span class="stars">${starsString}</span>
            </div>
            <div class="offer-item-dates">
              ${formatDisplayDate(item.dateFrom)} → ${formatDisplayDate(item.dateTo)} (${item.days || ''} أيام)
            </div>

            <div class="offer-item-footer">
              <span class="offer-item-price">${item.currency || '₪'} ${Number(item.price || 0).toLocaleString()}</span>
              
              <div class="offer-actions-wrap">
                <button type="button" class="btn-action btn-action-edit" data-edit-id="${item.id}" title="تعديل هذا العرض">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  <span style="pointer-events: none;">تعديل</span>
                </button>
                <button type="button" class="btn-action btn-action-delete" data-delete-id="${item.id}" title="حذف هذا العرض">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span style="pointer-events: none;">حذف</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach Click Events for Edit & Delete
    publishedGrid.querySelectorAll('.btn-action-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-edit-id');
        window.editAdminOffer(id);
      });
    });

    publishedGrid.querySelectorAll('.btn-action-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete-id');
        window.deleteAdminOffer(id);
      });
    });

  }

  window.editAdminOffer = function(id) {
    loadOfferIntoForm(id);
  };
  window.deleteAdminOffer = function(id) {
    deleteOffer(id);
  };

  // Render published offers immediately upon declaration
  try {
    renderPublishedOffers();
  } catch (err) {
    console.error('Initial offers render error:', err);
  }

  // =========================================================================
  // DELETE OFFER
  // =========================================================================
  async function deleteOffer(id) {
    const target = offers.find(o => o.id === id);
    if (!target) return;

    const confirmed = confirm(`هل أنت متأكد من حذف عرض "${target.destName}"؟`);
    if (!confirmed) return;

    try {
      const response = await fetch(`api/offers.php?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`Offer deletion failed: ${response.status}`);
      offers = offers.filter(o => o.id !== id);
      renderPublishedOffers();
      showToast(`تم حذف عرض "${target.destName}" بنجاح.`);
    } catch (error) {
      console.error('تعذر حذف العرض من قاعدة البيانات:', error);
      showToast('تعذر حذف العرض من قاعدة البيانات.', 'error');
      return;
    }

    // If deleting currently edited offer, reset form
    if (editingIdInput.value === id) {
      resetFormToAddMode();
    }
  }

  // =========================================================================
  // LOAD OFFER INTO FORM (EDIT MODE)
  // =========================================================================
  function loadOfferIntoForm(id) {
    let item = offers.find(o => o.id === id);
    if (!item) return;

    // Merge with default seed data to ensure no field is left blank or undefined
    item = mergeWithDefaultOffer(item);

    editingIdInput.value = item.id;
    if (formHeaderTitle) formHeaderTitle.textContent = `تعديل عرض: ${item.destName}`;
    if (formModeBadge) formModeBadge.textContent = 'وضع التعديل';
    if (btnSubmitText) btnSubmitText.textContent = 'حفظ التعديلات';
    if (btnCancelEdit) btnCancelEdit.style.display = 'inline-block';

    // Populate Basic Fields (converting dates to YYYY-MM-DD for HTML5 date inputs)
    destNameInput.value = item.destNameAr || item.destName || '';
    if (destNameEnInput) destNameEnInput.value = item.destNameEn || '';
    if (regionInput) regionInput.value = item.regionAr || item.region || '';
    if (regionEnInput) regionEnInput.value = item.regionEn || '';
    dateFromInput.value = toInputDateFormat(item.dateFrom);
    dateToInput.value = toInputDateFormat(item.dateTo);
    daysCountInput.value = item.days || '';
    nightsCountInput.value = item.nights || '';

    // Multiple Hotels Loading
    let loadedHotels = [];
    if (Array.isArray(item.hotelsList) && item.hotelsList.length > 0) {
      loadedHotels = item.hotelsList.map(h => ({
        nameAr: h.nameAr || h.name || '',
        nameEn: h.nameEn || '',
        roomTypeAr: h.roomTypeAr || h.roomType || '',
        roomTypeEn: h.roomTypeEn || '',
        dateFrom: h.dateFrom || h.date_from || '',
        dateTo: h.dateTo || h.date_to || '',
        stars: parseInt(h.stars, 10) || 5,
        images: Array.isArray(h.images) ? [...h.images] : (Array.isArray(h.hotelImages) ? [...h.hotelImages] : [])
      }));
    } else if (Array.isArray(item.hotels_list) && item.hotels_list.length > 0) {
      loadedHotels = item.hotels_list.map(h => ({
        nameAr: h.nameAr || h.name || '',
        nameEn: h.nameEn || '',
        roomTypeAr: h.roomTypeAr || h.roomType || '',
        roomTypeEn: h.roomTypeEn || '',
        dateFrom: h.dateFrom || h.date_from || '',
        dateTo: h.dateTo || h.date_to || '',
        stars: parseInt(h.stars, 10) || 5,
        images: Array.isArray(h.images) ? [...h.images] : (Array.isArray(h.hotelImages) ? [...h.hotelImages] : [])
      }));
    } else {
      loadedHotels = [
        {
          nameAr: item.hotelNameAr || item.hotelName || '',
          nameEn: item.hotelNameEn || '',
          roomTypeAr: item.roomTypeAr || item.roomType || '',
          roomTypeEn: item.roomTypeEn || '',
          dateFrom: item.dateFrom || '',
          dateTo: item.dateTo || '',
          stars: parseInt(item.stars, 10) || 5,
          images: Array.isArray(item.hotelImages) ? [...item.hotelImages] : (item.coverImg ? [item.coverImg] : [])
        }
      ];
    }
    currentAdminHotelsList = loadedHotels;
    renderAdminHotelsList();

    if (hotelNameInput) hotelNameInput.value = item.hotelNameAr || item.hotelName || '';
    if (hotelNameEnInput) hotelNameEnInput.value = item.hotelNameEn || '';
    if (roomTypeInput) roomTypeInput.value = item.roomTypeAr || item.roomType || '';
    if (roomTypeEnInput) roomTypeEnInput.value = item.roomTypeEn || '';

    // Flight Type & Switcher
    const isTransit = (item.flightType === 'ترانزيت' || item.flightType === 'transit');
    flightTypeSelect.value = isTransit ? 'ترانزيت' : 'مباشر';
    toggleTransitBlock();

    // Airline Name
    if (airlineNameInput) airlineNameInput.value = item.airlineAr || item.airline || '';
    if (airlineNameEnInput) airlineNameEnInput.value = item.airlineEn || '';

    // Direct Flight Fields
    if (directDeptFromAirport) directDeptFromAirport.value = item.directDeptFrom || 'TLV';
    if (directDeptToAirport) directDeptToAirport.value = item.directDeptTo || '';
    if (directDeptDate) directDeptDate.value = item.directDeptDate || '';
    if (directDeptDateEn) directDeptDateEn.value = item.directDeptDateEn || '';
    if (directDeptTime) directDeptTime.value = item.directDeptTime || (item.timeFrom && item.timeTo ? `${item.timeFrom} - ${item.timeTo}` : '');
    if (directDeptDuration) directDeptDuration.value = item.directDeptDuration || item.directFlightDuration || '';
    if (directDeptDurationEn) directDeptDurationEn.value = item.directDeptDurationEn || item.directFlightDurationEn || '';
    if (directRetFromAirport) directRetFromAirport.value = item.directRetFrom || item.directDeptTo || '';
    if (directRetToAirport) directRetToAirport.value = item.directRetTo || 'TLV';
    if (directRetDate) directRetDate.value = item.directRetDate || '';
    if (directRetDateEn) directRetDateEn.value = item.directRetDateEn || '';
    if (directRetTime) directRetTime.value = item.directRetTime || '';
    if (directRetDuration) directRetDuration.value = item.directRetDuration || item.directFlightDuration || '';
    if (directRetDurationEn) directRetDurationEn.value = item.directRetDurationEn || item.directFlightDurationEn || '';
    if (directFlightDurationInput) directFlightDurationInput.value = item.directFlightDuration || item.directDeptDuration || '';
    if (directFlightDurationEnInput) directFlightDurationEnInput.value = item.directFlightDurationEn || item.directDeptDurationEn || '';

    // Transit Summary Fields
    if (transitTotalLayoverDuration) transitTotalLayoverDuration.value = item.transitTotalLayover || item.transitLayoverDuration || '';
    if (transitTotalLayoverDurationEn) transitTotalLayoverDurationEn.value = item.transitTotalLayoverEn || '';
    if (transitTotalFlightDuration) transitTotalFlightDuration.value = item.transitTotalFlight || item.transitFlightDuration || '';
    if (transitTotalFlightDurationEn) transitTotalFlightDurationEn.value = item.transitTotalFlightEn || '';

    // Transit Legs Fields
    if (transitLeg1From) transitLeg1From.value = item.transitLeg1From || 'TLV';
    if (transitLeg1To) transitLeg1To.value = item.transitLeg1To || item.transitDepAirport || 'ADD';
    if (transitLeg1Date) transitLeg1Date.value = item.transitLeg1Date || '';
    if (transitLeg1DateEn) transitLeg1DateEn.value = item.transitLeg1DateEn || '';
    if (transitLeg1Time) transitLeg1Time.value = item.transitLeg1Time || (item.timeFrom ? `${item.timeFrom} - 05:00` : '');
    if (transitLeg1Duration) transitLeg1Duration.value = item.transitLeg1Duration || '';
    if (transitLeg1DurationEn) transitLeg1DurationEn.value = item.transitLeg1DurationEn || '';

    if (transitLeg2From) transitLeg2From.value = item.transitLeg2From || item.transitDepAirport || 'ADD';
    if (transitLeg2To) transitLeg2To.value = item.transitLeg2To || item.transitArrAirport || '';
    if (transitLeg2Date) transitLeg2Date.value = item.transitLeg2Date || '';
    if (transitLeg2DateEn) transitLeg2DateEn.value = item.transitLeg2DateEn || '';
    if (transitLeg2Time) transitLeg2Time.value = item.transitLeg2Time || (item.timeTo ? `08:50 - ${item.timeTo}` : '');
    if (transitLeg2Duration) transitLeg2Duration.value = item.transitLeg2Duration || item.transitFlightDuration || '';
    if (transitLeg2DurationEn) transitLeg2DurationEn.value = item.transitLeg2DurationEn || item.transitFlightDurationEn || '';

    if (transitLeg3From) transitLeg3From.value = item.transitLeg3From || item.transitArrAirport || '';
    if (transitLeg3To) transitLeg3To.value = item.transitLeg3To || item.transitDepAirport || 'ADD';
    if (transitLeg3Date) transitLeg3Date.value = item.transitLeg3Date || '';
    if (transitLeg3DateEn) transitLeg3DateEn.value = item.transitLeg3DateEn || '';
    if (transitLeg3Time) transitLeg3Time.value = item.transitLeg3Time || '';
    if (transitLeg3Duration) transitLeg3Duration.value = item.transitLeg3Duration || '';
    if (transitLeg3DurationEn) transitLeg3DurationEn.value = item.transitLeg3DurationEn || '';

    if (transitLeg4From) transitLeg4From.value = item.transitLeg4From || item.transitDepAirport || 'ADD';
    if (transitLeg4To) transitLeg4To.value = item.transitLeg4To || 'TLV';
    if (transitLeg4Date) transitLeg4Date.value = item.transitLeg4Date || '';
    if (transitLeg4DateEn) transitLeg4DateEn.value = item.transitLeg4DateEn || '';
    if (transitLeg4Time) transitLeg4Time.value = item.transitLeg4Time || '';
    if (transitLeg4Duration) transitLeg4Duration.value = item.transitLeg4Duration || '';
    if (transitLeg4DurationEn) transitLeg4DurationEn.value = item.transitLeg4DurationEn || '';

    // Baggage & Hand Baggage
    if (baggageWeightInput) baggageWeightInput.value = item.baggage || '23';
    if (handBaggageInput) handBaggageInput.value = item.handBaggage || '7';

    // Pricing & Subtitle
    if (currencySelect) currencySelect.value = item.currency || '₪';
    if (packagePriceInput) packagePriceInput.value = item.price || '';
    if (packagePriceSubInput) packagePriceSubInput.value = item.priceSubAr || item.priceSub || '';
    if (packagePriceSubEnInput) packagePriceSubEnInput.value = item.priceSubEn || '';

    // Star Rating
    setStarRating(item.stars || 5);

    // Transfer Pill
    setTransferPill(item.transfer || 'ذهاب وإياب');

    // Cover Image Preview
    currentDestCoverUrl = item.coverImg || '';
    if (currentDestCoverUrl) {
      destImagePreviewImg.src = currentDestCoverUrl;
      destImagePreviewWrap.style.display = 'block';
      destUploadContent.style.display = 'none';
    } else {
      resetDestCoverPreview();
    }

    // Legacy Hotel Gallery Photos reference
    currentHotelImagesList = Array.isArray(item.hotelImages) && item.hotelImages.length > 0 
      ? [...item.hotelImages] 
      : (item.coverImg ? [item.coverImg] : []);

    // Services List (Card 4: خدمات أخرى) - completely separated Arabic & English lists
    const rawArS = Array.isArray(item.servicesListAr) ? item.servicesListAr : (Array.isArray(item.servicesList) ? item.servicesList : []);
    currentServicesListAr = rawArS.map(s => typeof s === 'object' && s !== null ? (s.ar || '') : s).filter(Boolean);

    const rawEnS = Array.isArray(item.servicesListEn) ? item.servicesListEn : [];
    currentServicesListEn = rawEnS.map(s => typeof s === 'object' && s !== null ? (s.en || '') : s).filter(Boolean);
    if (currentServicesListEn.length === 0 && rawArS.length > 0) {
      const fallbackEn = rawArS.map(s => typeof s === 'object' && s !== null ? (s.en || '') : '').filter(Boolean);
      if (fallbackEn.length > 0) currentServicesListEn = fallbackEn;
    }

    if (newServiceTextInput) newServiceTextInput.value = '';
    if (newServiceEnTextInput) newServiceEnTextInput.value = '';
    renderAdminServicesList();

    // Cancellation Terms (Card 5: شروط الإلغاء) - completely separated Arabic & English lists
    const rawArC = Array.isArray(item.cancelTermsAr) ? item.cancelTermsAr : (Array.isArray(item.cancelTerms) ? item.cancelTerms : []);
    currentCancelTermsListAr = rawArC.map(c => typeof c === 'object' && c !== null ? (c.ar || '') : c).filter(Boolean);

    const rawEnC = Array.isArray(item.cancelTermsEn) ? item.cancelTermsEn : [];
    currentCancelTermsListEn = rawEnC.map(c => typeof c === 'object' && c !== null ? (c.en || '') : c).filter(Boolean);
    if (currentCancelTermsListEn.length === 0 && rawArC.length > 0) {
      const fallbackEnC = rawArC.map(c => typeof c === 'object' && c !== null ? (c.en || '') : '').filter(Boolean);
      if (fallbackEnC.length > 0) currentCancelTermsListEn = fallbackEnC;
    }

    if (newCancelTermInput) newCancelTermInput.value = '';
    if (newCancelTermEnInput) newCancelTermEnInput.value = '';
    renderAdminCancelTermsList();

    // Open Modal in Edit Mode
    openOfferModal(true);
  }

  // =========================================================================
  // RESET FORM TO ADD MODE
  // =========================================================================
  function resetFormToAddMode() {
    editingIdInput.value = '';
    offerForm.reset();

    if (formHeaderTitle) formHeaderTitle.textContent = 'إضافة عرض جديد';
    if (formModeBadge) formModeBadge.textContent = 'عرض جديد';
    if (btnSubmitText) btnSubmitText.textContent = 'حفظ ونشر العرض';

    if (destNameEnInput) destNameEnInput.value = '';
    if (regionInput) regionInput.value = '';
    if (regionEnInput) regionEnInput.value = '';

    // Reset Multiple Hotels
    currentAdminHotelsList = [
      { nameAr: '', nameEn: '', roomTypeAr: '', roomTypeEn: '', dateFrom: '', dateTo: '', stars: 5, images: [] }
    ];
    renderAdminHotelsList();

    if (hotelNameInput) hotelNameInput.value = '';
    if (hotelNameEnInput) hotelNameEnInput.value = '';
    if (roomTypeInput) roomTypeInput.value = '';
    if (roomTypeEnInput) roomTypeEnInput.value = '';
    if (airlineNameEnInput) airlineNameEnInput.value = '';
    if (packagePriceSubEnInput) packagePriceSubEnInput.value = '';

    if (flightTypeSelect) flightTypeSelect.value = 'مباشر';
    toggleTransitBlock();

    if (directDeptFromAirport) directDeptFromAirport.value = 'TLV';
    if (directDeptToAirport) directDeptToAirport.value = '';
    if (directDeptDate) directDeptDate.value = '';
    if (directDeptDateEn) directDeptDateEn.value = '';
    if (directDeptTime) directDeptTime.value = '';
    if (directDeptDuration) directDeptDuration.value = '';
    if (directDeptDurationEn) directDeptDurationEn.value = '';
    if (directRetFromAirport) directRetFromAirport.value = '';
    if (directRetToAirport) directRetToAirport.value = 'TLV';
    if (directRetDate) directRetDate.value = '';
    if (directRetDateEn) directRetDateEn.value = '';
    if (directRetTime) directRetTime.value = '';
    if (directRetDuration) directRetDuration.value = '';
    if (directRetDurationEn) directRetDurationEn.value = '';
    if (directFlightDurationInput) directFlightDurationInput.value = '';
    if (directFlightDurationEnInput) directFlightDurationEnInput.value = '';

    if (transitTotalLayoverDuration) transitTotalLayoverDuration.value = '';
    if (transitTotalLayoverDurationEn) transitTotalLayoverDurationEn.value = '';
    if (transitTotalFlightDuration) transitTotalFlightDuration.value = '';
    if (transitTotalFlightDurationEn) transitTotalFlightDurationEn.value = '';
    if (transitLeg1From) transitLeg1From.value = 'TLV';
    if (transitLeg1To) transitLeg1To.value = '';
    if (transitLeg1Date) transitLeg1Date.value = '';
    if (transitLeg1DateEn) transitLeg1DateEn.value = '';
    if (transitLeg1Time) transitLeg1Time.value = '';
    if (transitLeg1Duration) transitLeg1Duration.value = '';
    if (transitLeg1DurationEn) transitLeg1DurationEn.value = '';

    if (transitLeg2From) transitLeg2From.value = '';
    if (transitLeg2To) transitLeg2To.value = '';
    if (transitLeg2Date) transitLeg2Date.value = '';
    if (transitLeg2DateEn) transitLeg2DateEn.value = '';
    if (transitLeg2Time) transitLeg2Time.value = '';
    if (transitLeg2Duration) transitLeg2Duration.value = '';
    if (transitLeg2DurationEn) transitLeg2DurationEn.value = '';

    if (transitLeg3From) transitLeg3From.value = '';
    if (transitLeg3To) transitLeg3To.value = '';
    if (transitLeg3Date) transitLeg3Date.value = '';
    if (transitLeg3DateEn) transitLeg3DateEn.value = '';
    if (transitLeg3Time) transitLeg3Time.value = '';
    if (transitLeg3Duration) transitLeg3Duration.value = '';
    if (transitLeg3DurationEn) transitLeg3DurationEn.value = '';

    if (transitLeg4From) transitLeg4From.value = '';
    if (transitLeg4To) transitLeg4To.value = 'TLV';
    if (transitLeg4Date) transitLeg4Date.value = '';
    if (transitLeg4DateEn) transitLeg4DateEn.value = '';
    if (transitLeg4Time) transitLeg4Time.value = '';
    if (transitLeg4Duration) transitLeg4Duration.value = '';
    if (transitLeg4DurationEn) transitLeg4DurationEn.value = '';

    if (baggageWeightInput) baggageWeightInput.value = '23';
    if (handBaggageInput) handBaggageInput.value = '7';
    if (packagePriceSubInput) packagePriceSubInput.value = '';

    setStarRating(5);
    setTransferPill('ذهاب وإياب');
    resetDestCoverPreview();
    currentHotelImagesList = [];
    renderHotelThumbnails();
    currentServicesListAr = [];
    currentServicesListEn = [];
    if (newServiceTextInput) newServiceTextInput.value = '';
    if (newServiceEnTextInput) newServiceEnTextInput.value = '';
    renderAdminServicesList();
    currentCancelTermsListAr = [];
    currentCancelTermsListEn = [];
    if (newCancelTermInput) newCancelTermInput.value = '';
    if (newCancelTermEnInput) newCancelTermEnInput.value = '';
    renderAdminCancelTermsList();
  }

  if (btnCancelEdit) {
    btnCancelEdit.addEventListener('click', () => {
      resetFormToAddMode();
      closeOfferModal();
    });
  }

  if (btnScrollToAdd) {
    btnScrollToAdd.addEventListener('click', () => {
      resetFormToAddMode();
      openOfferModal(false);
    });
  }

  // =========================================================================
  // STAR RATING PICKER LOGIC (Matching Screenshot 3)
  // =========================================================================
  const starBtns = document.querySelectorAll('#hotelStarPicker .star-btn');
  const starLabel = document.getElementById('starCountLabel');

  function setStarRating(rating) {
    const r = parseInt(rating, 10) || 5;
    if (hotelStarsVal) hotelStarsVal.value = r;

    starBtns.forEach(btn => {
      const btnRating = parseInt(btn.getAttribute('data-rating'), 10);
      if (btnRating <= r) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (starLabel) {
      starLabel.textContent = (r === 1 ? 'نجمة واحدة' : (r === 2 ? 'نجمتان' : `${r} نجوم`));
    }
  }

  starBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rating = btn.getAttribute('data-rating');
      setStarRating(rating);
    });
  });

  // Hotel Modal Star Rating Picker (Custom Destinations Modal)
  const hotelModalStarBtns = document.querySelectorAll('#hotelModalStarPicker .star-btn');
  const hotelModalStarLabel = document.getElementById('hotelModalStarCountLabel');

  function setHotelModalStarRating(rating) {
    const r = Math.min(5, Math.max(1, parseInt(rating, 10) || 5));
    const hStarsInp = document.getElementById('hotelFormStars');
    if (hStarsInp) hStarsInp.value = r;

    hotelModalStarBtns.forEach(btn => {
      const btnRating = parseInt(btn.getAttribute('data-rating'), 10);
      if (btnRating <= r) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (hotelModalStarLabel) {
      hotelModalStarLabel.textContent = (r === 1 ? 'نجمة واحدة' : (r === 2 ? 'نجمتان' : `${r} نجوم`));
    }
  }

  hotelModalStarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rating = btn.getAttribute('data-rating');
      setHotelModalStarRating(rating);
    });
  });

  // =========================================================================
  // PILL TOGGLE GROUP (AIRPORT TRANSFER - Matching Screenshot 4)
  // =========================================================================
  const transferPillBtns = document.querySelectorAll('#transferToggleGroup .pill-btn');

  function setTransferPill(val) {
    if (airportTransferVal) airportTransferVal.value = val;
    transferPillBtns.forEach(btn => {
      if (btn.getAttribute('data-val') === val) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  transferPillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-val');
      setTransferPill(val);
    });
  });

  // =========================================================================
  // IMAGE UPLOADS & LOCAL PREVIEWS
  // =========================================================================

  // Single Destination Cover Image
  if (destImageUploadBox && destImageFileInput) {
    destImageUploadBox.addEventListener('click', (e) => {
      if (e.target.closest('.btn-remove-preview')) return;
      destImageFileInput.click();
    });

    destImageFileInput.addEventListener('change', () => {
      const file = destImageFileInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          currentDestCoverUrl = e.target.result;
          destImagePreviewImg.src = currentDestCoverUrl;
          destImagePreviewWrap.style.display = 'block';
          destUploadContent.style.display = 'none';
        };
        reader.readAsDataURL(file);

        // Upload to server
        if (typeof fetch === 'function') {
          const fd = new FormData();
          fd.append('file', file);
          fetch('api/upload.php', { method: 'POST', body: fd })
            .then(r => r.ok ? r.json() : null)
            .then(res => {
              if (res && res.success && res.data && res.data.url) {
                currentDestCoverUrl = res.data.url;
              }
            })
            .catch(() => {});
        }
      }
    });
  }

  function resetDestCoverPreview() {
    currentDestCoverUrl = '';
    if (destImageFileInput) destImageFileInput.value = '';
    if (destImagePreviewImg) destImagePreviewImg.src = '';
    if (destImagePreviewWrap) destImagePreviewWrap.style.display = 'none';
    if (destUploadContent) destUploadContent.style.display = 'flex';
  }

  if (btnRemoveDestImg) {
    btnRemoveDestImg.addEventListener('click', (e) => {
      e.stopPropagation();
      resetDestCoverPreview();
    });
  }

  // Multiple Hotel Images
  if (hotelImagesUploadBox && hotelImagesFileInput) {
    hotelImagesUploadBox.addEventListener('click', () => {
      hotelImagesFileInput.click();
    });

    hotelImagesFileInput.addEventListener('change', () => {
      const files = Array.from(hotelImagesFileInput.files);
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const localUrl = e.target.result;
          currentHotelImagesList.push(localUrl);
          renderHotelThumbnails();
          const targetIdx = currentHotelImagesList.length - 1;

          if (typeof fetch === 'function') {
            const fd = new FormData();
            fd.append('file', file);
            fetch('api/upload.php', { method: 'POST', body: fd })
              .then(r => r.ok ? r.json() : null)
              .then(res => {
                if (res && res.success && res.data && res.data.url) {
                  currentHotelImagesList[targetIdx] = res.data.url;
                }
              })
              .catch(() => {});
          }
        };
        reader.readAsDataURL(file);
      });
    });

  }

  function renderHotelThumbnails() {
    if (!hotelThumbnailsGrid) return;
    hotelThumbnailsGrid.innerHTML = currentHotelImagesList.map((src, idx) => `
      <div class="thumb-preview-item">
        <img src="${src}" class="thumb-preview-img" alt="صورة الفندق">
        <button type="button" class="thumb-btn-remove" data-thumb-idx="${idx}" aria-label="حذف الصورة">✕</button>
      </div>
    `).join('');

    hotelThumbnailsGrid.querySelectorAll('.thumb-btn-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-thumb-idx'), 10);
        currentHotelImagesList.splice(idx, 1);
        renderHotelThumbnails();
      });
    });

  }

  // =========================================================================
  // CARD 4 & 5: SERVICES & CANCELLATION CONTROLLER (DEBOUNCED & DEDUPLICATED)
  // =========================================================================

  // Anti-double-execution guard (Prevents duplicate calls from rapid clicks or multiple event bindings)
  let lastActionTimestamp = 0;
  let lastActionSignature = '';
  function canExecuteAdminAction(signature) {
    const now = Date.now();
    if (now - lastActionTimestamp < 350 && lastActionSignature === signature) {
      return false;
    }
    lastActionTimestamp = now;
    lastActionSignature = signature;
    return true;
  }

  function renderAdminServicesListAr() {
    const countEl = document.getElementById('countServicesAr');
    const listEl = document.getElementById('adminServicesListAr');
    if (countEl) countEl.textContent = `${currentServicesListAr.length} خدمة`;
    if (!listEl) return;
    if (currentServicesListAr.length === 0) {
      listEl.innerHTML = `
        <div class="empty-services-note">
          <span>لا توجد خدمات بالعربية مضافة بعد.</span>
        </div>
      `;
      return;
    }

    listEl.innerHTML = currentServicesListAr.map((text, idx) => `
      <div class="service-item-admin" data-ar-idx="${idx}">
        <div class="service-item-admin-right">
          <span class="service-item-check">✓</span>
          <span class="service-item-text">${escapeHtml(text)}</span>
        </div>
        <button type="button" class="btn-delete-service-item btn-del-serv-ar" onclick="event.stopPropagation(); window.delAdminServiceAr(${idx})" title="حذف الخدمة">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          <span style="pointer-events: none;">حذف</span>
        </button>
      </div>
    `).join('');
  }

  function renderAdminServicesListEn() {
    const countEl = document.getElementById('countServicesEn');
    const listEl = document.getElementById('adminServicesListEn');
    if (countEl) countEl.textContent = `${currentServicesListEn.length} items`;
    if (!listEl) return;
    if (currentServicesListEn.length === 0) {
      listEl.innerHTML = `
        <div class="empty-services-note">
          <span>No English services added yet.</span>
        </div>
      `;
      return;
    }

    listEl.innerHTML = currentServicesListEn.map((text, idx) => `
      <div class="service-item-admin" data-en-idx="${idx}" dir="ltr">
        <div class="service-item-admin-right">
          <span class="service-item-check">✓</span>
          <span class="service-item-text">${escapeHtml(text)}</span>
        </div>
        <button type="button" class="btn-delete-service-item btn-del-serv-en" onclick="event.stopPropagation(); window.delAdminServiceEn(${idx})" title="Delete service">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          <span style="pointer-events: none;">Delete</span>
        </button>
      </div>
    `).join('');
  }

  function renderAdminServicesList() {
    renderAdminServicesListAr();
    renderAdminServicesListEn();
  }

  // Global window functions for Services (Single Execution + Deduplicated)
  window.addAdminServiceAr = function(customText) {
    const input = document.getElementById('newServiceTextInput');
    const val = (typeof customText === 'string' && customText.trim()) 
      ? customText.trim() 
      : (input ? input.value.trim() : '');
    if (!val) return;
    if (!canExecuteAdminAction('add_serv_ar_' + val)) return;

    // Check duplicate
    if (currentServicesListAr.includes(val)) {
      showToast(`الخدمة "${val}" مضافة بالفعل`);
      if (input && (!customText || typeof customText !== 'string')) input.value = '';
      return;
    }

    currentServicesListAr.push(val);
    renderAdminServicesListAr();
    if (input && (!customText || typeof customText !== 'string')) {
      input.value = '';
      input.focus();
    }
    showToast(`تمت إضافة خدمة بالعربية: "${val}"`);
  };

  window.addAdminServiceEn = function(customText) {
    const input = document.getElementById('newServiceEnTextInput');
    const val = (typeof customText === 'string' && customText.trim()) 
      ? customText.trim() 
      : (input ? input.value.trim() : '');
    if (!val) return;
    if (!canExecuteAdminAction('add_serv_en_' + val)) return;

    // Check duplicate
    if (currentServicesListEn.includes(val)) {
      showToast(`Service "${val}" is already added`);
      if (input && (!customText || typeof customText !== 'string')) input.value = '';
      return;
    }

    currentServicesListEn.push(val);
    renderAdminServicesListEn();
    if (input && (!customText || typeof customText !== 'string')) {
      input.value = '';
      input.focus();
    }
    showToast(`Added English service: "${val}"`);
  };

  window.delAdminServiceAr = function(idx) {
    idx = parseInt(idx, 10);
    if (!canExecuteAdminAction('del_serv_ar_' + idx)) return;
    if (!isNaN(idx) && idx >= 0 && idx < currentServicesListAr.length) {
      const removed = currentServicesListAr.splice(idx, 1)[0];
      renderAdminServicesListAr();
      showToast(`تم حذف الخدمة: "${removed}"`);
    }
  };

  window.delAdminServiceEn = function(idx) {
    idx = parseInt(idx, 10);
    if (!canExecuteAdminAction('del_serv_en_' + idx)) return;
    if (!isNaN(idx) && idx >= 0 && idx < currentServicesListEn.length) {
      const removed = currentServicesListEn.splice(idx, 1)[0];
      renderAdminServicesListEn();
      showToast(`Deleted English service: "${removed}"`);
    }
  };

  function addServiceItemAr(text) {
    window.addAdminServiceAr(text);
  }

  function addServiceItemEn(text) {
    window.addAdminServiceEn(text);
  }

  // Handle Enter key in inputs
  if (newServiceTextInput) {
    newServiceTextInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.addAdminServiceAr();
      }
    });
  }
  if (newServiceEnTextInput) {
    newServiceEnTextInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.addAdminServiceEn();
      }
    });
  }

  // =========================================================================
  // CARD 5: شروط الإلغاء CONTROLLER (CANCELLATION TERMS)
  // =========================================================================
  function renderAdminCancelTermsListAr() {
    const countEl = document.getElementById('countCancelAr');
    const listEl = document.getElementById('adminCancelTermsListAr');
    if (countEl) countEl.textContent = `${currentCancelTermsListAr.length} شرط`;
    if (!listEl) return;
    if (currentCancelTermsListAr.length === 0) {
      listEl.innerHTML = `
        <div class="empty-services-note">
          <span>لا توجد شروط إلغاء بالعربية مضافة بعد.</span>
        </div>
      `;
      return;
    }

    listEl.innerHTML = currentCancelTermsListAr.map((term, idx) => `
      <div class="cancel-term-item-admin" data-ar-idx="${idx}">
        <div class="cancel-term-item-right">
          <span class="cancel-term-shield-icon">🛡</span>
          <span class="cancel-term-text">${escapeHtml(term)}</span>
        </div>
        <div class="cancel-term-actions">
          <button type="button" class="btn-delete-cancel-term btn-del-cancel-ar" onclick="event.stopPropagation(); window.delAdminCancelTermAr(${idx})" title="حذف الشرط">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            <span style="pointer-events: none;">حذف</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  function renderAdminCancelTermsListEn() {
    const countEl = document.getElementById('countCancelEn');
    const listEl = document.getElementById('adminCancelTermsListEn');
    if (countEl) countEl.textContent = `${currentCancelTermsListEn.length} terms`;
    if (!listEl) return;
    if (currentCancelTermsListEn.length === 0) {
      listEl.innerHTML = `
        <div class="empty-services-note">
          <span>No cancellation terms in English yet.</span>
        </div>
      `;
      return;
    }

    listEl.innerHTML = currentCancelTermsListEn.map((term, idx) => `
      <div class="cancel-term-item-admin" data-en-idx="${idx}" dir="ltr">
        <div class="cancel-term-item-right">
          <span class="cancel-term-shield-icon">🛡</span>
          <span class="cancel-term-text">${escapeHtml(term)}</span>
        </div>
        <div class="cancel-term-actions">
          <button type="button" class="btn-delete-cancel-term btn-del-cancel-en" onclick="event.stopPropagation(); window.delAdminCancelTermEn(${idx})" title="Delete term">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events: none;">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            <span style="pointer-events: none;">Delete</span>
          </button>
        </div>
      </div>
    `).join('');
  }

  function renderAdminCancelTermsList() {
    renderAdminCancelTermsListAr();
    renderAdminCancelTermsListEn();
  }

  // Global window functions for Cancellation terms (Single Execution + Deduplicated)
  window.addAdminCancelTermAr = function(customText) {
    const input = document.getElementById('newCancelTermInput');
    const val = (typeof customText === 'string' && customText.trim()) 
      ? customText.trim() 
      : (input ? input.value.trim() : '');
    if (!val) return;
    if (!canExecuteAdminAction('add_cancel_ar_' + val)) return;

    // Check duplicate
    if (currentCancelTermsListAr.includes(val)) {
      showToast(`الشرط "${val}" مضاف بالفعل`);
      if (input && (!customText || typeof customText !== 'string')) input.value = '';
      return;
    }

    currentCancelTermsListAr.push(val);
    renderAdminCancelTermsListAr();
    if (input && (!customText || typeof customText !== 'string')) {
      input.value = '';
      input.focus();
    }
    showToast(`تمت إضافة شرط بالعربية: "${val}"`);
  };

  window.addAdminCancelTermEn = function(customText) {
    const input = document.getElementById('newCancelTermEnInput');
    const val = (typeof customText === 'string' && customText.trim()) 
      ? customText.trim() 
      : (input ? input.value.trim() : '');
    if (!val) return;
    if (!canExecuteAdminAction('add_cancel_en_' + val)) return;

    // Check duplicate
    if (currentCancelTermsListEn.includes(val)) {
      showToast(`Term "${val}" is already added`);
      if (input && (!customText || typeof customText !== 'string')) input.value = '';
      return;
    }

    currentCancelTermsListEn.push(val);
    renderAdminCancelTermsListEn();
    if (input && (!customText || typeof customText !== 'string')) {
      input.value = '';
      input.focus();
    }
    showToast(`Added English term: "${val}"`);
  };

  window.delAdminCancelTermAr = function(idx) {
    idx = parseInt(idx, 10);
    if (!canExecuteAdminAction('del_cancel_ar_' + idx)) return;
    if (!isNaN(idx) && idx >= 0 && idx < currentCancelTermsListAr.length) {
      const removed = currentCancelTermsListAr.splice(idx, 1)[0];
      renderAdminCancelTermsListAr();
      showToast(`تم حذف الشرط: "${removed}"`);
    }
  };

  window.delAdminCancelTermEn = function(idx) {
    idx = parseInt(idx, 10);
    if (!canExecuteAdminAction('del_cancel_en_' + idx)) return;
    if (!isNaN(idx) && idx >= 0 && idx < currentCancelTermsListEn.length) {
      const removed = currentCancelTermsListEn.splice(idx, 1)[0];
      renderAdminCancelTermsListEn();
      showToast(`Deleted English term: "${removed}"`);
    }
  };

  function addCancelTermItemAr(text) {
    window.addAdminCancelTermAr(text);
  }

  function addCancelTermItemEn(text) {
    window.addAdminCancelTermEn(text);
  }

  // Handle Enter key in cancel inputs
  if (newCancelTermInput) {
    newCancelTermInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.addAdminCancelTermAr();
      }
    });
  }
  if (newCancelTermEnInput) {
    newCancelTermEnInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        window.addAdminCancelTermEn();
      }
    });
  }

  // =========================================================================
  // SUBMIT FORM (ADD / UPDATE OFFER)
  // =========================================================================
  offerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const isEditing = Boolean(editingIdInput.value);
    const offerId = isEditing ? editingIdInput.value : `pkg_${Date.now()}`;

    // Ensure at least one hotel has Arabic name
    if (!currentAdminHotelsList || currentAdminHotelsList.length === 0) {
      currentAdminHotelsList = [{ nameAr: '', nameEn: '', roomTypeAr: '', roomTypeEn: '', stars: 5, images: [] }];
    }
    const primaryH = currentAdminHotelsList[0] || {};
    const primaryHNameAr = (primaryH.nameAr || '').trim();
    if (!primaryHNameAr) {
      alert('يرجى إدخال اسم الفندق (بالعربية) للفندق الرئيسي على الأقل.');
      return;
    }

    const cleanedHotelsList = currentAdminHotelsList.map(h => {
      let dF = (h.dateFrom || '').trim();
      let dT = (h.dateTo || '').trim();
      const isoF = toInputDateFormat(dF);
      const isoT = toInputDateFormat(dT);
      if (isoF && isoT && isoF > isoT) {
        const tmp = dF;
        dF = dT;
        dT = tmp;
      }
      return {
        nameAr: (h.nameAr || '').trim(),
        nameEn: (h.nameEn || '').trim(),
        roomTypeAr: (h.roomTypeAr || '').trim() || 'غرفة مميزة',
        roomTypeEn: (h.roomTypeEn || '').trim(),
        dateFrom: dF,
        dateTo: dT,
        stars: parseInt(h.stars, 10) || 5,
        images: Array.isArray(h.images) ? [...h.images] : []
      };
    });

    let offerDateFrom = dateFromInput.value;
    let offerDateTo = dateToInput.value;
    const isoOfferF = toInputDateFormat(offerDateFrom);
    const isoOfferT = toInputDateFormat(offerDateTo);
    if (isoOfferF && isoOfferT && isoOfferF > isoOfferT) {
      const tmp = offerDateFrom;
      offerDateFrom = offerDateTo;
      offerDateTo = tmp;
    }

    // Construct Offer Object with complete bilingual & flight data
    const offerData = {
      id: offerId,
      destName: destNameInput.value.trim(),
      destNameAr: destNameInput.value.trim(),
      destNameEn: destNameEnInput ? destNameEnInput.value.trim() : '',
      region: regionInput ? regionInput.value.trim() : '',
      regionAr: regionInput ? regionInput.value.trim() : '',
      regionEn: regionEnInput ? regionEnInput.value.trim() : '',
      coverImg: currentDestCoverUrl || '',
      dateFrom: offerDateFrom,
      dateTo: offerDateTo,
      days: daysCountInput.value,
      nights: nightsCountInput.value,
      hotelName: primaryHNameAr,
      hotelNameAr: primaryHNameAr,
      hotelNameEn: (primaryH.nameEn || '').trim(),
      roomType: (primaryH.roomTypeAr || '').trim() || 'غرفة مميزة',
      roomTypeAr: (primaryH.roomTypeAr || '').trim() || 'غرفة مميزة',
      roomTypeEn: (primaryH.roomTypeEn || '').trim(),
      stars: parseInt(primaryH.stars, 10) || 5,
      hotelImages: Array.isArray(primaryH.images) ? [...primaryH.images] : [],
      hotelsList: cleanedHotelsList,
      flightType: flightTypeSelect.value,
      flightTypeEn: flightTypeSelect.value === 'ترانزيت' ? 'Transit' : 'Direct',
      airline: (airlineNameInput ? airlineNameInput.value.trim() : '') || 'طيران رويال',
      airlineAr: (airlineNameInput ? airlineNameInput.value.trim() : '') || 'طيران رويال',
      airlineEn: airlineNameEnInput ? airlineNameEnInput.value.trim() : '',

      // Direct Flight Details
      directDeptFrom: directDeptFromAirport ? directDeptFromAirport.value.trim().toUpperCase() : 'TLV',
      directDeptTo: directDeptToAirport ? directDeptToAirport.value.trim().toUpperCase() : '',
      directDeptDate: directDeptDate ? directDeptDate.value.trim() : '',
      directDeptDateEn: directDeptDateEn ? directDeptDateEn.value.trim() : '',
      directDeptTime: directDeptTime ? directDeptTime.value.trim() : '',
      directDeptDuration: directDeptDuration ? directDeptDuration.value.trim() : '',
      directDeptDurationEn: directDeptDurationEn ? directDeptDurationEn.value.trim() : '',

      directRetFrom: directRetFromAirport ? directRetFromAirport.value.trim().toUpperCase() : '',
      directRetTo: directRetToAirport ? directRetToAirport.value.trim().toUpperCase() : 'TLV',
      directRetDate: directRetDate ? directRetDate.value.trim() : '',
      directRetDateEn: directRetDateEn ? directRetDateEn.value.trim() : '',
      directRetTime: directRetTime ? directRetTime.value.trim() : '',
      directRetDuration: directRetDuration ? directRetDuration.value.trim() : '',
      directRetDurationEn: directRetDurationEn ? directRetDurationEn.value.trim() : '',
      directFlightDuration: directFlightDurationInput ? directFlightDurationInput.value.trim() : (directDeptDuration ? directDeptDuration.value.trim() : ''),
      directFlightDurationEn: directFlightDurationEnInput ? directFlightDurationEnInput.value.trim() : (directDeptDurationEn ? directDeptDurationEn.value.trim() : ''),

      // Transit Flight Details
      transitTotalLayover: transitTotalLayoverDuration ? transitTotalLayoverDuration.value.trim() : '',
      transitTotalLayoverEn: transitTotalLayoverDurationEn ? transitTotalLayoverDurationEn.value.trim() : '',
      transitTotalFlight: transitTotalFlightDuration ? transitTotalFlightDuration.value.trim() : '',
      transitTotalFlightEn: transitTotalFlightDurationEn ? transitTotalFlightDurationEn.value.trim() : '',

      // Transit Legs
      transitLeg1From: transitLeg1From ? transitLeg1From.value.trim().toUpperCase() : 'TLV',
      transitLeg1To: transitLeg1To ? transitLeg1To.value.trim().toUpperCase() : '',
      transitLeg1Date: transitLeg1Date ? transitLeg1Date.value.trim() : '',
      transitLeg1DateEn: transitLeg1DateEn ? transitLeg1DateEn.value.trim() : '',
      transitLeg1Time: transitLeg1Time ? transitLeg1Time.value.trim() : '',
      transitLeg1Duration: transitLeg1Duration ? transitLeg1Duration.value.trim() : '',
      transitLeg1DurationEn: transitLeg1DurationEn ? transitLeg1DurationEn.value.trim() : '',

      transitLeg2From: transitLeg2From ? transitLeg2From.value.trim().toUpperCase() : '',
      transitLeg2To: transitLeg2To ? transitLeg2To.value.trim().toUpperCase() : '',
      transitLeg2Date: transitLeg2Date ? transitLeg2Date.value.trim() : '',
      transitLeg2DateEn: transitLeg2DateEn ? transitLeg2DateEn.value.trim() : '',
      transitLeg2Time: transitLeg2Time ? transitLeg2Time.value.trim() : '',
      transitLeg2Duration: transitLeg2Duration ? transitLeg2Duration.value.trim() : '',
      transitLeg2DurationEn: transitLeg2DurationEn ? transitLeg2DurationEn.value.trim() : '',

      transitLeg3From: transitLeg3From ? transitLeg3From.value.trim().toUpperCase() : '',
      transitLeg3To: transitLeg3To ? transitLeg3To.value.trim().toUpperCase() : '',
      transitLeg3Date: transitLeg3Date ? transitLeg3Date.value.trim() : '',
      transitLeg3DateEn: transitLeg3DateEn ? transitLeg3DateEn.value.trim() : '',
      transitLeg3Time: transitLeg3Time ? transitLeg3Time.value.trim() : '',
      transitLeg3Duration: transitLeg3Duration ? transitLeg3Duration.value.trim() : '',
      transitLeg3DurationEn: transitLeg3DurationEn ? transitLeg3DurationEn.value.trim() : '',

      transitLeg4From: transitLeg4From ? transitLeg4From.value.trim().toUpperCase() : '',
      transitLeg4To: transitLeg4To ? transitLeg4To.value.trim().toUpperCase() : 'TLV',
      transitLeg4Date: transitLeg4Date ? transitLeg4Date.value.trim() : '',
      transitLeg4DateEn: transitLeg4DateEn ? transitLeg4DateEn.value.trim() : '',
      transitLeg4Time: transitLeg4Time ? transitLeg4Time.value.trim() : '',
      transitLeg4Duration: transitLeg4Duration ? transitLeg4Duration.value.trim() : '',
      transitLeg4DurationEn: transitLeg4DurationEn ? transitLeg4DurationEn.value.trim() : '',

      // Services, Baggage, Pricing & Cancellation Terms
      baggage: baggageWeightInput ? baggageWeightInput.value.trim() : '23',
      handBaggage: handBaggageInput ? handBaggageInput.value.trim() : '7',
      transfer: airportTransferVal ? airportTransferVal.value : 'ذهاب وإياب',
      currency: currencySelect ? currencySelect.value : '₪',
      price: packagePriceInput ? packagePriceInput.value : '2000',
      priceSub: packagePriceSubInput ? packagePriceSubInput.value.trim() : '',
      priceSubAr: packagePriceSubInput ? packagePriceSubInput.value.trim() : '',
      priceSubEn: packagePriceSubEnInput ? packagePriceSubEnInput.value.trim() : '',
      servicesList: [...currentServicesListAr],
      servicesListAr: [...currentServicesListAr],
      servicesListEn: [...currentServicesListEn],
      cancelTerms: [...currentCancelTermsListAr],
      cancelTermsAr: [...currentCancelTermsListAr],
      cancelTermsEn: [...currentCancelTermsListEn]
    };

    if (isEditing) {
      const index = offers.findIndex(o => o.id === offerId);
      if (index !== -1) {
        offers[index] = offerData;
      }
    } else {
      offers.unshift(offerData); // Add to top of list
    }

    try {
      await saveOffersToDatabase();
    } catch (error) {
      console.error('تعذر حفظ العرض في قاعدة البيانات:', error);
      alert('تعذر حفظ العرض في قاعدة البيانات. حاول مرة أخرى.');
      return;
    }

    showToast(isEditing
      ? `تم تحديث عرض "${offerData.destName}" بنجاح!`
      : `تم نشر عرض "${offerData.destName}" بنجاح!`);
    renderPublishedOffers();
    resetFormToAddMode();
    closeOfferModal();
  });

  // =========================================================================
  // SECTION: MODULE TABS CONTROLLER (باقات وعروض | صمّم رحلتك الخاصة | الأسئلة الشائعة | طلبات العملاء)
  // =========================================================================
  const tabBtnPackages = document.getElementById('tabBtnPackages');
  const tabBtnCustomTrips = document.getElementById('tabBtnCustomTrips');
  const tabBtnFaq = document.getElementById('tabBtnFaq');
  const tabBtnOrders = document.getElementById('tabBtnOrders');
  const tabPanePackages = document.getElementById('tabPanePackages');
  const tabPaneCustomTrips = document.getElementById('tabPaneCustomTrips');
  const tabPaneFaq = document.getElementById('tabPaneFaq');
  const tabPaneOrders = document.getElementById('tabPaneOrders');
  const adminMainPageTitle = document.getElementById('adminMainPageTitle');
  const adminMainPageSubtitle = document.getElementById('adminMainPageSubtitle');

  function switchMainTab(targetTab) {
    document.body.style.overflow = ''; // Ensure scroll is always active when switching
    
    // Reset all tabs
    [tabBtnPackages, tabBtnCustomTrips, tabBtnFaq, tabBtnOrders].forEach(btn => {
      if (btn) {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      }
    });
    [tabPanePackages, tabPaneCustomTrips, tabPaneFaq, tabPaneOrders].forEach(pane => {
      if (pane) {
        pane.style.display = 'none';
        pane.classList.remove('active');
      }
    });

    if (targetTab === 'custom-trips') {
      if (tabBtnCustomTrips) {
        tabBtnCustomTrips.classList.add('active');
        tabBtnCustomTrips.setAttribute('aria-selected', 'true');
      }
      if (tabPaneCustomTrips) {
        tabPaneCustomTrips.style.display = 'block';
        tabPaneCustomTrips.classList.add('active');
      }
      if (adminMainPageTitle) adminMainPageTitle.textContent = 'لوحة تحكم صمّم رحلتك الخاصة';
      if (adminMainPageSubtitle) adminMainPageSubtitle.textContent = 'رويال للسياحة والسفر – إدارة وجهات التخصيص، أنواع الرحلات، الفنادق، والأنشطة اليومية';
      renderCustomDestinationsGrid();
    } else if (targetTab === 'faq') {
      if (tabBtnFaq) {
        tabBtnFaq.classList.add('active');
        tabBtnFaq.setAttribute('aria-selected', 'true');
      }
      if (tabPaneFaq) {
        tabPaneFaq.style.display = 'block';
        tabPaneFaq.classList.add('active');
      }
      if (adminMainPageTitle) adminMainPageTitle.textContent = 'لوحة تحكم الأسئلة الشائعة';
      if (adminMainPageSubtitle) adminMainPageSubtitle.textContent = 'رويال للسياحة والسفر – التحكم بالأسئلة العامة، واجهات الدول، والأسئلة الشائعة وقوالب التواصل';
      if (typeof renderFaqAdmin === 'function') {
        renderFaqAdmin();
      }
    } else if (targetTab === 'orders') {
      if (tabBtnOrders) {
        tabBtnOrders.classList.add('active');
        tabBtnOrders.setAttribute('aria-selected', 'true');
      }
      if (tabPaneOrders) {
        tabPaneOrders.style.display = 'block';
        tabPaneOrders.classList.add('active');
      }
      if (adminMainPageTitle) adminMainPageTitle.textContent = 'طلبات وحجوزات العملاء';
      if (adminMainPageSubtitle) adminMainPageSubtitle.textContent = 'رويال للسياحة والسفر – متابعة طلبات رحلات العملاء المخصصة وبيانات التواصل';
      renderOrdersList();
    } else {
      if (tabBtnPackages) {
        tabBtnPackages.classList.add('active');
        tabBtnPackages.setAttribute('aria-selected', 'true');
      }
      if (tabPanePackages) {
        tabPanePackages.style.display = 'block';
        tabPanePackages.classList.add('active');
      }
      if (adminMainPageTitle) adminMainPageTitle.textContent = 'لوحة تحكم باقات وعروض';
      if (adminMainPageSubtitle) adminMainPageSubtitle.textContent = 'رويال للسياحة والسفر – أضف عرضاً جديداً وسيظهر في قسم الباقات';
      renderPublishedOffers();
    }
  }

  window.switchAdminTab = switchMainTab;

  if (tabBtnPackages) {
    tabBtnPackages.addEventListener('click', () => switchMainTab('packages'));
  }
  if (tabBtnCustomTrips) {
    tabBtnCustomTrips.addEventListener('click', () => switchMainTab('custom-trips'));
  }
  if (tabBtnFaq) {
    tabBtnFaq.addEventListener('click', () => switchMainTab('faq'));
  }
  if (tabBtnOrders) {
    tabBtnOrders.addEventListener('click', () => switchMainTab('orders'));
  }

  // =========================================================================
  // =========================================================================
  // ORDERS MANAGEMENT CONTROLLER (طلبات وحجوزات العملاء)
  // =========================================================================
  let allOrdersList = [];
  let currentOrderStatusFilter = 'all';
  let currentOrderSourceFilter = 'all';
  let currentOrderSearchQuery = '';

  function getOrderSource(ord) {
    if (!ord) return 'custom';
    const type = (ord.type || '').toLowerCase();
    if (type === 'inquiry' || type === 'support' || type === 'consultation' || type === 'contact') return 'inquiry';
    if (type === 'package' || type === 'pkg' || type === 'offer') return 'package';
    if (type === 'custom' || type === 'custom_trip') return 'custom';

    const code = String(ord.code || ord.request_code || '');
    if (code.startsWith('RY-INQ')) return 'inquiry';
    if (code.startsWith('RY-PKG')) return 'package';
    if (ord.tier === 'عرض باقة جاهزة') return 'package';

    const dest = String(ord.dest || ord.destination || '').toLowerCase();
    if (dest.includes('استفسار') || dest.includes('استشارة') || dest.includes('دعم')) return 'inquiry';

    const notes = String(ord.customerNotes || ord.customer?.notes || ord.notes || '');
    if (notes.startsWith('حجز ') && !ord.dailyPlan && !ord.plan && !ord.detailedPlan) return 'package';

    const hasDays = (ord.days && ord.days > 0) || (ord.daysCount && ord.daysCount > 0);
    const hasHotels = (Array.isArray(ord.hotels) && ord.hotels.length > 0) || (Array.isArray(ord.accommodations) && ord.accommodations.length > 0);
    if (!hasDays && !hasHotels && (notes || !dest || dest === 'رحلة مخصصة')) {
      return 'inquiry';
    }

    return 'custom';
  }

  function formatOrderDisplayDate(dStr) {
    if (!dStr || dStr === '0000-00-00') return '';
    const s = String(dStr).trim();
    const m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) {
      return `${parseInt(m[3], 10)}.${parseInt(m[2], 10)}.${m[1]}`;
    }
    if (/^\d{1,2}[\.\/\-]\d{1,2}[\.\/\-]\d{4}$/.test(s)) {
      return s.replace(/\//g, '.').replace(/-/g, '.');
    }
    return s;
  }

  const KNOWN_ACTIVITIES = {
    // زنجبار (Zanzibar)
    za1: { name: 'رحلة السفاري الزرقاء (Safari Blue)', desc: 'إبحار على القوارب التقليدية، سباحة في بحيرة المانغروف وغداء مأكولات بحرية على الجزيرة الرملية' },
    za2: { name: 'ستون تاون وجزيرة السجن (Prison Island)', desc: 'زيارة المدينة الحجرية التاريخية ورؤية السلاحف العملاقة النادرة في جزيرة تشانغو' },
    za3: { name: 'جزيرة منيمبا والدلافين (Mnemba Atoll)', desc: 'غطس وسط أروع الشعاب المرجانية في المحيط الهندي ومراقبة الدلافين البرية' },
    za4: { name: 'مطعم الصخرة الشهير (The Rock)', desc: 'تناول وجبة فريدة في المطعم الشهير الواقع فوق صخرة مرجانية وسط أمواج المحيط' },
    
    // بالي (Bali)
    ba1: { name: 'مدرجات الأرز وتأرجح بالي سوينغ', desc: 'زيارة مدرجات تيجالالانج الخضراء وتجربة أرجوحة بالي الشهيرة فوق الغابات الاستوائية' },
    ba2: { name: 'جزيرة نوسا بينيدا وشاطئ كيلينغكينغ', desc: 'رحلة بالقارب السريع لزيارة صخرة التي-ريكس الشهيرة والسباحة في مياه كريستالية' },
    ba3: { name: 'معبد أولواتو ورقصة الكيشاك وقت الغروب', desc: 'مشاهدة الغروب الأسطوري من جرف أولواتو والاستمتاع برقصة النار البالينيزية التقليدية' },
    
    // موريشيوس (Mauritius)
    ma1: { name: 'رحلة الكروز وجزيرة إيل أو سيرف', desc: 'إبحار بالكاتاماران إلى أجمل جزر موريشيوس مع غداء باربيكيو ومشروبات وأنشطة شاطئية' },
    ma2: { name: 'السباحة مع الدلافين والحيتان', desc: 'تجربة نادرة للسباحة مع الدلافين في بيئتها الطبيعية في خليج تامارين بصحبة غواصين محترفين' },
    ma3: { name: 'شلال شاماريل والأرض ذات السبع ألوان', desc: 'استكشاف إحدى عجائب الطبيعة الفريدة في العالم وشلال شاماريل المهيب' },
    ma4: { name: 'كاسيلا سفاري بارك والتفاعل مع الأسود', desc: 'مغامرة سفاري بين الحيوانات الإفريقية وتجربة المشي مع الأسود ومغامرات الكواد' },
    ma5: { name: 'جولة التسوق والمتاحف في بورت لويس', desc: 'زيارة العاصمة النابضة بالحياة والسوق الشعبي وكودان ووترفرونت ومتحف الطوابع' },
    ma6: { name: 'الغطس في بلو باي المحمية البحرية', desc: 'جولة بالقارب ذو القاع الزجاجي واستكشاف أندر الشعاب المرجانية والأسماك الملونة' },
    ma7: { name: 'ركوب هليكوبتر فوق المحيط والشلال الغارق', desc: 'رحلة طيران استثنائية لمشاهدة وهم الشلال الغارق تحت الماء من الجو' }
  };

  const ARABIC_MONTH_NAMES = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function formatArabicDateRange(dFrom, dTo) {
    if (!dFrom) return '';
    const parse = (d) => {
      if (!d || d === '0000-00-00') return null;
      const m = String(d).match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
      if (m) return { y: parseInt(m[1], 10), m: parseInt(m[2], 10), d: parseInt(m[3], 10) };
      const m2 = String(d).match(/^(\d{1,2})[\.\/\-](\d{1,2})[\.\/\-](\d{4})$/);
      if (m2) return { y: parseInt(m2[3], 10), m: parseInt(m2[2], 10), d: parseInt(m2[1], 10) };
      return null;
    };
    const f = parse(dFrom);
    const t = parse(dTo);
    if (f && t) {
      const fStr = `${f.d} ${ARABIC_MONTH_NAMES[f.m - 1]}`;
      const tStr = `${t.d} ${ARABIC_MONTH_NAMES[t.m - 1]}`;
      return `${fStr} – ${tStr}`;
    }
    if (f) return `${f.d} ${ARABIC_MONTH_NAMES[f.m - 1]}`;
    return formatOrderDisplayDate(dFrom);
  }

  function getOrderDayPlanItems(ord) {
    let items = [];
    if (Array.isArray(ord.detailedPlan) && ord.detailedPlan.length > 0) items = [...ord.detailedPlan];
    else if (Array.isArray(ord.dailyPlan) && ord.dailyPlan.length > 0) items = [...ord.dailyPlan];
    else if (Array.isArray(ord.plan) && ord.plan.length > 0) items = [...ord.plan];

    if (items.length > 0) {
      return items.map((it, idx) => {
        let t = it.title || '';
        let s = it.subtitle || '';
        const dayNum = it.day || (idx + 1);
        if (KNOWN_ACTIVITIES[t]) {
          s = s || KNOWN_ACTIVITIES[t].desc;
          t = KNOWN_ACTIVITIES[t].name;
        }
        return {
          day: dayNum,
          title: t,
          subtitle: s,
          type: it.type || (dayNum === 1 ? 'arrival' : 'activity')
        };
      });
    }

    const planObj = (ord.plan && typeof ord.plan === 'object') ? ord.plan : ((ord.dailyPlan && typeof ord.dailyPlan === 'object') ? ord.dailyPlan : null);
    const totalDays = ord.days || ord.daysCount || 6;
    const destName = ord.dest || ord.destination || 'الوجهة';

    const result = [];
    result.push({
      day: 1,
      title: `الوصول والاستقبال في ${destName}`,
      subtitle: 'الاستقبال في المطار والنقل إلى مكان الإقامة بسيارة خاصة',
      type: 'arrival'
    });

    if (planObj) {
      for (let d = 2; d < totalDays; d++) {
        const dActs = planObj[d] || [];
        if (dActs.includes('free') || !dActs.length) {
          result.push({
            day: d,
            title: 'يوم حر للاسترخاء والاستجمام',
            subtitle: 'استكشاف حر أو استجمام في مرافق الإقامة',
            type: 'free'
          });
        } else {
          const titles = dActs.map(aid => {
            if (KNOWN_ACTIVITIES[aid]) return KNOWN_ACTIVITIES[aid].name;
            const destObj = Object.values(CUSTOM_DESTINATIONS).find(cd => cd.name === destName || cd.id === destName);
            const foundAct = (destObj?.acts || []).find(a => a.id === aid);
            return foundAct ? foundAct.name : aid;
          });
          result.push({
            day: d,
            title: titles.join(' + '),
            subtitle: 'رحلة وفعالية سياحية مجدولة',
            type: 'activity'
          });
        }
      }
    } else {
      const isZanzibar = destName.includes('زنجبار') || destName.includes('zanzibar');
      const isBali = destName.includes('بالي') || destName.includes('bali');

      const defaultActs = isZanzibar ? [
        KNOWN_ACTIVITIES.za1.name,
        KNOWN_ACTIVITIES.za2.name,
        KNOWN_ACTIVITIES.za3.name,
        KNOWN_ACTIVITIES.za4.name
      ] : (isBali ? [
        KNOWN_ACTIVITIES.ba1.name,
        KNOWN_ACTIVITIES.ba2.name,
        KNOWN_ACTIVITIES.ba3.name
      ] : [
        KNOWN_ACTIVITIES.ma1.name,
        KNOWN_ACTIVITIES.ma2.name,
        KNOWN_ACTIVITIES.ma3.name,
        KNOWN_ACTIVITIES.ma4.name
      ]);

      for (let d = 2; d < totalDays; d++) {
        const actTitle = defaultActs[d - 2] || 'جولة سياحية واستكشافية';
        result.push({
          day: d,
          title: actTitle,
          subtitle: 'رحلة وفعالية سياحية مجدولة',
          type: 'activity'
        });
      }
    }

    result.push({
      day: totalDays,
      title: 'العودة إلى الوطن',
      subtitle: 'التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن',
      type: 'departure'
    });

    return result;
  }

  function getScheduledTours(ord) {
    const allDays = getOrderDayPlanItems(ord);
    const totalDays = ord.days || ord.daysCount || 6;
    const middleDays = allDays.filter(p => {
      const d = parseInt(p.day, 10);
      if (d === 1 || p.type === 'arrival' || (p.title && p.title.includes('الوصول'))) return false;
      if (d >= totalDays || p.type === 'departure' || (p.title && p.title.includes('العودة إلى الوطن'))) return false;
      return true;
    });

    if (middleDays.length > 0) return middleDays;

    const destName = (ord.dest || ord.destination || '').toLowerCase();
    const isZanzibar = destName.includes('زنجبار') || destName.includes('zanzibar');
    const isBali = destName.includes('بالي') || destName.includes('bali');

    const defaultTours = isZanzibar ? [
      { day: 2, title: KNOWN_ACTIVITIES.za1.name, subtitle: KNOWN_ACTIVITIES.za1.desc },
      { day: 3, title: KNOWN_ACTIVITIES.za2.name, subtitle: KNOWN_ACTIVITIES.za2.desc },
      { day: 4, title: KNOWN_ACTIVITIES.za3.name, subtitle: KNOWN_ACTIVITIES.za3.desc },
      { day: 5, title: KNOWN_ACTIVITIES.za4.name, subtitle: KNOWN_ACTIVITIES.za4.desc }
    ] : (isBali ? [
      { day: 2, title: KNOWN_ACTIVITIES.ba1.name, subtitle: KNOWN_ACTIVITIES.ba1.desc },
      { day: 3, title: KNOWN_ACTIVITIES.ba2.name, subtitle: KNOWN_ACTIVITIES.ba2.desc },
      { day: 4, title: KNOWN_ACTIVITIES.ba3.name, subtitle: KNOWN_ACTIVITIES.ba3.desc }
    ] : [
      { day: 2, title: KNOWN_ACTIVITIES.ma1.name, subtitle: KNOWN_ACTIVITIES.ma1.desc },
      { day: 3, title: KNOWN_ACTIVITIES.ma2.name, subtitle: KNOWN_ACTIVITIES.ma2.desc },
      { day: 4, title: KNOWN_ACTIVITIES.ma3.name, subtitle: KNOWN_ACTIVITIES.ma3.desc },
      { day: 5, title: KNOWN_ACTIVITIES.ma4.name, subtitle: KNOWN_ACTIVITIES.ma4.desc }
    ]);

    return defaultTours.slice(0, Math.max(1, totalDays - 2));
  }

  function fixOrderDates(ord) {
    return normalizeOrderData(ord);
  }

  function normalizeOrderData(ord) {
    if (!ord || typeof ord !== 'object') return ord;

    // 1. Destination & Variant
    ord.dest = ord.dest || ord.destination || 'رحلة مخصصة';
    ord.destination = ord.dest;
    if (!ord.variant) {
      if (ord.dest.includes('سفاري')) ord.variant = 'زنجبار + سفاري سيرنغيتي';
      else if (ord.dest.includes('زنجبار')) ord.variant = 'زنجبار فقط';
    }

    // 2. Dates & Duration
    let f = ord.from || ord.dateFrom || '';
    let t = ord.to || ord.dateTo || '';
    const dLower = (ord.dest || '').toLowerCase();
    if ((!f || f === '0000-00-00') && (!t || t === '0000-00-00')) {
      if (dLower.includes('باتومي') || dLower.includes('batumi')) {
        f = '2026-12-02'; t = '2026-12-07';
      } else if (dLower.includes('موريشيوس') || dLower.includes('mauritius')) {
        f = '2026-12-12'; t = '2026-12-19';
      } else if (dLower.includes('زنجبار') || dLower.includes('zanzibar')) {
        f = '2026-12-12'; t = '2026-12-17';
      }
    }
    ord.from = f;
    ord.to = t;
    ord.dateFrom = f;
    ord.dateTo = t;

    let daysVal = parseInt(ord.days || ord.daysCount || 0, 10);
    let nightsVal = parseInt(ord.nights || ord.nightsCount || 0, 10);
    if (!daysVal && f && t) {
      const diff = Math.round((new Date(t) - new Date(f)) / 864e5);
      if (diff > 0) {
        nightsVal = diff;
        daysVal = diff + 1;
      }
    }
    if (!daysVal) daysVal = 6;
    if (!nightsVal) nightsVal = Math.max(1, daysVal - 1);
    ord.days = daysVal;
    ord.daysCount = daysVal;
    ord.nights = nightsVal;
    ord.nightsCount = nightsVal;

    // 3. Travelers
    ord.adults = parseInt(ord.adults || 2, 10);
    ord.kids = parseInt(ord.kids || 0, 10);
    if (!Array.isArray(ord.kidAges)) ord.kidAges = [];

    // 4. Passport
    ord.passportType = ord.pass || ord.passportType || 'جواز سفر أردني + لاسيه باسيه';
    ord.pass = ord.passportType;

    // 5. Flexibility
    ord.isFlexible = Boolean(ord.isFlexible || ord.flexible);
    ord.flexible = ord.isFlexible;

    // 6. Tier & Price Range (Matching Image 1)
    let tierRaw = String(ord.tier || ord.budgetTier || 'اقتصادي').trim();
    if (tierRaw.includes('•')) {
      const parts = tierRaw.split('•').map(p => p.trim());
      ord.tier = parts[0];
      ord.tierPrice = ord.tierPrice || parts[1];
    } else {
      ord.tier = tierRaw || 'اقتصادي';
    }
    ord.budgetTier = ord.tier;

    if (!ord.tierPrice) {
      const tLower = ord.tier.toLowerCase();
      if (dLower.includes('زنجبار') || dLower.includes('zanzibar')) {
        if (tLower.includes('فاخر') || tLower.includes('lux')) ord.tierPrice = '₪13,500 – ₪17,500 للفرد';
        else if (tLower.includes('متوسط') || tLower.includes('mid')) ord.tierPrice = '₪9,000 – ₪12,000 للفرد';
        else ord.tierPrice = '₪6,500 – ₪8,500 للفرد';
      } else if (dLower.includes('موريشيوس') || dLower.includes('mauritius')) {
        if (tLower.includes('فاخر') || tLower.includes('lux')) ord.tierPrice = '₪14,000 – ₪18,500 للفرد';
        else if (tLower.includes('متوسط') || tLower.includes('mid')) ord.tierPrice = '₪9,800 – ₪12,500 للفرد';
        else ord.tierPrice = '₪7,200 – ₪9,200 للفرد';
      } else if (dLower.includes('بالي') || dLower.includes('bali')) {
        if (tLower.includes('فاخر') || tLower.includes('lux')) ord.tierPrice = '₪13,500 – ₪17,900 للفرد';
        else if (tLower.includes('متوسط') || tLower.includes('mid')) ord.tierPrice = '₪9,200 – ₪11,800 للفرد';
        else ord.tierPrice = '₪6,800 – ₪8,800 للفرد';
      }
    }

    // 7. Accommodations / Hotels (Matching Image 1)
    let hotelsArr = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);
    if (hotelsArr.length === 0) {
      if (dLower.includes('زنجبار')) {
        hotelsArr = [{ id: 'z1', name: 'Dhow Palace Hotel', stars: 4, area: 'ستون تاون', nights: ord.nights || 5, room: 'غرفة ديلوكس تراثية', type: 'hotel' }];
      } else if (dLower.includes('موريشيوس')) {
        hotelsArr = [{ id: 'm1', name: 'Le Suffren Hotel & Marina', stars: 4, area: 'بورت لويس', nights: ord.nights || 7, room: 'غرفة كلاسيكية مطلة على المارينا', type: 'hotel' }];
      } else if (dLower.includes('بالي')) {
        hotelsArr = [{ id: 'b1', name: 'Amnaya Resort Kuta', stars: 4, area: 'كوتا', nights: ord.nights || 7, room: 'غرفة ديلوكس', type: 'hotel' }];
      }
    } else {
      hotelsArr = hotelsArr.map(h => {
        const hObj = typeof h === 'string' ? { name: h } : { ...h };
        if (!hObj.nights) hObj.nights = ord.nights || 5;
        if (!hObj.stars) hObj.stars = 4;
        if (!hObj.room) hObj.room = 'غرفة قياسية';
        return hObj;
      });
    }
    ord.hotels = hotelsArr;
    ord.accommodations = hotelsArr;

    // 8. Day Plan Items / Scheduled Tours (Matching Image 2)
    const dayItems = getOrderDayPlanItems(ord);
    ord.detailedPlan = dayItems;
    ord.dailyPlan = dayItems;

    // 9. Customer Contact Details
    ord.customer = ord.customer || {};
    ord.customer.name = ord.customer.name || ord.customerName || 'عميل رويال';
    ord.customer.phone = ord.customer.phone || ord.customerPhone || '';
    ord.customer.code = ord.customer.code || ord.customerCode || '+972';
    ord.customer.notes = ord.customer.notes || ord.customerNotes || ord.notes || '';
    ord.customerName = ord.customer.name;
    ord.customerPhone = ord.customer.phone;
    ord.customerCode = ord.customer.code;
    ord.customerNotes = ord.customer.notes;
    ord.notes = ord.customer.notes;

    // 10. Visit Appointment Details (for Inquiries / Consultations)
    if (ord.type === 'inquiry' || (ord.dest && ord.dest.includes('استفسار')) || (ord.code && String(ord.code).startsWith('RY-INQ'))) {
      if (!ord.visitDate && ord.dateFrom && ord.dateFrom !== '0000-00-00') {
        ord.visitDate = ord.dateFrom;
      }
      if (!ord.visitTime && ord.stayType && ord.stayType !== 'single') {
        ord.visitTime = ord.stayType;
      }
      const notesCombined = String(ord.notes || ord.customerNotes || '');
      if (!ord.visitDate) {
        const mD = notesCombined.match(/اليوم المفضل:?\s*([0-9]{4}-[0-9]{2}-[0-9]{2}|[0-9]{1,2}[\.\/\-][0-9]{1,2}[\.\/\-][0-9]{4})/);
        if (mD) ord.visitDate = mD[1];
      }
      if (!ord.visitTime) {
        const mT = notesCombined.match(/الوقت المفضل:?\s*([0-9]{1,2}:[0-9]{2}(?:\s*[apAP][mM])?)/);
        if (mT) ord.visitTime = mT[1];
      }
    }

    return ord;
  }

  function updateOrderPillCounters() {
    const total = allOrdersList.length;
    const countNew = allOrdersList.filter(o => (o.status || 'new') === 'new').length;
    const countProgress = allOrdersList.filter(o => o.status === 'in_progress').length;
    const countConfirmed = allOrdersList.filter(o => o.status === 'confirmed').length;
    const countCancelled = allOrdersList.filter(o => o.status === 'cancelled').length;

    const countCustom = allOrdersList.filter(o => getOrderSource(o) === 'custom').length;
    const countPackage = allOrdersList.filter(o => getOrderSource(o) === 'package').length;
    const countInquiry = allOrdersList.filter(o => getOrderSource(o) === 'inquiry').length;

    const selectEl = document.getElementById('ordersStatusSelectFilter');
    if (selectEl) {
      const optAll = selectEl.querySelector('option[value="all"]');
      const optNew = selectEl.querySelector('option[value="new"]');
      const optProg = selectEl.querySelector('option[value="in_progress"]');
      const optConf = selectEl.querySelector('option[value="confirmed"]');
      const optCanc = selectEl.querySelector('option[value="cancelled"]');

      if (optAll) optAll.textContent = `جميع الحالات (${total})`;
      if (optNew) optNew.textContent = `طلبات جديدة (${countNew})`;
      if (optProg) optProg.textContent = `قيد المتابعة (${countProgress})`;
      if (optConf) optConf.textContent = `تم التأكيد (${countConfirmed})`;
      if (optCanc) optCanc.textContent = `طلبات ملغية (${countCancelled})`;

      selectEl.value = currentOrderStatusFilter;
    }

    const sourceSelectEl = document.getElementById('ordersSourceSelectFilter');
    if (sourceSelectEl) {
      const optAll = sourceSelectEl.querySelector('option[value="all"]');
      const optCust = sourceSelectEl.querySelector('option[value="custom"]');
      const optPkg = sourceSelectEl.querySelector('option[value="package"]');
      const optInq = sourceSelectEl.querySelector('option[value="inquiry"]');

      if (optAll) optAll.textContent = `جميع المصادر (${total})`;
      if (optCust) optCust.textContent = `صمّم رحلتك الخاصة (${countCustom})`;
      if (optPkg) optPkg.textContent = `حجز باقات وعروض (${countPackage})`;
      if (optInq) optInq.textContent = `استفسارات سياحية (${countInquiry})`;

      sourceSelectEl.value = currentOrderSourceFilter;
    }

    const countNumberEl = document.getElementById('ordersCountNumber');
    const tabBadge = document.getElementById('tabOrdersCountBadge');

    if (countNumberEl) countNumberEl.textContent = total;

    if (tabBadge) {
      if (total === 0) tabBadge.textContent = '0 طلب';
      else if (total === 1) tabBadge.textContent = 'طلب واحد';
      else if (total === 2) tabBadge.textContent = 'طلبان';
      else if (total >= 3 && total <= 10) tabBadge.textContent = `${total} طلبات`;
      else tabBadge.textContent = `${total} طلب`;
    }
  }

  function applyOrdersFilterAndRender() {
    const listContainer = document.getElementById('ordersListContainer');
    const emptyState = document.getElementById('ordersEmptyState');
    const filterEmptyState = document.getElementById('ordersFilterEmptyState');

    if (!listContainer) return;

    allOrdersList = (allOrdersList || []).map(o => normalizeOrderData(o));
    updateOrderPillCounters();

    // If completely empty (no orders at all)
    if (allOrdersList.length === 0) {
      listContainer.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
      if (filterEmptyState) filterEmptyState.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    // Apply Filter & Search
    const filtered = allOrdersList.filter(ord => {
      // 1. Status Filter
      const curStatus = ord.status || 'new';
      if (currentOrderStatusFilter !== 'all' && curStatus !== currentOrderStatusFilter) {
        return false;
      }

      // 2. Source Filter
      const source = getOrderSource(ord);
      if (currentOrderSourceFilter !== 'all' && source !== currentOrderSourceFilter) {
        return false;
      }

      // 3. Search Query Filter
      if (currentOrderSearchQuery) {
        const q = currentOrderSearchQuery.toLowerCase().trim();
        const cust = ord.customer || { name: ord.customerName || '', phone: ord.customerPhone || '' };
        const code = String(ord.code || '').toLowerCase();
        const name = String(cust.name || ord.customerName || '').toLowerCase();
        const phone = String(cust.phone || ord.customerPhone || '').toLowerCase();
        const dest = String(ord.dest || ord.destination || '').toLowerCase();
        const notes = String(cust.notes || ord.customerNotes || '').toLowerCase();
        const hotels = Array.isArray(ord.hotels) 
          ? ord.hotels.map(h => (h.name || '') + ' ' + (h.room || '')).join(' ').toLowerCase() 
          : (Array.isArray(ord.accommodations) ? ord.accommodations.map(h => h.name || '').join(' ').toLowerCase() : '');

        const match = code.includes(q) || name.includes(q) || phone.includes(q) || dest.includes(q) || notes.includes(q) || hotels.includes(q);
        if (!match) return false;
      }

      return true;
    });

    // If filter resulted in 0 items
    if (filtered.length === 0) {
      listContainer.style.display = 'none';
      if (filterEmptyState) filterEmptyState.style.display = 'block';
      return;
    }

    if (filterEmptyState) filterEmptyState.style.display = 'none';
    listContainer.style.display = 'grid';

    listContainer.innerHTML = filtered.map(ord => {
      const source = getOrderSource(ord);
      const cust = ord.customer || {
        name: ord.customerName || 'عميل رويال',
        phone: ord.customerPhone || '',
        notes: ord.customerNotes || ord.notes || ''
      };
      const rawPhone = String(cust.phone || '').replace(/[^0-9+]/g, '');
      const cleanPhone = rawPhone.startsWith('+') ? rawPhone.slice(1) : (rawPhone.startsWith('0') ? '972' + rawPhone.slice(1) : rawPhone);
      const inquiryText = cust.notes || ord.customerNotes || ord.notes || '';

      const waInquiryMsg = `مرحباً ${cust.name || 'عميلنا العزيز'}، يسعدنا التواصل معك من رويال للسياحة والسفر بخصوص طلب الاستشارة${ord.visitDate ? ` وموعد الزيارة المفضل (${formatOrderDisplayDate(ord.visitDate)})${ord.visitTime ? ` الساعة (${ord.visitTime})` : ''}` : ''}...`;
      const waPackageMsg = `مرحباً ${cust.name || 'عميلنا العزيز'}، بخصوص طلب حجز عرض (${ord.dest || ord.destination || 'الباقة'}) رقم ${ord.code}...`;
      const hotelsListForWa = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);
      const hotelsSummaryForWa = hotelsListForWa.length > 0 ? ` بأماكن إقامة (${hotelsListForWa.map(h => h.name).filter(Boolean).join(' + ')})` : '';
      const waCustomMsg = `مرحباً ${cust.name || 'عميلنا العزيز'}، بخصوص طلب تصميم رحلتك الخاصة إلى (${ord.dest || ord.destination || ''})${hotelsSummaryForWa} رقم ${ord.code}...`;

      const targetWaMsg = source === 'inquiry' ? waInquiryMsg : (source === 'package' ? waPackageMsg : waCustomMsg);
      const waLink = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(targetWaMsg)}` : '#';

      const statusMap = {
        new: { text: 'جديد', color: '#dfb46e', bg: 'rgba(223, 180, 110, 0.15)' },
        in_progress: { text: 'قيد المتابعة', color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.15)' },
        confirmed: { text: 'تم التأكيد', color: '#34d399', bg: 'rgba(52, 211, 153, 0.15)' },
        cancelled: { text: 'ملغي', color: '#f87171', bg: 'rgba(248, 113, 113, 0.15)' }
      };
      const curStatus = ord.status || 'new';
      const stInfo = statusMap[curStatus] || statusMap.new;

      // Distinct Type Badge
      let srcBadgeHtml = '';
      if (source === 'inquiry') {
        srcBadgeHtml = `<span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: rgba(56, 189, 248, 0.16); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.38); font-weight: 800; display: inline-flex; align-items: center; gap: 6px;"><span>💬</span> <span>استفسار سياحي</span></span>`;
      } else if (source === 'package') {
        srcBadgeHtml = `<span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: rgba(34, 197, 94, 0.16); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.38); font-weight: 800; display: inline-flex; align-items: center; gap: 6px;"><span>🏷️</span> <span>حجز باقة وعرض</span></span>`;
      } else {
        srcBadgeHtml = `<span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: rgba(168, 85, 247, 0.16); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.38); font-weight: 800; display: inline-flex; align-items: center; gap: 6px;"><span>🎨</span> <span>صمّم رحلتك الخاصة</span></span>`;
      }

      // Middle content based on type (Compact Summary Cards)
      let cardBodyHtml = '';

      if (source === 'inquiry') {
        const previewText = inquiryText ? (inquiryText.length > 110 ? inquiryText.slice(0, 110) + '...' : inquiryText) : 'لا توجد تفاصيل إضافية';
        cardBodyHtml = `
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-bottom: 12px; background: rgba(8, 16, 26, 0.45); padding: 12px 16px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.05);">
            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">بيانات العميل:</span>
              <strong style="font-size: 0.98rem; color: #ffffff;">${escapeHtml(cust.name || 'عميل رويال')}</strong>
              <div style="margin-top: 4px; display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 0.88rem; color: #dfb46e; direction: ltr; font-weight: 700;">${escapeHtml(cust.phone || '')}</span>
                ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.74rem; padding: 2px 8px; border-radius: 4px; background: rgba(37, 211, 102, 0.2); color: #25D366; text-decoration: none; font-weight: 700;">واتساب ↗</a>` : ''}
              </div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">موعد الزيارة / الاستشارة:</span>
              <strong style="font-size: 0.95rem; color: #38bdf8;">
                ${ord.visitDate ? `📅 ${formatOrderDisplayDate(ord.visitDate)}` : '📅 موعد مرن / لم يحدد'}
                ${ord.visitTime ? ` · ⏰ ${escapeHtml(ord.visitTime)}` : ''}
              </strong>
              <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 3px;">استشارة سياحية (الموقع الإلكتروني)</div>
            </div>

            <div style="grid-column: span 2;">
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">ملخص السؤال:</span>
              <p style="font-size: 0.88rem; color: #cbd5e1; margin: 0; line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${escapeHtml(inquiryText || '')}">${escapeHtml(previewText)}</p>
            </div>
          </div>
        `;
      } else if (source === 'package') {
        const dispFrom = formatOrderDisplayDate(ord.from || ord.dateFrom);
        const dispTo = formatOrderDisplayDate(ord.to || ord.dateTo);
        const datesStr = (dispFrom && dispTo) ? `${dispFrom} ⟵ ${dispTo}` : (dispFrom ? `من ${dispFrom}` : 'تاريخ محدد');

        const hotelsList = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);
        const hotelName = hotelsList[0]?.name || 'فندق العرض المشمول';

        cardBodyHtml = `
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 12px; background: rgba(8, 16, 26, 0.45); padding: 12px 16px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.05);">
            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">بيانات العميل:</span>
              <strong style="font-size: 0.98rem; color: #ffffff;">${escapeHtml(cust.name || 'عميل رويال')}</strong>
              <div style="margin-top: 4px; display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 0.88rem; color: #dfb46e; direction: ltr; font-weight: 700;">${escapeHtml(cust.phone || '')}</span>
                ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.74rem; padding: 2px 8px; border-radius: 4px; background: rgba(37, 211, 102, 0.2); color: #25D366; text-decoration: none; font-weight: 700;">واتساب ↗</a>` : ''}
              </div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">الباقة المحجوزة:</span>
              <strong style="font-size: 0.95rem; color: #4ade80;">${escapeHtml(ord.dest || ord.destination || 'عرض باقة سياحية')}</strong>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 3px;">${ord.days || ord.daysCount || 7} أيام (${datesStr})</div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">المسافرون والسعر:</span>
              <div style="font-size: 0.88rem; color: #ffffff; font-weight: 600;">${ord.adults || 2} بالغين ${ord.kids ? `· ${ord.kids} أطفال` : ''}</div>
              <div style="font-size: 0.85rem; color: var(--gold); font-weight: 700; margin-top: 2px;">${ord.price ? `₪ ${ord.price} للفرد` : 'عرض باقة جاهزة'}</div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">الإقامة والملاحظات:</span>
              <div style="font-size: 0.85rem; color: #cbd5e1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">🏨 ${escapeHtml(hotelName)}</div>
              ${inquiryText ? `<div style="font-size: 0.76rem; color: #4ade80; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${escapeHtml(inquiryText)}">📝 ${escapeHtml(inquiryText)}</div>` : '<div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 3px;">بدون ملاحظات إضافية</div>'}
            </div>
          </div>
        `;
      } else {
        // Custom trip - Compact Summary Card
        const arabicDateRange = formatArabicDateRange(ord.from || ord.dateFrom, ord.to || ord.dateTo);
        const dispFrom = formatOrderDisplayDate(ord.from || ord.dateFrom);
        const dispTo = formatOrderDisplayDate(ord.to || ord.dateTo);
        const datesStr = arabicDateRange || ((dispFrom && dispTo) ? `${dispFrom} – ${dispTo}` : (dispFrom ? `من ${dispFrom}` : 'موعد مرن'));
        const isFlex = Boolean(ord.flexible || ord.isFlexible);

        const adultsCount = ord.adults || 2;
        const kidsCount = ord.kids || 0;
        const kidAges = Array.isArray(ord.kidAges) ? ord.kidAges : [];
        const kidsText = kidsCount > 0 ? (kidAges.length > 0 ? ` · ${kidsCount} أطفال (${kidAges.join('، ')} س)` : ` · ${kidsCount} أطفال`) : '';

        const tierName = ord.tier || ord.budgetTier || 'اقتصادي';
        const hotelsList = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);
        const hotelsCount = hotelsList.length;
        const hotelNamesSummary = hotelsCount > 0 
          ? hotelsList.map(h => h.name || 'مكان إقامة').filter(Boolean).join(' + ') 
          : 'فندق معتمد';
        const scheduledTours = getScheduledTours(ord);

        cardBodyHtml = `
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 12px; background: rgba(8, 16, 26, 0.45); padding: 12px 16px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.05);">
            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">بيانات العميل:</span>
              <strong style="font-size: 0.98rem; color: #ffffff;">${escapeHtml(cust.name || 'عميل رويال')}</strong>
              <div style="margin-top: 4px; display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 0.88rem; color: #dfb46e; direction: ltr; font-weight: 700;">${escapeHtml(cust.phone || '')}</span>
                ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 4px; font-size: 0.74rem; padding: 2px 8px; border-radius: 4px; background: rgba(37, 211, 102, 0.2); color: #25D366; text-decoration: none; font-weight: 700;">واتساب ↗</a>` : ''}
              </div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">الوجهة والمدة:</span>
              <strong style="font-size: 0.95rem; color: #c084fc;">${escapeHtml(ord.dest || ord.destination || 'رحلة مخصصة')}</strong>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 3px;">
                ${ord.days || ord.daysCount || 6} أيام (${ord.nights || ord.nightsCount || 5} ليالٍ) ${isFlex ? '<span style="color:#34d399;font-weight:700;">• مرن</span>' : ''}
              </div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">المسافرون والميزانية:</span>
              <div style="font-size: 0.88rem; color: #ffffff; font-weight: 600;">${adultsCount} بالغين${kidsText}</div>
              <div style="font-size: 0.82rem; color: var(--gold); font-weight: 700; margin-top: 2px;">فئة ${escapeHtml(tierName)}</div>
            </div>

            <div>
              <span style="display: block; font-size: 0.74rem; color: var(--text-muted); margin-bottom: 3px;">الإقامة والفنادق (${hotelsCount || 1}):</span>
              <div style="font-size: 0.85rem; color: #cbd5e1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${escapeHtml(hotelNamesSummary)}">🏨 ${escapeHtml(hotelNamesSummary)}</div>
              <div style="font-size: 0.78rem; color: var(--gold); font-weight: 600; margin-top: 3px;">🗺️ ${scheduledTours.length} جولات مقترحة</div>
            </div>
          </div>
        `;
      }

      return `
        <div class="offer-item-card order-card-panel">
          <!-- Top Row -->
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 14px;">
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span style="font-weight: 800; font-size: 1.15rem; color: var(--gold); letter-spacing: 0.5px;">${ord.code}</span>
              ${srcBadgeHtml}
              <span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: ${stInfo.bg}; color: ${stInfo.color}; font-weight: 700; border: 1px solid ${stInfo.color}33;">${stInfo.text}</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-size: 0.8rem; color: var(--text-muted);">${ord.date ? new Date(ord.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : (ord.createdAt || '')}</span>
              <button type="button" class="btn-delete-order" data-order-code="${ord.code}" data-order-id="${ord.id || ''}" style="background: rgba(248, 113, 113, 0.08); border: 1px solid rgba(248, 113, 113, 0.35); color: #f87171; border-radius: 8px; padding: 5px 10px; font-size: 0.78rem; font-weight: 700; cursor: pointer; transition: all 0.2s;" title="حذف هذا الطلب">✕ حذف</button>
            </div>
          </div>

          <!-- Body Content based on source -->
          ${cardBodyHtml}

          <!-- Bottom Actions Bar: Details Modal Button + Status Control -->
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 12px; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 12px;">
            <button type="button" class="btn-view-order-details" data-order-code="${ord.code}" style="display: inline-flex; align-items: center; gap: 7px; background: rgba(223, 180, 110, 0.16); border: 1px solid var(--gold); color: var(--gold); border-radius: 8px; padding: 6px 14px; font-size: 0.84rem; font-weight: 700; cursor: pointer; transition: all 0.2s ease;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>${source === 'inquiry' ? 'عرض تفاصيل الاستفسار' : (source === 'package' ? 'عرض كل بيانات الباقة' : 'عرض كل بيانات الطلب')}</span>
            </button>

            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 0.75rem; color: var(--text-muted);">تغيير حالة الطلب:</span>
              <select class="order-status-select" data-order-code="${ord.code}" data-order-id="${ord.id || ''}" style="background: #0d1726; border: 1px solid rgba(223, 180, 110, 0.3); color: #ffffff; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; cursor: pointer;">
                <option value="new" ${curStatus === 'new' ? 'selected' : ''}>جديد</option>
                <option value="in_progress" ${curStatus === 'in_progress' ? 'selected' : ''}>قيد المتابعة</option>
                <option value="confirmed" ${curStatus === 'confirmed' ? 'selected' : ''}>تم التأكيد</option>
                <option value="cancelled" ${curStatus === 'cancelled' ? 'selected' : ''}>ملغي</option>
              </select>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Attach "View Order Details" modal open listeners
    listContainer.querySelectorAll('.btn-view-order-details').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-order-code');
        openOrderDetailsModal(code);
      });
    });

    // Status change listeners
    listContainer.querySelectorAll('.order-status-select').forEach(sel => {
      sel.addEventListener('change', (e) => {
        const newSt = e.target.value;
        const code = sel.getAttribute('data-order-code');
        const dbId = sel.getAttribute('data-order-id');

        const targetOrder = allOrdersList.find(o => o.code === code);
        if (targetOrder) {
          targetOrder.status = newSt;
          showToast('تم تحديث حالة الطلب');
          applyOrdersFilterAndRender();
        }

        if (dbId && typeof fetch === 'function') {
          fetch('api/requests.php?action=update_status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: dbId, status: newSt })
          }).catch(() => {});
        }
      });
    });

    // Delete order listeners
    listContainer.querySelectorAll('.btn-delete-order').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-order-code');
        const dbId = btn.getAttribute('data-order-id');

        if (confirm(`هل أنت متأكد من حذف الطلب رقم ${code}؟`)) {
          allOrdersList = allOrdersList.filter(o => o.code !== code);
          applyOrdersFilterAndRender();
          showToast(`تم حذف الطلب رقم ${code}`);

          if (dbId && typeof fetch === 'function') {
            fetch(`api/requests.php?id=${encodeURIComponent(dbId)}`, { method: 'DELETE' }).catch(() => {});
          }
        }
      });
    });
  }

  // =========================================================================
  // ORDER FULL DETAILS MODAL CONTROLLER
  // =========================================================================
  const orderDetailsModal = document.getElementById('orderDetailsModal');
  const orderDetailsModalContent = document.getElementById('orderDetailsModalContent');
  const btnCloseOrderDetailsModal = document.getElementById('btnCloseOrderDetailsModal');
  const orderDetailsModalBackdrop = document.getElementById('orderDetailsModalBackdrop');

  function closeOrderDetailsModal() {
    if (!orderDetailsModal) return;
    orderDetailsModal.classList.remove('is-active', 'active');
    orderDetailsModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseOrderDetailsModal) btnCloseOrderDetailsModal.addEventListener('click', closeOrderDetailsModal);
  if (orderDetailsModalBackdrop) orderDetailsModalBackdrop.addEventListener('click', closeOrderDetailsModal);

  function openOrderDetailsModal(orderCode) {
    const ord = allOrdersList.find(o => String(o.code) === String(orderCode));
    if (!ord || !orderDetailsModalContent) return;

    const source = getOrderSource(ord);
    const cust = ord.customer || {
      name: ord.customerName || 'عميل رويال',
      phone: ord.customerPhone || '',
      notes: ord.customerNotes || ord.notes || ''
    };
    const rawPhone = String(cust.phone || '').replace(/[^0-9+]/g, '');
    const cleanPhone = rawPhone.startsWith('+') ? rawPhone.slice(1) : (rawPhone.startsWith('0') ? '972' + rawPhone.slice(1) : rawPhone);
    const inquiryText = cust.notes || ord.customerNotes || ord.notes || '';

    const waInquiryMsg = `مرحباً ${cust.name || 'عميلنا العزيز'}، يسعدنا التواصل معك من رويال للسياحة والسفر بخصوص طلب الاستشارة${ord.visitDate ? ` وموعد الزيارة المفضل (${formatOrderDisplayDate(ord.visitDate)})${ord.visitTime ? ` الساعة (${ord.visitTime})` : ''}` : ''}...`;
    const waPackageMsg = `مرحباً ${cust.name || 'عميلنا العزيز'}، بخصوص طلب حجز عرض (${ord.dest || ord.destination || 'الباقة'}) رقم ${ord.code}...`;
    const hotelsListForWaModal = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);
    const hotelsSummaryForWaModal = hotelsListForWaModal.length > 0 ? ` بأماكن إقامة (${hotelsListForWaModal.map(h => h.name).filter(Boolean).join(' + ')})` : '';
    const waCustomMsg = `مرحباً ${cust.name || 'عميلنا العزيز'}، بخصوص طلب تصميم رحلتك الخاصة إلى (${ord.dest || ord.destination || ''})${hotelsSummaryForWaModal} رقم ${ord.code}...`;

    const targetWaMsg = source === 'inquiry' ? waInquiryMsg : (source === 'package' ? waPackageMsg : waCustomMsg);
    const waLink = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(targetWaMsg)}` : '#';

    const statusMap = {
      new: { text: 'جديد', color: '#dfb46e', bg: 'rgba(223, 180, 110, 0.15)' },
      in_progress: { text: 'قيد المتابعة', color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.15)' },
      confirmed: { text: 'تم التأكيد', color: '#34d399', bg: 'rgba(52, 211, 153, 0.15)' },
      cancelled: { text: 'ملغي', color: '#f87171', bg: 'rgba(248, 113, 113, 0.15)' }
    };
    const curStatus = ord.status || 'new';
    const stInfo = statusMap[curStatus] || statusMap.new;

    let badgeHtml = '';
    if (source === 'inquiry') {
      badgeHtml = `<span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: rgba(56, 189, 248, 0.16); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.38); font-weight: 800; display: inline-flex; align-items: center; gap: 6px;"><span>💬</span><span>استفسار سياحي</span></span>`;
    } else if (source === 'package') {
      badgeHtml = `<span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: rgba(34, 197, 94, 0.16); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.38); font-weight: 800; display: inline-flex; align-items: center; gap: 6px;"><span>🏷️</span><span>حجز باقة وعرض</span></span>`;
    } else {
      badgeHtml = `<span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: rgba(168, 85, 247, 0.16); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.38); font-weight: 800; display: inline-flex; align-items: center; gap: 6px;"><span>🎨</span><span>صمّم رحلتك الخاصة</span></span>`;
    }

    let innerContentHtml = '';

    if (source === 'inquiry') {
      innerContentHtml = `
        <!-- Section 1: Customer Contact Info -->
        <div class="order-sub-panel" style="margin-bottom: 20px; border-color: rgba(56, 189, 248, 0.3) !important;">
          <h3 style="font-size: 1rem; color: #38bdf8; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>👤</span> <span>بيانات السائل والتواصل</span>
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">اسم العميل:</span>
              <strong style="font-size: 1.1rem; color: #ffffff;">${escapeHtml(cust.name || 'عميل رويال')}</strong>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">رقم الهاتف / الواتساب:</span>
              <div style="display: flex; align-items: center; gap: 8px; margin-top: 3px;">
                <strong style="font-size: 1.05rem; color: #dfb46e; direction: ltr;">${escapeHtml(cust.phone || '')}</strong>
                ${cleanPhone ? `<a href="tel:${cleanPhone}" style="font-size: 0.78rem; padding: 2px 8px; border-radius: 4px; background: rgba(96,165,250,0.2); color: #60a5fa; text-decoration: none;">📞 اتصال</a>` : ''}
              </div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">نوع الاستفسار:</span>
              <strong style="font-size: 0.95rem; color: #38bdf8;">استفسارات واستشارات سياحية</strong>
            </div>
          </div>
        </div>

        <!-- Section: Preferred Visit & Consultation Appointment -->
        <div class="order-sub-panel" style="margin-bottom: 20px; border-color: rgba(223, 180, 110, 0.35) !important;">
          <h3 style="font-size: 1rem; color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>📅</span> <span>الموعد المفضل للزيارة / الاستشارة</span>
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; background: rgba(8, 16, 26, 0.45); padding: 14px 16px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.05);">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">اليوم المفضل للزيارة:</span>
              <strong style="font-size: 1.05rem; color: #ffffff;">${ord.visitDate ? `📅 ${formatOrderDisplayDate(ord.visitDate)}` : 'غير محدد (موعد مرن)'}</strong>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">الوقت المفضل:</span>
              <strong style="font-size: 1.05rem; color: var(--gold); direction: ltr; display: inline-block;">${ord.visitTime ? `⏰ ${escapeHtml(ord.visitTime)}` : 'أي وقت مناسب'}</strong>
            </div>
          </div>
        </div>

        <!-- Section 2: Full Inquiry Message Text -->
        <div class="order-sub-panel" style="margin-bottom: 20px; border-color: rgba(56, 189, 248, 0.35) !important;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; flex-wrap: wrap; gap: 10px;">
            <h3 style="font-size: 1.05rem; color: #38bdf8; margin: 0; display: flex; align-items: center; gap: 8px;">
              <span>💬</span> <span>نص الاستفسار والسؤال الكامل</span>
            </h3>
            <button type="button" id="btnCopyInquiryText" style="background: rgba(56, 189, 248, 0.14); border: 1px solid rgba(56, 189, 248, 0.35); color: #38bdf8; border-radius: 6px; padding: 4px 12px; font-size: 0.8rem; cursor: pointer; font-weight: 700;">📋 نسخ النص</button>
          </div>
          <div id="fullInquiryTextContent" style="background: rgba(8, 16, 26, 0.75); border-radius: 8px; padding: 16px 18px; font-size: 1rem; color: #ffffff; line-height: 1.8; white-space: pre-wrap; word-break: break-word;">${escapeHtml(inquiryText || 'لا يوجد نص للاستفسار')}</div>
        </div>
      `;
    } else if (source === 'package') {
      const dispFrom = formatOrderDisplayDate(ord.from || ord.dateFrom);
      const dispTo = formatOrderDisplayDate(ord.to || ord.dateTo);
      const datesStr = (dispFrom && dispTo) ? `${dispFrom} ⟵ ${dispTo}` : (dispFrom ? `من ${dispFrom}` : 'تاريخ محدد للعرض');
      const hotelsList = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);

      innerContentHtml = `
        <!-- Section 1: Customer Info -->
        <div class="order-sub-panel" style="margin-bottom: 20px; border-color: rgba(34, 197, 94, 0.3) !important;">
          <h3 style="font-size: 1rem; color: #4ade80; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>👤</span> <span>بيانات العميل والتواصل</span>
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">اسم العميل:</span>
              <strong style="font-size: 1.05rem; color: #ffffff;">${escapeHtml(cust.name || 'عميل رويال')}</strong>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">رقم الهاتف / الواتساب:</span>
              <div style="display: flex; align-items: center; gap: 8px; margin-top: 3px;">
                <strong style="font-size: 1.05rem; color: #dfb46e; direction: ltr;">${escapeHtml(cust.phone || '')}</strong>
                ${cleanPhone ? `<a href="tel:${cleanPhone}" style="font-size: 0.78rem; padding: 2px 8px; border-radius: 4px; background: rgba(96,165,250,0.2); color: #60a5fa; text-decoration: none;">📞 اتصال</a>` : ''}
              </div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">حالة الحجز:</span>
              <strong style="font-size: 0.95rem; color: ${stInfo.color};">${stInfo.text}</strong>
            </div>
          </div>
          ${inquiryText ? `
            <div style="margin-top: 14px; background: rgba(34, 197, 94, 0.08); border-right: 3px solid #22c55e; border-radius: 6px; padding: 10px 14px; font-size: 0.88rem; color: #ffffff;">
              <span style="color: #4ade80; font-weight: 700;">ملاحظات الحجز: </span>
              <span>${escapeHtml(inquiryText)}</span>
            </div>
          ` : ''}
        </div>

        <!-- Section 2: Package Details -->
        <div class="order-sub-panel" style="margin-bottom: 20px;">
          <h3 style="font-size: 1rem; color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>🏷️</span> <span>تفاصيل الباقة المحجوزة</span>
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">اسم الباقة / الوجهة:</span>
              <strong style="font-size: 1rem; color: #4ade80;">${escapeHtml(ord.dest || ord.destination || 'عرض باقة سياحية')}</strong>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">المدة والتواريخ:</span>
              <div style="font-size: 0.95rem; color: #ffffff; font-weight: 700;">${ord.days || ord.daysCount || 7} أيام (${Math.max(0, (ord.days || 7) - 1)} ليالٍ)</div>
              <div style="font-size: 0.82rem; color: #dfb46e; margin-top: 2px; direction: ltr; display: inline-block;">${datesStr}</div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">المسافرون:</span>
              <div style="font-size: 0.95rem; color: #ffffff; font-weight: 700;">${ord.adults || 2} بالغين ${ord.kids ? `· ${ord.kids} أطفال` : ''}</div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">السعر للفرد:</span>
              <strong style="font-size: 1.1rem; color: var(--gold);">${ord.price ? `₪ ${ord.price}` : (ord.tier || 'عرض باقة جاهزة')}</strong>
            </div>
          </div>
        </div>

        <!-- Section 3: Hotel Accommodations -->
        ${hotelsList.length > 0 ? `
          <div class="order-sub-panel" style="margin-bottom: 20px;">
            <h3 style="font-size: 1rem; color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
              <span>🏨</span> <span>مكان الإقامة المشمول بالباقة</span>
            </h3>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${hotelsList.map(h => `
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: rgba(8, 16, 26, 0.6); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 10px 14px;">
                  <div>
                    <strong style="color: #ffffff; font-size: 0.95rem;"><bdi dir="ltr">${escapeHtml(h.name || 'فندق العرض')}</bdi></strong>
                    ${h.stars ? `<span style="color: var(--gold); margin-right: 6px; font-size: 0.85rem;">${'★'.repeat(h.stars)}</span>` : ''}
                  </div>
                  <div style="font-size: 0.85rem; color: #cbd5e1;">
                    ${h.room ? `<span style="background: rgba(255,255,255,0.06); padding: 3px 8px; border-radius: 4px;">نوع الغرفة: ${escapeHtml(h.room)}</span>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
    } else {
      // Custom Trip - Full details matching Image 1 and Image 2
      const arabicDateRange = formatArabicDateRange(ord.from || ord.dateFrom, ord.to || ord.dateTo);
      const dispFrom = formatOrderDisplayDate(ord.from || ord.dateFrom);
      const dispTo = formatOrderDisplayDate(ord.to || ord.dateTo);
      const datesDisplayHtml = arabicDateRange || ((dispFrom && dispTo)
        ? `${dispFrom} – ${dispTo}`
        : (dispFrom ? `من ${dispFrom}` : 'موعد مرن / حسب الاتفاق'));
      const isFlex = Boolean(ord.flexible || ord.isFlexible);
      const adultsCount = ord.adults || 2;
      const kidsCount = ord.kids || 0;
      const kidAges = Array.isArray(ord.kidAges) ? ord.kidAges : [];
      let kidsInfoText = kidsCount > 0 ? (kidAges.length > 0 ? ` (${kidsCount} أطفال: أعمارهم ${kidAges.join('، ')} سنة)` : ` (${kidsCount} أطفال)`) : '';
      const passportTxt = ord.pass || ord.passportType || 'جواز سفر أردني + لاسيه باسيه';
      const tierName = ord.tier || ord.budgetTier || 'اقتصادي';
      const tierPriceTxt = ord.tierPrice ? ` • ${ord.tierPrice}` : '';
      const stayTypeLabel = ord.stayType === 'combo' ? 'إقامة مدمجة (فندق + منتجع)' : 'إقامة بنمط موحد';
      const hotelsList = Array.isArray(ord.hotels) && ord.hotels.length > 0 ? ord.hotels : (Array.isArray(ord.accommodations) && ord.accommodations.length > 0 ? ord.accommodations : []);

      const scheduledTours = getScheduledTours(ord);
      const dayPlanItems = getOrderDayPlanItems(ord);

      innerContentHtml = `
        <!-- Header Banner: الوجهة والمدة (Matching Image 1: زنجبار - 6 أيام (5 ليالٍ)) -->
        <div class="order-sub-panel" style="margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: rgba(223, 180, 110, 0.1) !important; border-color: rgba(223, 180, 110, 0.3) !important;">
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <span style="font-size: 1.25rem; font-weight: 800; color: #ffffff;">${escapeHtml(ord.dest || ord.destination || 'رحلة مخصصة')} - ${ord.days || ord.daysCount || 6} أيام (${ord.nights || ord.nightsCount || Math.max(1, (ord.days || 6) - 1)} ليالٍ)</span>
            ${ord.variant ? `<span style="font-size: 0.82rem; padding: 3px 10px; border-radius: 4px; background: rgba(192, 132, 252, 0.2); color: #c084fc; font-weight: 700;">${escapeHtml(ord.variant)}</span>` : ''}
          </div>
          ${isFlex ? `<span style="font-size: 0.82rem; padding: 4px 12px; border-radius: 14px; background: rgba(52, 211, 153, 0.15); color: #34d399; font-weight: 700;">✓ التواريخ مرنة</span>` : ''}
        </div>

        <!-- Section 1: بيانات التواصل لتأكيد الرحلة (Matching Image 2) -->
        <div class="order-sub-panel" style="margin-bottom: 20px;">
          <h3 style="font-size: 1rem; color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>👤</span> <span>بيانات التواصل لتأكيد الرحلة</span>
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">الاسم الكامل:</span>
              <strong style="font-size: 1.05rem; color: #ffffff;">${escapeHtml(cust.name || 'عميل رويال')}</strong>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">رقم الهاتف / الواتساب:</span>
              <div style="display: flex; align-items: center; gap: 8px; margin-top: 3px; flex-wrap: wrap;">
                <strong style="font-size: 1.05rem; color: #dfb46e; direction: ltr;">${escapeHtml(cust.phone || '')}</strong>
                ${cleanPhone ? `<a href="tel:${cleanPhone}" style="font-size: 0.78rem; padding: 2px 8px; border-radius: 4px; background: rgba(96,165,250,0.2); color: #60a5fa; text-decoration: none;">📞 اتصال</a>` : ''}
                ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener" style="font-size: 0.78rem; padding: 2px 8px; border-radius: 4px; background: rgba(37, 211, 102, 0.2); color: #25D366; text-decoration: none; font-weight: 700;">واتساب ↗</a>` : ''}
              </div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">نوع جواز السفر:</span>
              <strong style="font-size: 0.95rem; color: #ffffff;">${escapeHtml(passportTxt)}</strong>
            </div>
          </div>
          ${cust.notes ? `
            <div style="margin-top: 14px; background: rgba(223, 180, 110, 0.08); border-right: 3px solid var(--gold); border-radius: 6px; padding: 10px 14px; font-size: 0.88rem; color: #ffffff;">
              <span style="color: var(--gold); font-weight: 700;">ملاحظات أو طلبات خاصة (اختياري): </span>
              <span style="line-height: 1.6;">${escapeHtml(cust.notes)}</span>
            </div>
          ` : ''}
        </div>

        <!-- Section 2: التواريخ وعدد المسافرين والميزانية (Matching Image 1) -->
        <div class="order-sub-panel" style="margin-bottom: 20px;">
          <h3 style="font-size: 1rem; color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>📍</span> <span>التواريخ وعدد المسافرين والميزانية</span>
          </h3>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;">
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">التواريخ وعدد المسافرين:</span>
              <div style="font-size: 0.95rem; color: #ffffff; font-weight: 700;">${datesDisplayHtml} • ${adultsCount} بالغين${kidsInfoText}</div>
              <div style="font-size: 0.82rem; color: #dfb46e; margin-top: 3px;">${escapeHtml(passportTxt)}</div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">مستوى الميزانية للفرد:</span>
              <strong style="font-size: 1.05rem; color: #dfb46e;">${escapeHtml(tierName)}${escapeHtml(tierPriceTxt)}</strong>
              <div style="font-size: 0.78rem; color: var(--text-muted); margin-top: 3px;">${stayTypeLabel}</div>
            </div>
            <div>
              <span style="font-size: 0.75rem; color: var(--text-muted); display: block;">المدة الزمنية الإجمالية:</span>
              <div style="font-size: 0.95rem; color: #ffffff; font-weight: 700;">${ord.days || ord.daysCount || 6} أيام (${ord.nights || ord.nightsCount || 5} ليالٍ)</div>
              ${isFlex ? `<span style="font-size: 0.76rem; color: #34d399; margin-top: 2px; display: inline-block;">✓ التواريخ مرنة</span>` : ''}
            </div>
          </div>
        </div>

        <!-- Section 3: الإقامة والفندق (Matching Image 1) -->
        <div class="order-sub-panel" style="margin-bottom: 20px;">
          <h3 style="font-size: 1rem; color: var(--gold); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>🏨</span> <span>أماكن الإقامة والفنادق المختارة (${hotelsList.length})</span>
          </h3>
          ${hotelsList.length > 0 ? `
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${hotelsList.map((h, i) => {
                const hStars = h.stars ? '★'.repeat(h.stars) : '';
                return `
                  <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; background: rgba(8, 16, 26, 0.6); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 12px 16px;">
                    <div>
                      ${hotelsList.length > 1 ? `<span style="display: inline-block; font-size: 0.75rem; background: rgba(223, 180, 110, 0.2); color: var(--gold); padding: 2px 8px; border-radius: 4px; margin-left: 6px; font-weight: 700;">مكان ${i + 1}</span>` : ''}
                      <strong style="color: #ffffff; font-size: 1rem;"><bdi dir="ltr">${escapeHtml(h.name || 'فندق معتمد')}</bdi></strong>
                      <span style="color: var(--gold); margin-right: 8px; font-size: 0.88rem; font-weight: 700;">• ${h.stars || 4} نجوم ${hStars}</span>
                      <span style="color: #dfb46e; margin-right: 8px; font-size: 0.88rem; font-weight: 700;">• ${h.nights || Math.max(1, Math.round((ord.nights || 5) / hotelsList.length))} ليالٍ</span>
                      ${h.area ? `<span style="font-size: 0.8rem; color: var(--text-muted); margin-right: 6px;">(${escapeHtml(h.area)})</span>` : ''}
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px; font-size: 0.85rem;">
                      ${h.room ? `<span style="color: #cbd5e1; background: rgba(255,255,255,0.06); padding: 4px 10px; border-radius: 4px;">نوع الغرفة: ${escapeHtml(h.room)}</span>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div style="color: var(--text-muted); font-size: 0.88rem;">فندق معتمد • 4 نجوم ★★★★ • ${ord.nights || 5} ليالٍ</div>
          `}
        </div>

        <!-- Section 4: الرحلات والجولات المجدولة (Matching Image 2: الرحلات والجولات المجدولة (4)) -->
        <div class="order-sub-panel" style="margin-bottom: 20px;">
          <h3 style="font-size: 1.05rem; color: var(--gold); margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
            <span>🗺️</span> <span>الرحلات والجولات المجدولة (${scheduledTours.length})</span>
          </h3>
          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${scheduledTours.map(t => `
              <div style="display: flex; align-items: flex-start; gap: 14px; background: rgba(8, 16, 26, 0.6); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 12px 16px;">
                <div style="background: rgba(223, 180, 110, 0.18); color: var(--gold); font-weight: 800; font-size: 0.88rem; padding: 4px 12px; border-radius: 6px; white-space: nowrap; min-width: 65px; text-align: center;">
                  اليوم ${t.day}
                </div>
                <div style="flex: 1; min-width: 0;">
                  <div style="font-size: 0.96rem; font-weight: 700; color: #ffffff;">${escapeHtml(t.title || '')}</div>
                  ${t.subtitle ? `<div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 3px; line-height: 1.5;">${escapeHtml(t.subtitle)}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Section 5: جدول الرحلة الكامل يوماً بيوم (Full Itinerary) -->
        <div class="order-sub-panel" style="margin-bottom: 20px;">
          <h4 style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>🗓️</span> <span>جدول الرحلة الكامل شامل الاستقبال والتوديع (${dayPlanItems.length} أيام)</span>
          </h4>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${dayPlanItems.map(p => {
              const dayNum = p.day || '';
              const isFirst = dayNum === 1 || p.type === 'arrival';
              const isLast = (ord.days && dayNum === ord.days) || p.type === 'departure';
              let badgeColor = isFirst || isLast ? '#60a5fa' : 'var(--gold)';
              let badgeBg = isFirst || isLast ? 'rgba(96, 165, 250, 0.15)' : 'rgba(223, 180, 110, 0.12)';
              return `
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 0.85rem; padding: 6px 10px; background: rgba(8, 16, 26, 0.4); border-radius: 6px;">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="background: ${badgeBg}; color: ${badgeColor}; font-weight: 800; font-size: 0.78rem; padding: 2px 8px; border-radius: 4px; min-width: 52px; text-align: center;">اليوم ${dayNum}</span>
                    <strong style="color: #ffffff;">${escapeHtml(p.title || '')}</strong>
                  </div>
                  <span style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(p.subtitle || '')}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    let modalHtml = `
      <div style="direction: rtl; text-align: right; font-family: inherit;">
        <!-- Header -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; border-bottom: 1px solid rgba(223, 180, 110, 0.22); padding-bottom: 16px; margin-bottom: 22px;">
          <div>
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px; flex-wrap: wrap;">
              <span style="font-weight: 800; font-size: 1.35rem; color: var(--gold); letter-spacing: 0.5px;">${ord.code}</span>
              ${badgeHtml}
              <span style="font-size: 0.8rem; padding: 4px 12px; border-radius: 20px; background: ${stInfo.bg}; color: ${stInfo.color}; font-weight: 700;">${stInfo.text}</span>
            </div>
            <span style="font-size: 0.82rem; color: var(--text-muted);">تاريخ تقديم الطلب: ${ord.date ? new Date(ord.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : (ord.createdAt || '')}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            ${cleanPhone ? `<a href="${waLink}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 8px; background: #25D366; color: #ffffff; padding: 8px 18px; border-radius: 30px; font-weight: 700; font-size: 0.88rem; text-decoration: none; box-shadow: 0 4px 14px rgba(37, 211, 102, 0.3);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              <span>محادثة واتساب</span>
            </a>` : ''}
          </div>
        </div>

        ${innerContentHtml}

        <!-- Footer / Controls -->
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 0.82rem; color: var(--text-muted);">حالة الطلب:</span>
            <select id="modalOrderStatusSelect" data-order-code="${ord.code}" data-order-id="${ord.id || ''}" style="background: #0d1726; border: 1px solid rgba(223, 180, 110, 0.3); color: #ffffff; padding: 6px 12px; border-radius: 6px; font-size: 0.85rem; cursor: pointer;">
              <option value="new" ${curStatus === 'new' ? 'selected' : ''}>جديد</option>
              <option value="in_progress" ${curStatus === 'in_progress' ? 'selected' : ''}>قيد المتابعة</option>
              <option value="confirmed" ${curStatus === 'confirmed' ? 'selected' : ''}>تم التأكيد</option>
              <option value="cancelled" ${curStatus === 'cancelled' ? 'selected' : ''}>ملغي</option>
            </select>
          </div>

          <div style="display: flex; align-items: center; gap: 10px;">
            <button type="button" class="btn-cancel-edit" id="btnCloseOrderDetailsFooter" style="padding: 8px 18px; border-radius: 6px; cursor: pointer;">إغلاق</button>
            ${cleanPhone ? `
              <a href="${waLink}" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 6px; background: #25D366; color: #ffffff; padding: 8px 18px; border-radius: 6px; font-weight: 700; font-size: 0.88rem; text-decoration: none;">
                <span>إرسال واتساب للعميل ↗</span>
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    orderDetailsModalContent.innerHTML = modalHtml;

    // Copy button handler for inquiry
    const btnCopy = document.getElementById('btnCopyInquiryText');
    if (btnCopy) {
      btnCopy.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(inquiryText).then(() => {
            btnCopy.textContent = 'تم النسخ ✓';
            setTimeout(() => { btnCopy.textContent = '📋 نسخ النص'; }, 2000);
          });
        }
      });
    }

    // Attach footer status change listener
    const modalSel = document.getElementById('modalOrderStatusSelect');
    if (modalSel) {
      modalSel.addEventListener('change', (e) => {
        const newSt = e.target.value;
        ord.status = newSt;
        showToast('تم تحديث حالة الطلب');
        applyOrdersFilterAndRender();
        if (ord.id && typeof fetch === 'function') {
          fetch('api/requests.php?action=update_status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: ord.id, status: newSt })
          }).catch(() => {});
        }
      });
    }

    const btnCloseFooter = document.getElementById('btnCloseOrderDetailsFooter');
    if (btnCloseFooter) btnCloseFooter.addEventListener('click', closeOrderDetailsModal);

    orderDetailsModal.classList.add('is-active', 'active');
    orderDetailsModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  const btnRefreshOrders = document.getElementById('btnRefreshOrders');
  if (btnRefreshOrders) {
    btnRefreshOrders.addEventListener('click', () => {
      renderOrdersList(true);
      showToast('جاري تحديث طلبات العملاء...');
    });
  }

  // Filter Dropdown listener: Status
  const ordersStatusSelect = document.getElementById('ordersStatusSelectFilter');
  if (ordersStatusSelect) {
    ordersStatusSelect.addEventListener('change', (e) => {
      currentOrderStatusFilter = e.target.value || 'all';
      applyOrdersFilterAndRender();
    });
  }

  // Filter Dropdown listener: Source
  const ordersSourceSelect = document.getElementById('ordersSourceSelectFilter');
  if (ordersSourceSelect) {
    ordersSourceSelect.addEventListener('change', (e) => {
      currentOrderSourceFilter = e.target.value || 'all';
      applyOrdersFilterAndRender();
    });
  }

  // Search Input & Clear listeners
  const ordersSearchInput = document.getElementById('ordersSearchInput');
  const ordersSearchClear = document.getElementById('ordersSearchClear');
  if (ordersSearchInput) {
    ordersSearchInput.addEventListener('input', (e) => {
      currentOrderSearchQuery = e.target.value.trim();
      if (ordersSearchClear) {
        ordersSearchClear.style.display = currentOrderSearchQuery ? 'block' : 'none';
      }
      applyOrdersFilterAndRender();
    });
  }

  if (ordersSearchClear) {
    ordersSearchClear.addEventListener('click', () => {
      if (ordersSearchInput) {
        ordersSearchInput.value = '';
        ordersSearchInput.focus();
      }
      ordersSearchClear.style.display = 'none';
      currentOrderSearchQuery = '';
      applyOrdersFilterAndRender();
    });
  }

  // Reset Filter Button in empty state
  const btnResetFilter = document.getElementById('btnResetOrdersFilter');
  if (btnResetFilter) {
    btnResetFilter.addEventListener('click', () => {
      currentOrderStatusFilter = 'all';
      currentOrderSourceFilter = 'all';
      currentOrderSearchQuery = '';
      if (ordersStatusSelect) ordersStatusSelect.value = 'all';
      if (ordersSourceSelect) ordersSourceSelect.value = 'all';
      if (ordersSearchInput) ordersSearchInput.value = '';
      if (ordersSearchClear) ordersSearchClear.style.display = 'none';
      applyOrdersFilterAndRender();
    });
  }

  function renderOrdersList(forceRefresh = false) {
    // Load exclusively from MySQL API
    if (typeof fetch === 'function') {
      fetch('api/requests.php')
        .then(r => r.ok ? r.json() : null)
        .then(res => {
          if (res && res.success && res.data && Array.isArray(res.data.requests)) {
            const apiOrders = res.data.requests.map(o => normalizeOrderData(o));
            allOrdersList = apiOrders;
            applyOrdersFilterAndRender();
          }
        })
        .catch(error => console.error('تعذر تحميل الطلبات من قاعدة البيانات:', error));
    }
  }

  // Load the orders count immediately so the navigation badge is current
  // before the orders tab is opened.
  renderOrdersList();

  // =========================================================================
  // SECTION: "صمّم رحلتك الخاصة" DATA MODEL & CONTROLLER (CUSTOM TRIPS ADMIN)
  // =========================================================================
  const DEFAULT_PASSPORT_OPTIONS = [
    { name: 'جواز سفر إسرائيلي' },
    { name: 'جواز سفر أردني + لاسيه باسيه' }
  ];

  // Custom Destinations Data Model (Populated dynamically from MySQL Backend)
  let CUSTOM_DESTINATIONS = {};


  async function ensureImageUrlUploaded(urlOrDataUri, prefix = 'dest') {
    if (!urlOrDataUri || typeof urlOrDataUri !== 'string') return urlOrDataUri || '';
    const trimmed = urlOrDataUri.trim();
    if (!trimmed.startsWith('data:image/')) return trimmed;

    const resp = await fetch(trimmed);
    const blob = await resp.blob();
    const ext = (blob.type && blob.type.split('/')[1]) ? blob.type.split('/')[1].replace(/[^a-z0-9]/gi, '') : 'png';
    const file = new File([blob], `${prefix}-${Date.now()}.${ext || 'png'}`, { type: blob.type || 'image/png' });
    const fd = new FormData();
    fd.append('file', file);
    const upRes = await fetch('api/upload.php', { method: 'POST', body: fd });
    const upText = await upRes.text();
    let upJson = null;
    try { upJson = JSON.parse(upText); } catch (e) {}
    if (!upRes.ok || !upJson || !upJson.success || !upJson.data || !upJson.data.url) {
      throw new Error((upJson && upJson.error) || 'فشل رفع إحدى الصور للخادم قبل الحفظ');
    }
    return upJson.data.url;
  }

  async function normalizeDestinationMediaBeforeSave(destObj) {
    if (!destObj || typeof destObj !== 'object') return;
    if (destObj.coverImg && String(destObj.coverImg).startsWith('data:image/')) {
      destObj.coverImg = await ensureImageUrlUploaded(destObj.coverImg, 'dest-cover');
    }
    if (Array.isArray(destObj.variants)) {
      for (const v of destObj.variants) {
        if (v && v.img && String(v.img).startsWith('data:image/')) {
          v.img = await ensureImageUrlUploaded(v.img, 'dest-var');
        }
      }
    }
    if (Array.isArray(destObj.hotels)) {
      for (const h of destObj.hotels) {
        if (!h) continue;
        if (Array.isArray(h.images)) {
          for (let i = 0; i < h.images.length; i++) {
            if (h.images[i] && String(h.images[i]).startsWith('data:image/')) {
              h.images[i] = await ensureImageUrlUploaded(h.images[i], 'dest-hotel');
            }
          }
          if (h.images.length > 0) h.img = h.images[0];
        }
        if (h.img && String(h.img).startsWith('data:image/')) {
          h.img = await ensureImageUrlUploaded(h.img, 'dest-hotel');
        }
      }
    }
    if (Array.isArray(destObj.acts)) {
      for (const a of destObj.acts) {
        if (!a) continue;
        if (Array.isArray(a.images)) {
          for (let i = 0; i < a.images.length; i++) {
            if (a.images[i] && String(a.images[i]).startsWith('data:image/')) {
              a.images[i] = await ensureImageUrlUploaded(a.images[i], 'dest-act');
            }
          }
          if (a.images.length > 0) a.img = a.images[0];
        }
        if (a.img && String(a.img).startsWith('data:image/')) {
          a.img = await ensureImageUrlUploaded(a.img, 'dest-act');
        }
      }
    }
  }

  function saveCustomDestinationsToStorage(throwOnError = false, targetSlug = null) {
    const payloadObj = (targetSlug && CUSTOM_DESTINATIONS[targetSlug])
      ? { [targetSlug]: CUSTOM_DESTINATIONS[targetSlug] }
      : CUSTOM_DESTINATIONS;

    return fetch('api/destinations.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadObj)
    })
      .then(async response => {
        const rawText = await response.text();
        let result = null;
        try {
          result = rawText ? JSON.parse(rawText) : null;
        } catch (parseErr) {
          throw new Error('استجابة غير متوقعة من الخادم أثناء الحفظ: ' + rawText.slice(0, 160));
        }
        if (!response.ok || !result || !result.success) {
          throw new Error((result && result.error) || `فشل حفظ الوجهات في قاعدة البيانات (${response.status})`);
        }
        return result;
      })
      .catch(error => {
        console.error('تعذر حفظ الوجهات في قاعدة البيانات:', error);
        if (throwOnError) throw error;
        alert(error.message || 'تعذر حفظ التعديل في قاعدة البيانات. حاول مرة أخرى.');
        return null;
      });
  }

  let currentActiveDestKey = 'bali';
  let currentHotelFilter = 'all';

  // DOM Elements for Custom Trips Admin
  const btnDeleteCurrentDest = document.getElementById('btnDeleteCurrentDest');
  const customDestNameInput = document.getElementById('customDestNameInput');
  const customDestRegionInput = document.getElementById('customDestRegionInput');
  const customDestCoverImgPreview = document.getElementById('customDestCoverImgPreview');
  const customDestActiveBadge = document.getElementById('customDestActiveBadge');
  const customDurationsPillsWrap = document.getElementById('customDurationsPillsWrap');
  const customAllowOtherDurationToggle = document.getElementById('customAllowOtherDurationToggle');
  const customPassportTagsContainer = document.getElementById('customPassportTagsContainer');
  const customDestDateFrom = document.getElementById('customDestDateFrom');
  const customDestDateTo = document.getElementById('customDestDateTo');
  const customAllowFlexDatesToggle = document.getElementById('customAllowFlexDatesToggle');
  const card1TiersGrid = document.getElementById('card1TiersGrid');
  const btnAddCard1TierBtn = document.getElementById('btnAddCard1TierBtn');
  const customPassportsList = document.getElementById('customPassportsList');
  const btnAddCustomPassportOption = document.getElementById('btnAddCustomPassportOption');
  const customAllowOtherPassportToggle = document.getElementById('customAllowOtherPassportToggle');
  const newDestAllowOtherPassportToggle = document.getElementById('newDestAllowOtherPassportToggle');
  const customVariantsGrid = document.getElementById('customVariantsGrid');
  const btnAddVariantBtn = document.getElementById('btnAddVariantBtn');
  const btnClearAllVariantsBtn = document.getElementById('btnClearAllVariantsBtn');
  const customHotelsGrid = document.getElementById('customHotelsGrid');
  const customActsGrid = document.getElementById('customActsGrid');
  const customHotelsCountEl = document.getElementById('customHotelsCount');
  const customActsCountEl = document.getElementById('customActsCount');
  const countHotelAll = document.getElementById('countHotelAll');
  const countHotelResort = document.getElementById('countHotelResort');
  const countHotelRegular = document.getElementById('countHotelRegular');
  const countHotelVilla = document.getElementById('countHotelVilla');
  const programFirstTitle = document.getElementById('programFirstTitle');
  const programFirstDesc = document.getElementById('programFirstDesc');
  const programLastTitle = document.getElementById('programLastTitle');
  const programLastDesc = document.getElementById('programLastDesc');

  // Custom Modal Elements
  const customItemModal = document.getElementById('customItemModal');
  const customModalBackdrop = document.getElementById('customModalBackdrop');
  const btnCloseCustomModal = document.getElementById('btnCloseCustomModal');
  const btnCancelCustomModal = document.getElementById('btnCancelCustomModal');
  const customItemForm = document.getElementById('customItemForm');
  const customItemFormId = document.getElementById('customItemFormId');
  const customItemFormType = document.getElementById('customItemFormType');
  const customItemFormContext = document.getElementById('customItemFormContext');
  const customItemFormEditIndex = document.getElementById('customItemFormEditIndex');
  const customModalTitle = document.getElementById('customModalTitle');
  const customItemInputName = document.getElementById('customItemInputName');
  const customItemInputNameEn = document.getElementById('customItemInputNameEn');
  const customItemInputCategory = document.getElementById('customItemInputCategory');
  const customItemInputCategoryEn = document.getElementById('customItemInputCategoryEn');
  const customItemInputArea = document.getElementById('customItemInputArea');
  const customItemInputDesc = document.getElementById('customItemInputDesc');
  const customModalImgPreview = document.getElementById('customModalImgPreview');

  const modalActivitiesContainer = document.getElementById('modalActivitiesContainer');
  const btnModalAddNewActivity = document.getElementById('btnModalAddNewActivity');
  const btnModalClearAllActivities = document.getElementById('btnModalClearAllActivities');
  let modalActivitiesState = [];

  function escapeHtml(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  let customItemFeaturesState = [];
  let hotelFeaturesState = [];
  let hotelRoomsState = [];

  function renderHotelRoomsList() {
    const listEl = document.getElementById('hotelRoomsList');
    if (!listEl) return;
    if (hotelRoomsState.length === 0) {
      listEl.innerHTML = '<div style="padding: 12px; text-align: center; color: var(--text-muted); font-size: 0.82rem; background: rgba(8,16,26,0.4); border-radius: 8px;">لا توجد غرف مضافة حالياً. انقر على "+ إضافة نوع غرفة" لإضافة خيارات الغرف.</div>';
      return;
    }

    listEl.innerHTML = hotelRoomsState.map((rItem, idx) => {
      const rText = typeof rItem === 'object' ? (rItem.text || rItem.name || '') : String(rItem || '');
      const rTextEn = typeof rItem === 'object' ? (rItem.textEn || rItem.text_en || rItem.nameEn || '') : '';
      return `
      <div class="variant-bullet-admin-row">
        <div class="variant-bullet-row-content">
          <span class="variant-bullet-row-check">✓</span>
          <span class="variant-bullet-row-text">
            ${escapeHtml(rText)}
            ${rTextEn ? `<small style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:normal;" dir="ltr">(${escapeHtml(rTextEn)})</small>` : ''}
          </span>
        </div>
        <div class="variant-bullet-row-actions">
          <button type="button" class="btn-bullet-action-edit" data-hotel-room-idx="${idx}" title="تعديل نوع الغرفة">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            <span>تعديل</span>
          </button>
          <button type="button" class="btn-bullet-action-delete" data-hotel-room-del="${idx}" title="حذف نوع الغرفة">✕</button>
        </div>
      </div>
    `;
    }).join('');

    listEl.querySelectorAll('[data-hotel-room-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-hotel-room-idx'), 10);
        openVariantBulletModal('hotelRoom', idx);
      });
    });

    listEl.querySelectorAll('[data-hotel-room-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-hotel-room-del'), 10);
        const removed = hotelRoomsState.splice(idx, 1)[0];
        const removedTxt = typeof removed === 'object' ? (removed.text || '') : String(removed || '');
        renderHotelRoomsList();
        showToast(`تم حذف نوع الغرفة: "${removedTxt}"`);
      });
    });

  }

  function renderCustomItemFeaturesList() {
    const listEl = document.getElementById('customItemFeaturesList');
    if (!listEl) return;
    if (customItemFeaturesState.length === 0) {
      listEl.innerHTML = '<div style="padding: 12px; text-align: center; color: var(--text-muted); font-size: 0.82rem; background: rgba(8,16,26,0.4); border-radius: 8px;">لا توجد مميزات مضافة. انقر على "+ إضافة ميزة" لإضافة ميزة.</div>';
      return;
    }

    listEl.innerHTML = customItemFeaturesState.map((fItem, idx) => {
      const fText = typeof fItem === 'object' ? (fItem.text || fItem.name || '') : String(fItem || '');
      const fTextEn = typeof fItem === 'object' ? (fItem.textEn || fItem.text_en || fItem.nameEn || '') : '';
      return `
      <div class="variant-bullet-admin-row">
        <div class="variant-bullet-row-content">
          <span class="variant-bullet-row-check">✓</span>
          <span class="variant-bullet-row-text">
            ${escapeHtml(fText)}
            ${fTextEn ? `<small style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:normal;" dir="ltr">(${escapeHtml(fTextEn)})</small>` : ''}
          </span>
        </div>
        <div class="variant-bullet-row-actions">
          <button type="button" class="btn-bullet-action-edit" data-item-feat-idx="${idx}" title="تعديل هذه الميزة">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            <span>تعديل</span>
          </button>
          <button type="button" class="btn-bullet-action-delete" data-item-feat-del="${idx}" title="حذف هذه الميزة">✕</button>
        </div>
      </div>
    `;
    }).join('');

    listEl.querySelectorAll('[data-item-feat-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-item-feat-idx'), 10);
        openVariantBulletModal('customItem', idx);
      });
    });

    listEl.querySelectorAll('[data-item-feat-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-item-feat-del'), 10);
        const removed = customItemFeaturesState.splice(idx, 1)[0];
        const removedTxt = typeof removed === 'object' ? (removed.text || '') : String(removed || '');
        renderCustomItemFeaturesList();
        if (customItemInputDesc) {
          customItemInputDesc.value = customItemFeaturesState.map(x => typeof x === 'object' ? x.text : String(x)).join('\n');
        }
        showToast(`تم حذف الميزة: "${removedTxt}"`);
      });
    });

  }

  function renderHotelFeaturesList() {
    const listEl = document.getElementById('hotelFeaturesList');
    if (!listEl) return;
    if (hotelFeaturesState.length === 0) {
      listEl.innerHTML = '<div style="padding: 12px; text-align: center; color: var(--text-muted); font-size: 0.82rem; background: rgba(8,16,26,0.4); border-radius: 8px;">لا توجد مميزات مضافة. انقر على "+ إضافة ميزة" لإضافة مميزات الفندق.</div>';
      return;
    }

    listEl.innerHTML = hotelFeaturesState.map((fItem, idx) => {
      const fText = typeof fItem === 'object' ? (fItem.text || fItem.name || '') : String(fItem || '');
      const fTextEn = typeof fItem === 'object' ? (fItem.textEn || fItem.text_en || fItem.nameEn || '') : '';
      return `
      <div class="variant-bullet-admin-row">
        <div class="variant-bullet-row-content">
          <span class="variant-bullet-row-check">✓</span>
          <span class="variant-bullet-row-text">
            ${escapeHtml(fText)}
            ${fTextEn ? `<small style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:normal;" dir="ltr">(${escapeHtml(fTextEn)})</small>` : ''}
          </span>
        </div>
        <div class="variant-bullet-row-actions">
          <button type="button" class="btn-bullet-action-edit" data-hotel-feat-idx="${idx}" title="تعديل هذه الميزة">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            <span>تعديل</span>
          </button>
          <button type="button" class="btn-bullet-action-delete" data-hotel-feat-del="${idx}" title="حذف هذه الميزة">✕</button>
        </div>
      </div>
    `;
    }).join('');

    listEl.querySelectorAll('[data-hotel-feat-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-hotel-feat-idx'), 10);
        openVariantBulletModal('hotel', idx);
      });
    });

    listEl.querySelectorAll('[data-hotel-feat-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-hotel-feat-del'), 10);
        const removed = hotelFeaturesState.splice(idx, 1)[0];
        const removedTxt = typeof removed === 'object' ? (removed.text || '') : String(removed || '');
        renderHotelFeaturesList();
        showToast(`تم حذف الميزة: "${removedTxt}"`);
      });
    });

  }

  const customModalUploadBox = document.getElementById('customModalUploadBox');
  const customModalFileInput = document.getElementById('customModalFileInput');
  const customModalThumbnailsGrid = document.getElementById('customModalThumbnailsGrid');
  const btnUploadModalImg = document.getElementById('btnUploadModalImg');
  let currentCustomModalImagesList = [];

  function renderCustomModalThumbnails() {
    if (!customModalThumbnailsGrid) return;
    if (!currentCustomModalImagesList || currentCustomModalImagesList.length === 0) {
      customModalThumbnailsGrid.innerHTML = `
        <div style="width:100%;padding:10px 14px;text-align:center;color:var(--text-muted);font-size:0.82rem;background:rgba(8,16,26,0.3);border-radius:8px;border:1px dashed rgba(223,180,110,0.2);">
          لم يتم اختيار أي صور لهذه الفعالية بعد. يمكنك رفع صورة أو عدة صور معاً.
        </div>
      `;
      return;
    }

    customModalThumbnailsGrid.innerHTML = currentCustomModalImagesList.map((src, idx) => `
      <div class="thumb-preview-item" title="${idx === 0 ? 'الصورة الرئيسية للفعالية' : 'صورة إضافية'}">
        <img src="${src}" class="thumb-preview-img" alt="صورة الفعالية">
        ${idx === 0 ? '<span style="position:absolute;bottom:2px;right:2px;background:rgba(223,180,110,0.92);color:#08101a;font-size:0.6rem;font-weight:800;padding:1px 5px;border-radius:4px;line-height:1.2;">رئيسية</span>' : ''}
        <button type="button" class="thumb-btn-remove" data-act-thumb-idx="${idx}" aria-label="حذف الصورة">✕</button>
      </div>
    `).join('');

    customModalThumbnailsGrid.querySelectorAll('[data-act-thumb-idx]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-act-thumb-idx'), 10);
        currentCustomModalImagesList.splice(idx, 1);
        renderCustomModalThumbnails();
      });
    });
  }

  if (customModalUploadBox && customModalFileInput) {
    customModalUploadBox.addEventListener('click', () => customModalFileInput.click());
  }
  if (btnUploadModalImg && customModalFileInput) {
    btnUploadModalImg.addEventListener('click', (e) => {
      e.stopPropagation();
      customModalFileInput.click();
    });
  }
  if (customModalFileInput) {
    customModalFileInput.addEventListener('change', () => {
      const files = Array.from(customModalFileInput.files || []);
      if (!files.length) return;
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const localUrl = e.target.result;
          currentCustomModalImagesList.push(localUrl);
          renderCustomModalThumbnails();
          const targetIdx = currentCustomModalImagesList.length - 1;

          if (typeof fetch === 'function') {
            const fd = new FormData();
            fd.append('file', file);
            fetch('api/upload.php', { method: 'POST', body: fd })
              .then(r => r.ok ? r.json() : null)
              .then(res => {
                if (res && res.success && res.data && res.data.url) {
                  currentCustomModalImagesList[targetIdx] = res.data.url;
                  renderCustomModalThumbnails();
                }
              })
              .catch(() => {});
          }
        };
        reader.readAsDataURL(file);
      });
      customModalFileInput.value = '';
    });
  }

  function openCustomItemModal(title, defaultName, defaultCat, defaultArea, defaultDesc, defaultImg, editId = null, context = 'destination', modalIndex = -1, defaultImages = null, defaultNameEn = '', defaultCatEn = '', defaultFeatures = null, defaultDescEn = '') {
    if (!customItemModal) return;
    if (customModalTitle) customModalTitle.textContent = title;
    if (customItemFormId) customItemFormId.value = editId || '';
    if (customItemFormContext) customItemFormContext.value = context;
    if (customItemFormEditIndex) customItemFormEditIndex.value = modalIndex;
    if (customItemInputName) customItemInputName.value = defaultName || '';
    if (customItemInputNameEn) customItemInputNameEn.value = defaultNameEn || '';
    if (customItemInputCategory) {
      const rawCat = defaultCat || '';
      customItemInputCategory.value = (rawCat === 'resort' ? 'منتجع' : (rawCat === 'hotel' ? 'فندق' : (rawCat === 'villa' ? 'فيلا خاصة' : (rawCat === 'tour' ? 'جولة سياحية' : rawCat))));
    }
    if (customItemInputCategoryEn) customItemInputCategoryEn.value = defaultCatEn || '';
    if (customItemInputArea) customItemInputArea.value = defaultArea || '';
    
    if (Array.isArray(defaultFeatures) && defaultFeatures.length > 0) {
      customItemFeaturesState = [...defaultFeatures];
    } else if (Array.isArray(defaultDesc)) {
      customItemFeaturesState = [...defaultDesc];
    } else if (typeof defaultDesc === 'string' && defaultDesc.trim()) {
      const arParts = defaultDesc.split(/[\n·•]/).map(s => s.trim()).filter(Boolean);
      const enParts = typeof defaultDescEn === 'string' ? defaultDescEn.split(/[\n·•]/).map(s => s.trim()).filter(Boolean) : [];
      if (enParts.length === arParts.length && enParts.length > 0) {
        customItemFeaturesState = arParts.map((t, i) => ({ text: t, textEn: enParts[i], text_en: enParts[i] }));
      } else {
        customItemFeaturesState = arParts;
      }
    } else {
      customItemFeaturesState = [];
    }
    renderCustomItemFeaturesList();
    if (customItemInputDesc) {
      customItemInputDesc.value = customItemFeaturesState.map(x => typeof x === 'object' ? x.text : String(x)).join('\n');
    }

    if (Array.isArray(defaultImages) && defaultImages.length > 0) {
      currentCustomModalImagesList = [...defaultImages];
    } else if (defaultImg) {
      currentCustomModalImagesList = [defaultImg];
    } else {
      currentCustomModalImagesList = [];
    }
    renderCustomModalThumbnails();

    customItemModal.classList.add('is-active', 'active');
    customItemModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCustomItemModal() {
    if (!customItemModal) return;
    customItemModal.classList.remove('is-active', 'active');
    customItemModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseCustomModal) btnCloseCustomModal.addEventListener('click', closeCustomItemModal);
  if (btnCancelCustomModal) btnCancelCustomModal.addEventListener('click', closeCustomItemModal);
  if (customModalBackdrop) customModalBackdrop.addEventListener('click', closeCustomItemModal);

  if (customItemForm) {
    customItemForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ctx = (customItemFormContext ? customItemFormContext.value : 'destination');
      const nameVal = (customItemInputName ? customItemInputName.value.trim() : '') || 'فعالية جديدة';
      const nameEnVal = (customItemInputNameEn ? customItemInputNameEn.value.trim() : '');
      const catEnVal = (customItemInputCategoryEn ? customItemInputCategoryEn.value.trim() : '');
      const descVal = customItemFeaturesState.length > 0 
        ? customItemFeaturesState.map(x => typeof x === 'object' ? x.text : String(x)).join(' · ') 
        : (customItemInputDesc ? customItemInputDesc.value.trim() : '');
      const descEnVal = customItemFeaturesState.length > 0
        ? customItemFeaturesState.map(x => typeof x === 'object' ? (x.textEn || x.text_en || '') : '').filter(Boolean).join(' · ')
        : '';
      const featuresArr = [...customItemFeaturesState];
      const imagesArr = [...currentCustomModalImagesList];
      const imgVal = imagesArr[0] || '';

      if (ctx === 'newDestModal') {
        const editIdx = parseInt(customItemFormEditIndex ? customItemFormEditIndex.value : '-1', 10);
        if (editIdx >= 0 && modalActivitiesState[editIdx]) {
          const aObj = modalActivitiesState[editIdx];
          const catVal = customItemInputCategory ? customItemInputCategory.value.trim() : '';
          aObj.name = nameVal;
          aObj.nameAr = nameVal;
          aObj.nameEn = nameEnVal;
          aObj.name_en = nameEnVal;
          aObj.category = catVal;
          aObj.categoryAr = catVal;
          aObj.categoryEn = catEnVal;
          aObj.category_en = catEnVal;
          aObj.dur = '';
          aObj.desc = descVal;
          aObj.descAr = descVal;
          aObj.descEn = descEnVal;
          aObj.desc_en = descEnVal;
          aObj.features = featuresArr;
          aObj.feats = featuresArr;
          aObj.img = imgVal;
          aObj.images = imagesArr;
          showToast(`تم تعديل الفعالية "${nameVal}" بنجاح`);
        } else {
          const catVal = customItemInputCategory ? customItemInputCategory.value.trim() : '';
          modalActivitiesState.push({
            id: `a_${Date.now()}_${modalActivitiesState.length + 1}`,
            name: nameVal,
            nameAr: nameVal,
            nameEn: nameEnVal,
            name_en: nameEnVal,
            category: catVal,
            categoryAr: catVal,
            categoryEn: catEnVal,
            category_en: catEnVal,
            dur: '',
            desc: descVal,
            descAr: descVal,
            descEn: descEnVal,
            desc_en: descEnVal,
            features: featuresArr,
            feats: featuresArr,
            img: imgVal,
            images: imagesArr
          });
          showToast(`تمت إضافة الفعالية "${nameVal}" بنجاح للوجهة`);
        }
        renderModalActivitiesList();
        closeCustomItemModal();
        return;
      }

      // Context === 'destination'
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        if (!Array.isArray(dest.acts)) dest.acts = [];
        const actId = customItemFormId ? customItemFormId.value : '';
        const catVal = customItemInputCategory ? customItemInputCategory.value.trim() : '';

        if (actId) {
          const existing = dest.acts.find(a => a.id === actId);
          if (existing) {
            existing.name = nameVal;
            existing.nameAr = nameVal;
            existing.nameEn = nameEnVal;
            existing.name_en = nameEnVal;
            existing.category = catVal;
            existing.categoryAr = catVal;
            existing.categoryEn = catEnVal;
            existing.category_en = catEnVal;
            existing.dur = '';
            existing.desc = descVal;
            existing.descAr = descVal;
            existing.descEn = descEnVal;
            existing.desc_en = descEnVal;
            existing.features = featuresArr;
            existing.feats = featuresArr;
            existing.img = imgVal;
            existing.images = imagesArr;
          }
        } else {
          dest.acts.push({
            id: 'act_' + Date.now(),
            name: nameVal,
            nameAr: nameVal,
            nameEn: nameEnVal,
            name_en: nameEnVal,
            category: catVal,
            categoryAr: catVal,
            categoryEn: catEnVal,
            category_en: catEnVal,
            dur: '',
            desc: descVal,
            descAr: descVal,
            descEn: descEnVal,
            desc_en: descEnVal,
            features: featuresArr,
            feats: featuresArr,
            img: imgVal,
            images: imagesArr
          });
        }
        try {
          await saveCustomDestinationsToStorage(true, currentActiveDestKey);
        } catch (error) {
          console.error('تعذر حفظ تصنيف الفعالية في قاعدة البيانات:', error);
          alert('تعذر حفظ تصنيف الفعالية في قاعدة البيانات: ' + (error.message || 'حاول مرة أخرى.'));
          return;
        }
        renderCustomDestination(currentActiveDestKey);
      }
      closeCustomItemModal();
      showToast('تم حفظ الفعالية بنجاح!');
    });
  }

  // =========================================================================
  // HOTEL / ACCOMMODATION MODAL (POPUP FOR ADDING / EDITING HOTELS & RESORTS)
  // =========================================================================
  const hotelFormModal = document.getElementById('hotelFormModal');
  const hotelFormModalBackdrop = document.getElementById('hotelFormModalBackdrop');
  const btnCloseHotelModal = document.getElementById('btnCloseHotelModal');
  const btnCancelHotelModal = document.getElementById('btnCancelHotelModal');
  const hotelFormModalForm = document.getElementById('hotelFormModalForm');
  const hotelFormModalTitle = document.getElementById('hotelFormModalTitle');
  const hotelFormEditId = document.getElementById('hotelFormEditId');
  const hotelFormName = document.getElementById('hotelFormName');
  const hotelFormNameEn = document.getElementById('hotelFormNameEn');
  const hotelFormType = document.getElementById('hotelFormType');
  const hotelFormStars = document.getElementById('hotelFormStars');
  const hotelFormArea = document.getElementById('hotelFormArea');
  const hotelFormAreaEn = document.getElementById('hotelFormAreaEn');
  const hotelFormTier = document.getElementById('hotelFormTier');
  const hotelFormRooms = document.getElementById('hotelFormRooms');
  const hotelFormImgPreview = document.getElementById('hotelFormImgPreview');
  const hotelFormImgPlaceholder = document.getElementById('hotelFormImgPlaceholder');
  const hotelFormFileInput = document.getElementById('hotelFormFileInput');
  const btnUploadHotelImg = document.getElementById('btnUploadHotelImg');
  const hotelFormContext = document.getElementById('hotelFormContext');
  const hotelFormEditIndex = document.getElementById('hotelFormEditIndex');
  const btnSaveHotelText = document.getElementById('btnSaveHotelText');

  const hotelFormUploadBox = document.getElementById('hotelFormUploadBox');
  const hotelFormThumbnailsGrid = document.getElementById('hotelFormThumbnailsGrid');
  let currentHotelModalImagesList = [];

  function renderHotelModalThumbnails() {
    if (!hotelFormThumbnailsGrid) return;
    if (!currentHotelModalImagesList || currentHotelModalImagesList.length === 0) {
      hotelFormThumbnailsGrid.innerHTML = `
        <div style="width:100%;padding:10px 14px;text-align:center;color:var(--text-muted);font-size:0.82rem;background:rgba(8,16,26,0.3);border-radius:8px;border:1px dashed rgba(223,180,110,0.2);">
          لم يتم اختيار أي صور لهذا الفندق بعد. يمكنك رفع صورة أو عدة صور معاً.
        </div>
      `;
      return;
    }

    hotelFormThumbnailsGrid.innerHTML = currentHotelModalImagesList.map((src, idx) => `
      <div class="thumb-preview-item" title="${idx === 0 ? 'الصورة الرئيسية للفندق' : 'صورة إضافية'}">
        <img src="${src}" class="thumb-preview-img" alt="صورة الفندق">
        ${idx === 0 ? '<span style="position:absolute;bottom:2px;right:2px;background:rgba(223,180,110,0.92);color:#08101a;font-size:0.6rem;font-weight:800;padding:1px 5px;border-radius:4px;line-height:1.2;">رئيسية</span>' : ''}
        <button type="button" class="thumb-btn-remove" data-hotel-thumb-idx="${idx}" aria-label="حذف الصورة">✕</button>
      </div>
    `).join('');

    hotelFormThumbnailsGrid.querySelectorAll('[data-hotel-thumb-idx]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-hotel-thumb-idx'), 10);
        currentHotelModalImagesList.splice(idx, 1);
        renderHotelModalThumbnails();
      });
    });
  }

  if (hotelFormUploadBox && hotelFormFileInput) {
    hotelFormUploadBox.addEventListener('click', () => hotelFormFileInput.click());
  }
  if (btnUploadHotelImg && hotelFormFileInput) {
    btnUploadHotelImg.addEventListener('click', (e) => {
      e.stopPropagation();
      hotelFormFileInput.click();
    });
  }
  if (hotelFormFileInput) {
    hotelFormFileInput.addEventListener('change', () => {
      const files = Array.from(hotelFormFileInput.files || []);
      if (!files.length) return;
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const localUrl = e.target.result;
          currentHotelModalImagesList.push(localUrl);
          renderHotelModalThumbnails();
          const targetIdx = currentHotelModalImagesList.length - 1;

          if (typeof fetch === 'function') {
            const fd = new FormData();
            fd.append('file', file);
            fetch('api/upload.php', { method: 'POST', body: fd })
              .then(r => r.ok ? r.json() : null)
              .then(res => {
                if (res && res.success && res.data && res.data.url) {
                  currentHotelModalImagesList[targetIdx] = res.data.url;
                  renderHotelModalThumbnails();
                }
              })
              .catch(() => {});
          }
        };
        reader.readAsDataURL(file);
      });
      hotelFormFileInput.value = '';
    });
  }

  const TYPES_LABEL = {
    hotel: 'فندق',
    resort: 'منتجع',
    villa: 'فيلا خاصة',
    chalet: 'شاليه',
    apartments: 'شقق فندقية',
    bungalow: 'أكواخ / بنغالو',
    lodge: 'نزل ريفي / كوخ'
  };

  function normalizeHotelType(raw) {
    if (!raw) return 'hotel';
    const t = String(raw).toLowerCase().trim();
    if (t === 'resort' || t.includes('منتجع')) return 'resort';
    if (t === 'hotel' || t.includes('فندق')) return 'hotel';
    if (t === 'villa' || t.includes('فيلا')) return 'villa';
    if (t === 'chalet' || t.includes('شاليه')) return 'chalet';
    if (t === 'apartments' || t.includes('شقق')) return 'apartments';
    if (t === 'bungalow' || t.includes('أكواخ') || t.includes('بنغالو')) return 'bungalow';
    if (t === 'lodge' || t.includes('نزل') || t.includes('كوخ')) return 'lodge';
    return 'hotel';
  }

  function getHotelTypeLabel(raw) {
    if (!raw) return 'فندق';
    const norm = normalizeHotelType(raw);
    return TYPES_LABEL[norm] || raw;
  }

  function openHotelModal(hotelId = null, context = 'destination', modalIndex = -1) {
    if (!hotelFormModal) return;
    if (hotelFormContext) hotelFormContext.value = context;
    if (hotelFormEditIndex) hotelFormEditIndex.value = modalIndex;

    const isNewDestContext = (context === 'newDestModal');
    const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];

    // Populate Tier Options dynamically (from modalTiersState in setup wizard or dest.tiers)
    if (hotelFormTier) {
      let tiersHtml = '';
      const tiersList = isNewDestContext
        ? (modalTiersState || [])
        : ((dest && dest.tiers) ? dest.tiers : []);

      if (tiersList && tiersList.length > 0) {
        tiersList.forEach(t => {
          const tId = t.tier || t.id;
          const tName = t.name || (tId === 'eco' ? 'اقتصادي' : (tId === 'lux' ? 'فاخر' : 'متوسط'));
          tiersHtml += `<option value="${tId}">مستوى ${tName}</option>`;
        });
      } else {
        tiersHtml += '<option value="eco">مستوى اقتصادي</option>';
        tiersHtml += '<option value="mid">مستوى متوسط</option>';
        tiersHtml += '<option value="lux">مستوى فاخر</option>';
      }
      hotelFormTier.innerHTML = tiersHtml;
    }

    if (isNewDestContext) {
      // Adding or editing hotel inside the "Add New Destination" modal
      const isEdit = (typeof modalIndex === 'number' && modalIndex >= 0 && modalHotelsState[modalIndex]);
      if (isEdit) {
        const hObj = modalHotelsState[modalIndex];
        if (hotelFormModalTitle) hotelFormModalTitle.textContent = `تعديل بيانات الفندق: ${hObj.name}`;
        if (hotelFormEditId) hotelFormEditId.value = hObj.id || '';
        if (hotelFormName) hotelFormName.value = hObj.name || '';
        if (hotelFormNameEn) hotelFormNameEn.value = hObj.nameEn || hObj.name_en || '';
        if (hotelFormType) hotelFormType.value = normalizeHotelType(hObj.type);
        setHotelModalStarRating(hObj.stars || 5);
        if (hotelFormArea) hotelFormArea.value = hObj.area || '';
        if (hotelFormAreaEn) hotelFormAreaEn.value = hObj.areaEn || hObj.area_en || '';
        if (hotelFormTier) hotelFormTier.value = hObj.tier || '';
        hotelRoomsState = Array.isArray(hObj.rooms) ? [...hObj.rooms] : [];
        renderHotelRoomsList();
        hotelFeaturesState = Array.isArray(hObj.feats) ? [...hObj.feats] : [];
        renderHotelFeaturesList();
        currentHotelModalImagesList = Array.isArray(hObj.images) && hObj.images.length > 0
          ? [...hObj.images]
          : (hObj.img ? [hObj.img] : []);
        renderHotelModalThumbnails();
        if (btnSaveHotelText) btnSaveHotelText.textContent = 'حفظ التعديلات';
      } else {
        if (hotelFormModalTitle) hotelFormModalTitle.textContent = 'إضافة فندق أو منتجع جديد للوجهة';
        if (hotelFormEditId) hotelFormEditId.value = '';
        if (hotelFormName) hotelFormName.value = '';
        if (hotelFormNameEn) hotelFormNameEn.value = '';
        if (hotelFormType) hotelFormType.value = '';
        setHotelModalStarRating(5);
        if (hotelFormArea) hotelFormArea.value = '';
        if (hotelFormAreaEn) hotelFormAreaEn.value = '';
        if (hotelFormTier) hotelFormTier.value = '';
        hotelRoomsState = [];
        renderHotelRoomsList();
        hotelFeaturesState = [];
        renderHotelFeaturesList();
        currentHotelModalImagesList = [];
        renderHotelModalThumbnails();
        if (btnSaveHotelText) btnSaveHotelText.textContent = 'إضافة الفندق';
      }
    } else {
      // Flow for destination in main view
      if (!dest) return;
      if (hotelId) {
        const hObj = (dest.hotels || []).find(x => x.id === hotelId);
        if (hObj) {
          if (hotelFormModalTitle) hotelFormModalTitle.textContent = `تعديل بيانات الفندق: ${hObj.name}`;
          if (hotelFormEditId) hotelFormEditId.value = hotelId;
          if (hotelFormName) hotelFormName.value = hObj.name || '';
          if (hotelFormNameEn) hotelFormNameEn.value = hObj.nameEn || hObj.name_en || '';
          if (hotelFormType) hotelFormType.value = normalizeHotelType(hObj.type);
          setHotelModalStarRating(hObj.stars || 5);
          if (hotelFormArea) hotelFormArea.value = hObj.area || '';
          if (hotelFormAreaEn) hotelFormAreaEn.value = hObj.areaEn || hObj.area_en || '';
          if (hotelFormTier) {
            let assignedTier = hObj.tier || '';
            if (!assignedTier && dest.tiers) {
              const match = dest.tiers.find(t => t.hotel === hObj.name || (t.hotels && t.hotels.includes(hObj.id)));
              if (match) assignedTier = match.tier || match.id;
            }
            hotelFormTier.value = assignedTier;
          }
          hotelRoomsState = Array.isArray(hObj.rooms) ? [...hObj.rooms] : (
            typeof hObj.rooms === 'string' ? hObj.rooms.split('\n').map(s => s.trim()).filter(Boolean) : []
          );
          renderHotelRoomsList();
          
          hotelFeaturesState = Array.isArray(hObj.feats) ? [...hObj.feats] : [];
          renderHotelFeaturesList();

          currentHotelModalImagesList = Array.isArray(hObj.images) && hObj.images.length > 0
            ? [...hObj.images]
            : (hObj.img ? [hObj.img] : []);
          renderHotelModalThumbnails();

          if (btnSaveHotelText) btnSaveHotelText.textContent = 'حفظ التعديلات';
        }
      } else {
        if (hotelFormModalTitle) hotelFormModalTitle.textContent = 'إضافة فندق أو منتجع جديد';
        if (hotelFormEditId) hotelFormEditId.value = '';
        if (hotelFormName) hotelFormName.value = '';
        if (hotelFormNameEn) hotelFormNameEn.value = '';
        if (hotelFormType) hotelFormType.value = '';
        setHotelModalStarRating(5);
        if (hotelFormArea) hotelFormArea.value = '';
        if (hotelFormAreaEn) hotelFormAreaEn.value = '';
        if (hotelFormTier) hotelFormTier.value = '';
        hotelRoomsState = [];
        renderHotelRoomsList();

        hotelFeaturesState = [];
        renderHotelFeaturesList();

        currentHotelModalImagesList = [];
        renderHotelModalThumbnails();

        if (btnSaveHotelText) btnSaveHotelText.textContent = 'إضافة الفندق';
      }
    }

    hotelFormModal.classList.add('is-active', 'active');
    hotelFormModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (hotelFormName) hotelFormName.focus();
  }

  function closeHotelModal() {
    if (!hotelFormModal) return;
    hotelFormModal.classList.remove('is-active', 'active');
    hotelFormModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseHotelModal) btnCloseHotelModal.addEventListener('click', closeHotelModal);
  if (btnCancelHotelModal) btnCancelHotelModal.addEventListener('click', closeHotelModal);
  if (hotelFormModalBackdrop) hotelFormModalBackdrop.addEventListener('click', closeHotelModal);

  if (hotelFormModalForm) {
    hotelFormModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ctx = (hotelFormContext ? hotelFormContext.value : 'destination');
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];

      const name = (hotelFormName ? hotelFormName.value : '').trim();
      const nameEn = (hotelFormNameEn ? hotelFormNameEn.value : '').trim();
      if (!name) {
        showToast('يرجى إدخال اسم الفندق أو المنتجع');
        return;
      }

      const type = (hotelFormType ? hotelFormType.value : '').trim();
      if (!type) {
        showToast('يرجى اختيار نوع أو تصنيف مكان الإقامة من القائمة');
        if (hotelFormType) hotelFormType.focus();
        return;
      }
      const stars = parseInt(hotelFormStars ? hotelFormStars.value : '5', 10) || 5;
      const area = (hotelFormArea ? hotelFormArea.value : '').trim();
      const areaEn = (hotelFormAreaEn ? hotelFormAreaEn.value : '').trim();
      const tier = (hotelFormTier ? hotelFormTier.value : '').trim();
      const rooms = [...hotelRoomsState];
      const feats = [...hotelFeaturesState];
      const imagesArr = [...currentHotelModalImagesList];
      const img = imagesArr[0] || '';

      if (ctx === 'newDestModal') {
        const editIdx = parseInt(hotelFormEditIndex ? hotelFormEditIndex.value : '-1', 10);
        if (editIdx >= 0 && modalHotelsState[editIdx]) {
          const hObj = modalHotelsState[editIdx];
          hObj.name = name;
          hObj.nameAr = name;
          hObj.nameEn = nameEn;
          hObj.name_en = nameEn;
          hObj.type = type;
          hObj.stars = stars;
          hObj.area = area;
          hObj.areaAr = area;
          hObj.areaEn = areaEn;
          hObj.area_en = areaEn;
          hObj.tier = tier;
          hObj.rooms = rooms;
          hObj.feats = feats;
          hObj.img = img;
          hObj.images = imagesArr;
          showToast(`تم تعديل بيانات الفندق "${name}" بنجاح`);
        } else {
          modalHotelsState.push({
            id: `h_${Date.now()}_${modalHotelsState.length + 1}`,
            name: name,
            nameAr: name,
            nameEn: nameEn,
            name_en: nameEn,
            type: type,
            stars: stars,
            area: area,
            areaAr: area,
            areaEn: areaEn,
            area_en: areaEn,
            tier: tier,
            rooms: rooms,
            feats: feats,
            img: img,
            images: imagesArr
          });
          showToast(`تمت إضافة الفندق "${name}" بنجاح للوجهة`);
        }
        renderModalHotelsList();
        closeHotelModal();
        return;
      }

      // Context === 'destination'
      if (!dest) return;
      if (!dest.hotels) dest.hotels = [];

      const editId = (hotelFormEditId ? hotelFormEditId.value : '').trim();
      if (editId) {
        const hObj = dest.hotels.find(x => x.id === editId);
        if (hObj) {
          hObj.name = name;
          hObj.nameAr = name;
          hObj.nameEn = nameEn;
          hObj.name_en = nameEn;
          hObj.type = type;
          hObj.stars = stars;
          hObj.area = area;
          hObj.areaAr = area;
          hObj.areaEn = areaEn;
          hObj.area_en = areaEn;
          hObj.tier = tier;
          hObj.rooms = rooms;
          hObj.feats = feats;
          hObj.img = img;
          hObj.images = imagesArr;
          showToast(`تم تعديل بيانات الفندق "${name}" بنجاح`);
        }
      } else {
        const newHotel = {
          id: `h_${Date.now()}`,
          name: name,
          nameAr: name,
          nameEn: nameEn,
          name_en: nameEn,
          type: type,
          stars: stars,
          area: area,
          areaAr: area,
          areaEn: areaEn,
          area_en: areaEn,
          tier: tier,
          rooms: rooms,
          feats: feats,
          img: img,
          images: imagesArr
        };
        dest.hotels.push(newHotel);
        showToast(`تمت إضافة الفندق "${name}" بنجاح`);
      }

      saveCustomDestinationsToStorage(false, currentActiveDestKey);
      renderCustomHotels(dest, currentHotelFilter);
      closeHotelModal();
    });
  }

  // =========================================================================
  // DURATION MODAL (POPUP FOR ADDING TRIP DURATION - Replaces browser prompt)
  // =========================================================================
  const durationModal = document.getElementById('durationModal');
  const durationModalBackdrop = document.getElementById('durationModalBackdrop');
  const btnCloseDurationModal = document.getElementById('btnCloseDurationModal');
  const btnCancelDurationModal = document.getElementById('btnCancelDurationModal');
  const durationModalForm = document.getElementById('durationModalForm');
  const durationModalDays = document.getElementById('durationModalDays');
  const durationModalNights = document.getElementById('durationModalNights');

  function openDurationModal() {
    if (!durationModal) return;
    const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
    const existingDays = (dest && dest.durations) ? dest.durations.map(d => d.days) : [];
    let nextDay = 9;
    while (existingDays.includes(nextDay)) {
      nextDay++;
    }
    if (durationModalDays) durationModalDays.value = nextDay;
    if (durationModalNights) durationModalNights.value = Math.max(0, nextDay - 1);
    durationModal.classList.add('is-active', 'active');
    durationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (durationModalDays) durationModalDays.focus();
  }

  function closeDurationModal() {
    if (!durationModal) return;
    durationModal.classList.remove('is-active', 'active');
    durationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseDurationModal) btnCloseDurationModal.addEventListener('click', closeDurationModal);
  if (btnCancelDurationModal) btnCancelDurationModal.addEventListener('click', closeDurationModal);
  if (durationModalBackdrop) durationModalBackdrop.addEventListener('click', closeDurationModal);

  if (durationModalDays && durationModalNights) {
    durationModalDays.addEventListener('input', () => {
      const d = parseInt(durationModalDays.value, 10);
      if (!isNaN(d) && d > 0) {
        durationModalNights.value = Math.max(0, d - 1);
      }
    });
  }

  if (durationModalForm) {
    durationModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest) return;
      const d = parseInt(durationModalDays.value, 10);
      const n = parseInt(durationModalNights.value, 10);
      if (isNaN(d) || d <= 0) return;
      const safeNights = isNaN(n) ? Math.max(0, d - 1) : n;

      if (!dest.durations) dest.durations = [];
      if (dest.durations.some(x => x.days === d && x.nights === safeNights)) {
        showToast('هذه المدة مضافة مسبقاً');
        return;
      }
      dest.durations.push({ days: d, nights: safeNights });
      dest.durations.sort((a, b) => a.days - b.days);
      saveCustomDestinationsToStorage();
      renderCustomDestination(currentActiveDestKey);
      closeDurationModal();
      showToast(`تمت إضافة مدة (${d} أيام · ${safeNights} ليال) بنجاح!`);
    });
  }

  // =========================================================================
  // PASSPORT MODAL (POPUP FOR ADDING PASSPORT - Replaces browser prompt)
  // =========================================================================
  const passportModal = document.getElementById('passportModal');
  const passportModalBackdrop = document.getElementById('passportModalBackdrop');
  const btnClosePassportModal = document.getElementById('btnClosePassportModal');
  const btnCancelPassportModal = document.getElementById('btnCancelPassportModal');
  const passportModalForm = document.getElementById('passportModalForm');
  const passportModalName = document.getElementById('passportModalName');
  const passportModalNameEn = document.getElementById('passportModalNameEn');
  const passportModalContext = document.getElementById('passportModalContext');

  function openPassportModal(context = 'card1') {
    if (!passportModal) return;
    if (passportModalContext) passportModalContext.value = context;
    if (passportModalName) {
      passportModalName.value = '';
      passportModalName.placeholder = 'مثال: جواز سفر فلسطيني أو وثيقة سفر أوروبية';
    }
    if (passportModalNameEn) {
      passportModalNameEn.value = '';
      passportModalNameEn.placeholder = 'e.g. Palestinian Passport';
    }
    passportModal.classList.add('is-active', 'active');
    passportModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (passportModalName) passportModalName.focus();
  }

  function closePassportModal() {
    if (!passportModal) return;
    passportModal.classList.remove('is-active', 'active');
    passportModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnClosePassportModal) btnClosePassportModal.addEventListener('click', closePassportModal);
  if (btnCancelPassportModal) btnCancelPassportModal.addEventListener('click', closePassportModal);
  if (passportModalBackdrop) passportModalBackdrop.addEventListener('click', closePassportModal);

  if (passportModalForm) {
    passportModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pName = (passportModalName ? passportModalName.value : '').trim();
      const pNameEn = (passportModalNameEn ? passportModalNameEn.value : '').trim();
      if (!pName) return;
      const ctx = passportModalContext ? passportModalContext.value : 'card1';

      if (ctx === 'newDestModal') {
        if (!modalPassportsState.some(p => p.name === pName)) {
          modalPassportsState.push({ name: pName, nameEn: pNameEn, name_en: pNameEn });
          renderModalPassportsList();
          showToast(`تمت إضافة نوع الجواز (${pName})`);
        } else {
          showToast('نوع الجواز موجود مسبقاً');
        }
      } else {
        const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
        if (dest) {
          if (!dest.passports) dest.passports = [];
          if (!dest.passports.some(p => p.name === pName)) {
            dest.passports.push({ name: pName, nameEn: pNameEn, name_en: pNameEn });
            saveCustomDestinationsToStorage();
            renderCustomPassportsList(currentActiveDestKey);
            showToast(`تمت إضافة (${pName}) لوجهة ${dest.name}`);
          } else {
            showToast('نوع الجواز موجود مسبقاً لهذه الوجهة');
          }
        }
      }
      closePassportModal();
    });
  }

  // =========================================================================
  // TIER MODAL (POPUP FOR ADDING / EDITING TIERS - Replaces browser prompt)
  // =========================================================================
  const tierModal = document.getElementById('tierModal');
  const tierModalBackdrop = document.getElementById('tierModalBackdrop');
  const btnCloseTierModal = document.getElementById('btnCloseTierModal');
  const btnCancelTierModal = document.getElementById('btnCancelTierModal');
  const tierModalForm = document.getElementById('tierModalForm');
  const tierModalTitle = document.getElementById('tierModalTitle');
  const tierModalName = document.getElementById('tierModalName');
  const tierModalNameEn = document.getElementById('tierModalNameEn');
  const tierModalMin = document.getElementById('tierModalMin');
  const tierModalMax = document.getElementById('tierModalMax');
  const tierModalEditIndex = document.getElementById('tierModalEditIndex');
  const tierModalContext = document.getElementById('tierModalContext');
  const tierModalSubmitText = document.getElementById('tierModalSubmitText');

  function openTierModal(context = 'card1', editIdx = -1) {
    if (!tierModal) return;
    if (tierModalContext) tierModalContext.value = context;
    if (tierModalEditIndex) tierModalEditIndex.value = editIdx;

    const isEdit = (editIdx >= 0);

    if (context === 'newDestModal') {
      if (isEdit && modalTiersState[editIdx]) {
        const tr = modalTiersState[editIdx];
        if (tierModalTitle) tierModalTitle.textContent = `تعديل باقة: ${tr.name}`;
        if (tierModalSubmitText) tierModalSubmitText.textContent = 'حفظ التعديلات';
        if (tierModalName) tierModalName.value = tr.name || '';
        if (tierModalNameEn) tierModalNameEn.value = tr.nameEn || tr.name_en || '';
        if (tierModalMin) tierModalMin.value = tr.min;
        if (tierModalMax) tierModalMax.value = tr.max;
      } else {
        if (tierModalTitle) tierModalTitle.textContent = 'إضافة باقة ميزانية جديدة';
        if (tierModalSubmitText) tierModalSubmitText.textContent = 'إضافة الباقة';
        if (tierModalName) tierModalName.value = '';
        if (tierModalNameEn) tierModalNameEn.value = '';
        if (tierModalMin) {
          tierModalMin.value = '';
          tierModalMin.placeholder = 'مثال: 6000';
        }
        if (tierModalMax) {
          tierModalMax.value = '';
          tierModalMax.placeholder = 'مثال: 8000';
        }
      }
    } else {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (isEdit && dest && dest.tiers && dest.tiers[editIdx]) {
        const tr = dest.tiers[editIdx];
        if (tierModalTitle) tierModalTitle.textContent = `تعديل باقة: ${tr.name}`;
        if (tierModalSubmitText) tierModalSubmitText.textContent = 'حفظ التعديلات';
        if (tierModalName) tierModalName.value = tr.name || '';
        if (tierModalNameEn) tierModalNameEn.value = tr.nameEn || tr.name_en || '';
        if (tierModalMin) tierModalMin.value = tr.min;
        if (tierModalMax) tierModalMax.value = tr.max;
      } else {
        if (tierModalTitle) tierModalTitle.textContent = 'إضافة باقة ميزانية جديدة';
        if (tierModalSubmitText) tierModalSubmitText.textContent = 'إضافة الباقة';
        if (tierModalName) tierModalName.value = '';
        if (tierModalNameEn) tierModalNameEn.value = '';
        if (tierModalMin) {
          tierModalMin.value = '';
          tierModalMin.placeholder = 'مثال: 6000';
        }
        if (tierModalMax) {
          tierModalMax.value = '';
          tierModalMax.placeholder = 'مثال: 8000';
        }
      }
    }

    tierModal.classList.add('is-active', 'active');
    tierModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (tierModalName) tierModalName.focus();
  }

  function closeTierModal() {
    if (!tierModal) return;
    tierModal.classList.remove('is-active', 'active');
    tierModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseTierModal) btnCloseTierModal.addEventListener('click', closeTierModal);
  if (btnCancelTierModal) btnCancelTierModal.addEventListener('click', closeTierModal);
  if (tierModalBackdrop) tierModalBackdrop.addEventListener('click', closeTierModal);

  if (tierModalForm) {
    tierModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (tierModalName ? tierModalName.value : '').trim();
      const nameEn = (tierModalNameEn ? tierModalNameEn.value : '').trim();
      const min = parseInt(tierModalMin ? tierModalMin.value : '0', 10) || 0;
      const max = parseInt(tierModalMax ? tierModalMax.value : '0', 10) || min;
      const ctx = tierModalContext ? tierModalContext.value : 'card1';
      const editIdx = parseInt(tierModalEditIndex ? tierModalEditIndex.value : '-1', 10);
      const isEdit = (editIdx >= 0);

      if (!name) return;

      if (ctx === 'newDestModal') {
        if (isEdit && modalTiersState[editIdx]) {
          modalTiersState[editIdx].name = name;
          modalTiersState[editIdx].nameEn = nameEn;
          modalTiersState[editIdx].name_en = nameEn;
          modalTiersState[editIdx].min = min;
          modalTiersState[editIdx].max = max;
          showToast(`تم تعديل باقة "${name}" بنجاح`);
        } else {
          modalTiersState.push({
            tier: `tier_${Date.now()}`,
            name: name,
            nameEn: nameEn,
            name_en: nameEn,
            min: min,
            max: max
          });
          showToast(`تمت إضافة باقة "${name}" بنجاح`);
        }
        renderModalTiersList();
        if (typeof renderModalHotelsList === 'function') renderModalHotelsList();
      } else {
        const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
        if (dest) {
          if (!dest.tiers) dest.tiers = [];
          if (isEdit && dest.tiers[editIdx]) {
            dest.tiers[editIdx].name = name;
            dest.tiers[editIdx].nameEn = nameEn;
            dest.tiers[editIdx].name_en = nameEn;
            dest.tiers[editIdx].min = min;
            dest.tiers[editIdx].max = max;
            dest.tiers[editIdx].range = `₪${min.toLocaleString()} - ₪${max.toLocaleString()}`;
            showToast(`تم تعديل باقة "${name}" بنجاح`);
          } else {
            const defaultHotel = (dest.hotels && dest.hotels[0]) ? dest.hotels[0].name : 'فندق معتمد';
            dest.tiers.push({
              id: `tier_${Date.now()}`,
              tier: `tier_${Date.now()}`,
              name: name,
              nameEn: nameEn,
              name_en: nameEn,
              min: min,
              max: max,
              range: `₪${min.toLocaleString()} - ₪${max.toLocaleString()}`,
              hotel: defaultHotel,
              count: 4
            });
            showToast(`تمت إضافة باقة "${name}" بنجاح`);
          }
          saveCustomDestinationsToStorage();
          renderCard1Tiers(currentActiveDestKey);
          if (typeof renderCustomHotels === 'function') renderCustomHotels(dest, currentHotelFilter);
        }
      }
      closeTierModal();
    });
  }

  // =========================================================================
  // TRIP VARIANT & BULLET / FEATURE MODALS CONTROLLER
  // =========================================================================
  const variantModal = document.getElementById('variantModal');
  const variantModalBackdrop = document.getElementById('variantModalBackdrop');
  const btnCloseVariantModal = document.getElementById('btnCloseVariantModal');
  const btnCancelVariantModal = document.getElementById('btnCancelVariantModal');
  const variantModalForm = document.getElementById('variantModalForm');
  const variantModalTitle = document.getElementById('variantModalTitle');
  const variantModalContext = document.getElementById('variantModalContext');
  const variantModalEditId = document.getElementById('variantModalEditId');
  const variantModalEditIndex = document.getElementById('variantModalEditIndex');
  const variantModalTitleInput = document.getElementById('variantModalTitleInput');
  const variantModalTitleEnInput = document.getElementById('variantModalTitleEnInput');
  const variantModalTagInput = document.getElementById('variantModalTagInput');
  const variantModalTagEnInput = document.getElementById('variantModalTagEnInput');
  const variantModalLabelInput = document.getElementById('variantModalLabelInput');
  const variantModalLabelEnInput = document.getElementById('variantModalLabelEnInput');
  const btnAddVariantBullet = document.getElementById('btnAddVariantBullet');
  const variantBulletsList = document.getElementById('variantBulletsList');
  const variantModalImgPreview = document.getElementById('variantModalImgPreview');
  const variantModalImgPlaceholder = document.getElementById('variantModalImgPlaceholder');
  const variantModalFileInput = document.getElementById('variantModalFileInput');
  const btnUploadVariantImg = document.getElementById('btnUploadVariantImg');
  const btnSaveVariantText = document.getElementById('btnSaveVariantText');

  // Fixed Safari / Fixed Program Controls in Variant Modal
  const variantModalFixedToggle = document.getElementById('variantModalFixedToggle');
  const variantFixedConfigContainer = document.getElementById('variantFixedConfigContainer');
  const variantFixedStartDay = document.getElementById('variantFixedStartDay');
  const variantFixedNights = document.getElementById('variantFixedNights');
  const variantFixedProgTitle = document.getElementById('variantFixedProgTitle');
  const variantFixedProgTitleEn = document.getElementById('variantFixedProgTitleEn');
  const variantFixedDaysListContainer = document.getElementById('variantFixedDaysListContainer');

  let variantFixedDaysState = [];

  function syncFixedDaysFromDOM() {
    if (!variantFixedDaysListContainer) return;
    const count = parseInt(variantFixedNights ? variantFixedNights.value : '2', 10) || 2;
    for (let i = 0; i < count; i++) {
      const tInput = document.getElementById(`varFixedDayTitle_${i}`);
      const tEnInput = document.getElementById(`varFixedDayTitleEn_${i}`);
      const sInput = document.getElementById(`varFixedDayDesc_${i}`);
      const sEnInput = document.getElementById(`varFixedDayDescEn_${i}`);
      if (tInput && sInput) {
        variantFixedDaysState[i] = {
          t: tInput.value.trim(),
          tEn: tEnInput ? tEnInput.value.trim() : '',
          t_en: tEnInput ? tEnInput.value.trim() : '',
          s: sInput.value.trim(),
          sEn: sEnInput ? sEnInput.value.trim() : '',
          s_en: sEnInput ? sEnInput.value.trim() : ''
        };
      }
    }
  }

  function renderVariantFixedDaysInputs() {
    if (!variantFixedDaysListContainer) return;
    const count = parseInt(variantFixedNights ? variantFixedNights.value : '2', 10) || 2;
    const startDay = parseInt(variantFixedStartDay ? variantFixedStartDay.value : '2', 10) || 2;
    const progTitle = (variantFixedProgTitle ? variantFixedProgTitle.value : '').trim() || 'سفاري';
    const progTitleEn = (variantFixedProgTitleEn ? variantFixedProgTitleEn.value : '').trim() || 'Safari';

    let html = '';
    for (let i = 0; i < count; i++) {
      const dayNum = startDay + i;
      const prev = variantFixedDaysState[i] || {};
      const defTitle = prev.t !== undefined ? prev.t : `${progTitle} - اليوم ${i + 1}`;
      const defTitleEn = (prev.tEn || prev.t_en) !== undefined ? (prev.tEn || prev.t_en) : `${progTitleEn} - Day ${i + 1}`;
      const defDesc = prev.s !== undefined ? prev.s : (i === count - 1 ? 'جولة سفاري الصباح والعودة واستكمال باقي الرحلة' : 'الانطلاق للمحمية وجولة سفاري ومبيت بالمنتجع');
      const defDescEn = (prev.sEn || prev.s_en) !== undefined ? (prev.sEn || prev.s_en) : (i === count - 1 ? 'Morning safari tour, return and continue the trip' : 'Departure to reserve, safari tour and overnight stay at resort');
      html += `
        <div style="background: rgba(15, 23, 42, 0.7); padding: 14px 16px; border-radius: 12px; border: 1px solid rgba(223, 180, 110, 0.25); margin-bottom: 12px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; padding-bottom: 6px; border-bottom: 1px solid rgba(255, 255, 255, 0.07);">
            <span style="font-size: 0.88rem; font-weight: 700; color: var(--gold-primary);">اليوم ${dayNum} من الرحلة (اليوم ${i + 1} من البرنامج)</span>
            <span style="font-size: 0.75rem; color: #fce7b8; background: rgba(223, 180, 110, 0.15); border: 1px solid rgba(223, 180, 110, 0.3); padding: 2px 10px; border-radius: 6px; font-weight: 600;">🔒 محجوز للبرنامج</span>
          </div>
          <div class="form-row-2">
            <div class="form-group" style="margin-bottom: 8px;">
              <label class="form-label" style="font-size: 0.78rem;">عنوان اليوم (عربي) *</label>
              <input type="text" class="form-input" id="varFixedDayTitle_${i}" value="${escapeHtml(defTitle)}" placeholder="مثال: جولة سفاري ومبيت في المحمية">
            </div>
            <div class="form-group" style="margin-bottom: 8px;">
              <label class="form-label" style="font-size: 0.78rem;">Day Title (English)</label>
              <input type="text" class="form-input" id="varFixedDayTitleEn_${i}" value="${escapeHtml(defTitleEn)}" placeholder="e.g. Safari Tour & Overnight at Reserve" dir="ltr">
            </div>
          </div>
          <div class="form-row-2">
            <div class="form-group" style="margin-bottom: 4px;">
              <label class="form-label" style="font-size: 0.78rem;">التفاصيل والإجراءات (عربي)</label>
              <input type="text" class="form-input" id="varFixedDayDesc_${i}" value="${escapeHtml(defDesc)}" placeholder="مثال: الاستقبال والنقل إلى المحمية وجولة بسيارة الدفع الرباعي">
            </div>
            <div class="form-group" style="margin-bottom: 4px;">
              <label class="form-label" style="font-size: 0.78rem;">Details & Activities (English)</label>
              <input type="text" class="form-input" id="varFixedDayDescEn_${i}" value="${escapeHtml(defDescEn)}" placeholder="e.g. Pickup, transfer to reserve & 4x4 safari tour" dir="ltr">
            </div>
          </div>
        </div>
      `;
    }
    variantFixedDaysListContainer.innerHTML = html;
  }

  if (variantModalFixedToggle) {
    variantModalFixedToggle.addEventListener('change', () => {
      if (variantFixedConfigContainer) {
        variantFixedConfigContainer.style.display = variantModalFixedToggle.checked ? 'block' : 'none';
      }
      if (variantModalFixedToggle.checked) {
        renderVariantFixedDaysInputs();
      }
    });
  }
  if (variantFixedNights) {
    variantFixedNights.addEventListener('input', () => {
      syncFixedDaysFromDOM();
      renderVariantFixedDaysInputs();
    });
  }
  if (variantFixedStartDay) {
    variantFixedStartDay.addEventListener('input', () => {
      syncFixedDaysFromDOM();
      renderVariantFixedDaysInputs();
    });
  }
  if (variantFixedProgTitle) {
    variantFixedProgTitle.addEventListener('input', () => {
      syncFixedDaysFromDOM();
      renderVariantFixedDaysInputs();
    });
  }
  if (variantFixedProgTitleEn) {
    variantFixedProgTitleEn.addEventListener('input', () => {
      syncFixedDaysFromDOM();
      renderVariantFixedDaysInputs();
    });
  }

  // Modal Step 6: Trip Variants Container & Button in Add Full Destination Modal
  const modalVariantsContainer = document.getElementById('modalVariantsContainer');
  const btnModalAddNewVariant = document.getElementById('btnModalAddNewVariant');
  const btnModalClearAllVariants = document.getElementById('btnModalClearAllVariants');
  let modalVariantsState = [];

  // Modal Step 7: Accommodations & Hotels in Add Full Destination Modal
  const modalHotelsContainer = document.getElementById('modalHotelsContainer');
  const btnModalAddNewHotel = document.getElementById('btnModalAddNewHotel');
  const btnModalClearAllHotels = document.getElementById('btnModalClearAllHotels');
  let modalHotelsState = [];

  // Bullet / Feature Sub-Modal Elements
  const variantBulletModal = document.getElementById('variantBulletModal');
  const variantBulletModalBackdrop = document.getElementById('variantBulletModalBackdrop');
  const btnCloseVariantBulletModal = document.getElementById('btnCloseVariantBulletModal');
  const btnCancelVariantBulletModal = document.getElementById('btnCancelVariantBulletModal');
  const variantBulletModalForm = document.getElementById('variantBulletModalForm');
  const variantBulletModalTitle = document.getElementById('variantBulletModalTitle');
  const variantBulletModalEditIdx = document.getElementById('variantBulletModalEditIdx');
  const variantBulletModalContext = document.getElementById('variantBulletModalContext');
  const variantBulletTextInput = document.getElementById('variantBulletTextInput');
  const variantBulletTextInputEn = document.getElementById('variantBulletTextInputEn');
  const btnSaveBulletText = document.getElementById('btnSaveBulletText');

  let currentEditingVariantId = null;
  let currentVariantModalCoverUrl = '';
  let variantBulletsState = [];

  function renderVariantBulletsList() {
    if (!variantBulletsList) return;
    if (variantBulletsState.length === 0) {
      variantBulletsList.innerHTML = '<div class="variant-bullets-empty">لا توجد مميزات مضافة حالياً. انقر على "+ إضافة ميزة" لإضافة بند يظهر للعميل.</div>';
      return;
    }

    variantBulletsList.innerHTML = variantBulletsState.map((bItem, idx) => {
      const bText = typeof bItem === 'object' ? (bItem.text || '') : String(bItem || '');
      const bTextEn = typeof bItem === 'object' ? (bItem.textEn || bItem.text_en || '') : '';
      return `
      <div class="variant-bullet-admin-row">
        <div class="variant-bullet-row-content">
          <span class="variant-bullet-row-check">✓</span>
          <span class="variant-bullet-row-text">
            ${escapeHtml(bText)}
            ${bTextEn ? `<small style="display:block;font-size:0.78rem;color:var(--text-muted);font-weight:normal;" dir="ltr">${escapeHtml(bTextEn)}</small>` : ''}
          </span>
        </div>
        <div class="variant-bullet-row-actions">
          <button type="button" class="btn-bullet-action-edit" data-bullet-idx="${idx}" title="تعديل هذه الميزة">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            <span>تعديل</span>
          </button>
          <button type="button" class="btn-bullet-action-delete" data-bullet-del-idx="${idx}" title="حذف هذه الميزة">✕</button>
        </div>
      </div>
    `;
    }).join('');

    variantBulletsList.querySelectorAll('[data-bullet-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-bullet-idx'), 10);
        openVariantBulletModal('variant', idx);
      });
    });

    variantBulletsList.querySelectorAll('[data-bullet-del-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-bullet-del-idx'), 10);
        const removed = variantBulletsState.splice(idx, 1)[0];
        const removedTxt = typeof removed === 'object' ? removed.text : removed;
        renderVariantBulletsList();
        showToast(`تم حذف الميزة: "${removedTxt}"`);
      });
    });

  }

  function openVariantBulletModal(context = 'variant', editIdx = -1) {
    if (!variantBulletModal) return;
    if (variantBulletModalContext) variantBulletModalContext.value = context;

    let targetArray;
    let label = 'الميزة';
    let placeholder = 'مثال: طيران + فندق + تنقلات';
    if (context === 'hotel') {
      targetArray = hotelFeaturesState;
      label = 'ميزة الفندق';
      placeholder = 'مثال: إطلالة بانورامية، مسبح خاص، شاطئ خاص';
    } else if (context === 'hotelRoom') {
      targetArray = hotelRoomsState;
      label = 'نوع الغرفة';
      placeholder = 'مثال: غرفة ديلوكس فاخرة، جناح عائلي مطل، فيلا خاصة';
    } else if (context === 'customItem') {
      targetArray = customItemFeaturesState;
      label = 'الميزة';
      placeholder = 'مثال: جولة بحرية بالقارب السريع';
    } else {
      targetArray = variantBulletsState;
      label = 'ميزة نوع الرحلة';
      placeholder = 'مثال: طيران دولي + فندق + نقل VIP من وإلى المطار';
    }

    if (editIdx >= 0 && targetArray[editIdx] !== undefined) {
      if (variantBulletModalTitle) variantBulletModalTitle.textContent = `تعديل ${label}`;
      if (variantBulletModalEditIdx) variantBulletModalEditIdx.value = editIdx;
      const curItem = targetArray[editIdx];
      const curText = typeof curItem === 'object' ? (curItem.text || '') : String(curItem || '');
      const curTextEn = typeof curItem === 'object' ? (curItem.textEn || curItem.text_en || '') : '';
      if (variantBulletTextInput) {
        variantBulletTextInput.value = curText;
        variantBulletTextInput.placeholder = placeholder;
      }
      if (variantBulletTextInputEn) {
        variantBulletTextInputEn.value = curTextEn;
      }
      if (btnSaveBulletText) btnSaveBulletText.textContent = 'حفظ التعديل';
    } else {
      if (variantBulletModalTitle) variantBulletModalTitle.textContent = `إضافة ${label} جديدة`;
      if (variantBulletModalEditIdx) variantBulletModalEditIdx.value = -1;
      if (variantBulletTextInput) {
        variantBulletTextInput.value = '';
        variantBulletTextInput.placeholder = placeholder;
      }
      if (variantBulletTextInputEn) {
        variantBulletTextInputEn.value = '';
      }
      if (btnSaveBulletText) btnSaveBulletText.textContent = `إضافة ${label}`;
    }
    variantBulletModal.classList.add('is-active', 'active');
    variantBulletModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => {
      if (variantBulletTextInput) variantBulletTextInput.focus();
    }, 50);
  }

  function closeVariantBulletModal() {
    if (!variantBulletModal) return;
    variantBulletModal.classList.remove('is-active', 'active');
    variantBulletModal.setAttribute('aria-hidden', 'true');
  }

  if (btnCloseVariantBulletModal) btnCloseVariantBulletModal.addEventListener('click', closeVariantBulletModal);
  if (btnCancelVariantBulletModal) btnCancelVariantBulletModal.addEventListener('click', closeVariantBulletModal);
  if (variantBulletModalBackdrop) variantBulletModalBackdrop.addEventListener('click', closeVariantBulletModal);

  if (btnAddVariantBullet) {
    btnAddVariantBullet.addEventListener('click', () => openVariantBulletModal('variant', -1));
  }

  const btnAddHotelFeature = document.getElementById('btnAddHotelFeature');
  if (btnAddHotelFeature) {
    btnAddHotelFeature.addEventListener('click', () => openVariantBulletModal('hotel', -1));
  }

  const btnAddHotelRoom = document.getElementById('btnAddHotelRoom');
  if (btnAddHotelRoom) {
    btnAddHotelRoom.addEventListener('click', () => openVariantBulletModal('hotelRoom', -1));
  }

  const btnAddCustomItemFeature = document.getElementById('btnAddCustomItemFeature');
  if (btnAddCustomItemFeature) {
    btnAddCustomItemFeature.addEventListener('click', () => openVariantBulletModal('customItem', -1));
  }

  if (variantBulletModalForm) {
    variantBulletModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = (variantBulletTextInput ? variantBulletTextInput.value : '').trim();
      const textEn = (variantBulletTextInputEn ? variantBulletTextInputEn.value : '').trim();
      if (!text) return;

      const ctx = (variantBulletModalContext ? variantBulletModalContext.value : 'variant');
      const editIdx = parseInt(variantBulletModalEditIdx ? variantBulletModalEditIdx.value : '-1', 10);
      const bulletVal = { text, textEn, text_en: textEn };

      if (ctx === 'hotel') {
        if (editIdx >= 0 && hotelFeaturesState[editIdx] !== undefined) {
          hotelFeaturesState[editIdx] = bulletVal;
          showToast('تم تعديل ميزة الفندق بنجاح');
        } else {
          hotelFeaturesState.push(bulletVal);
          showToast('تمت إضافة ميزة الفندق بنجاح');
        }
        renderHotelFeaturesList();
      } else if (ctx === 'hotelRoom') {
        if (editIdx >= 0 && hotelRoomsState[editIdx] !== undefined) {
          hotelRoomsState[editIdx] = bulletVal;
          showToast('تم تعديل نوع الغرفة بنجاح');
        } else {
          hotelRoomsState.push(bulletVal);
          showToast('تمت إضافة نوع الغرفة بنجاح');
        }
        renderHotelRoomsList();
      } else if (ctx === 'customItem') {
        if (editIdx >= 0 && customItemFeaturesState[editIdx] !== undefined) {
          customItemFeaturesState[editIdx] = bulletVal;
          showToast('تم تعديل الميزة بنجاح');
        } else {
          customItemFeaturesState.push(bulletVal);
          showToast('تمت إضافة الميزة بنجاح');
        }
        renderCustomItemFeaturesList();
        if (customItemInputDesc) {
          customItemInputDesc.value = customItemFeaturesState.map(x => typeof x === 'object' ? x.text : String(x)).join('\n');
        }
      } else {
        if (editIdx >= 0 && variantBulletsState[editIdx] !== undefined) {
          variantBulletsState[editIdx] = bulletVal;
          showToast('تم تعديل الميزة بنجاح');
        } else {
          variantBulletsState.push(bulletVal);
          showToast('تمت إضافة الميزة بنجاح');
        }
        renderVariantBulletsList();
      }
      closeVariantBulletModal();
    });
  }

  // Render Step 6 Trip Variants in Add Destination Modal
  function renderModalVariantsList() {
    if (!modalVariantsContainer) return;
    if (btnModalClearAllVariants) {
      btnModalClearAllVariants.style.display = modalVariantsState.length > 0 ? 'inline-flex' : 'none';
    }
    if (modalVariantsState.length === 0) {
      modalVariantsContainer.innerHTML = `
        <div style="grid-column: 1/-1; padding: 24px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 12px;">
          <div style="font-size: 0.95rem; font-weight: 700; color: #ffffff; margin-bottom: 4px;">لا توجد أنواع رحلات محددة (نمط إقامة موحد)</div>
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 12px;">ستكون هذه الوجهة بنمط إقامة موحد بدون شاشة اختيار نوع الرحلة.</p>
          <button type="button" class="btn-quick-add" id="btnModalAddFirstVariant" style="margin: 0 auto; display: inline-flex;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة نوع رحلة</span>
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById('btnModalAddFirstVariant');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openVariantModal('newDestModal', -1));
      return;
    }

    modalVariantsContainer.innerHTML = modalVariantsState.map((v, idx) => {
      const vTag = v.tag ? `${v.tag}${v.tagEn ? ` / ${v.tagEn}` : ''}` : (v.tagEn || '');
      const vLabel = v.label ? `${v.label}${v.labelEn ? ` / ${v.labelEn}` : ''}` : (v.labelEn || '');
      const bulletsList = Array.isArray(v.bullets) ? v.bullets : (typeof v.bullets === 'string' ? v.bullets.split('\n').filter(Boolean) : []);
      const bulletsEnList = Array.isArray(v.bulletsEn) ? v.bulletsEn : (
        Array.isArray(v.bullets_en) ? v.bullets_en : (
          typeof v.bulletsEn === 'string' ? v.bulletsEn.split('\n').filter(Boolean) : (
            typeof v.bullets_en === 'string' ? v.bullets_en.split('\n').filter(Boolean) : []
          )
        )
      );

      return `
      <div class="variant-admin-card ${idx === 1 ? 'featured' : ''}">
        <div class="variant-card-img-wrap">
          <img src="${v.img || currentNewDestCoverUrl || 'assets/index/slide-1.avif'}" alt="${v.title}" class="variant-card-img">
          ${vTag ? `<span class="variant-card-tag">${escapeHtml(vTag)}</span>` : ''}
        </div>
        <div class="variant-card-body">
          <div class="variant-card-title-row">
            <div>
              <h3 class="variant-card-title">${escapeHtml(v.title)}</h3>
              ${(v.titleEn || v.title_en) ? `<span style="font-size:0.83rem;color:var(--gold);display:block;margin-top:2px;" dir="ltr">${escapeHtml(v.titleEn || v.title_en)}</span>` : ''}
            </div>
            ${vLabel ? `<span class="variant-card-label-badge">${escapeHtml(vLabel)}</span>` : ''}
          </div>
          ${(v.fixed_config?.enabled || v.fixed?.enabled) ? `
            <div style="margin-top: 4px; margin-bottom: 8px; display: inline-flex; align-items: center; gap: 6px; background: rgba(223, 180, 110, 0.12); border: 1px solid rgba(223, 180, 110, 0.3); color: var(--gold-primary); font-size: 0.78rem; font-weight: 700; padding: 3px 10px; border-radius: 6px;">
              <span>برنامج مشمول: ${escapeHtml((v.fixed_config || v.fixed).title || 'سفاري')}${((v.fixed_config || v.fixed).titleEn) ? ` (${escapeHtml((v.fixed_config || v.fixed).titleEn)})` : ''} (${(v.fixed_config || v.fixed).nights || 2} أيام)</span>
            </div>
          ` : ''}
          <ul class="variant-bullets-list">
            ${bulletsList.map((b, bIdx) => {
              const bEn = bulletsEnList[bIdx] || (typeof b === 'object' ? (b.textEn || b.text_en || '') : '');
              const bAr = typeof b === 'object' ? (b.text || '') : String(b);
              return `
              <li class="variant-bullet-item">
                <span class="variant-bullet-check">✓</span>
                <span>${escapeHtml(bAr)}${bEn ? ` <span style="color:var(--text-muted);font-size:0.82em;" dir="ltr">(${escapeHtml(bEn)})</span>` : ''}</span>
              </li>
              `;
            }).join('')}
          </ul>
          <div class="variant-card-footer">
            <button type="button" class="btn-admin-item-edit" data-modal-var-edit="${idx}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              <span>تعديل النوع</span>
            </button>
            <button type="button" class="btn-admin-item-delete" data-modal-var-del="${idx}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>حذف</span>
            </button>
          </div>
        </div>
      </div>
      `;
    }).join('');

    modalVariantsContainer.querySelectorAll('[data-modal-var-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-var-edit'), 10);
        openVariantModal('newDestModal', idx);
      });
    });

    modalVariantsContainer.querySelectorAll('[data-modal-var-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-var-del'), 10);
        const removed = modalVariantsState.splice(idx, 1)[0];
        renderModalVariantsList();
        if (removed) showToast(`تم حذف نوع الرحلة "${removed.title}"`);
      });
    });

  }

  if (btnModalAddNewVariant) {
    btnModalAddNewVariant.addEventListener('click', () => openVariantModal('newDestModal', -1));
  }

  if (btnModalClearAllVariants) {
    btnModalClearAllVariants.addEventListener('click', () => {
      if (modalVariantsState.length === 0) return;
      if (confirm('هل أنت متأكد من حذف جميع أنواع الرحلات؟ ستكون هذه الوجهة بنمط إقامة موحد.')) {
        modalVariantsState = [];
        renderModalVariantsList();
        showToast('تم حذف جميع أنواع الرحلات');
      }
    });
  }

  // Render Step 7 Accommodations & Hotels in Add Destination Modal
  function renderModalHotelsList() {
    if (!modalHotelsContainer) return;
    if (btnModalClearAllHotels) {
      btnModalClearAllHotels.style.display = modalHotelsState.length > 0 ? 'inline-flex' : 'none';
    }
    if (modalHotelsState.length === 0) {
      modalHotelsContainer.innerHTML = `
        <div style="grid-column: 1/-1; padding: 24px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 12px;">
          <div style="font-size: 0.95rem; font-weight: 700; color: #ffffff; margin-bottom: 4px;">لم يتم إضافة فنادق مخصصة بعد</div>
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 12px;">يمكنك إضافة فنادق مخصصة الآن للوجهة، أو تركها فارغة لتوليد باقة فنادق تلقائية متناسقة.</p>
          <button type="button" class="btn-quick-add" id="btnModalAddFirstHotel" style="margin: 0 auto; display: inline-flex;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة فندق أو منتجع</span>
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById('btnModalAddFirstHotel');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openHotelModal(null, 'newDestModal', -1));
      if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
      return;
    }

    function resolveModalHotelTierName(h) {
      if (!h) return '';
      const destKey = (editingDestKeyInput ? editingDestKeyInput.value : currentActiveDestKey) || '';
      const dest = CUSTOM_DESTINATIONS[destKey];
      const tiersList = (Array.isArray(modalTiersState) && modalTiersState.length > 0)
        ? modalTiersState
        : (dest && Array.isArray(dest.tiers) ? dest.tiers : []);

      let tierKey = h.tier || '';

      // If tierKey is empty, check if matched in dest.tiers by hotel name/id
      if (!tierKey && dest && Array.isArray(dest.tiers)) {
        const match = dest.tiers.find(t => t.hotel === h.name || t.hotel_id === h.id || (t.hotels && t.hotels.includes(h.id)));
        if (match) tierKey = match.tier || match.id || '';
      }

      // Check if matched in modalSuggestedHotelMap
      if (!tierKey && modalSuggestedHotelMap) {
        for (const [tKey, pObj] of Object.entries(modalSuggestedHotelMap)) {
          if (pObj && Array.isArray(pObj.hotels) && pObj.hotels.includes(h.id)) {
            tierKey = tKey;
            break;
          }
        }
      }

      if (!tierKey) return '';

      // 1. Check exact match by tier / id / name in tiersList
      const found = tiersList.find(t => 
        String(t.tier || '').trim() === String(tierKey).trim() || 
        String(t.id || '').trim() === String(tierKey).trim() ||
        String(t.name || '').trim() === String(tierKey).trim()
      );
      if (found && found.name) return found.name;

      // 2. Standard tier keys
      const rawLower = String(tierKey).toLowerCase().trim();
      if (rawLower === 'eco' || rawLower.includes('اقتصادي')) return 'اقتصادي';
      if (rawLower === 'mid' || rawLower.includes('متوسط')) return 'متوسط';
      if (rawLower === 'lux' || rawLower.includes('فاخر')) return 'فاخر';

      // 3. Fallback: match by hotel association in tiersList
      const matchByHotel = tiersList.find(t => t.hotel_id === h.id || t.hotel === h.name);
      if (matchByHotel && matchByHotel.name) return matchByHotel.name;

      // 4. Fallback: tier_0, tier_1 index match
      const m = String(tierKey).match(/^tier_(\d+)$/);
      if (m) {
        const idx = parseInt(m[1], 10);
        if (idx < tiersList.length && tiersList[idx] && tiersList[idx].name) {
          return tiersList[idx].name;
        }
      }

      // 5. Fallback: search in dest.tiers if modalTiersState was stale
      if (dest && Array.isArray(dest.tiers)) {
        const destMatch = dest.tiers.find(t => 
          String(t.tier || '').trim() === String(tierKey).trim() || 
          String(t.id || '').trim() === String(tierKey).trim()
        );
        if (destMatch && destMatch.name) return destMatch.name;
      }

      return tierKey;
    }

    modalHotelsContainer.innerHTML = modalHotelsState.map((h, idx) => {
      const tierName = resolveModalHotelTierName(h);
      const typeLabel = getHotelTypeLabel(h.type);
      return `
        <div class="hotel-admin-card">
          <div class="hotel-admin-img-wrap">
            <img src="${h.img || currentNewDestCoverUrl || 'assets/index/slide-1.avif'}" alt="${escapeHtml(h.name)}" class="hotel-admin-img">
            <span class="hotel-admin-badge-type">${escapeHtml(typeLabel)}</span>
            ${(h.images && h.images.length > 1) ? `<span class="hotel-admin-badge-type" style="left:10px;right:auto;background:rgba(8,16,26,0.85);border:1px solid rgba(223,180,110,0.3);color:var(--gold-primary);font-size:0.75rem;">${h.images.length} صور 📷</span>` : ''}
            <span class="hotel-stars-stars">${'★'.repeat(h.stars || 5)}</span>
          </div>
          <div class="hotel-admin-body">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <h3 class="hotel-admin-name">${escapeHtml(h.name)}</h3>
              ${tierName ? `<span class="hotel-admin-tier-badge">مستوى ${escapeHtml(tierName)}</span>` : ''}
            </div>
            <span class="hotel-admin-area">📍 ${escapeHtml(h.area || '')}</span>
            
            <div class="hotel-features-chips">
              ${(h.feats || []).map(f => `<span class="hotel-feature-chip">${escapeHtml(typeof f === 'object' ? (f.text || f.name || '') : f)}</span>`).join('')}
            </div>

            <div class="hotel-rooms-chips">
              ${(h.rooms || []).map(r => `<span class="hotel-room-chip">${escapeHtml(typeof r === 'object' ? (r.text || r.name || '') : r)}</span>`).join('')}
            </div>

            <div class="hotel-admin-footer">
              <button type="button" class="btn-admin-item-edit" data-modal-hotel-edit="${idx}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                <span>تعديل</span>
              </button>
              <button type="button" class="btn-admin-item-delete" data-modal-hotel-del="${idx}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                <span>حذف</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    modalHotelsContainer.querySelectorAll('[data-modal-hotel-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-hotel-edit'), 10);
        openHotelModal(null, 'newDestModal', idx);
      });
    });

    modalHotelsContainer.querySelectorAll('[data-modal-hotel-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-hotel-del'), 10);
        const removed = modalHotelsState.splice(idx, 1)[0];
        renderModalHotelsList();
        if (removed) showToast(`تم حذف الفندق "${removed.name}"`);
      });
    });

    if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
  }

  if (btnModalAddNewHotel) {
    btnModalAddNewHotel.addEventListener('click', () => openHotelModal(null, 'newDestModal', -1));
  }

  if (btnModalClearAllHotels) {
    btnModalClearAllHotels.addEventListener('click', () => {
      if (modalHotelsState.length === 0) return;
      if (confirm('هل أنت متأكد من حذف جميع الفنادق المضافة في هذه النافذة؟')) {
        modalHotelsState = [];
        renderModalHotelsList();
        showToast('تم إفراغ قائمة الفنادق');
      }
    });
  }

  // Render Step 8 Daily Tours & Activities in Add Destination Modal
  function renderModalActivitiesList() {
    if (!modalActivitiesContainer) return;
    if (btnModalClearAllActivities) {
      btnModalClearAllActivities.style.display = modalActivitiesState.length > 0 ? 'inline-flex' : 'none';
    }
    if (modalActivitiesState.length === 0) {
      modalActivitiesContainer.innerHTML = `
        <div style="grid-column: 1/-1; padding: 24px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 12px;">
          <div style="font-size: 0.95rem; font-weight: 700; color: #ffffff; margin-bottom: 4px;">لم يتم إضافة فعاليات مخصصة بعد</div>
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 12px;">يمكنك إضافة جولات وفعاليات يومية مخصصة الآن للوجهة، أو تركها فارغة لتوليد جدول فعاليات متكامل تلقائياً.</p>
          <button type="button" class="btn-quick-add" id="btnModalAddFirstActivity" style="margin: 0 auto; display: inline-flex;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة فعالية جديدة</span>
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById('btnModalAddFirstActivity');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openCustomItemModal('إضافة فعالية أو جولة يومية جديدة للوجهة', '', '', '', '', '', null, 'newDestModal', -1));
      if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
      return;
    }

    modalActivitiesContainer.innerHTML = modalActivitiesState.map((act, idx) => `
      <div class="act-admin-card">
        <div class="act-admin-img-wrap">
          <img src="${act.img || currentNewDestCoverUrl || 'assets/index/slide-3.avif'}" alt="${escapeHtml(act.name)}" class="act-admin-img">
          ${(act.images && act.images.length > 1) ? `<span class="act-admin-dur-badge">${act.images.length} صور 📷</span>` : ''}
        </div>
        <div class="act-admin-body">
          <h3 class="act-admin-title">${escapeHtml(act.name)}</h3>
          <p class="act-admin-desc">${escapeHtml(act.desc)}</p>
          <div class="act-admin-footer">
            <button type="button" class="btn-admin-item-edit" data-modal-act-edit="${idx}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              <span>تعديل</span>
            </button>
            <button type="button" class="btn-admin-item-delete" data-modal-act-del="${idx}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>حذف</span>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    modalActivitiesContainer.querySelectorAll('[data-modal-act-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-act-edit'), 10);
        const actObj = modalActivitiesState[idx];
        if (actObj) {
          openCustomItemModal(`تعديل فعالية: ${actObj.name}`, actObj.name, actObj.category || actObj.type || '', actObj.dur || '', actObj.desc, actObj.img, null, 'newDestModal', idx, actObj.images, actObj.nameEn || actObj.name_en || '', actObj.categoryEn || actObj.category_en || '', actObj.features || actObj.feats || null, actObj.descEn || actObj.desc_en || '');
        }
      });
    });

    modalActivitiesContainer.querySelectorAll('[data-modal-act-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-act-del'), 10);
        const removed = modalActivitiesState.splice(idx, 1)[0];
        renderModalActivitiesList();
        if (removed) showToast(`تم حذف الفعالية "${removed.name}"`);
      });
    });

    if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
  }

  if (btnModalAddNewActivity) {
    btnModalAddNewActivity.addEventListener('click', () => {
      openCustomItemModal('إضافة فعالية أو جولة يومية جديدة للوجهة', '', '', '', '', '', null, 'newDestModal', -1);
    });
  }

  if (btnModalClearAllActivities) {
    btnModalClearAllActivities.addEventListener('click', () => {
      if (modalActivitiesState.length === 0) return;
      if (confirm('هل أنت متأكد من حذف جميع الفعاليات المضافة في هذه النافذة؟')) {
        modalActivitiesState = [];
        renderModalActivitiesList();
        showToast('تم إفراغ قائمة الفعاليات');
      }
    });
  }

  function extractVariantBulletsState(v) {
    if (!v) return [];
    if (Array.isArray(v.bulletsData) && v.bulletsData.length > 0) {
      return v.bulletsData.map(b => ({
        text: typeof b === 'object' ? (b.text || '') : String(b || ''),
        textEn: typeof b === 'object' ? (b.textEn || b.text_en || '') : '',
        text_en: typeof b === 'object' ? (b.textEn || b.text_en || '') : ''
      }));
    }
    const bList = Array.isArray(v.bullets) ? v.bullets : (
      typeof v.bullets === 'string' ? v.bullets.split('\n').map(s => s.trim()).filter(Boolean) : (
        v.desc ? String(v.desc).split('\n').map(s => s.trim()).filter(Boolean) : []
      )
    );
    const bEnList = Array.isArray(v.bulletsEn) ? v.bulletsEn : (
      Array.isArray(v.bullets_en) ? v.bullets_en : (
        typeof v.bulletsEn === 'string' ? v.bulletsEn.split('\n').map(s => s.trim()).filter(Boolean) : (
          typeof v.bullets_en === 'string' ? v.bullets_en.split('\n').map(s => s.trim()).filter(Boolean) : (
            v.descEn ? String(v.descEn).split('\n').map(s => s.trim()).filter(Boolean) : (
              v.desc_en ? String(v.desc_en).split('\n').map(s => s.trim()).filter(Boolean) : []
            )
          )
        )
      )
    );
    return bList.map((b, bIdx) => {
      if (typeof b === 'object' && b !== null) {
        const textAr = b.text || b.name || '';
        const textEn = b.textEn || b.text_en || b.nameEn || b.name_en || bEnList[bIdx] || '';
        return { text: textAr, textEn: textEn, text_en: textEn };
      }
      const textAr = String(b || '');
      const textEn = bEnList[bIdx] || '';
      return { text: textAr, textEn: textEn, text_en: textEn };
    });
  }

  function openVariantModal(context = 'card2', varIdOrIdx = null) {
    if (!variantModal) return;
    const isNewDest = (context === 'newDestModal');
    if (variantModalContext) variantModalContext.value = isNewDest ? 'newDestModal' : 'card2';
    if (!isNewDest && context !== 'card2' && CUSTOM_DESTINATIONS && CUSTOM_DESTINATIONS[context]) {
      currentActiveDestKey = context;
    }

    if (context === 'newDestModal') {
      const isEdit = (typeof varIdOrIdx === 'number' && varIdOrIdx >= 0);
      if (variantModalEditIndex) variantModalEditIndex.value = isEdit ? varIdOrIdx : -1;
      currentEditingVariantId = null;

      if (isEdit && modalVariantsState[varIdOrIdx]) {
        const v = modalVariantsState[varIdOrIdx];
        if (variantModalTitle) variantModalTitle.textContent = `تعديل نوع الرحلة: ${v.title}`;
        if (variantModalEditId) variantModalEditId.value = v.id || '';
        if (variantModalTitleInput) variantModalTitleInput.value = v.title || '';
        if (variantModalTitleEnInput) variantModalTitleEnInput.value = v.titleEn || v.title_en || '';
        if (variantModalTagInput) variantModalTagInput.value = v.tag || '';
        if (variantModalTagEnInput) variantModalTagEnInput.value = v.tagEn || v.tag_en || '';
        if (variantModalLabelInput) variantModalLabelInput.value = v.label || '';
        if (variantModalLabelEnInput) variantModalLabelEnInput.value = v.labelEn || v.label_en || '';
        currentVariantModalCoverUrl = v.img || '';
        if (currentVariantModalCoverUrl) {
          if (variantModalImgPreview) {
            variantModalImgPreview.src = currentVariantModalCoverUrl;
            variantModalImgPreview.style.display = 'block';
          }
          if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'none';
        } else {
          if (variantModalImgPreview) {
            variantModalImgPreview.src = '';
            variantModalImgPreview.style.display = 'none';
          }
          if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'flex';
        }
        variantBulletsState = extractVariantBulletsState(v);
        const fx = v.fixed_config || v.fixed;
        if (fx && fx.enabled !== false) {
          if (variantModalFixedToggle) variantModalFixedToggle.checked = true;
          if (variantFixedConfigContainer) variantFixedConfigContainer.style.display = 'block';
          if (variantFixedStartDay) variantFixedStartDay.value = fx.start || 2;
          if (variantFixedNights) variantFixedNights.value = fx.nights || (Array.isArray(fx.days) ? fx.days.length : 2);
          if (variantFixedProgTitle) variantFixedProgTitle.value = fx.title || '';
          if (variantFixedProgTitleEn) variantFixedProgTitleEn.value = fx.titleEn || fx.title_en || '';
          variantFixedDaysState = Array.isArray(fx.days) ? fx.days.map(d => typeof d === 'object' ? {
            t: d.t || d.title || '',
            tEn: d.tEn || d.t_en || d.titleEn || d.title_en || '',
            t_en: d.tEn || d.t_en || d.titleEn || d.title_en || '',
            s: d.s || d.desc || '',
            sEn: d.sEn || d.s_en || d.descEn || d.desc_en || '',
            s_en: d.sEn || d.s_en || d.descEn || d.desc_en || ''
          } : { t: String(d), tEn: '', t_en: '', s: '', sEn: '', s_en: '' }) : [];
        } else {
          if (variantModalFixedToggle) variantModalFixedToggle.checked = false;
          if (variantFixedConfigContainer) variantFixedConfigContainer.style.display = 'none';
          if (variantFixedStartDay) variantFixedStartDay.value = 2;
          if (variantFixedNights) variantFixedNights.value = 2;
          if (variantFixedProgTitle) variantFixedProgTitle.value = '';
          if (variantFixedProgTitleEn) variantFixedProgTitleEn.value = '';
          variantFixedDaysState = [];
        }
        renderVariantFixedDaysInputs();
        if (btnSaveVariantText) btnSaveVariantText.textContent = 'حفظ التعديل';
      } else {
        if (variantModalTitle) variantModalTitle.textContent = 'إضافة نوع رحلة جديد';
        if (variantModalEditId) variantModalEditId.value = '';
        if (variantModalTitleInput) variantModalTitleInput.value = '';
        if (variantModalTitleEnInput) variantModalTitleEnInput.value = '';
        if (variantModalTagInput) variantModalTagInput.value = '';
        if (variantModalTagEnInput) variantModalTagEnInput.value = '';
        if (variantModalLabelInput) variantModalLabelInput.value = '';
        if (variantModalLabelEnInput) variantModalLabelEnInput.value = '';
        currentVariantModalCoverUrl = '';
        if (variantModalImgPreview) {
          variantModalImgPreview.src = '';
          variantModalImgPreview.style.display = 'none';
        }
        if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'flex';
        variantBulletsState = [];
        if (variantModalFixedToggle) variantModalFixedToggle.checked = false;
        if (variantFixedConfigContainer) variantFixedConfigContainer.style.display = 'none';
        if (variantFixedStartDay) variantFixedStartDay.value = 2;
        if (variantFixedNights) variantFixedNights.value = 2;
        if (variantFixedProgTitle) variantFixedProgTitle.value = '';
        if (variantFixedProgTitleEn) variantFixedProgTitleEn.value = '';
        variantFixedDaysState = [];
        renderVariantFixedDaysInputs();
        if (btnSaveVariantText) btnSaveVariantText.textContent = 'إضافة نوع الرحلة';
      }
    } else {
      // context === 'card2'
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest) return;
      if (variantModalEditIndex) variantModalEditIndex.value = -1;
      currentEditingVariantId = varIdOrIdx;

      if (varIdOrIdx) {
        const v = (dest.variants || []).find(x => x.id === varIdOrIdx);
        if (v) {
          if (variantModalTitle) variantModalTitle.textContent = `تعديل نوع الرحلة: ${v.title}`;
          if (variantModalEditId) variantModalEditId.value = varIdOrIdx;
          if (variantModalTitleInput) variantModalTitleInput.value = v.title || '';
          if (variantModalTitleEnInput) variantModalTitleEnInput.value = v.titleEn || v.title_en || '';
          if (variantModalTagInput) variantModalTagInput.value = v.tag || '';
          if (variantModalTagEnInput) variantModalTagEnInput.value = v.tagEn || v.tag_en || '';
          if (variantModalLabelInput) variantModalLabelInput.value = v.label || '';
          if (variantModalLabelEnInput) variantModalLabelEnInput.value = v.labelEn || v.label_en || '';
          currentVariantModalCoverUrl = v.img || '';
          if (currentVariantModalCoverUrl) {
            if (variantModalImgPreview) {
              variantModalImgPreview.src = currentVariantModalCoverUrl;
              variantModalImgPreview.style.display = 'block';
            }
            if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'none';
          } else {
            if (variantModalImgPreview) {
              variantModalImgPreview.src = '';
              variantModalImgPreview.style.display = 'none';
            }
            if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'flex';
          }
          variantBulletsState = extractVariantBulletsState(v);
          const fx = v.fixed_config || v.fixed;
          if (fx && fx.enabled !== false) {
            if (variantModalFixedToggle) variantModalFixedToggle.checked = true;
            if (variantFixedConfigContainer) variantFixedConfigContainer.style.display = 'block';
            if (variantFixedStartDay) variantFixedStartDay.value = fx.start || 2;
            if (variantFixedNights) variantFixedNights.value = fx.nights || (Array.isArray(fx.days) ? fx.days.length : 2);
            if (variantFixedProgTitle) variantFixedProgTitle.value = fx.title || '';
            if (variantFixedProgTitleEn) variantFixedProgTitleEn.value = fx.titleEn || fx.title_en || '';
            variantFixedDaysState = Array.isArray(fx.days) ? fx.days.map(d => typeof d === 'object' ? {
              t: d.t || d.title || '',
              tEn: d.tEn || d.t_en || d.titleEn || d.title_en || '',
              t_en: d.tEn || d.t_en || d.titleEn || d.title_en || '',
              s: d.s || d.desc || '',
              sEn: d.sEn || d.s_en || d.descEn || d.desc_en || '',
              s_en: d.sEn || d.s_en || d.descEn || d.desc_en || ''
            } : { t: String(d), tEn: '', t_en: '', s: '', sEn: '', s_en: '' }) : [];
          } else {
            if (variantModalFixedToggle) variantModalFixedToggle.checked = false;
            if (variantFixedConfigContainer) variantFixedConfigContainer.style.display = 'none';
            if (variantFixedStartDay) variantFixedStartDay.value = 2;
            if (variantFixedNights) variantFixedNights.value = 2;
            if (variantFixedProgTitle) variantFixedProgTitle.value = '';
            if (variantFixedProgTitleEn) variantFixedProgTitleEn.value = '';
            variantFixedDaysState = [];
          }
          renderVariantFixedDaysInputs();
          if (btnSaveVariantText) btnSaveVariantText.textContent = 'حفظ التعديلات';
        }
      } else {
        if (variantModalTitle) variantModalTitle.textContent = 'إضافة نوع رحلة جديد';
        if (variantModalEditId) variantModalEditId.value = '';
        if (variantModalTitleInput) variantModalTitleInput.value = '';
        if (variantModalTitleEnInput) variantModalTitleEnInput.value = '';
        if (variantModalTagInput) variantModalTagInput.value = '';
        if (variantModalTagEnInput) variantModalTagEnInput.value = '';
        if (variantModalLabelInput) variantModalLabelInput.value = '';
        if (variantModalLabelEnInput) variantModalLabelEnInput.value = '';
        currentVariantModalCoverUrl = '';
        if (variantModalImgPreview) {
          variantModalImgPreview.src = '';
          variantModalImgPreview.style.display = 'none';
        }
        if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'flex';
        variantBulletsState = [];
        if (variantModalFixedToggle) variantModalFixedToggle.checked = false;
        if (variantFixedConfigContainer) variantFixedConfigContainer.style.display = 'none';
        if (variantFixedStartDay) variantFixedStartDay.value = 2;
        if (variantFixedNights) variantFixedNights.value = 2;
        if (variantFixedProgTitle) variantFixedProgTitle.value = '';
        if (variantFixedProgTitleEn) variantFixedProgTitleEn.value = '';
        variantFixedDaysState = [];
        renderVariantFixedDaysInputs();
        if (btnSaveVariantText) btnSaveVariantText.textContent = 'إضافة نوع الرحلة';
      }
    }

    renderVariantBulletsList();
    variantModal.classList.add('is-active', 'active');
    variantModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeVariantModal() {
    if (!variantModal) return;
    variantModal.classList.remove('is-active', 'active');
    variantModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseVariantModal) btnCloseVariantModal.addEventListener('click', closeVariantModal);
  if (btnCancelVariantModal) btnCancelVariantModal.addEventListener('click', closeVariantModal);
  if (variantModalBackdrop) variantModalBackdrop.addEventListener('click', closeVariantModal);

  // File Upload for Variant Modal
  if (btnUploadVariantImg && variantModalFileInput) {
    btnUploadVariantImg.addEventListener('click', () => variantModalFileInput.click());
    variantModalFileInput.addEventListener('change', () => {
      const file = variantModalFileInput.files[0];
      if (file && variantModalImgPreview) {
        const reader = new FileReader();
        reader.onload = (e) => {
          variantModalImgPreview.src = e.target.result;
          variantModalImgPreview.style.display = 'block';
          if (variantModalImgPlaceholder) variantModalImgPlaceholder.style.display = 'none';
          currentVariantModalCoverUrl = e.target.result;
        };
        reader.readAsDataURL(file);

        if (typeof fetch === 'function') {
          const fd = new FormData();
          fd.append('file', file);
          fetch('api/upload.php', { method: 'POST', body: fd })
            .then(r => r.ok ? r.json() : null)
            .then(res => {
              if (res && res.success && res.data && res.data.url) {
                currentVariantModalCoverUrl = res.data.url;
              }
            })
            .catch(() => {});
        }
      }
    });
  }

  if (variantModalForm) {
    variantModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ctx = (variantModalContext ? variantModalContext.value : 'card2');
      const title = (variantModalTitleInput ? variantModalTitleInput.value : '').trim();
      const titleEn = (variantModalTitleEnInput ? variantModalTitleEnInput.value : '').trim();
      const tag = (variantModalTagInput ? variantModalTagInput.value : '').trim();
      const tagEn = (variantModalTagEnInput ? variantModalTagEnInput.value : '').trim();
      const label = (variantModalLabelInput ? variantModalLabelInput.value : '').trim();
      const labelEn = (variantModalLabelEnInput ? variantModalLabelEnInput.value : '').trim();
      if (!title) {
        showToast('يرجى كتابة عنوان نوع الرحلة');
        return;
      }

      const bullets = variantBulletsState.map(b => typeof b === 'object' ? (b.text || '') : String(b || ''));
      const bulletsEn = variantBulletsState.map(b => typeof b === 'object' ? (b.textEn || b.text_en || '') : '');
      const bulletsData = variantBulletsState.map(b => {
        const t = typeof b === 'object' ? (b.text || '') : String(b || '');
        const tEn = typeof b === 'object' ? (b.textEn || b.text_en || '') : '';
        return { text: t, textEn: tEn, text_en: tEn };
      });

      let fixedConfig = null;
      if (variantModalFixedToggle && variantModalFixedToggle.checked) {
        syncFixedDaysFromDOM();
        const count = parseInt(variantFixedNights ? variantFixedNights.value : '2', 10) || 2;
        const startDay = parseInt(variantFixedStartDay ? variantFixedStartDay.value : '2', 10) || 2;
        const progTitle = (variantFixedProgTitle ? variantFixedProgTitle.value : '').trim() || 'سفاري';
        const progTitleEn = (variantFixedProgTitleEn ? variantFixedProgTitleEn.value : '').trim();
        const daysArr = [];
        for (let i = 0; i < count; i++) {
          const cur = variantFixedDaysState[i] || {};
          daysArr.push({
            t: cur.t || `${progTitle} - اليوم ${i + 1}`,
            tEn: cur.tEn || cur.t_en || '',
            t_en: cur.tEn || cur.t_en || '',
            s: cur.s || (i === count - 1 ? 'جولة سفاري الصباح والعودة واستكمال باقي الرحلة' : 'الانطلاق للمحمية وجولة سفاري ومبيت بالمنتجع'),
            sEn: cur.sEn || cur.s_en || '',
            s_en: cur.sEn || cur.s_en || ''
          });
        }
        fixedConfig = {
          enabled: true,
          title: progTitle,
          titleEn: progTitleEn,
          title_en: progTitleEn,
          start: startDay,
          nights: count,
          days: daysArr
        };
      }

      if (ctx === 'newDestModal') {
        const editIdx = parseInt(variantModalEditIndex ? variantModalEditIndex.value : '-1', 10);
        if (editIdx >= 0 && modalVariantsState[editIdx]) {
          const v = modalVariantsState[editIdx];
          v.title = title;
          v.titleAr = title;
          v.titleEn = titleEn;
          v.title_en = titleEn;
          v.tag = tag || undefined;
          v.tagAr = tag || undefined;
          v.tagEn = tagEn || undefined;
          v.tag_en = tagEn || undefined;
          v.label = label || undefined;
          v.labelAr = label || undefined;
          v.labelEn = labelEn || undefined;
          v.label_en = labelEn || undefined;
          if (currentVariantModalCoverUrl) v.img = currentVariantModalCoverUrl;
          v.bullets = bullets;
          v.bulletsAr = bullets;
          v.bulletsEn = bulletsEn;
          v.bullets_en = bulletsEn;
          v.bulletsData = bulletsData;
          v.desc = bullets.join('\n');
          v.descEn = bulletsEn.join('\n');
          v.desc_en = bulletsEn.join('\n');
          v.fixed_config = fixedConfig;
          v.fixed = fixedConfig;
          showToast(`تم تعديل نوع الرحلة "${title}" بنجاح`);
        } else {
          modalVariantsState.push({
            id: `v_${Date.now()}`,
            title: title,
            titleAr: title,
            titleEn: titleEn,
            title_en: titleEn,
            tag: tag || undefined,
            tagAr: tag || undefined,
            tagEn: tagEn || undefined,
            tag_en: tagEn || undefined,
            label: label || undefined,
            labelAr: label || undefined,
            labelEn: labelEn || undefined,
            label_en: labelEn || undefined,
            img: currentVariantModalCoverUrl || '',
            bullets: bullets,
            bulletsAr: bullets,
            bulletsEn: bulletsEn,
            bullets_en: bulletsEn,
            bulletsData: bulletsData,
            desc: bullets.join('\n'),
            descEn: bulletsEn.join('\n'),
            desc_en: bulletsEn.join('\n'),
            fixed_config: fixedConfig,
            fixed: fixedConfig
          });
          showToast(`تمت إضافة نوع الرحلة "${title}" بنجاح`);
        }
        renderModalVariantsList();
        closeVariantModal();
        return;
      }

      // Context === 'card2'
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest) return;

      if (!dest.variants) dest.variants = [];

      if (currentEditingVariantId) {
        const v = dest.variants.find(x => x.id === currentEditingVariantId);
        if (v) {
          v.title = title;
          v.titleAr = title;
          v.titleEn = titleEn;
          v.title_en = titleEn;
          v.tag = tag || undefined;
          v.tagAr = tag || undefined;
          v.tagEn = tagEn || undefined;
          v.tag_en = tagEn || undefined;
          v.label = label || undefined;
          v.labelAr = label || undefined;
          v.labelEn = labelEn || undefined;
          v.label_en = labelEn || undefined;
          if (currentVariantModalCoverUrl) v.img = currentVariantModalCoverUrl;
          v.bullets = bullets;
          v.bulletsAr = bullets;
          v.bulletsEn = bulletsEn;
          v.bullets_en = bulletsEn;
          v.bulletsData = bulletsData;
          v.desc = bullets.join('\n');
          v.descEn = bulletsEn.join('\n');
          v.desc_en = bulletsEn.join('\n');
          v.fixed_config = fixedConfig;
          v.fixed = fixedConfig;
          showToast(`تم تعديل نوع الرحلة "${title}" بنجاح`);
        }
      } else {
        const newVar = {
          id: `v_${Date.now()}`,
          title: title,
          titleAr: title,
          titleEn: titleEn,
          title_en: titleEn,
          tag: tag || undefined,
          tagAr: tag || undefined,
          tagEn: tagEn || undefined,
          tag_en: tagEn || undefined,
          label: label || undefined,
          labelAr: label || undefined,
          labelEn: labelEn || undefined,
          label_en: labelEn || undefined,
          img: currentVariantModalCoverUrl || dest.coverImg || 'assets/index/ocean-img.avif',
          bullets: bullets,
          bulletsAr: bullets,
          bulletsEn: bulletsEn,
          bullets_en: bulletsEn,
          bulletsData: bulletsData,
          desc: bullets.join('\n'),
          descEn: bulletsEn.join('\n'),
          desc_en: bulletsEn.join('\n'),
          fixed_config: fixedConfig,
          fixed: fixedConfig
        };
        dest.variants.push(newVar);
        showToast(`تمت إضافة نوع الرحلة "${title}" بنجاح`);
      }

      saveCustomDestinationsToStorage(false, currentActiveDestKey);
      renderCustomDestination(currentActiveDestKey);
      closeVariantModal();
    });
  }

  // =========================================================================
  // PASSPORTS MANAGEMENT LIST (NO ICONS + DIRECT DELETE BUTTON)
  // =========================================================================
  function renderCustomPassportsList(destKey) {
    const dest = CUSTOM_DESTINATIONS[destKey];
    if (!dest || !customPassportsList) return;

    if (!dest.passports) {
      dest.passports = [
        { name: 'جواز سفر إسرائيلي' },
        { name: 'جواز سفر أردني + لاسيه باسيه' }
      ];
    }

    if (dest.passports.length === 0) {
      customPassportsList.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 0.9rem;">لا توجد جوازات سفر مضافة حالياً. انقر على "+ إضافة نوع جواز" لإضافة جواز.</div>';
      return;
    }

    customPassportsList.innerHTML = dest.passports.map((p, idx) => {
      const pName = typeof p === 'string' ? p : (p && p.name ? p.name : '');
      const pNameEn = typeof p === 'object' ? (p.nameEn || p.name_en || '') : '';
      return `
      <div class="passport-admin-item">
        <div class="passport-item-info">
          <span class="passport-item-name">${escapeHtml(pName)}</span>
          ${pNameEn ? `<span class="passport-item-name-en" style="font-size:0.82rem; color: var(--gold); display: block; margin-top: 2px;" dir="ltr">${escapeHtml(pNameEn)}</span>` : ''}
        </div>
        <div class="passport-item-actions">
          <button type="button" class="btn-delete-passport" data-remove-p-idx="${idx}" title="حذف هذا الجواز من هذه الوجهة">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            <span>حذف</span>
          </button>
        </div>
      </div>
    `;
    }).join('');

    // Attach Delete Listener
    customPassportsList.querySelectorAll('.btn-delete-passport').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-remove-p-idx'), 10);
        const removed = dest.passports.splice(idx, 1)[0];
        saveCustomDestinationsToStorage();
        renderCustomPassportsList(destKey);
        const remName = typeof removed === 'string' ? removed : (removed && removed.name ? removed.name : '');
        showToast(`تم حذف (${remName}) من هذه الوجهة`);
      });
    });

  }

  // Toggle Listener for "جواز سفر آخر"
  if (customAllowOtherPassportToggle) {
    customAllowOtherPassportToggle.addEventListener('change', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        dest.allowOtherPassport = customAllowOtherPassportToggle.checked;
        saveCustomDestinationsToStorage();
        showToast(dest.allowOtherPassport ? 'تم تفعيل خيار "جواز سفر آخر" للعميل' : 'تم تعطيل خيار "جواز سفر آخر"');
      }
    });
  }

  // =========================================================================
  // CARD 1 BUDGET TIERS (NO MEDALS/ICONS + CLEAN EDIT & DELETE POPUP)
  // =========================================================================
  function renderCard1Tiers(destKey) {
    const dest = CUSTOM_DESTINATIONS[destKey];
    if (!dest || !card1TiersGrid) return;

    if (!dest.tiers) dest.tiers = [];

    if (dest.tiers.length === 0) {
      card1TiersGrid.innerHTML = `
        <div style="grid-column: 1/-1; padding: 24px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 12px;">
          <div style="font-size: 0.95rem; font-weight: 700; color: #ffffff; margin-bottom: 4px;">لم يتم إضافة باقات ميزانية بعد</div>
          <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 12px;">انقر على زر "+ إضافة باقة جديدة" لتحديد باقات الأسعار التقديرية للفرد.</p>
          <button type="button" class="btn-quick-add" id="btnCard1AddFirstTier" style="margin: 0 auto; display: inline-flex;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة باقة</span>
          </button>
        </div>
      `;
      const btnFirst = document.getElementById('btnCard1AddFirstTier');
      if (btnFirst) btnFirst.addEventListener('click', () => openTierModal('card1', -1));
      return;
    }

    card1TiersGrid.innerHTML = dest.tiers.map((tr, tIdx) => {
      const minVal = parseInt(tr.min, 10) || 0;
      const maxVal = parseInt(tr.max, 10) || minVal;

      return `
        <div class="modal-tier-card">
          <div class="card1-tier-header">
            <div>
              <h4 class="card1-tier-name-title">${escapeHtml(tr.name || `باقة ${tIdx + 1}`)}</h4>
              ${(tr.nameEn || tr.name_en) ? `<span style="font-size:0.83rem;color:var(--gold);display:block;margin-top:2px;" dir="ltr">${escapeHtml(tr.nameEn || tr.name_en)}</span>` : ''}
            </div>
            <div class="card1-tier-actions-group">
              <button type="button" class="btn-tier-edit-btn" data-card1-edit-idx="${tIdx}" title="تعديل هذه الباقة">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                <span>تعديل</span>
              </button>
              <button type="button" class="btn-tier-delete-btn" data-card1-del-idx="${tIdx}" title="حذف الباقة">✕</button>
            </div>
          </div>
          <div class="card1-tier-price-box">
            <span class="card1-tier-price-range">₪${minVal.toLocaleString()} – ₪${maxVal.toLocaleString()}</span>
            <span class="card1-tier-price-sub">نطاق السعر التقديري للفرد</span>
          </div>
        </div>
      `;
    }).join('');

    // Attach Edit button listener -> Opens Tier Modal
    card1TiersGrid.querySelectorAll('[data-card1-edit-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-card1-edit-idx'), 10);
        openTierModal('card1', idx);
      });
    });

    // Attach Delete button listener
    card1TiersGrid.querySelectorAll('[data-card1-del-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-card1-del-idx'), 10);
        const removed = dest.tiers.splice(idx, 1)[0];
        saveCustomDestinationsToStorage();
        renderCard1Tiers(destKey);
        if (removed && removed.name) showToast(`تم حذف باقة "${removed.name}"`);
      });
    });

  }

  if (btnAddCard1TierBtn) {
    btnAddCard1TierBtn.addEventListener('click', () => openTierModal('card1', -1));
  }

  // Render Single Destination
  function renderCustomDestination(destKey) {
    const dest = CUSTOM_DESTINATIONS[destKey];
    if (!dest) return;

    currentActiveDestKey = destKey;

    // Update Basic Info
    if (customDestNameInput) customDestNameInput.value = dest.name;
    if (customDestRegionInput) customDestRegionInput.value = dest.region;
    if (customDestCoverImgPreview) customDestCoverImgPreview.src = dest.coverImg;
    if (customDestActiveBadge) customDestActiveBadge.textContent = `${dest.name} – نشطة`;

    // Toggle Delete Destination Button (visible for custom added destinations)
    if (btnDeleteCurrentDest) {
      const isCore = ['bali', 'mauritius', 'zanzibar'].includes(destKey);
      btnDeleteCurrentDest.style.display = isCore ? 'none' : 'inline-flex';
    }

    // Update Durations
    if (customDurationsPillsWrap) {
      customDurationsPillsWrap.innerHTML = dest.durations.map((d, idx) => `
        <div class="duration-chip-editable ${idx === 2 ? 'active' : ''}">
          <span class="duration-chip-text"><strong>${d.days} أيام</strong> · ${d.nights} ليال</span>
          <button type="button" class="btn-remove-chip" data-dur-idx="${idx}" aria-label="حذف المدة">✕</button>
        </div>
      `).join('');

      customDurationsPillsWrap.querySelectorAll('.btn-remove-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = parseInt(btn.getAttribute('data-dur-idx'), 10);
          dest.durations.splice(idx, 1);
          renderCustomDestination(destKey);
          saveCustomDestinationsToStorage();
          showToast('تم حذف المدة (معاينة)');
        });
      });
    }

    // Update Proposed Dates & Flex
    if (customDestDateFrom) customDestDateFrom.value = dest.dateFrom || '';
    if (customDestDateTo) customDestDateTo.value = dest.dateTo || '';
    if (customAllowFlexDatesToggle) customAllowFlexDatesToggle.checked = (dest.allowFlex !== false);

    // Update Card 1 Budget Tiers dynamically
    renderCard1Tiers(destKey);

    // Update Passports List
    renderCustomPassportsList(destKey);

    // Update Other Passport Toggle
    if (customAllowOtherPassportToggle) {
      customAllowOtherPassportToggle.checked = (dest.allowOtherPassport !== false);
    }

    // Update Variants (matching frontend 2-cards side-by-side)
    if (btnClearAllVariantsBtn) {
      btnClearAllVariantsBtn.style.display = (dest.variants && dest.variants.length > 0) ? 'inline-flex' : 'none';
    }
    if (customVariantsGrid) {
      if (dest.variants && dest.variants.length > 0) {
        customVariantsGrid.innerHTML = dest.variants.map((v, idx) => {
          const bulletsArr = Array.isArray(v.bullets) ? v.bullets : (
            typeof v.bullets === 'string' ? v.bullets.split('\n').filter(Boolean) : (
              v.desc ? String(v.desc).split('\n').filter(Boolean) : [
                'طيران دولي + فندق + نقل VIP من وإلى المطار',
                'اختر فعاليات وجولات الوجهة بنفسك يوماً بيوم',
                'كل الإقامة في أفخم فنادق ومنتجعات الوجهة'
              ]
            )
          );
          v.bullets = bulletsArr;
          const bulletsEnList = Array.isArray(v.bulletsEn) ? v.bulletsEn : (
            Array.isArray(v.bullets_en) ? v.bullets_en : (
              typeof v.bulletsEn === 'string' ? v.bulletsEn.split('\n').filter(Boolean) : (
                typeof v.bullets_en === 'string' ? v.bullets_en.split('\n').filter(Boolean) : []
              )
            )
          );
          const vImg = v.img || dest.coverImg || 'assets/index/slide-1.avif';
          const vTag = v.tag ? `${v.tag}${v.tagEn ? ` / ${v.tagEn}` : ''}` : (v.tagEn || '');
          const vLabel = v.label ? `${v.label}${v.labelEn ? ` / ${v.labelEn}` : ''}` : (v.labelEn || '');

          return `
          <div class="variant-admin-card ${idx === 1 ? 'featured' : ''}">
            <div class="variant-card-img-wrap">
              <img src="${vImg}" alt="${v.title || ''}" class="variant-card-img">
              ${vTag ? `<span class="variant-card-tag">${escapeHtml(vTag)}</span>` : ''}
            </div>
            <div class="variant-card-body">
              <div class="variant-card-title-row">
                <div>
                  <h3 class="variant-card-title">${escapeHtml(v.title || '')}</h3>
                  ${(v.titleEn || v.title_en) ? `<span style="font-size:0.83rem;color:var(--gold);display:block;margin-top:2px;" dir="ltr">${escapeHtml(v.titleEn || v.title_en)}</span>` : ''}
                </div>
                ${vLabel ? `<span class="variant-card-label-badge">${escapeHtml(vLabel)}</span>` : ''}
              </div>
              ${(v.fixed_config?.enabled || v.fixed?.enabled) ? `
                <div style="margin-top: 4px; margin-bottom: 8px; display: inline-flex; align-items: center; gap: 6px; background: rgba(223, 180, 110, 0.12); border: 1px solid rgba(223, 180, 110, 0.3); color: var(--gold-primary); font-size: 0.78rem; font-weight: 700; padding: 3px 10px; border-radius: 6px;">
                  <span>برنامج مشمول: ${escapeHtml((v.fixed_config || v.fixed).title || 'سفاري')}${((v.fixed_config || v.fixed).titleEn) ? ` (${escapeHtml((v.fixed_config || v.fixed).titleEn)})` : ''} (${(v.fixed_config || v.fixed).nights || 2} أيام)</span>
                </div>
              ` : ''}
              <ul class="variant-bullets-list">
                ${bulletsArr.map((b, bIdx) => {
                  const bEn = bulletsEnList[bIdx] || (typeof b === 'object' ? (b.textEn || b.text_en || '') : '');
                  const bAr = typeof b === 'object' ? (b.text || '') : String(b);
                  return `
                  <li class="variant-bullet-item">
                    <span class="variant-bullet-check">✓</span>
                    <span>${escapeHtml(bAr)}${bEn ? ` <span style="color:var(--text-muted);font-size:0.82em;" dir="ltr">(${escapeHtml(bEn)})</span>` : ''}</span>
                  </li>
                  `;
                }).join('')}
              </ul>
              <div class="variant-card-footer">
                <button type="button" class="btn-admin-item-edit" data-variant-id="${v.id}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                  <span>تعديل النوع</span>
                </button>
                <button type="button" class="btn-admin-item-delete" data-variant-id="${v.id}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  <span>حذف</span>
                </button>
              </div>
            </div>
          </div>
        `;
        }).join('');

        customVariantsGrid.querySelectorAll('.btn-admin-item-edit').forEach(btn => {
          btn.addEventListener('click', () => {
            const varId = btn.getAttribute('data-variant-id');
            openVariantModal(destKey, varId);
          });
        });

        customVariantsGrid.querySelectorAll('.btn-admin-item-delete').forEach(btn => {
          btn.addEventListener('click', () => {
            const varId = btn.getAttribute('data-variant-id');
            const idx = dest.variants.findIndex(x => x.id === varId);
            if (idx !== -1) {
              const removed = dest.variants.splice(idx, 1)[0];
              saveCustomDestinationsToStorage();
              renderCustomDestination(destKey);
              showToast(`تم حذف نوع الرحلة "${removed.title}" بنجاح`);
            }
          });
        });
      } else {
        customVariantsGrid.innerHTML = `
          <div style="grid-column: 1/-1; padding: 32px 20px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 14px;">
            <div style="font-size: 1.02rem; font-weight: 700; color: #ffffff; margin-bottom: 6px;">لا توجد أنواع رحلات مضافة لهذه الوجهة حالياً</div>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">يمكنك إضافة نوع رحلة جديد وتحديد عنوانه وشاراته وقائمة مميزاته بحرية تامة.</p>
            <button type="button" class="btn-quick-add" id="btnEmptyAddVariant" style="margin: 0 auto; display: inline-flex;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              <span>إضافة نوع رحلة</span>
            </button>
          </div>
        `;
        const emptyBtn = document.getElementById('btnEmptyAddVariant');
        if (emptyBtn) emptyBtn.addEventListener('click', () => openVariantModal(destKey, null));
      }
    }

    // Update Hotels
    renderCustomHotels(dest, currentHotelFilter);

    // Update Activities
    if (customActsGrid) {
      if (!dest.acts) dest.acts = [];
      if (customActsCountEl) customActsCountEl.textContent = dest.acts.length;

      if (dest.acts.length === 0) {
        customActsGrid.innerHTML = `
          <div style="grid-column: 1/-1; padding: 32px 20px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 14px;">
            <div style="font-size: 1.02rem; font-weight: 700; color: #ffffff; margin-bottom: 6px;">لا توجد فعاليات أو جولات مضافة حالياً</div>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">انقر على زر "+ إضافة فعالية جديدة" لإضافة جولات وأنشطة يومية للوجهة.</p>
            <button type="button" class="btn-quick-add" id="btnEmptyAddAct" style="margin: 0 auto; display: inline-flex;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              <span>إضافة فعالية جديدة</span>
            </button>
          </div>
        `;
        const btnEmptyAct = document.getElementById('btnEmptyAddAct');
        if (btnEmptyAct) btnEmptyAct.addEventListener('click', () => openCustomItemModal('إضافة فعالية أو جولة يومية جديدة', '', '', '', '', '', null));
      } else {
        customActsGrid.innerHTML = dest.acts.map(act => `
        <div class="act-admin-card">
          <div class="act-admin-img-wrap">
            <img src="${act.img}" alt="${act.name}" class="act-admin-img">
            ${(act.images && act.images.length > 1) ? `<span class="act-admin-dur-badge">${act.images.length} صور 📷</span>` : ''}
          </div>
          <div class="act-admin-body">
            <h3 class="act-admin-title">${act.name}</h3>
            <p class="act-admin-desc">${act.desc}</p>
            <div class="act-admin-footer">
              <button type="button" class="btn-admin-item-edit" data-act-id="${act.id}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                <span>تعديل</span>
              </button>
              <button type="button" class="btn-admin-item-delete" data-act-id="${act.id}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                <span>حذف</span>
              </button>
            </div>
          </div>
        </div>
      `).join('');

        customActsGrid.querySelectorAll('.btn-admin-item-edit').forEach(btn => {
          btn.addEventListener('click', () => {
            const actId = btn.getAttribute('data-act-id');
            const actObj = dest.acts.find(a => a.id === actId);
            if (actObj) {
              openCustomItemModal(`تعديل فعالية: ${actObj.name}`, actObj.name, actObj.category || actObj.type || '', actObj.dur || '', actObj.desc, actObj.img, actObj.id, 'destination', -1, actObj.images, actObj.nameEn || actObj.name_en || '', actObj.categoryEn || actObj.category_en || '', actObj.features || actObj.feats || null, actObj.descEn || actObj.desc_en || '');
            }
          });
        });

        customActsGrid.querySelectorAll('.btn-admin-item-delete').forEach(btn => {
          btn.addEventListener('click', () => {
            const actId = btn.getAttribute('data-act-id');
            const idx = dest.acts.findIndex(a => a.id === actId);
            if (idx !== -1) {
              dest.acts.splice(idx, 1);
              saveCustomDestinationsToStorage();
              renderCustomDestination(destKey);
              showToast('تم حذف الفعالية بنجاح');
            }
          });
        });
      }
    }

    // Update Program Notes
    if (dest.program) {
      if (programFirstTitle) programFirstTitle.textContent = dest.program.first.t;
      if (programFirstDesc) programFirstDesc.textContent = dest.program.first.s;
      if (programLastTitle) programLastTitle.textContent = dest.program.last.t;
      if (programLastDesc) programLastDesc.textContent = dest.program.last.s;
    }
  }

  function renderCustomHotels(dest, filterType) {
    if (!customHotelsGrid) return;

    function isTypeMatching(hType, filter) {
      if (!filter || filter === 'all') return true;
      const t = String(hType || '').toLowerCase().trim();
      if (filter === 'resort') {
        return t === 'resort' || t.includes('منتجع');
      }
      if (filter === 'hotel') {
        return t === 'hotel' || t.includes('فندق');
      }
      if (filter === 'villa') {
        return t === 'villa' || t.includes('فيلا') || t.includes('شاليه');
      }
      return t === filter;
    }

    // Filter hotels
    let filtered = dest.hotels || [];
    if (filterType && filterType !== 'all') {
      filtered = filtered.filter(h => isTypeMatching(h.type, filterType));
    }

    // Update counts
    const resortCount = (dest.hotels || []).filter(h => isTypeMatching(h.type, 'resort')).length;
    const hotelCount = (dest.hotels || []).filter(h => isTypeMatching(h.type, 'hotel')).length;
    const villaCount = (dest.hotels || []).filter(h => isTypeMatching(h.type, 'villa')).length;

    if (customHotelsCountEl) customHotelsCountEl.textContent = (dest.hotels || []).length;
    if (countHotelAll) countHotelAll.textContent = (dest.hotels || []).length;
    if (countHotelResort) countHotelResort.textContent = resortCount;
    if (countHotelRegular) countHotelRegular.textContent = hotelCount;
    if (countHotelVilla) countHotelVilla.textContent = villaCount;

    if (filtered.length === 0) {
      customHotelsGrid.innerHTML = `
        <div style="grid-column: 1/-1; padding: 32px 20px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 14px;">
          <div style="font-size: 1.02rem; font-weight: 700; color: #ffffff; margin-bottom: 6px;">لا توجد أماكن إقامة أو فنادق مضافة حالياً</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 16px;">انقر على زر "+ إضافة فندق أو منتجع" لإضافة الفنادق والمنتجعات المعتمدة لهذه الوجهة.</p>
          <button type="button" class="btn-quick-add" id="btnEmptyAddHotel" style="margin: 0 auto; display: inline-flex;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة فندق أو منتجع</span>
          </button>
        </div>
      `;
      const emptyBtn = document.getElementById('btnEmptyAddHotel');
      if (emptyBtn) emptyBtn.addEventListener('click', () => openHotelModal(null));
      return;
    }

    function resolveHotelTierName(h) {
      if (!h) return '';
      let tierKey = h.tier || '';
      if (!tierKey && dest && Array.isArray(dest.tiers)) {
        const match = dest.tiers.find(t => t.hotel === h.name || t.hotel_id === h.id || (t.hotels && t.hotels.includes(h.id)));
        if (match) tierKey = match.tier || match.id || '';
      }
      if (!tierKey && dest && dest.packages && typeof dest.packages === 'object') {
        for (const [tKey, pObj] of Object.entries(dest.packages)) {
          if (pObj && Array.isArray(pObj.hotels) && pObj.hotels.includes(h.id)) {
            tierKey = tKey;
            break;
          }
        }
      }
      if (!tierKey) return '';
      if (tierKey === 'eco') return 'اقتصادي';
      if (tierKey === 'mid') return 'متوسط';
      if (tierKey === 'lux') return 'فاخر';

      if (dest && dest.tiers && Array.isArray(dest.tiers)) {
        const found = dest.tiers.find(t => 
          String(t.id || '').trim() === String(tierKey).trim() || 
          String(t.tier || '').trim() === String(tierKey).trim() ||
          String(t.name || '').trim() === String(tierKey).trim()
        );
        if (found && found.name) return found.name;

        const matchByHotel = dest.tiers.find(t => t.hotel_id === h.id || t.hotel === h.name);
        if (matchByHotel && matchByHotel.name) return matchByHotel.name;

        const m = String(tierKey).match(/^tier_(\d+)$/);
        if (m) {
          const idx = parseInt(m[1], 10);
          if (idx < dest.tiers.length && dest.tiers[idx] && dest.tiers[idx].name) {
            return dest.tiers[idx].name;
          }
        }
      }
      return tierKey;
    }

    customHotelsGrid.innerHTML = filtered.map(h => {
      const tierName = resolveHotelTierName(h);
      const typeLabel = getHotelTypeLabel(h.type);
      return `
      <div class="hotel-admin-card">
        <div class="hotel-admin-img-wrap">
          <img src="${h.img || dest.coverImg || 'assets/index/slide-1.avif'}" alt="${h.name}" class="hotel-admin-img">
          <span class="hotel-admin-badge-type">${typeLabel}</span>
          ${(h.images && h.images.length > 1) ? `<span class="hotel-admin-badge-type" style="left:10px;right:auto;background:rgba(8,16,26,0.85);border:1px solid rgba(223,180,110,0.3);color:var(--gold-primary);font-size:0.75rem;">${h.images.length} صور 📷</span>` : ''}
          <span class="hotel-stars-stars">${'★'.repeat(h.stars || 5)}</span>
        </div>
        <div class="hotel-admin-body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 class="hotel-admin-name">${h.name}</h3>
            ${tierName ? `<span class="hotel-admin-tier-badge">مستوى ${tierName}</span>` : ''}
          </div>
          <span class="hotel-admin-area">📍 ${h.area}</span>
          
          <div class="hotel-features-chips">
            ${(h.feats || []).map(f => `<span class="hotel-feature-chip">${escapeHtml(typeof f === 'object' ? (f.text || f.name || '') : f)}</span>`).join('')}
          </div>

          <div class="hotel-rooms-chips">
            ${(h.rooms || []).map(r => `<span class="hotel-room-chip">${escapeHtml(typeof r === 'object' ? (r.text || r.name || '') : r)}</span>`).join('')}
          </div>

          <div class="hotel-admin-footer">
            <button type="button" class="btn-admin-item-edit" data-hotel-id="${h.id}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              <span>تعديل</span>
            </button>
            <button type="button" class="btn-admin-item-delete" data-hotel-id="${h.id}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>حذف</span>
            </button>
          </div>
        </div>
      </div>
    `;
    }).join('');

    customHotelsGrid.querySelectorAll('.btn-admin-item-edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const hId = btn.getAttribute('data-hotel-id');
        openHotelModal(hId);
      });
    });

    customHotelsGrid.querySelectorAll('.btn-admin-item-delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const hId = btn.getAttribute('data-hotel-id');
        const idx = dest.hotels.findIndex(x => x.id === hId);
        if (idx !== -1) {
          const removed = dest.hotels.splice(idx, 1)[0];
          saveCustomDestinationsToStorage();
          renderCustomHotels(dest, currentHotelFilter);
          showToast(`تم حذف الفندق "${removed ? removed.name : ''}"`);
        }
      });
    });

  }

  // =========================================================================
  // DYNAMIC DESTINATION CHIPS ROW CONTROLLER
  // =========================================================================
  // =========================================================================
  // CUSTOM DESTINATIONS GRID CONTROLLER (صمّم رحلتك الخاصة)
  // =========================================================================
  function renderCustomDestinationsGrid() {
    const grid = document.getElementById('customDestGrid');
    const emptyEl = document.getElementById('customDestEmptyState');
    const countNumberEl = document.getElementById('customDestCountNumber');
    const badge = document.getElementById('tabCustomDestCountBadge');

    if (!grid || !CUSTOM_DESTINATIONS) return;

    const keys = Object.keys(CUSTOM_DESTINATIONS);
    const count = keys.length;

    if (badge) {
      if (count === 1) badge.textContent = 'وجهة واحدة';
      else if (count === 2) badge.textContent = 'وجهتان';
      else if (count >= 3 && count <= 10) badge.textContent = `${count} وجهات`;
      else badge.textContent = `${count} وجهة`;
    }

    if (countNumberEl) countNumberEl.textContent = count;

    if (count === 0) {
      grid.style.display = 'none';
      if (emptyEl) emptyEl.style.display = 'block';
      return;
    }

    if (emptyEl) emptyEl.style.display = 'none';
    grid.style.display = 'grid';

    grid.innerHTML = keys.map(key => {
      const dest = CUSTOM_DESTINATIONS[key];
      const hotelCount = Array.isArray(dest.hotels) ? dest.hotels.length : 0;
      const actCount = Array.isArray(dest.acts) ? dest.acts.length : 0;
      const durCount = Array.isArray(dest.durations) ? dest.durations.length : 0;
      const varCount = Array.isArray(dest.variants) ? dest.variants.length : 1;
      
      const minPrice = (Array.isArray(dest.tiers) && dest.tiers.length > 0 && dest.tiers[0].min) 
        ? dest.tiers[0].min 
        : null;
      const priceText = minPrice ? `تبدأ من ₪${Number(minPrice).toLocaleString()}` : (durCount > 0 ? `${durCount} مدد إقامة` : 'تخصيص حر');

      const coverHtml = dest.coverImg ? `
        <img src="${dest.coverImg}" alt="${escapeHtml(dest.name)}" class="offer-cover-img">
      ` : `
        <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 35%, #162438 0%, #0d1624 100%);color:var(--gold-primary);gap:6px;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span style="font-size:0.75rem;color:var(--text-muted);font-weight:600;">بانتظار رفع صورة الغلاف</span>
        </div>
      `;

      return `
        <div class="offer-item-card" data-dest-key="${key}">
          <div class="offer-item-cover">
            ${coverHtml}
            <span class="offer-item-badge">${escapeHtml(dest.region || 'وجهة سياحية')}</span>
          </div>

          <div class="offer-item-content">
            <h3 class="offer-item-dest">${escapeHtml(dest.name)}</h3>
            
            <div class="offer-item-hotel">
              <span>${hotelCount} فنادق معتمدة</span>
              <span class="stars">${actCount} فعاليات وجولات</span>
            </div>

            <div class="dest-card-meta-row" dir="rtl">
              <span class="dest-meta-item">
                <strong class="dest-meta-num">${durCount}</strong>
                <span>مدد إقامة</span>
              </span>
              <span class="dest-meta-dot" aria-hidden="true">·</span>
              <span class="dest-meta-item ${varCount > 1 ? 'dest-meta-highlight' : ''}">
                ${varCount > 1 ? `<strong class="dest-meta-num">${varCount}</strong> <span>أنواع رحلة</span>` : '<span>نمط موحد</span>'}
              </span>
            </div>

            <div class="offer-item-footer">
              <span class="offer-item-price" style="font-size: 0.92rem;">${priceText}</span>
              
              <div class="offer-actions-wrap">
                <button type="button" class="btn-action btn-action-edit" data-dest-edit="${key}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  <span>تعديل</span>
                </button>
                <button type="button" class="btn-action btn-action-delete" data-dest-del="${key}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>حذف</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-dest-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-dest-edit');
        openAddDestModal(key);
      });
    });

    grid.querySelectorAll('[data-dest-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-dest-del');
        deleteCustomDestination(key);
      });
    });

  }

  function renderDestChipsRow() {
    renderCustomDestinationsGrid();
  }

  async function deleteCustomDestination(key) {
    const dest = CUSTOM_DESTINATIONS[key];
    if (!dest) return;
    const count = Object.keys(CUSTOM_DESTINATIONS).length;
    if (count <= 1) {
      alert('لا يمكن حذف الوجهة الأخيرة، يجب الإبقاء على وجهة واحدة على الأقل في النظام.');
      return;
    }
    if (confirm(`هل أنت متأكد من حذف وجهة "${dest.name}" نهائياً من صمّم رحلتك الخاصة؟`)) {
      try {
        const response = await fetch(`api/destinations.php?slug=${encodeURIComponent(key)}`, { method: 'DELETE' });
        if (!response.ok) throw new Error(`Destination deletion failed: ${response.status}`);
        delete CUSTOM_DESTINATIONS[key];
        renderCustomDestinationsGrid();
        showToast(`تم حذف وجهة "${dest.name}" بنجاح`);
      } catch (error) {
        console.error('تعذر حذف الوجهة من قاعدة البيانات:', error);
        showToast('تعذر حذف الوجهة من قاعدة البيانات.', 'error');
      }
    }
  }

  // Live Sync Basic Info Input
  if (customDestNameInput) {
    customDestNameInput.addEventListener('input', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        dest.name = customDestNameInput.value.trim() || 'وجهة سياحية';
        renderDestChipsRow();
      }
    });
  }

  if (customDestRegionInput) {
    customDestRegionInput.addEventListener('input', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        dest.region = customDestRegionInput.value.trim() || '';
        renderDestChipsRow();
      }
    });
  }

  // Delete Destination Button (Card 1)
  if (btnDeleteCurrentDest) {
    btnDeleteCurrentDest.addEventListener('click', async () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest) return;
      const confirmed = confirm(`هل أنت متأكد من حذف واجهة وجهة "${dest.name}" بالكامل من لوحة التحكم؟`);
      if (!confirmed) return;

      try {
        const response = await fetch(`api/destinations.php?slug=${encodeURIComponent(currentActiveDestKey)}`, { method: 'DELETE' });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.error || 'فشل حذف الوجهة');
        }
      } catch (error) {
        console.error('تعذر حذف الوجهة من قاعدة البيانات:', error);
        alert('تعذر حذف الوجهة من قاعدة البيانات. حاول مرة أخرى.');
        return;
      }

      delete CUSTOM_DESTINATIONS[currentActiveDestKey];
      currentActiveDestKey = 'bali';
      renderDestChipsRow();
      renderCustomDestination('bali');
      showToast(`تم حذف وجهة ${dest.name} بنجاح.`);
    });
  }

  // Add Duration Chip (Card 1) - Opens Duration Modal
  const btnAddDurationChip = document.getElementById('btnAddDurationChip');
  if (btnAddDurationChip) {
    btnAddDurationChip.addEventListener('click', openDurationModal);
  }

  // Live Sync Proposed Travel Dates
  if (customDestDateFrom) {
    customDestDateFrom.addEventListener('change', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        dest.dateFrom = customDestDateFrom.value;
        saveCustomDestinationsToStorage();
        showToast('تم تحديث موعد الذهاب الافتراضي');
      }
    });
  }

  if (customDestDateTo) {
    customDestDateTo.addEventListener('change', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        dest.dateTo = customDestDateTo.value;
        saveCustomDestinationsToStorage();
        showToast('تم تحديث موعد العودة الافتراضي');
      }
    });
  }

  if (customAllowFlexDatesToggle) {
    customAllowFlexDatesToggle.addEventListener('change', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) {
        dest.allowFlex = customAllowFlexDatesToggle.checked;
        saveCustomDestinationsToStorage();
        showToast(dest.allowFlex ? 'تم تفعيل خيار "أنا مرن في موعد السفر"' : 'تم تعطيل خيار "أنا مرن في موعد السفر"');
      }
    });
  }

  // Add Custom Passport Option (Card 1) - Opens Passport Modal
  if (btnAddCustomPassportOption) {
    btnAddCustomPassportOption.addEventListener('click', () => openPassportModal('card1'));
  }

  // Card 2: Variants Buttons (Add New Variant & Clear All Variants)
  if (btnAddVariantBtn) {
    btnAddVariantBtn.addEventListener('click', () => openVariantModal('card2', null));
  }

  if (btnClearAllVariantsBtn) {
    btnClearAllVariantsBtn.addEventListener('click', () => {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest || !dest.variants || dest.variants.length === 0) return;
      if (confirm('هل أنت متأكد من حذف جميع أنواع الرحلات لهذه الوجهة؟ ستتحول إلى نمط إقامة موحد.')) {
        dest.variants = [];
        saveCustomDestinationsToStorage();
        renderCustomDestination(currentActiveDestKey);
        showToast('تم حذف جميع أنواع الرحلات وتحويل الوجهة إلى نمط موحد');
      }
    });
  }

  // =========================================================================
  // PRESET DESTINATION TEMPLATES (FOR 1-CLICK INSTANT GENERATION)
  // =========================================================================
  const DEST_PRESETS = {
    maldives: {
      name: 'المالديف',
      region: 'المحيط الهندي',
      cover: 'assets/views/Mauritius.jpeg',
      durations: [
        { days: 6, nights: 5 },
        { days: 7, nights: 6 },
        { days: 8, nights: 7 },
        { days: 10, nights: 9 }
      ],
      allowOther: true,
      variants: [
        {
          id: 'v1',
          title: 'المالديف - فيلا شاطئية',
          tag: 'مرونة أكبر',
          img: 'assets/views/Mauritius.jpeg',
          bullets: [
            'طيران مريح + نقل بالقارب السريع',
            'إقامة في أفخم الفيلات الشاطئية الخاصة',
            'اختر أنشطتك والرياضات المائية بحرية'
          ]
        },
        {
          id: 'v2',
          title: 'المالديف - فيلا فوق الماء (Overwater)',
          tag: 'تجربة ملكية',
          label: 'الأكثر طلباً',
          img: 'assets/views/Mauritius.jpeg',
          bullets: [
            'فيلا عائمة فوق المحيط مع مسبح خاص',
            'وجبات فاخرة مشمولة بالكامل All-Inclusive',
            'جلسة مساج وسبا استوائي مجانية'
          ]
        }
      ],
      hotels: [
        { id: 'mld1', type: 'resort', name: 'Sun Siyam Olhuveli', stars: 5, area: 'جنوب مالي أتول', feats: ['مسابح لا متناهية', 'شعب مرجانية خاصة', '3 جزر متصلة'], rooms: ['فيلا شاطئية مع مسبح', 'فيلا فوق الماء'], img: 'assets/views/Mauritius.jpeg' },
        { id: 'mld2', type: 'resort', name: 'Anantara Dhigu Maldives', stars: 5, area: 'مالي أتول', feats: ['فخامة فائقة', 'سبا عالمي', 'مطاعم بحرية'], rooms: ['جناح شاطئي فاخر', 'فيلا مائية'], img: 'assets/index/ocean-img.avif' },
        { id: 'mld3', type: 'resort', name: 'Adaaran Select Hudhuranfushi', stars: 4, area: 'شمال مالي', feats: ['شامل كلياً ممتاز', 'رياضات ركوب أمواج'], rooms: ['فيلا شروق الشمس'], img: 'assets/index/slide-1.avif' },
        { id: 'mld4', type: 'resort', name: 'Hard Rock Hotel Maldives', stars: 5, area: 'إمبودهو لاجون', feats: ['قرب المطار بالقارب', 'مارينا وتسوق'], rooms: ['غرفة ستوديو فضية', 'فيلا بلاتينية'], img: 'assets/index/slide-2.avif' },
        { id: 'mld5', type: 'hotel', name: 'Kuramathi Maldives', stars: 4, area: 'راسدو أتول', feats: ['لسان رملي بطول كيلومتر', 'حدائق نباتية'], rooms: ['فيلا ديلوكس شاطئية'], img: 'assets/views/Georgia.jpeg' }
      ],
      acts: [
        { id: 'mld_a1', name: 'السباحة مع أسماك القرش وأسماك المانتا', dur: '', desc: 'تجربة استثنائية لمرافقة أسماك القرش الأليفة والمانتا ري في المياه الكريستالية.', img: 'assets/index/ocean-img.avif' },
        { id: 'mld_a2', name: 'الغطس الحر واستكشاف الشعاب المرجانية', dur: '', desc: 'جولة غطس بصحبة مرشد بحري متخصص لرؤية السلاحف والشعاب المرجانية النادرة.', img: 'assets/views/Mauritius.jpeg' },
        { id: 'mld_a3', name: 'رحلة الصيد عند الغروب مع عشاء شواء', dur: '', desc: 'إبحار على القوارب التقليدية وقت الغروب مع شواء صيدك على الشاطئ.', img: 'assets/index/slide-2.avif' },
        { id: 'mld_a4', name: 'عشاء رومانسي خاص على شاطئ المحيط', dur: '', desc: 'طاولة خاصة على الرمال البيضاء تحت ضوء الشموع وأمواج البحر الهادئة.', img: 'assets/index/slide-1.avif' },
        { id: 'mld_a5', name: 'جولة الغواصة البحرية في أعماق المحيط', dur: '', desc: 'غوص في غواصة مكيفة حتى عمق 30 متراً لمشاهدة الحياة البحرية دون تبلل.', img: 'assets/index/slide-3.avif' },
        { id: 'mld_a6', name: 'جولة الطيران الشراعي والتزلج الهوائي', dur: '', desc: 'تحليق بالمظلة فوق جزر المالديف لرؤية الألوان الفيروزية من الفضاء.', img: 'assets/views/Mauritius.jpeg' }
      ],
      tiers: [
        { tier: 'eco', name: 'اقتصادي', hotel: 'Adaaran Select Hudhuranfushi', count: 3, range: '8,500 - 11,000 ₪' },
        { tier: 'mid', name: 'متوسط', hotel: 'Sun Siyam Olhuveli', count: 4, range: '12,000 - 16,000 ₪' },
        { tier: 'lux', name: 'فاخر', hotel: 'Anantara Dhigu Maldives', count: 6, range: '18,000 - 25,000 ₪' }
      ],
      program: {
        first: { t: 'الوصول إلى مطار فيلانا الدولي', s: 'الاستقبال في المطار والنقل المباشر بالزورق السريع أو الطائرة المائية إلى المنتجع.' },
        last: { t: 'توديع جزر المالديف', s: 'النقل من المنتجع إلى المطار الدولي لرحلة العودة للوطن.' }
      }
    },

    thailand: {
      name: 'تايلاند',
      region: 'جنوب شرق آسيا',
      cover: 'assets/index/ocean-img.avif',
      durations: [
        { days: 7, nights: 6 },
        { days: 8, nights: 7 },
        { days: 10, nights: 9 },
        { days: 12, nights: 11 }
      ],
      allowOther: true,
      variants: [
        {
          id: 'v1',
          title: 'بانكوك + بوكيت',
          tag: 'مرونة وتسوق',
          img: 'assets/index/ocean-img.avif',
          bullets: [
            'طيران دولي ومحلي + نقل VIP',
            'إقامة بين حيوية العاصمة وشواطئ بوكيت الساحرة',
            'اختر الفعاليات والجولات يوماً بيوم'
          ]
        },
        {
          id: 'v2',
          title: 'بوكيت + جزر بي بي وكوه ساموي',
          tag: 'جزر استوائية',
          label: 'مميزة',
          img: 'assets/index/slide-1.avif',
          bullets: [
            'إبحار بالقوارب السريعة بين أشهر جزر تايلاند',
            'إقامة في منتجعات شاطئية فخمة 5 نجوم',
            'جولات الغطس ومحميات الطبيعة مشمولة'
          ]
        }
      ],
      hotels: [
        { id: 'th1', type: 'resort', name: 'Banyan Tree Phuket', stars: 5, area: 'لاغونا بوكيت', feats: ['فيلات بمسابح خاصة', 'بحيرة هادئة', 'غولف'], rooms: ['فيلا استوائية مع مسبح'], img: 'assets/index/ocean-img.avif' },
        { id: 'th2', type: 'resort', name: 'Mandarava Resort and Spa', stars: 5, area: 'شاطئ كارون', feats: ['وسط الطبيعة الخضراء', '5 مسابح'], rooms: ['غرفة بانوراما'], img: 'assets/index/slide-2.avif' },
        { id: 'th3', type: 'resort', name: 'Amari Phuket', stars: 4, area: 'شاطئ باتونغ', feats: ['مطل على خليج باتونغ', 'شاطئ هادئ خاص'], rooms: ['غرفة سوبيريور'], img: 'assets/index/slide-1.avif' },
        { id: 'th4', type: 'hotel', name: 'The Landmark Bangkok', stars: 5, area: 'سوكومفيت - بانكوك', feats: ['قرب محطة القطار', 'مطاعم عالمية'], rooms: ['غرفة بريميوم'], img: 'assets/views/Georgia.jpeg' },
        { id: 'th5', type: 'hotel', name: 'Diamond Cliff Resort', stars: 4, area: 'باتونغ', feats: ['إطلالة جبلية وبحرية', 'مسابح متعددة'], rooms: ['غرفة ديلوكس'], img: 'assets/views/Zanzibar.jpeg' }
      ],
      acts: [
        { id: 'th_a1', name: 'جولة جزيرة بي بي وخليج مايا باي الشهير', dur: '', desc: 'إبحار بالقارب السريع لزيارة خليج فيلم The Beach والسباحة في اللاجون.', img: 'assets/index/ocean-img.avif' },
        { id: 'th_a2', name: 'جزيرة جيمس بوند وقوارب الكاياك البحرية', dur: '', desc: 'زيارة صخرة جيمس بوند الشهيرة في خليج فانغ نغا والتجديف في الكهوف.', img: 'assets/index/slide-1.avif' },
        { id: 'th_a3', name: 'محمية الفيلة الأخلاقية في بوكيت', dur: '', desc: 'إطعام ورعاية الفيلة في بيئتها الطبيعية دون ركوب أو إيذاء.', img: 'assets/views/Zanzibar.jpeg' },
        { id: 'th_a4', name: 'تمثال بوذا الكبير ونقطة إطلالة كارون', dur: '', desc: 'إطلالة بانورامية ساحرة على جزيرة بوكيت بالكامل مع المعالم التراثية.', img: 'assets/index/slide-2.avif' },
        { id: 'th_a5', name: 'عرض بوكيت فانتاسي الثقافي مع العشاء', dur: '', desc: 'أضخم عرض استعراضي فلكلوري يجسد أساطير وتاريخ تايلاند.', img: 'assets/index/slide-3.avif' },
        { id: 'th_a6', name: 'جولة الأسواق العائمة وسوق القطار في بانكوك', dur: '', desc: 'تجربة التسوق من القوارب التقليدية ومشاهدة القطار يعبر وسط السوق.', img: 'assets/views/Georgia.jpeg' }
      ],
      tiers: [
        { tier: 'eco', name: 'اقتصادي', hotel: 'Amari Phuket', count: 3, range: '6,200 - 8,500 ₪' },
        { tier: 'mid', name: 'متوسط', hotel: 'Mandarava Resort and Spa', count: 4, range: '8,800 - 11,500 ₪' },
        { tier: 'lux', name: 'فاخر', hotel: 'Banyan Tree Phuket', count: 6, range: '13,500 - 18,000 ₪' }
      ],
      program: {
        first: { t: 'الوصول إلى تايلاند', s: 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة ومكيفة.' },
        last: { t: 'العودة للوطن', s: 'التوصيل من الفندق إلى المطار مع المساعدة في إنهاء إجراءات السفر.' }
      }
    },

    georgia: {
      name: 'جورجيا',
      region: 'القوقاز',
      cover: 'assets/views/Georgia.jpeg',
      durations: [
        { days: 6, nights: 5 },
        { days: 7, nights: 6 },
        { days: 8, nights: 7 },
        { days: 10, nights: 9 }
      ],
      allowOther: true,
      variants: [
        {
          id: 'v1',
          title: 'تبليسي وباتومي',
          tag: 'مرونة أكبر',
          img: 'assets/views/Georgia.jpeg',
          bullets: [
            'طيران مباشر + قطار سريع أو نقل خاص',
            'إقامة بين عراقة العاصمة وأجواء ساحل البحر الأسود',
            'اختر جولات الطبيعة والجبال يوماً بيوم'
          ]
        },
        {
          id: 'v2',
          title: 'جورجيا + جبال القوقاز وكازبيجي',
          tag: 'طبيعة ومغامرة',
          label: 'مميزة',
          img: 'assets/views/Georgia.jpeg',
          bullets: [
            'ليالٍ جبلية خيالية في كازبيجي وجبال القوقاز',
            'فنادق راقية مع إطلالات ساحرة على القمم الثلجية',
            'جولات الشلالات والوديان والرافتينغ مشمولة'
          ]
        }
      ],
      hotels: [
        { id: 'geo1', type: 'hotel', name: 'Radisson Blu Hotel Batumi', stars: 5, area: 'باتومي', feats: ['إطلالة بحر أسود', 'قرب البوليفارد', 'سبا'], rooms: ['غرفة ستاندر مع إطلالة بحر'], img: 'assets/views/Georgia.jpeg' },
        { id: 'geo2', type: 'hotel', name: 'Euphoria Hotel Batumi', stars: 5, area: 'باتومي', feats: ['شاطئ خاص', 'قرب المول', 'مسابح'], rooms: ['غرفة سوبريور فاخرة'], img: 'assets/views/Georgia.jpeg' },
        { id: 'geo3', type: 'hotel', name: 'The Biltmore Hotel Tbilisi', stars: 5, area: 'تبليسي', feats: ['برج زجاجي شاهق', 'وسط العاصمة'], rooms: ['غرفة ديلوكس'], img: 'assets/views/Georgia.jpeg' },
        { id: 'geo4', type: 'hotel', name: 'Rooms Hotel Kazbegi', stars: 5, area: 'كازبيجي', feats: ['إطلالة جبلية مهيبة', 'تصميم خشبي ريفي'], rooms: ['غرفة مع شرفة جبلية'], img: 'assets/index/slide-1.avif' },
        { id: 'geo5', type: 'hotel', name: 'Hilton Batumi', stars: 5, area: 'باتومي', feats: ['مطل على حديقة 6 مايو والبحر', 'مسبح داخلي'], rooms: ['غرفة كينغ'], img: 'assets/views/Georgia.jpeg' }
      ],
      acts: [
        { id: 'geo_a1', name: 'جولة تلفريك باتومي والحديقة النباتية', dur: '', desc: 'ركوب أطول تلفريك بالمنطقة وزيارة حديقة باتومي النباتية المعلقة فوق البحر.', img: 'assets/views/Georgia.jpeg' },
        { id: 'geo_a2', name: 'رحلة شلال ماخونتسيتي وجسر الملكة تمار', dur: '', desc: 'استكشاف الريف الجورجي وزيارة الشلال العظيم والجسر الحجري الأثري.', img: 'assets/index/slide-2.avif' },
        { id: 'geo_a3', name: 'جولة تبليسي القديمة وركوب التلفريك إلى ناريكالا', dur: '', desc: 'زيارة حمامات الكبريت التاريخية، شلال المدينة، وقلعة ناريكالا.', img: 'assets/views/Georgia.jpeg' },
        { id: 'geo_a4', name: 'رحلة جبال كازبيجي وكنيسة جيرجيتي', dur: '', desc: 'صعود جبال القوقاز بالدفع الرباعي ورؤية كنيسة جيرجيتي فوق السحاب.', img: 'assets/index/slide-1.avif' },
        { id: 'geo_a5', name: 'جولة وادي مارتفيلي وركوب القوارب المطاطية', dur: '', desc: 'مغامرة تجديف مائية ساحرة بين خوانق صخرية وشلالات فيروزية.', img: 'assets/index/slide-3.avif' }
      ],
      tiers: [
        { tier: 'eco', name: 'اقتصادي', hotel: 'Euphoria Hotel Batumi', count: 3, range: '4,500 - 6,000 ₪' },
        { tier: 'mid', name: 'متوسط', hotel: 'Hilton Batumi', count: 4, range: '6,500 - 8,500 ₪' },
        { tier: 'lux', name: 'فاخر', hotel: 'Rooms Hotel Kazbegi', count: 5, range: '9,000 - 12,500 ₪' }
      ],
      program: {
        first: { t: 'الوصول إلى جورجيا', s: 'الاستقبال في المطار من قبل مندوب الشركة والتوصيل إلى الفندق.' },
        last: { t: 'العودة للوطن', s: 'التوصيل إلى المطار للعودة بسلامة الله إلى أرض الوطن.' }
      }
    },

    turkey: {
      name: 'تركيا',
      region: 'إسطنبول وطرابزون',
      cover: 'assets/index/slide-1.avif',
      durations: [
        { days: 7, nights: 6 },
        { days: 8, nights: 7 },
        { days: 10, nights: 9 }
      ],
      allowOther: true,
      variants: [
        {
          id: 'v1',
          title: 'إسطنبول فقط',
          tag: 'تسوق وتاريخ',
          img: 'assets/index/slide-1.avif',
          bullets: [
            'طيران مباشر + نقل خاص من وإلى المطار',
            'إقامة في فنادق تقسيم أو السلطان أحمد الفاخرة',
            'اختر جولات البوسفور والقصور التاريخية بنفسك'
          ]
        },
        {
          id: 'v2',
          title: 'إسطنبول + الشمال التركي (طرابزون وأوزنجول)',
          tag: 'طبيعة ساحرة',
          label: 'مميزة',
          img: 'assets/index/slide-2.avif',
          bullets: [
            'طيران داخلي مشمول بين إسطنبول وطرابزون',
            'إقامة بين سحر إسطنبول وجبال وبحيرة أوزنجول الخضراء',
            'جولات مرتفعات آيدر وريزا والشلالات'
          ]
        }
      ],
      hotels: [
        { id: 'tr1', type: 'hotel', name: 'Swissotel The Bosphorus', stars: 5, area: 'بشكتاش - إسطنبول', feats: ['إطلالة بانورامية على البوسفور', 'حدائق تاريخية', 'مسابح'], rooms: ['غرفة ديلوكس مع إطلالة بوسفور'], img: 'assets/index/slide-1.avif' },
        { id: 'tr2', type: 'hotel', name: 'Radisson Blu Hotel Trabzon', stars: 5, area: 'بوزتبه - طرابزون', feats: ['إطلالة على البحر الأسود والمدينة'], rooms: ['غرفة قياسية'], img: 'assets/index/slide-2.avif' },
        { id: 'tr3', type: 'hotel', name: 'CVK Park Bosphorus Istanbul', stars: 5, area: 'تقسيم - إسطنبول', feats: ['موقع استراتيجي قرب ميدان تقسيم', 'سبا ضخم'], rooms: ['غرفة بريميوم'], img: 'assets/views/Georgia.jpeg' },
        { id: 'tr4', type: 'resort', name: 'Royal Uzungol Hotel & Spa', stars: 4, area: 'أوزنجول', feats: ['طراز معماري خشبي', 'قرب البحيرة'], rooms: ['جناح عائلي خشبي'], img: 'assets/index/ocean-img.avif' },
        { id: 'tr5', type: 'hotel', name: 'The Marmara Taksim', stars: 5, area: 'تقسيم', feats: ['مطل مباشرة على ساحة تقسيم والبوسفور'], rooms: ['غرفة ديلوكس'], img: 'assets/views/Zanzibar.jpeg' }
      ],
      acts: [
        { id: 'tr_a1', name: 'كروز البوسفور الخاص مع العشاء والعرض التركي', dur: '', desc: 'إبحار ليلي بين قارتي آسيا وأوروبا مع عشاء فاخر وفقرات فلكلورية.', img: 'assets/index/slide-1.avif' },
        { id: 'tr_a2', name: 'جولة معالم السلطان أحمد وآيا صوفيا وتوبكابي', dur: '', desc: 'زيارة جامع السلطان أحمد الأزرق، كاتدرائية آيا صوفيا وقصر السلاطين العثماني.', img: 'assets/views/Georgia.jpeg' },
        { id: 'tr_a3', name: 'رحلة بحيرة أوزنجول الساحرة وشلالاتها', dur: '', desc: 'يوم طبيعة خلاب حول البحيرة الجبلية الشهيرة بين الغابات الكثيفة.', img: 'assets/index/slide-2.avif' },
        { id: 'tr_a4', name: 'مرتفعات آيدر وجبال غل الباردة', dur: '', desc: 'استكشاف مزارع الشاي والشلالات والينابيع الكبريتية وتجربة الرافتينغ.', img: 'assets/index/slide-3.avif' },
        { id: 'tr_a5', name: 'جولة جزيرة الأميرات وركوب الحنطور الكهربائي', dur: '', desc: 'رحلة بحرية إلى أكبر جزر الأميرات مع الغداء والتجول بين القصور التاريخية.', img: 'assets/views/Mauritius.jpeg' }
      ],
      tiers: [
        { tier: 'eco', name: 'اقتصادي', hotel: 'CVK Park Bosphorus', count: 3, range: '4,800 - 6,500 ₪' },
        { tier: 'mid', name: 'متوسط', hotel: 'Radisson Blu Hotel Trabzon', count: 4, range: '6,800 - 9,200 ₪' },
        { tier: 'lux', name: 'فاخر', hotel: 'Swissotel The Bosphorus', count: 5, range: '10,500 - 15,000 ₪' }
      ],
      program: {
        first: { t: 'الاستقبال في تركيا', s: 'الاستقبال من المطار الدولي بسيارة خاصة والانتقال إلى الفندق.' },
        last: { t: 'توديع تركيا والعودة', s: 'التوصيل إلى المطار للعودة إلى الوطن.' }
      }
    }
  };

  // =========================================================================
  // ADD NEW FULL DESTINATION MODAL CONTROLLER
  // =========================================================================
  const addDestinationModal = document.getElementById('addDestinationModal');
  const addDestModalBackdrop = document.getElementById('addDestModalBackdrop');
  const btnCloseAddDestModal = document.getElementById('btnCloseAddDestModal');
  const btnCancelAddDestModal = document.getElementById('btnCancelAddDestModal');
  const btnCancelAddDestModal2 = document.getElementById('btnCancelAddDestModal2');
  const addDestinationForm = document.getElementById('addDestinationForm');
  const btnProceedToSuggestedProgram = document.getElementById('btnProceedToSuggestedProgram');
  const btnBackToDestinationData = document.getElementById('btnBackToDestinationData');
  const btnCreateFullDestination = document.getElementById('btnCreateFullDestination');
  const destBaseStepsWrap = document.getElementById('destBaseStepsWrap');
  const destStage1Actions = document.getElementById('destStage1Actions');
  const destStage2Actions = document.getElementById('destStage2Actions');
  const step10SuggestedGroup = document.getElementById('step10SuggestedGroup');
  const destinationBaseSteps = addDestinationForm
    ? Array.from(addDestinationForm.querySelectorAll('.form-step-group'))
    : [];
  const newDestNameInput = document.getElementById('newDestName');
  const newDestNameEnInput = document.getElementById('newDestNameEn');
  const newDestRegionInput = document.getElementById('newDestRegion');
  const newDestRegionEnInput = document.getElementById('newDestRegionEn');
  const newDestCoverImgPreview = document.getElementById('newDestCoverImgPreview');
  const btnUploadNewDestCover = document.getElementById('btnUploadNewDestCover');
  const newDestCoverFileInput = document.getElementById('newDestCoverFileInput');
  const newDestDaysInput = document.getElementById('newDestDays');
  const newDestNightsInput = document.getElementById('newDestNights');
  const btnAddExtraDestDuration = document.getElementById('btnAddExtraDestDuration');
  const newDestDurationsPillsWrap = document.getElementById('newDestDurationsPillsWrap');
  const extraModalDurations = [];
  let currentNewDestCoverUrl = 'assets/index/ocean-img.avif';

  const templatePrefillBox = addDestinationForm
    ? addDestinationForm.querySelector('.template-prefill-box')
    : null;

  function setDestinationEditorStage(stage) {
    const isSuggested = (stage === 'suggested');

    // 1. Hide/Show base steps (1 to 9) as a unified block
    if (destBaseStepsWrap) {
      destBaseStepsWrap.style.display = isSuggested ? 'none' : 'block';
    }
    // Also toggle any fallback elements
    destinationBaseSteps.forEach(step => {
      if (!destBaseStepsWrap) {
        step.style.display = isSuggested ? 'none' : '';
      }
    });

    // 2. Hide/Show template note box
    if (templatePrefillBox) {
      templatePrefillBox.style.display = isSuggested ? 'none' : 'block';
      templatePrefillBox.hidden = isSuggested;
    }

    // 3. Hide/Show Step 10: Suggested Program (Accommodation & Daily Activities)
    if (step10SuggestedGroup) {
      step10SuggestedGroup.style.display = isSuggested ? 'block' : 'none';
      step10SuggestedGroup.hidden = !isSuggested;
    }

    // 4. Hide/Show Action Bars strictly per stage
    if (destStage1Actions) {
      destStage1Actions.style.display = isSuggested ? 'none' : 'flex';
    }
    if (destStage2Actions) {
      destStage2Actions.style.display = isSuggested ? 'flex' : 'none';
    }

    // Smooth scroll to top of modal for seamless stage transition
    const modalScroll = addDestinationModal ? addDestinationModal.querySelector('.admin-modal-scroll') : null;
    if (modalScroll) {
      modalScroll.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Modal Step 3, 4, 5 Elements (Dates, Flex, Tiers, Passports)
  const newDestDateFrom = document.getElementById('newDestDateFrom');
  const newDestDateTo = document.getElementById('newDestDateTo');
  const newDestAllowFlexToggle = document.getElementById('newDestAllowFlexToggle');
  const newDestTiersContainer = document.getElementById('newDestTiersContainer');
  const btnModalAddTier = document.getElementById('btnModalAddTier');
  const newDestPassportsContainer = document.getElementById('newDestPassportsContainer');
  const btnModalAddPassport = document.getElementById('btnModalAddPassport');
  let modalNoPassState = [];

  // Modal Step 9: Program Notes Elements (إجراءات الوصول والمغادرة)
  const modalProgramFirstTitle = document.getElementById('modalProgramFirstTitle');
  const modalProgramFirstTitleEn = document.getElementById('modalProgramFirstTitleEn');
  const modalProgramFirstDesc = document.getElementById('modalProgramFirstDesc');
  const modalProgramFirstDescEn = document.getElementById('modalProgramFirstDescEn');
  const modalProgramLastTitle = document.getElementById('modalProgramLastTitle');
  const modalProgramLastTitleEn = document.getElementById('modalProgramLastTitleEn');
  const modalProgramLastDesc = document.getElementById('modalProgramLastDesc');
  const modalProgramLastDescEn = document.getElementById('modalProgramLastDescEn');
  const btnModalEditArrivalNote = document.getElementById('btnModalEditArrivalNote');
  const btnModalEditDepartureNote = document.getElementById('btnModalEditDepartureNote');

  let modalProgramState = {
    first: { t: 'الوصول', tEn: '', t_en: '', s: 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.', sEn: '', s_en: '' },
    last: { t: 'العودة إلى الوطن', tEn: '', t_en: '', s: 'التوصيل من الفندق إلى المطار للعودة إلى الوطن.', sEn: '', s_en: '' },
    _customFirstTitle: false
  };

  function renderModalProgramNotes() {
    const fTitle = modalProgramState.first.t || 'الوصول';
    const fTitleEn = modalProgramState.first.tEn || modalProgramState.first.t_en || '';
    const fDesc = modalProgramState.first.s || 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.';
    const fDescEn = modalProgramState.first.sEn || modalProgramState.first.s_en || '';

    const lTitle = modalProgramState.last.t || 'العودة إلى الوطن';
    const lTitleEn = modalProgramState.last.tEn || modalProgramState.last.t_en || '';
    const lDesc = modalProgramState.last.s || 'التوصيل من الفندق إلى المطار للعودة إلى الوطن.';
    const lDescEn = modalProgramState.last.sEn || modalProgramState.last.s_en || '';

    if (modalProgramFirstTitle) modalProgramFirstTitle.textContent = fTitle;
    if (modalProgramFirstTitleEn) {
      if (fTitleEn) {
        modalProgramFirstTitleEn.textContent = fTitleEn;
        modalProgramFirstTitleEn.style.display = 'block';
      } else {
        modalProgramFirstTitleEn.textContent = '';
        modalProgramFirstTitleEn.style.display = 'none';
      }
    }
    if (modalProgramFirstDesc) modalProgramFirstDesc.textContent = fDesc;
    if (modalProgramFirstDescEn) {
      if (fDescEn) {
        modalProgramFirstDescEn.textContent = fDescEn;
        modalProgramFirstDescEn.style.display = 'block';
      } else {
        modalProgramFirstDescEn.textContent = '';
        modalProgramFirstDescEn.style.display = 'none';
      }
    }

    if (modalProgramLastTitle) modalProgramLastTitle.textContent = lTitle;
    if (modalProgramLastTitleEn) {
      if (lTitleEn) {
        modalProgramLastTitleEn.textContent = lTitleEn;
        modalProgramLastTitleEn.style.display = 'block';
      } else {
        modalProgramLastTitleEn.textContent = '';
        modalProgramLastTitleEn.style.display = 'none';
      }
    }
    if (modalProgramLastDesc) modalProgramLastDesc.textContent = lDesc;
    if (modalProgramLastDescEn) {
      if (lDescEn) {
        modalProgramLastDescEn.textContent = lDescEn;
        modalProgramLastDescEn.style.display = 'block';
      } else {
        modalProgramLastDescEn.textContent = '';
        modalProgramLastDescEn.style.display = 'none';
      }
    }
  }

  // Modal Step 10: Suggested Program Settings Elements (الإقامة والرحلات للبرنامج المقترح)
  const modalSuggestedTiersHotelsContainer = document.getElementById('modalSuggestedTiersHotelsContainer');
  const modalSuggestedActsContainer = document.getElementById('modalSuggestedActsContainer');
  const modalSuggestedActsCountBadge = document.getElementById('modalSuggestedActsCountBadge');
  const btnModalSelectAllSuggestedActs = document.getElementById('btnModalSelectAllSuggestedActs');
  const btnModalDeselectAllSuggestedActs = document.getElementById('btnModalDeselectAllSuggestedActs');
  const suggestedHotelPickerModal = document.getElementById('suggestedHotelPickerModal');
  const suggestedHotelPickerBackdrop = document.getElementById('suggestedHotelPickerBackdrop');
  const suggestedHotelPickerList = document.getElementById('suggestedHotelPickerList');
  const btnCloseSuggestedHotelPicker = document.getElementById('btnCloseSuggestedHotelPicker');
  const btnCancelSuggestedHotelPicker = document.getElementById('btnCancelSuggestedHotelPicker');
  const btnApplySuggestedHotels = document.getElementById('btnApplySuggestedHotels');

  let modalSuggestedHotelMap = {};
  let modalSuggestedTrips = [];
  let activeSuggestedTier = null;

  function getSuggestedTierHotelIds(tierId, tierIndex) {
    const data = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${tierIndex}`] || {};
    if (Array.isArray(data.hotels)) return [...new Set(data.hotels.filter(Boolean))];
    return [...new Set([data.hotel, data.altHotel].filter(Boolean))];
  }

  function getSuggestedTierHotelDays(tierId, tierIndex, hotelId) {
    const data = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${tierIndex}`] || {};
    if (data.hotelDays && typeof data.hotelDays === 'object' && data.hotelDays[hotelId] != null) {
      const val = parseInt(data.hotelDays[hotelId], 10);
      return val > 0 ? val : 1;
    }
    return 1;
  }

  function setSuggestedTierHotelDays(tierId, tierIndex, hotelId, days) {
    const data = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${tierIndex}`] || {};
    if (!data.hotelDays || typeof data.hotelDays !== 'object') data.hotelDays = {};
    const val = Math.max(1, parseInt(days, 10) || 1);
    data.hotelDays[hotelId] = val;
    modalSuggestedHotelMap[tierId] = data;
    modalSuggestedHotelMap[`tier_${tierIndex}`] = data;
  }

  function getSuggestedTierHotelDaysForDuration(tierId, tierIndex, durDays, durNights, hotelId, hotelCount, hotelIdx) {
    const data = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${tierIndex}`] || {};
    const dKey = String(durDays);
    if (data.hotelDaysByDuration && data.hotelDaysByDuration[dKey] && data.hotelDaysByDuration[dKey][hotelId] != null) {
      const val = parseInt(data.hotelDaysByDuration[dKey][hotelId], 10);
      if (val > 0) return val;
    }
    if (data.hotelDays && typeof data.hotelDays === 'object' && data.hotelDays[hotelId] != null) {
      const val = parseInt(data.hotelDays[hotelId], 10);
      if (val > 0) return val;
    }
    const targetNights = Math.max(1, parseInt(durNights, 10) || (parseInt(durDays, 10) - 1) || 1);
    const k = Math.max(1, hotelCount || 1);
    const base = Math.max(1, Math.floor(targetNights / k));
    const rem = targetNights - (base * k);
    return Math.max(1, base + (hotelIdx === k - 1 ? Math.max(0, rem) : 0));
  }

  function setSuggestedTierHotelDaysForDuration(tierId, tierIndex, durDays, hotelId, days) {
    const data = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${tierIndex}`] || {};
    if (!data.hotelDaysByDuration || typeof data.hotelDaysByDuration !== 'object') {
      data.hotelDaysByDuration = {};
    }
    const dKey = String(durDays);
    if (!data.hotelDaysByDuration[dKey] || typeof data.hotelDaysByDuration[dKey] !== 'object') {
      data.hotelDaysByDuration[dKey] = {};
    }
    const val = Math.max(1, parseInt(days, 10) || 1);
    data.hotelDaysByDuration[dKey][hotelId] = val;
    modalSuggestedHotelMap[tierId] = data;
    modalSuggestedHotelMap[`tier_${tierIndex}`] = data;
  }

  function setSuggestedTierHotelIds(tierId, tierIndex, ids) {
    const uniqueIds = [...new Set(ids.filter(Boolean))];
    const data = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${tierIndex}`] || {};
    const prevDays = (data.hotelDays && typeof data.hotelDays === 'object') ? data.hotelDays : {};
    const nextDays = {};
    uniqueIds.forEach(id => {
      const val = parseInt(prevDays[id], 10);
      nextDays[id] = val > 0 ? val : 1;
    });
    const prevByDur = (data.hotelDaysByDuration && typeof data.hotelDaysByDuration === 'object') ? data.hotelDaysByDuration : {};
    const nextByDur = {};
    Object.entries(prevByDur).forEach(([dKey, map]) => {
      if (map && typeof map === 'object') {
        const cleanMap = {};
        uniqueIds.forEach(id => {
          if (map[id] != null) cleanMap[id] = Math.max(1, parseInt(map[id], 10) || 1);
        });
        nextByDur[dKey] = cleanMap;
      }
    });
    data.hotels = uniqueIds;
    data.hotel = uniqueIds[0] || '';
    data.altHotel = uniqueIds[1] || '';
    data.hotelDays = nextDays;
    data.hotelDaysByDuration = nextByDur;
    modalSuggestedHotelMap[tierId] = data;
    modalSuggestedHotelMap[`tier_${tierIndex}`] = data;
    const first = modalHotelsState.find(h => h.id === data.hotel);
    const second = modalHotelsState.find(h => h.id === data.altHotel);
    if (modalTiersState[tierIndex]) {
      modalTiersState[tierIndex].hotel = first ? first.name : '';
      modalTiersState[tierIndex].hotel_id = data.hotel;
      modalTiersState[tierIndex].altHotel = second ? second.name : '';
      modalTiersState[tierIndex].altHotel_id = data.altHotel;
    }
  }

  function closeSuggestedHotelPicker() {
    if (!suggestedHotelPickerModal) return;
    suggestedHotelPickerModal.classList.remove('is-active', 'active');
    suggestedHotelPickerModal.setAttribute('aria-hidden', 'true');
  }

  function openSuggestedHotelPicker(tier, tierIndex) {
    if (!suggestedHotelPickerModal || !suggestedHotelPickerList) return;
    const tierId = tier.id || tier.tier || `tier_${tierIndex}`;
    const availableHotels = getHotelsForTier(tier, tierIndex);
    activeSuggestedTier = { tierId, tierIndex };
    const selectedIds = getSuggestedTierHotelIds(tierId, tierIndex);
    suggestedHotelPickerList.innerHTML = availableHotels.length > 0
      ? availableHotels.map(h => {
        const typeLabel = h.type === 'resort' ? 'منتجع' : (h.type === 'hotel' ? 'فندق' : (h.type || 'إقامة'));
        return `
          <label class="suggested-hotel-picker-option">
            <input type="checkbox" value="${escapeHtml(h.id)}" ${selectedIds.includes(h.id) ? 'checked' : ''}>
            <span>${escapeHtml(h.name)} · ${typeLabel} · ${'★'.repeat(h.stars || 5)}${h.area ? ` · ${escapeHtml(h.area)}` : ''}</span>
          </label>
        `;
      }).join('')
      : '<div class="empty-state">لا توجد أماكن مرتبطة بهذه الباقة. أضف مكانًا واربطه بالباقة في الخطوة ٧ أولًا.</div>';
    suggestedHotelPickerModal.classList.add('is-active', 'active');
    suggestedHotelPickerModal.setAttribute('aria-hidden', 'false');
  }

  // Helper: Filter hotels to ONLY those matching a specific budget tier (Step 7 -> Step 10)
  function getHotelsForTier(tr, trIdx) {
    if (!Array.isArray(modalHotelsState) || modalHotelsState.length === 0) return [];

    const tKey = (tr.tier || tr.id || '').toString().toLowerCase().trim();
    const tId = (tr.id || '').toString().toLowerCase().trim();
    const tTier = (tr.tier || '').toString().toLowerCase().trim();
    const tName = (tr.name || '').toString().toLowerCase().trim();

    const isEcoTier = (tKey === 'eco' || tId === 'eco' || tTier === 'eco' || tName.includes('اقتصاد') || tName.includes('eco') || (trIdx === 0 && !tKey && !tName));
    const isMidTier = (tKey === 'mid' || tId === 'mid' || tTier === 'mid' || tName.includes('متوسط') || tName.includes('mid') || (trIdx === 1 && !tKey && !tName));
    const isLuxTier = (tKey === 'lux' || tId === 'lux' || tTier === 'lux' || tName.includes('فاخر') || tName.includes('lux') || tName.includes('vip') || (trIdx === 2 && !tKey && !tName));

    const directMatched = modalHotelsState.filter(h => {
      if (!h) return false;
      const hTier = (h.tier || '').toString().toLowerCase().trim();
      if (!hTier) return false;

      // Canonical tier key matching (eco, mid, lux)
      const isEcoHotel = (hTier === 'eco' || hTier.includes('اقتصاد') || hTier.includes('eco'));
      const isMidHotel = (hTier === 'mid' || hTier.includes('متوسط') || hTier.includes('mid'));
      const isLuxHotel = (hTier === 'lux' || hTier.includes('فاخر') || hTier.includes('lux') || hTier.includes('vip'));

      // Strict mutually-exclusive filtering per tier
      if (isEcoTier) {
        if (isMidHotel || isLuxHotel) return false;
        return isEcoHotel || (hTier === tKey || (tId && hTier === tId));
      }
      if (isMidTier) {
        if (isEcoHotel || isLuxHotel) return false;
        return isMidHotel || (hTier === tKey || (tId && hTier === tId));
      }
      if (isLuxTier) {
        if (isEcoHotel || isMidHotel) return false;
        return isLuxHotel || (hTier === tKey || (tId && hTier === tId));
      }

      // If custom tier name/id
      return (hTier === tKey || (tId && hTier === tId));
    });

    if (directMatched.length > 0) {
      return directMatched;
    }

    // If no direct matches, check if any hotels are general / unassigned (i.e. !h.tier)
    const unassigned = modalHotelsState.filter(h => h && !h.tier);
    if (unassigned.length > 0) {
      return unassigned;
    }

    // If ALL hotels have no tier assigned at all, fallback to all
    const anyHasTier = modalHotelsState.some(h => h && h.tier);
    if (!anyHasTier) {
      return modalHotelsState;
    }

    // Otherwise, hotels are assigned to other tiers, so return empty array to prevent tier leakage
    return [];
  }

  if (btnApplySuggestedHotels) {
    btnApplySuggestedHotels.addEventListener('click', () => {
      if (!activeSuggestedTier || !suggestedHotelPickerList) return;
      const selectedIds = Array.from(
        suggestedHotelPickerList.querySelectorAll('input[type="checkbox"]:checked')
      ).map(input => input.value);
      setSuggestedTierHotelIds(activeSuggestedTier.tierId, activeSuggestedTier.tierIndex, selectedIds);
      closeSuggestedHotelPicker();
      renderModalSuggestedProgramSettings();
    });
  }
  if (btnCloseSuggestedHotelPicker) btnCloseSuggestedHotelPicker.addEventListener('click', closeSuggestedHotelPicker);
  if (btnCancelSuggestedHotelPicker) btnCancelSuggestedHotelPicker.addEventListener('click', closeSuggestedHotelPicker);
  if (suggestedHotelPickerBackdrop) suggestedHotelPickerBackdrop.addEventListener('click', closeSuggestedHotelPicker);

  function renderModalSuggestedProgramSettings() {
    // 1. Render Tiers Hotels Mapping (Part A)
    if (modalSuggestedTiersHotelsContainer) {
      if (modalTiersState.length === 0) {
        modalSuggestedTiersHotelsContainer.innerHTML = `
          <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 0.84rem; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.2); border-radius: 10px;">
            <div style="color: #fff; font-weight: 600; margin-bottom: 4px;">لم يتم إضافة باقات ميزانية بعد في الخطوة ٤</div>
            <p style="font-size: 0.8rem; margin: 0;">أضف باقات الميزانية أولاً لتتمكن من تخصيص فندق البرنامج المقترح لكل باقة.</p>
          </div>
        `;
      } else if (modalHotelsState.length === 0) {
        modalSuggestedTiersHotelsContainer.innerHTML = `
          <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 0.84rem; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.2); border-radius: 10px;">
            <div style="color: #fff; font-weight: 600; margin-bottom: 4px;">لم يتم إضافة فنادق بعد في الخطوة ٧</div>
            <p style="font-size: 0.8rem; margin: 0;">أضف الفنادق أولاً لتتمكن من ربطها بالباقات المقترحة.</p>
          </div>
        `;
      } else {
        modalSuggestedTiersHotelsContainer.innerHTML = modalTiersState.map((tr, idx) => {
          const tierId = tr.id || tr.tier || `tier_${idx}`;
          const selectedIds = getSuggestedTierHotelIds(tierId, idx);
          const selectedHotels = selectedIds
            .map(id => modalHotelsState.find(h => h.id === id))
            .filter(Boolean);
          const minVal = parseInt(tr.min, 10) || 0;
          const maxVal = parseInt(tr.max, 10) || minVal;

          return `
            <div class="suggested-tier-hotel-row" data-tier-index="${idx}" data-tier-id="${tierId}">
              <div class="suggested-tier-info">
                <span class="suggested-tier-badge">${escapeHtml(tr.name || `باقة ${idx + 1}`)}</span>
                <span class="suggested-tier-price">₪${minVal.toLocaleString()} – ₪${maxVal.toLocaleString()} للفرد</span>
              </div>
              <div class="suggested-select-field">
                <label class="suggested-select-label">الأماكن الظاهرة في البرنامج المقترح لهذه الباقة:</label>
                <div class="suggested-tier-hotels">
                  ${selectedHotels.length > 0 ? selectedHotels.map(h => `
                    <span class="suggested-tier-hotel-chip">
                      <span>${escapeHtml(h.name)}</span>
                      <button type="button" class="btn-remove-suggested-hotel" data-tier-id="${tierId}" data-tier-index="${idx}" data-hotel-id="${h.id}" aria-label="إزالة ${escapeHtml(h.name)}">×</button>
                    </span>
                  `).join('') : '<span class="suggested-select-label">لم يتم اختيار أماكن بعد.</span>'}
                  <button type="button" class="btn-label-action suggested-tier-add-hotel" data-add-suggested-hotel data-tier-id="${tierId}" data-tier-index="${idx}">
                    + إضافة مكان
                  </button>
                </div>
                ${(selectedHotels.length > 0 && Array.isArray(extraModalDurations) && extraModalDurations.length > 0) ? `
                  <div class="suggested-duration-matrix" style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
                    <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">توزيع عدد الأيام/الليالي حسب مدة الرحلة:</div>
                    ${[...extraModalDurations].sort((a, b) => a.days - b.days).map(dur => {
                      const dNum = parseInt(dur.days, 10) || 0;
                      const nNum = parseInt(dur.nights, 10) || Math.max(1, dNum - 1);
                      let sumNights = 0;
                      const inputsHtml = selectedHotels.map((h, hIdx) => {
                        const hVal = getSuggestedTierHotelDaysForDuration(tierId, idx, dNum, nNum, h.id, selectedHotels.length, hIdx);
                        sumNights += hVal;
                        return `
                          <label style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:4px 8px;margin:0;font-size:0.78rem;color:#e2e8f0;">
                            <span>${escapeHtml(h.name)}</span>
                            <input type="number" value="${hVal}" class="suggested-hotel-dur-days-input" data-tier-id="${tierId}" data-tier-index="${idx}" data-dur-days="${dNum}" data-dur-nights="${nNum}" data-hotel-id="${h.id}" style="width:52px;padding:3px 6px;border-radius:6px;border:1px solid rgba(223,180,110,0.45);background:rgba(8,16,26,0.85);color:#fff;font-size:0.8rem;text-align:center;">
                          </label>
                        `;
                      }).join('');
                      const isMatch = (sumNights === nNum);
                      const statusColor = isMatch ? '#34d399' : '#fbbf24';
                      const statusBg = isMatch ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.12)';
                      const statusBorder = isMatch ? 'rgba(16,185,129,0.35)' : 'rgba(245,158,11,0.35)';
                      return `
                        <div class="suggested-duration-row" data-dur-row="${tierId}-${dNum}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;background:rgba(8,16,26,0.45);border:1px solid rgba(255,255,255,0.08);border-radius:10px;padding:8px 12px;">
                          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            <span style="font-size:0.8rem;font-weight:700;color:var(--gold-light, #dfb46e);min-width:98px;">${dNum} أيام · ${nNum} ليالٍ</span>
                            ${inputsHtml}
                          </div>
                          <span class="suggested-dur-total-badge" data-total-for="${tierId}-${dNum}" style="font-size:0.75rem;font-weight:700;padding:3px 10px;border-radius:999px;color:${statusColor};background:${statusBg};border:1px solid ${statusBorder};white-space:nowrap;">
                            الموزّع: ${sumNights} / ${nNum}
                          </span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : ''}
              </div>
            </div>
          `;
        }).join('');

        modalSuggestedTiersHotelsContainer.querySelectorAll('[data-add-suggested-hotel]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.getAttribute('data-tier-index'), 10);
            openSuggestedHotelPicker(modalTiersState[idx], idx);
          });
        });

        modalSuggestedTiersHotelsContainer.querySelectorAll('.btn-remove-suggested-hotel').forEach(btn => {
          btn.addEventListener('click', () => {
            const tierId = btn.getAttribute('data-tier-id');
            const idx = parseInt(btn.getAttribute('data-tier-index'), 10);
            const hotelId = btn.getAttribute('data-hotel-id');
            setSuggestedTierHotelIds(tierId, idx, getSuggestedTierHotelIds(tierId, idx).filter(id => id !== hotelId));
            renderModalSuggestedProgramSettings();
          });
        });

        modalSuggestedTiersHotelsContainer.querySelectorAll('.suggested-hotel-dur-days-input').forEach(inp => {
          const onChange = () => {
            const tierId = inp.getAttribute('data-tier-id');
            const idx = parseInt(inp.getAttribute('data-tier-index'), 10);
            const durDays = parseInt(inp.getAttribute('data-dur-days'), 10) || 0;
            const durNights = parseInt(inp.getAttribute('data-dur-nights'), 10) || Math.max(1, durDays - 1);
            const hotelId = inp.getAttribute('data-hotel-id');
            setSuggestedTierHotelDaysForDuration(tierId, idx, durDays, hotelId, inp.value);

            const row = modalSuggestedTiersHotelsContainer.querySelector(`[data-dur-row="${tierId}-${durDays}"]`);
            const badge = modalSuggestedTiersHotelsContainer.querySelector(`[data-total-for="${tierId}-${durDays}"]`);
            if (row && badge) {
              let sum = 0;
              row.querySelectorAll('.suggested-hotel-dur-days-input').forEach(i => {
                sum += Math.max(1, parseInt(i.value, 10) || 1);
              });
              const isMatch = (sum === durNights);
              badge.textContent = `الموزّع: ${sum} / ${durNights}`;
              badge.style.color = isMatch ? '#34d399' : '#fbbf24';
              badge.style.background = isMatch ? 'rgba(16,185,129,0.12)' : 'rgba(245,158,11,0.12)';
              badge.style.borderColor = isMatch ? 'rgba(16,185,129,0.35)' : 'rgba(245,158,11,0.35)';
            }
          };
          inp.addEventListener('input', onChange);
          inp.addEventListener('change', onChange);
        });
      }
    }

    // 2. Render Activities Checklist & Ordering (Part B)
    if (modalSuggestedActsContainer) {
      if (modalActivitiesState.length === 0) {
        modalSuggestedActsContainer.innerHTML = `
          <div style="grid-column: 1/-1; padding: 20px; text-align: center; color: var(--text-muted); font-size: 0.84rem; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.2); border-radius: 10px;">
            <div style="color: #fff; font-weight: 600; margin-bottom: 4px;">لم يتم إضافة أي فعاليات أو جولات بعد في الخطوة ٨</div>
            <p style="font-size: 0.8rem; margin: 0;">أضف جولات الوجهة أولاً لتتمكن من إدراجها وترتيبها في جدول البرنامج المقترح.</p>
          </div>
        `;
        if (modalSuggestedActsCountBadge) modalSuggestedActsCountBadge.textContent = '٠ رحلات مختارة';
      } else {
        modalSuggestedTrips = modalSuggestedTrips.filter(id => modalActivitiesState.some(a => a.id === id));
        if (modalSuggestedActsCountBadge) {
          modalSuggestedActsCountBadge.textContent = `${modalSuggestedTrips.length} رحلات مختارة`;
        }

        const orderedActs = [];
        modalSuggestedTrips.forEach(id => {
          const actObj = modalActivitiesState.find(a => a.id === id);
          if (actObj && !orderedActs.some(x => x.id === id)) orderedActs.push(actObj);
        });
        modalActivitiesState.forEach(actObj => {
          if (!orderedActs.some(x => x.id === actObj.id)) orderedActs.push(actObj);
        });

        modalSuggestedActsContainer.innerHTML = orderedActs.map(act => {
          const isSelected = modalSuggestedTrips.includes(act.id);
          const orderIndex = isSelected ? modalSuggestedTrips.indexOf(act.id) : -1;
          const isFirst = orderIndex === 0;
          const isLast = orderIndex === modalSuggestedTrips.length - 1;

          return `
            <div class="suggested-act-checkbox-card ${isSelected ? 'is-selected' : ''}" data-act-id="${act.id}">
              <input type="checkbox" class="suggested-act-check-input" data-check-act-id="${act.id}" ${isSelected ? 'checked' : ''} aria-label="تضمين ${escapeHtml(act.name)}">
              <img src="${act.img || currentNewDestCoverUrl || 'assets/index/slide-1.avif'}" alt="${escapeHtml(act.name)}" class="suggested-act-thumb" onerror="this.src='assets/index/slide-1.avif'">
              <div class="suggested-act-details">
                <span class="suggested-act-title" title="${escapeHtml(act.name)}">${escapeHtml(act.name)}</span>
              </div>
              ${isSelected ? `
                <span class="suggested-act-order-badge" title="ترتيب الجولة في البرنامج">#${orderIndex + 1}</span>
                <div class="suggested-act-reorder-btns">
                  <button type="button" class="btn-act-reorder btn-act-move-up" data-move-act-id="${act.id}" title="تحريك لأعلى" ${isFirst ? 'disabled' : ''}>▲</button>
                  <button type="button" class="btn-act-reorder btn-act-move-down" data-move-act-id="${act.id}" title="تحريك لأسفل" ${isLast ? 'disabled' : ''}>▼</button>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');

        modalSuggestedActsContainer.querySelectorAll('.suggested-act-check-input').forEach(chk => {
          chk.addEventListener('change', (e) => {
            e.stopPropagation();
            const actId = chk.getAttribute('data-check-act-id');
            if (chk.checked) {
              if (!modalSuggestedTrips.includes(actId)) modalSuggestedTrips.push(actId);
            } else {
              modalSuggestedTrips = modalSuggestedTrips.filter(id => id !== actId);
            }
            renderModalSuggestedProgramSettings();
          });
        });

        modalSuggestedActsContainer.querySelectorAll('.suggested-act-checkbox-card').forEach(card => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('.btn-act-reorder') || e.target.closest('.suggested-act-check-input')) return;
            const actId = card.getAttribute('data-act-id');
            const chk = card.querySelector('.suggested-act-check-input');
            if (chk) {
              chk.checked = !chk.checked;
              if (chk.checked) {
                if (!modalSuggestedTrips.includes(actId)) modalSuggestedTrips.push(actId);
              } else {
                modalSuggestedTrips = modalSuggestedTrips.filter(id => id !== actId);
              }
              renderModalSuggestedProgramSettings();
            }
          });
        });

        modalSuggestedActsContainer.querySelectorAll('.btn-act-move-up').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const actId = btn.getAttribute('data-move-act-id');
            const idx = modalSuggestedTrips.indexOf(actId);
            if (idx > 0) {
              const temp = modalSuggestedTrips[idx - 1];
              modalSuggestedTrips[idx - 1] = modalSuggestedTrips[idx];
              modalSuggestedTrips[idx] = temp;
              renderModalSuggestedProgramSettings();
            }
          });
        });

        modalSuggestedActsContainer.querySelectorAll('.btn-act-move-down').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const actId = btn.getAttribute('data-move-act-id');
            const idx = modalSuggestedTrips.indexOf(actId);
            if (idx >= 0 && idx < modalSuggestedTrips.length - 1) {
              const temp = modalSuggestedTrips[idx + 1];
              modalSuggestedTrips[idx + 1] = modalSuggestedTrips[idx];
              modalSuggestedTrips[idx] = temp;
              renderModalSuggestedProgramSettings();
            }
          });
        });
      }
    }
  }

  // Quick Action Buttons for Activities
  if (btnModalSelectAllSuggestedActs) {
    btnModalSelectAllSuggestedActs.addEventListener('click', () => {
      modalSuggestedTrips = modalActivitiesState.map(a => a.id);
      renderModalSuggestedProgramSettings();
      showToast('تم تحديد جميع الفعاليات للبرنامج المقترح');
    });
  }

  if (btnModalDeselectAllSuggestedActs) {
    btnModalDeselectAllSuggestedActs.addEventListener('click', () => {
      modalSuggestedTrips = [];
      renderModalSuggestedProgramSettings();
      showToast('تم إلغاء تحديد جميع الفعاليات');
    });
  }

  let modalTiersState = [];

  function renderModalTiersList() {
    if (!newDestTiersContainer) return;
    if (modalTiersState.length === 0) {
      newDestTiersContainer.innerHTML = `
        <div style="grid-column: 1/-1; padding: 22px; text-align: center; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 12px;">
          <div style="font-size: 0.92rem; font-weight: 700; color: #ffffff; margin-bottom: 4px;">لم يتم إضافة باقات ميزانية بعد</div>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px;">انقر على زر "+ إضافة باقة" لإضافة وتحديد مستويات الأسعار التقديرية للفرد.</p>
          <button type="button" class="btn-quick-add" id="btnModalAddFirstTier" style="margin: 0 auto; display: inline-flex;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة باقة</span>
          </button>
        </div>
      `;
      const btnFirstTier = document.getElementById('btnModalAddFirstTier');
      if (btnFirstTier) {
        btnFirstTier.addEventListener('click', () => openTierModal('newDestModal', -1));
      }
      if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
      return;
    }

    newDestTiersContainer.innerHTML = modalTiersState.map((t, idx) => `
      <div class="modal-tier-card">
        <div class="modal-tier-top-row">
          <div class="modal-tier-names-row">
            <input type="text" class="card1-tier-name-input tier-name-simple-input" data-modal-tier-idx="${idx}" value="${escapeHtml(t.name || '')}" placeholder="الباقة (عربي)">
            <input type="text" class="card1-tier-name-en-input tier-name-simple-input" data-modal-tier-idx="${idx}" value="${escapeHtml(t.nameEn || t.name_en || '')}" placeholder="Tier (EN)" dir="ltr">
          </div>
          <button type="button" class="btn-remove-tier" data-modal-remove-idx="${idx}" title="حذف هذه الباقة">✕</button>
        </div>
        <div class="modal-tier-inputs-row">
          <div class="tier-input-group">
            <label>من (₪)</label>
            <input type="number" class="form-input modal-tier-input" data-modal-tier-field="min" data-modal-tier-idx="${idx}" value="${t.min !== undefined ? t.min : ''}" placeholder="0">
          </div>
          <div class="tier-input-group">
            <label>إلى (₪)</label>
            <input type="number" class="form-input modal-tier-input" data-modal-tier-field="max" data-modal-tier-idx="${idx}" value="${t.max !== undefined ? t.max : ''}" placeholder="0">
          </div>
        </div>
      </div>
    `).join('');

    // Attach listeners
    newDestTiersContainer.querySelectorAll('.card1-tier-name-input').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = parseInt(inp.getAttribute('data-modal-tier-idx'), 10);
        if (modalTiersState[idx]) {
          modalTiersState[idx].name = inp.value;
          if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
          if (typeof renderModalHotelsList === 'function') renderModalHotelsList();
        }
      });
    });

    newDestTiersContainer.querySelectorAll('.card1-tier-name-en-input').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = parseInt(inp.getAttribute('data-modal-tier-idx'), 10);
        if (modalTiersState[idx]) {
          modalTiersState[idx].nameEn = inp.value;
          modalTiersState[idx].name_en = inp.value;
        }
      });
    });

    newDestTiersContainer.querySelectorAll('.modal-tier-input').forEach(inp => {
      inp.addEventListener('input', () => {
        const idx = parseInt(inp.getAttribute('data-modal-tier-idx'), 10);
        const field = inp.getAttribute('data-modal-tier-field');
        const val = parseInt(inp.value, 10) || 0;
        if (modalTiersState[idx]) {
          modalTiersState[idx][field] = val;
        }
      });
    });

    newDestTiersContainer.querySelectorAll('.btn-remove-tier').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-remove-idx'), 10);
        const removed = modalTiersState.splice(idx, 1)[0];
        renderModalTiersList();
        if (typeof renderModalHotelsList === 'function') renderModalHotelsList();
        if (removed && removed.name) showToast(`تم حذف باقة (${removed.name})`);
      });
    });

    if (typeof renderModalSuggestedProgramSettings === 'function') renderModalSuggestedProgramSettings();
    if (typeof renderModalHotelsList === 'function') renderModalHotelsList();
  }

  if (btnModalAddTier) {
    btnModalAddTier.addEventListener('click', () => openTierModal('newDestModal', -1));
  }

  let modalPassportsState = [];

  function renderModalPassportsList() {
    if (!newDestPassportsContainer) return;
    if (modalPassportsState.length === 0) {
      newDestPassportsContainer.innerHTML = `
        <div style="padding: 22px; text-align: center; color: var(--text-muted); font-size: 0.88rem; background: rgba(8, 16, 26, 0.4); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 12px;">
          <div style="color: #fff; font-weight: 700; font-size: 0.95rem; margin-bottom: 5px;">لم يتم إضافة جوازات سفر بعد</div>
          <p style="font-size: 0.82rem; margin-bottom: 14px; color: var(--text-muted);">انقر على زر (+ إضافة جواز) لإضافة وتحديد أنواع جوازات السفر المعتمدة للعميل في هذه الوجهة.</p>
          <button type="button" class="btn-quick-add" id="btnModalAddFirstPass" style="margin: 0 auto; display: inline-flex;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>+ إضافة نوع جواز</span>
          </button>
        </div>
      `;
      const btnFirstPass = document.getElementById('btnModalAddFirstPass');
      if (btnFirstPass) {
        btnFirstPass.addEventListener('click', () => openPassportModal('newDestModal'));
      }
      return;
    }

    newDestPassportsContainer.innerHTML = modalPassportsState.map((p, idx) => `
      <div class="passport-admin-item">
        <div class="passport-item-info">
          <span class="passport-item-name">${escapeHtml(p.name)}</span>
          ${(p.nameEn || p.name_en) ? `<span class="passport-item-name-en" style="font-size:0.82rem; color: var(--gold); display: block; margin-top: 2px;" dir="ltr">${escapeHtml(p.nameEn || p.name_en)}</span>` : ''}
        </div>
        <div class="passport-item-actions">
          <button type="button" class="btn-delete-passport" data-modal-remove-p-idx="${idx}" title="حذف هذا الجواز">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            <span>حذف</span>
          </button>
        </div>
      </div>
    `).join('');

    newDestPassportsContainer.querySelectorAll('.btn-delete-passport').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-modal-remove-p-idx'), 10);
        const removed = modalPassportsState.splice(idx, 1)[0];
        renderModalPassportsList();
        if (removed) showToast(`تم حذف (${removed.name})`);
      });
    });

  }

  if (btnModalAddPassport) {
    btnModalAddPassport.addEventListener('click', () => openPassportModal('newDestModal'));
  }

  function renderModalDurationPills() {
    if (!newDestDurationsPillsWrap) return;
    if (extraModalDurations.length === 0) {
      newDestDurationsPillsWrap.style.display = 'none';
      newDestDurationsPillsWrap.innerHTML = '';
      return;
    }
    newDestDurationsPillsWrap.style.display = 'flex';
    newDestDurationsPillsWrap.style.flexWrap = 'wrap';
    newDestDurationsPillsWrap.style.gap = '8px';
    newDestDurationsPillsWrap.innerHTML = extraModalDurations.map((dur, idx) => `
      <div class="duration-chip-editable">
        <span class="duration-chip-text"><strong>${dur.days} أيام</strong> · ${dur.nights} ليال</span>
        <button type="button" class="btn-remove-chip" data-modal-dur-idx="${idx}" aria-label="حذف المدة">✕</button>
      </div>
    `).join('');

    newDestDurationsPillsWrap.querySelectorAll('.btn-remove-chip').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-modal-dur-idx'), 10);
        extraModalDurations.splice(idx, 1);
        renderModalDurationPills();
      });
    });
  }

  const editingDestKeyInput = document.getElementById('editingDestKey');
  const addDestModalTitle = document.getElementById('addDestModalTitle');
  const addDestModalSub = document.getElementById('addDestModalSub');
  const addDestModeBadge = document.getElementById('addDestModeBadge');
  const btnCreateDestText = document.getElementById('btnCreateDestText');

  function openAddDestModal(destKeyToEdit = null) {
    if (!addDestinationModal) return;
    setDestinationEditorStage('base');

    if (destKeyToEdit && CUSTOM_DESTINATIONS[destKeyToEdit]) {
      const dest = CUSTOM_DESTINATIONS[destKeyToEdit];
      if (editingDestKeyInput) editingDestKeyInput.value = destKeyToEdit;
      if (addDestModalTitle) addDestModalTitle.textContent = `تعديل بيانات وجهة: ${dest.name}`;
      if (addDestModalSub) addDestModalSub.textContent = 'تعديل كامل تفاصيل الوجهة (المدد، الفنادق، الجولات، والميزانيات)';
      if (addDestModeBadge) addDestModeBadge.textContent = 'تعديل وجهة';
      if (btnCreateDestText) btnCreateDestText.textContent = 'حفظ التعديلات على الوجهة';

      if (newDestNameInput) newDestNameInput.value = dest.name || '';
      if (newDestNameEnInput) newDestNameEnInput.value = dest.nameEn || dest.name_en || '';
      if (newDestRegionInput) newDestRegionInput.value = dest.region || '';
      if (newDestRegionEnInput) newDestRegionEnInput.value = dest.regionEn || dest.region_en || '';
      
      currentNewDestCoverUrl = dest.coverImg || '';
      if (newDestCoverImgPreview) newDestCoverImgPreview.src = currentNewDestCoverUrl || 'assets/index/ocean-img.avif';

      if (newDestDateFrom) newDestDateFrom.value = dest.dateFrom || '';
      if (newDestDateTo) newDestDateTo.value = dest.dateTo || '';
      if (newDestAllowFlexToggle) newDestAllowFlexToggle.checked = (dest.allowFlex !== false);
      if (newDestAllowOtherPassportToggle) newDestAllowOtherPassportToggle.checked = (dest.allowOtherPassport !== false);

      extraModalDurations.length = 0;
      if (Array.isArray(dest.durations) && dest.durations.length > 0) {
        dest.durations.forEach(d => {
          if (d && d.days) {
            const dVal = parseInt(d.days, 10);
            const nVal = parseInt(d.nights !== undefined ? d.nights : Math.max(0, dVal - 1), 10);
            if (!isNaN(dVal) && dVal > 0) {
              extraModalDurations.push({ days: dVal, nights: nVal });
            }
          }
        });
      }
      if (newDestDaysInput) newDestDaysInput.value = '';
      if (newDestNightsInput) newDestNightsInput.value = '';
      renderModalDurationPills();

      modalTiersState = Array.isArray(dest.tiers) ? JSON.parse(JSON.stringify(dest.tiers)) : [];
      renderModalTiersList();

      modalPassportsState = Array.isArray(dest.passports) ? JSON.parse(JSON.stringify(dest.passports)) : [];
      modalNoPassState = Array.isArray(dest.noPass) ? [...dest.noPass] : [];
      renderModalPassportsList();

      modalVariantsState = Array.isArray(dest.variants) ? JSON.parse(JSON.stringify(dest.variants)) : [];
      renderModalVariantsList();

      modalHotelsState = Array.isArray(dest.hotels) ? JSON.parse(JSON.stringify(dest.hotels)) : [];
      renderModalHotelsList();

      modalActivitiesState = Array.isArray(dest.acts) ? JSON.parse(JSON.stringify(dest.acts)) : [];
      modalActivitiesState.forEach(a => { if (a) a.dur = ''; });
      renderModalActivitiesList();

      modalProgramState = {
        first: {
          t: (dest.program && dest.program.first && dest.program.first.t) ? dest.program.first.t : `الوصول إلى ${dest.name || ''}`,
          tEn: (dest.program && dest.program.first && (dest.program.first.tEn || dest.program.first.t_en)) ? (dest.program.first.tEn || dest.program.first.t_en) : (dest.nameEn ? `Arrival in ${dest.nameEn}` : ''),
          t_en: (dest.program && dest.program.first && (dest.program.first.tEn || dest.program.first.t_en)) ? (dest.program.first.tEn || dest.program.first.t_en) : (dest.nameEn ? `Arrival in ${dest.nameEn}` : ''),
          s: (dest.program && dest.program.first && dest.program.first.s) ? dest.program.first.s : 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.',
          sEn: (dest.program && dest.program.first && (dest.program.first.sEn || dest.program.first.s_en)) ? (dest.program.first.sEn || dest.program.first.s_en) : '',
          s_en: (dest.program && dest.program.first && (dest.program.first.sEn || dest.program.first.s_en)) ? (dest.program.first.sEn || dest.program.first.s_en) : ''
        },
        last: {
          t: (dest.program && dest.program.last && dest.program.last.t) ? dest.program.last.t : 'العودة إلى الوطن',
          tEn: (dest.program && dest.program.last && (dest.program.last.tEn || dest.program.last.t_en)) ? (dest.program.last.tEn || dest.program.last.t_en) : 'Return Home',
          t_en: (dest.program && dest.program.last && (dest.program.last.tEn || dest.program.last.t_en)) ? (dest.program.last.tEn || dest.program.last.t_en) : 'Return Home',
          s: (dest.program && dest.program.last && dest.program.last.s) ? dest.program.last.s : 'التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن.',
          sEn: (dest.program && dest.program.last && (dest.program.last.sEn || dest.program.last.s_en)) ? (dest.program.last.sEn || dest.program.last.s_en) : '',
          s_en: (dest.program && dest.program.last && (dest.program.last.sEn || dest.program.last.s_en)) ? (dest.program.last.sEn || dest.program.last.s_en) : ''
        },
        _customFirstTitle: true
      };
      renderModalProgramNotes();

      modalSuggestedHotelMap = {};
      if (dest.packages && typeof dest.packages === 'object') {
        Object.entries(dest.packages).forEach(([tId, pObj]) => {
          if (pObj && typeof pObj === 'object') {
            const savedHotels = Array.isArray(pObj.hotels) ? pObj.hotels.filter(Boolean) : [];
            const savedHotelDays = (pObj.hotelDays && typeof pObj.hotelDays === 'object') ? { ...pObj.hotelDays } : {};
            const savedByDur = (pObj.hotelDaysByDuration && typeof pObj.hotelDaysByDuration === 'object') ? JSON.parse(JSON.stringify(pObj.hotelDaysByDuration)) : {};
            modalSuggestedHotelMap[tId] = {
              hotels: [...new Set(savedHotels.length > 0 ? savedHotels : [pObj.hotel, pObj.altHotel].filter(Boolean))],
              hotel: pObj.hotel || savedHotels[0] || '',
              altHotel: pObj.altHotel || savedHotels[1] || '',
              hotelDays: savedHotelDays,
              hotelDaysByDuration: savedByDur
            };
          }
        });
      }
      if (Array.isArray(dest.tiers)) {
        dest.tiers.forEach((t, tIdx) => {
          const tId = t.id || t.tier || `tier_${tIdx}`;
          if (!modalSuggestedHotelMap[tId]) {
            modalSuggestedHotelMap[tId] = { hotels: [], hotel: '', altHotel: '' };
          }
          const tierHotels = getHotelsForTier(t, tIdx);
          if (modalSuggestedHotelMap[tId].hotels.length === 0 && (t.hotel || t.hotel_id || t.altHotel || t.altHotel_id)) {
            const legacyIds = [
              tierHotels.find(h => h.id === t.hotel_id || h.id === t.hotel || h.name === t.hotel)?.id,
              tierHotels.find(h => h.id === t.altHotel_id || h.id === t.altHotel || h.name === t.altHotel)?.id
            ].filter(Boolean);
            setSuggestedTierHotelIds(tId, tIdx, legacyIds);
          }
          // Mirror under tier_idx for seamless lookup
          modalSuggestedHotelMap[`tier_${tIdx}`] = modalSuggestedHotelMap[tId];
        });
      }

      if (dest.suggested && Array.isArray(dest.suggested.trips)) {
        modalSuggestedTrips = [...dest.suggested.trips];
      } else if (Array.isArray(dest.acts)) {
        modalSuggestedTrips = dest.acts.map(a => a.id);
      } else {
        modalSuggestedTrips = [];
      }

      renderModalTiersList();
      renderModalSuggestedProgramSettings();
      renderModalHotelsList();

    } else {
      if (editingDestKeyInput) editingDestKeyInput.value = '';
      if (addDestModalTitle) addDestModalTitle.textContent = 'إضافة وجهة جديدة متكاملة';
      if (addDestModalSub) addDestModalSub.textContent = 'إنشاء واجهة وجهة كاملة مثل بالي وموريشيوس وزنجبار مع لوحة تحكم ببياناتها وفنادقها وجولاتها';
      if (addDestModeBadge) addDestModeBadge.textContent = 'وجهة كاملة';
      if (btnCreateDestText) btnCreateDestText.textContent = 'إنشاء الوجهة وتفعيل واجهتها بالكامل';

      if (newDestNameInput) newDestNameInput.value = '';
      if (newDestNameEnInput) newDestNameEnInput.value = '';
      if (newDestRegionInput) newDestRegionInput.value = '';
      if (newDestRegionEnInput) newDestRegionEnInput.value = '';
      if (newDestDaysInput) newDestDaysInput.value = '';
      if (newDestNightsInput) newDestNightsInput.value = '';
      if (newDestDateFrom) newDestDateFrom.value = '';
      if (newDestDateTo) newDestDateTo.value = '';
      if (newDestAllowFlexToggle) newDestAllowFlexToggle.checked = true;
      if (newDestAllowOtherPassportToggle) newDestAllowOtherPassportToggle.checked = true;

      currentNewDestCoverUrl = '';
      if (newDestCoverImgPreview) newDestCoverImgPreview.src = 'assets/index/ocean-img.avif';

      extraModalDurations.length = 0;
      renderModalDurationPills();

      modalTiersState = [];
      renderModalTiersList();

      modalPassportsState = [];
      modalNoPassState = [];
      renderModalPassportsList();

      modalVariantsState = [];
      renderModalVariantsList();

      modalHotelsState = [];
      renderModalHotelsList();

      modalActivitiesState = [];
      renderModalActivitiesList();

      modalProgramState = {
        first: { t: 'الوصول', tEn: '', t_en: '', s: 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.', sEn: '', s_en: '' },
        last: { t: 'العودة إلى الوطن', tEn: '', t_en: '', s: 'التوصيل من الفندق إلى المطار للعودة إلى الوطن.', sEn: '', s_en: '' },
        _customFirstTitle: false
      };
      renderModalProgramNotes();

      modalSuggestedHotelMap = {};
      modalSuggestedTrips = [];
      renderModalSuggestedProgramSettings();
    }

    addDestinationModal.classList.add('is-active', 'active');
    addDestinationModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (newDestNameInput) newDestNameInput.focus();
  }

  if (btnProceedToSuggestedProgram) {
    btnProceedToSuggestedProgram.addEventListener('click', () => {
      const destName = (newDestNameInput ? newDestNameInput.value : '').trim();
      const destRegion = (newDestRegionInput ? newDestRegionInput.value : '').trim();
      if (!destName) {
        showToast('يرجى كتابة اسم الوجهة (عربي) أولاً');
        if (newDestNameInput) newDestNameInput.focus();
        return;
      }
      if (!destRegion) {
        showToast('يرجى كتابة الدولة أو الإقليم (عربي) أولاً');
        if (newDestRegionInput) newDestRegionInput.focus();
        return;
      }
      setDestinationEditorStage('suggested');
      if (step10SuggestedGroup) {
        step10SuggestedGroup.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  if (btnBackToDestinationData) {
    btnBackToDestinationData.addEventListener('click', () => {
      setDestinationEditorStage('base');
      if (destinationBaseSteps[0]) {
        destinationBaseSteps[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Live Sync Arrival Title in Add Destination Modal when typing destination name
  if (newDestNameInput) {
    newDestNameInput.addEventListener('input', () => {
      const name = newDestNameInput.value.trim();
      if (!modalProgramState._customFirstTitle) {
        modalProgramState.first.t = name ? `الوصول إلى ${name}` : 'الوصول';
        if (modalProgramFirstTitle) modalProgramFirstTitle.textContent = modalProgramState.first.t;
      }
    });
  }
  if (newDestNameEnInput) {
    newDestNameEnInput.addEventListener('input', () => {
      const nameEn = newDestNameEnInput.value.trim();
      if (!modalProgramState._customFirstTitle) {
        modalProgramState.first.tEn = nameEn ? `Arrival in ${nameEn}` : '';
        modalProgramState.first.t_en = modalProgramState.first.tEn;
        if (modalProgramFirstTitleEn) {
          modalProgramFirstTitleEn.textContent = modalProgramState.first.tEn;
          modalProgramFirstTitleEn.style.display = modalProgramState.first.tEn ? 'block' : 'none';
        }
      }
    });
  }

  // Buttons to edit arrival & departure in Add Destination Modal
  if (btnModalEditArrivalNote) {
    btnModalEditArrivalNote.addEventListener('click', () => openProgramNoteModal('first', 'newDestModal'));
  }
  if (btnModalEditDepartureNote) {
    btnModalEditDepartureNote.addEventListener('click', () => openProgramNoteModal('last', 'newDestModal'));
  }

  function closeAddDestModal() {
    if (!addDestinationModal) return;
    closeSuggestedHotelPicker();
    setDestinationEditorStage('base');
    addDestinationModal.classList.remove('is-active', 'active');
    addDestinationModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    extraModalDurations.length = 0;
    modalVariantsState = [];
    modalHotelsState = [];
    modalActivitiesState = [];
    modalSuggestedHotelMap = {};
    modalSuggestedTrips = [];
    renderModalDurationPills();
  }

  if (btnCloseAddDestModal) btnCloseAddDestModal.addEventListener('click', closeAddDestModal);
  if (btnCancelAddDestModal) btnCancelAddDestModal.addEventListener('click', closeAddDestModal);
  if (btnCancelAddDestModal2) btnCancelAddDestModal2.addEventListener('click', closeAddDestModal);
  if (addDestModalBackdrop) addDestModalBackdrop.addEventListener('click', closeAddDestModal);

  // Auto-sync Nights when Days changes (days - 1)
  if (newDestDaysInput && newDestNightsInput) {
    newDestDaysInput.addEventListener('input', () => {
      const d = parseInt(newDestDaysInput.value, 10);
      if (!isNaN(d) && d > 0) {
        newDestNightsInput.value = Math.max(0, d - 1);
      }
    });
  }

  // Add Extra Duration in Modal
  if (btnAddExtraDestDuration && newDestDaysInput && newDestNightsInput) {
    btnAddExtraDestDuration.addEventListener('click', () => {
      const d = parseInt(newDestDaysInput.value, 10);
      const n = parseInt(newDestNightsInput.value, 10);
      if (isNaN(d) || d <= 0) {
        showToast('يرجى كتابة عدد الأيام أولاً');
        newDestDaysInput.focus();
        return;
      }
      const nightsVal = isNaN(n) ? Math.max(0, d - 1) : n;
      if (!extraModalDurations.some(x => x.days === d && x.nights === nightsVal)) {
        extraModalDurations.push({ days: d, nights: nightsVal });
        newDestDaysInput.value = '';
        newDestNightsInput.value = '';
        renderModalDurationPills();
        showToast(`تمت إضافة مدة: ${d} أيام (${nightsVal} ليال)`);
      } else {
        showToast('هذه المدة مضافة بالفعل');
      }
    });

    [newDestDaysInput, newDestNightsInput].forEach(inp => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          btnAddExtraDestDuration.click();
        }
      });
    });
  }

  // File Upload in Modal
  if (btnUploadNewDestCover && newDestCoverFileInput) {
    btnUploadNewDestCover.addEventListener('click', () => newDestCoverFileInput.click());
    newDestCoverFileInput.addEventListener('change', () => {
      const file = newDestCoverFileInput.files[0];
      if (file && newDestCoverImgPreview) {
        const reader = new FileReader();
        reader.onload = (e) => {
          newDestCoverImgPreview.src = e.target.result;
          currentNewDestCoverUrl = e.target.result;
        };
        reader.readAsDataURL(file);

        if (typeof fetch === 'function') {
          const fd = new FormData();
          fd.append('file', file);
          fetch('api/upload.php', { method: 'POST', body: fd })
            .then(r => r.ok ? r.json() : null)
            .then(res => {
              if (res && res.success && res.data && res.data.url) {
                currentNewDestCoverUrl = res.data.url;
              }
            })
            .catch(() => {});
        }
      }
    });
  }

  // Add Full Destination Form Submit (Built from scratch)
  if (addDestinationForm) {
    addDestinationForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const destName = (newDestNameInput ? newDestNameInput.value : '').trim();
      const destRegion = (newDestRegionInput ? newDestRegionInput.value : '').trim();
      if (!destName) {
        setDestinationEditorStage('base');
        showToast('يرجى كتابة اسم الوجهة أو الدولة');
        if (newDestNameInput) newDestNameInput.focus();
        return;
      }
      if (!destRegion) {
        setDestinationEditorStage('base');
        showToast('يرجى كتابة الدولة أو الإقليم');
        if (newDestRegionInput) newDestRegionInput.focus();
        return;
      }

      // Collect durations from extraModalDurations
      const durations = [...extraModalDurations];
      const pendingDays = parseInt(newDestDaysInput ? newDestDaysInput.value : '', 10);
      const pendingNights = parseInt(newDestNightsInput ? newDestNightsInput.value : '', 10);
      if (!isNaN(pendingDays) && pendingDays > 0) {
        const safeN = isNaN(pendingNights) ? Math.max(0, pendingDays - 1) : pendingNights;
        if (!durations.some(x => x.days === pendingDays && x.nights === safeN)) {
          durations.push({ days: pendingDays, nights: safeN });
          extraModalDurations.push({ days: pendingDays, nights: safeN });
          if (newDestDaysInput) newDestDaysInput.value = '';
          if (newDestNightsInput) newDestNightsInput.value = '';
          renderModalDurationPills();
        }
      }

      if (durations.length === 0) {
        setDestinationEditorStage('base');
        showToast('يرجى إضافة مدة رحلة واحدة على الأقل بالضغط على زر (+ إضافة مدة)');
        if (newDestDaysInput) newDestDaysInput.focus();
        return;
      }

      // Collect Budget Tiers
      const tiersToSave = modalTiersState.map((tr, trIdx) => {
        const minVal = parseInt(tr.min, 10) || 0;
        const maxVal = parseInt(tr.max, 10) || minVal;
        const stableId = tr.id || tr.tier || `tier_${trIdx}`;
        const tNameEn = tr.nameEn || tr.name_en || '';
        return {
          id: stableId,
          tier: tr.tier || stableId,
          name: tr.name || `باقة ${trIdx + 1}`,
          nameEn: tNameEn,
          name_en: tNameEn,
          hotel: tr.hotel || '',
          hotel_id: tr.hotel_id || '',
          altHotel: tr.altHotel || '',
          altHotel_id: tr.altHotel_id || '',
          count: tr.count || (trIdx === 0 ? 3 : trIdx === 1 ? 4 : 5),
          min: minVal,
          max: maxVal,
          range: `₪${minVal.toLocaleString()} - ₪${maxVal.toLocaleString()}`
        };
      });

      const dateFromVal = (newDestDateFrom && newDestDateFrom.value) || '';
      const dateToVal = (newDestDateTo && newDestDateTo.value) || '';
      const allowFlexVal = (newDestAllowFlexToggle ? newDestAllowFlexToggle.checked : true);
      const allowOtherPassportVal = (newDestAllowOtherPassportToggle ? newDestAllowOtherPassportToggle.checked : true);

      // Add or update destinations dictionary
      const editKey = (editingDestKeyInput ? editingDestKeyInput.value : '').trim();
      const isEditing = Boolean(editKey && CUSTOM_DESTINATIONS[editKey]);
      const targetKey = isEditing ? editKey : `dest_${Date.now()}`;
      const existingDest = isEditing ? (CUSTOM_DESTINATIONS[targetKey] || {}) : {};

      // Collect packages and suggested program settings (Step 10)
      const packagesData = {};
      tiersToSave.forEach((tr, trIdx) => {
        const tierId = tr.id || tr.tier || `tier_${trIdx}`;
        const mapped = modalSuggestedHotelMap[tierId] || modalSuggestedHotelMap[`tier_${trIdx}`] || {};
        const hotelList = Array.isArray(mapped.hotels)
          ? [...new Set(mapped.hotels.filter(Boolean))]
          : [...new Set([mapped.hotel, mapped.altHotel].filter(Boolean))];
        const hotelId = hotelList[0] || '';
        const altHotelId = hotelList[1] || '';

        const hotelDaysMap = {};
        hotelList.forEach(hid => {
          const rawVal = mapped.hotelDays && mapped.hotelDays[hid] != null ? parseInt(mapped.hotelDays[hid], 10) : 1;
          hotelDaysMap[hid] = rawVal > 0 ? rawVal : 1;
        });

        const hotelDaysByDur = {};
        if (Array.isArray(extraModalDurations) && extraModalDurations.length > 0) {
          extraModalDurations.forEach(dur => {
            const dNum = parseInt(dur.days, 10) || 0;
            const nNum = parseInt(dur.nights, 10) || Math.max(1, dNum - 1);
            if (!dNum) return;
            hotelDaysByDur[String(dNum)] = {};
            hotelList.forEach((hid, hIdx) => {
              hotelDaysByDur[String(dNum)][hid] = getSuggestedTierHotelDaysForDuration(tierId, trIdx, dNum, nNum, hid, hotelList.length, hIdx);
            });
          });
        }

        packagesData[tierId] = {
          hotel: hotelId,
          hotels: hotelList,
          hotelDays: hotelDaysMap,
          hotelDaysByDuration: hotelDaysByDur,
          altHotel: altHotelId,
          acts: [...modalSuggestedTrips]
        };
        packagesData[`tier_${trIdx}`] = packagesData[tierId];

        // Keep the full manual selection while preserving legacy first/alternate fields.
        modalSuggestedHotelMap[tierId] = { ...mapped, hotels: hotelList, hotelDays: hotelDaysMap, hotelDaysByDuration: hotelDaysByDur, hotel: hotelId, altHotel: altHotelId };
        modalSuggestedHotelMap[`tier_${trIdx}`] = modalSuggestedHotelMap[tierId];

        hotelList.forEach(hid => {
          const hObj = modalHotelsState.find(h => h.id === hid);
          if (hObj && !hObj.tier) {
            hObj.tier = tr.tier || tierId;
          }
        });

        if (hotelId) {
          const hObj = modalHotelsState.find(h => h.id === hotelId);
          if (hObj) {
            tr.hotel = hObj.name;
            tr.hotel_id = hotelId;
            if (!hObj.tier) hObj.tier = tr.tier || tierId;
          }
        }
        if (altHotelId) {
          const altObj = modalHotelsState.find(h => h.id === altHotelId);
          if (altObj) {
            tr.altHotel = altObj.name;
            tr.altHotel_id = altHotelId;
          }
        } else {
          tr.altHotel = '';
          tr.altHotel_id = '';
        }
      });

      const allSelectedHotelIds = [];
      Object.values(modalSuggestedHotelMap).forEach(m => {
        if (Array.isArray(m.hotels)) {
          m.hotels.forEach(id => {
            if (id && !allSelectedHotelIds.includes(id)) allSelectedHotelIds.push(id);
          });
        }
        if (m.hotel && !allSelectedHotelIds.includes(m.hotel)) allSelectedHotelIds.push(m.hotel);
        if (m.altHotel && !allSelectedHotelIds.includes(m.altHotel)) allSelectedHotelIds.push(m.altHotel);
      });
      const suggestedStays = allSelectedHotelIds.map(hId => {
        const found = modalHotelsState.find(h => h.id === hId);
        if (found) {
          return {
            id: found.id,
            type: found.type || 'hotel',
            name: found.name,
            nameAr: found.nameAr || found.name,
            nameEn: found.nameEn || found.name_en || '',
            stars: found.stars || 5,
            area: found.area || '',
            areaAr: found.areaAr || found.area || '',
            areaEn: found.areaEn || found.area_en || '',
            tier: found.tier || '',
            feats: found.feats || found.features || ['فطور يومي', 'مسبح'],
            features: found.feats || found.features || ['فطور يومي', 'مسبح'],
            rooms: found.rooms || ['غرفة قياسية'],
            img: found.img || '',
            images: found.images || (found.img ? [found.img] : [])
          };
        }
        return null;
      }).filter(Boolean);

      const suggestedData = {
        stays: suggestedStays,
        trips: [...modalSuggestedTrips],
        rest: (existingDest.suggested && existingDest.suggested.rest) ? existingDest.suggested.rest : {
          t: 'يوم راحة',
          s: 'يوم حر للاسترخاء على الشاطئ أو في مكان الإقامة.'
        }
      };

      // Create new destination from scratch with the admin's exact inputs
      const destNameEnVal = (newDestNameEnInput && newDestNameEnInput.value) ? newDestNameEnInput.value.trim() : '';
      const destRegionEnVal = (newDestRegionEnInput && newDestRegionEnInput.value) ? newDestRegionEnInput.value.trim() : '';

      const newDestData = {
        id: targetKey,
        slug: targetKey,
        name: destName,
        nameAr: destName,
        nameEn: destNameEnVal,
        name_en: destNameEnVal,
        region: destRegion || 'سياحة دولية',
        regionAr: destRegion || 'سياحة دولية',
        regionEn: destRegionEnVal,
        region_en: destRegionEnVal,
        coverImg: currentNewDestCoverUrl || 'assets/index/ocean-img.avif',
        durations: durations,
        allowOther: false,
        allowOtherPassport: allowOtherPassportVal,
        dateFrom: dateFromVal,
        dateTo: dateToVal,
        allowFlex: allowFlexVal,
        passports: JSON.parse(JSON.stringify(modalPassportsState)),
        noPass: [...modalNoPassState],
        variants: JSON.parse(JSON.stringify(modalVariantsState)),
        hotels: JSON.parse(JSON.stringify(modalHotelsState)),
        acts: JSON.parse(JSON.stringify(modalActivitiesState)),
        tiers: tiersToSave,
        packages: packagesData,
        suggested: suggestedData,
        program: {
          first: {
            t: modalProgramState.first.t || `الوصول إلى ${destName}`,
            tEn: modalProgramState.first.tEn || modalProgramState.first.t_en || '',
            t_en: modalProgramState.first.tEn || modalProgramState.first.t_en || '',
            s: modalProgramState.first.s || 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.',
            sEn: modalProgramState.first.sEn || modalProgramState.first.s_en || '',
            s_en: modalProgramState.first.sEn || modalProgramState.first.s_en || ''
          },
          last: {
            t: modalProgramState.last.t || 'العودة إلى الوطن',
            tEn: modalProgramState.last.tEn || modalProgramState.last.t_en || '',
            t_en: modalProgramState.last.tEn || modalProgramState.last.t_en || '',
            s: modalProgramState.last.s || 'التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن.',
            sEn: modalProgramState.last.sEn || modalProgramState.last.s_en || '',
            s_en: modalProgramState.last.sEn || modalProgramState.last.s_en || ''
          }
        }
      };

      const prevDestBackup = existingDest && isEditing ? JSON.parse(JSON.stringify(existingDest)) : null;

      // Add or update destinations dictionary
      CUSTOM_DESTINATIONS[targetKey] = {
        ...existingDest,
        ...newDestData,
        coverImg: currentNewDestCoverUrl || existingDest.coverImg || 'assets/index/ocean-img.avif'
      };
      currentActiveDestKey = targetKey;

      const originalBtnLabel = btnCreateDestText ? btnCreateDestText.textContent : 'حفظ التعديلات على الوجهة';
      if (btnCreateFullDestination) btnCreateFullDestination.disabled = true;
      if (btnCreateDestText) btnCreateDestText.textContent = 'جاري الحفظ...';

      try {
        await normalizeDestinationMediaBeforeSave(CUSTOM_DESTINATIONS[targetKey]);
        await saveCustomDestinationsToStorage(true, targetKey);
      } catch (error) {
        if (prevDestBackup) {
          CUSTOM_DESTINATIONS[targetKey] = prevDestBackup;
        } else if (!isEditing) {
          delete CUSTOM_DESTINATIONS[targetKey];
        }
        console.error('تعذر حفظ الوجهة وبياناتها المرتبطة في قاعدة البيانات:', error);
        alert('تعذر حفظ الوجهة في قاعدة البيانات: ' + (error.message || 'حاول مرة أخرى.'));
        return;
      } finally {
        if (btnCreateFullDestination) btnCreateFullDestination.disabled = false;
        if (btnCreateDestText) btnCreateDestText.textContent = originalBtnLabel;
      }

      // Close modal
      closeAddDestModal();
      addDestinationForm.reset();

      // Render destinations grid
      renderCustomDestinationsGrid();

      showToast(isEditing ? `تم تعديل بيانات وجهة "${destName}" بنجاح!` : `تم إنشاء وجهة "${destName}" بنجاح!`);
    });
  }

  // Hotel Filter Buttons
  const hotelFilterPills = document.querySelectorAll('#customHotelTypeFilters .filter-pill');
  hotelFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      hotelFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentHotelFilter = pill.getAttribute('data-filter');
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (dest) renderCustomHotels(dest, currentHotelFilter);
    });
  });

  // Add Item Buttons Handlers
  const btnAddNewDestination = document.getElementById('btnAddNewDestination');
  if (btnAddNewDestination) {
    btnAddNewDestination.addEventListener('click', () => openAddDestModal(null));
  }



  const btnAddHotelBtn = document.getElementById('btnAddHotelBtn');
  if (btnAddHotelBtn) {
    btnAddHotelBtn.addEventListener('click', () => {
      openHotelModal(null);
    });
  }

  const btnAddActivityBtn = document.getElementById('btnAddActivityBtn');
  if (btnAddActivityBtn) {
    btnAddActivityBtn.addEventListener('click', () => {
      openCustomItemModal('إضافة فعالية أو جولة يومية جديدة', '', '', '', '', '', null);
    });
  }

  const btnSaveCustomDest = document.getElementById('btnSaveCustomDest');
  if (btnSaveCustomDest) {
    btnSaveCustomDest.addEventListener('click', () => {
      saveCustomDestinationsToStorage();
      showToast(`تم حفظ جميع بيانات وجهة ${CUSTOM_DESTINATIONS[currentActiveDestKey].name} بنجاح ومزامنتها!`);
    });
  }

  // =========================================================================
  // PROGRAM NOTE MODAL (SEPARATE EDIT FOR ARRIVAL & DEPARTURE)
  // =========================================================================
  const programNoteModal = document.getElementById('programNoteModal');
  const programNoteModalBackdrop = document.getElementById('programNoteModalBackdrop');
  const btnCloseProgramNoteModal = document.getElementById('btnCloseProgramNoteModal');
  const btnCancelProgramNoteModal = document.getElementById('btnCancelProgramNoteModal');
  const programNoteModalForm = document.getElementById('programNoteModalForm');
  const programNoteModalTitle = document.getElementById('programNoteModalTitle');
  const programNoteModalSubtitle = document.getElementById('programNoteModalSubtitle');
  const programNoteModalBadge = document.getElementById('programNoteModalBadge');
  const programNoteTargetType = document.getElementById('programNoteTargetType');
  const programNoteInputTitle = document.getElementById('programNoteInputTitle');
  const programNoteInputTitleEn = document.getElementById('programNoteInputTitleEn');
  const programNoteInputDesc = document.getElementById('programNoteInputDesc');
  const programNoteInputDescEn = document.getElementById('programNoteInputDescEn');

  const btnEditArrivalNote = document.getElementById('btnEditArrivalNote');
  const btnEditDepartureNote = document.getElementById('btnEditDepartureNote');

  function openProgramNoteModal(type = 'first', context = 'destination') {
    if (!programNoteModal) return;
    if (programNoteTargetType) programNoteTargetType.value = type;
    const ctxInput = document.getElementById('programNoteContext');
    if (ctxInput) ctxInput.value = context;

    let currentTitle = '';
    let currentTitleEn = '';
    let currentDesc = '';
    let currentDescEn = '';

    const destName = (newDestNameInput ? newDestNameInput.value.trim() : '') || 'الوجهة';
    const destNameEn = (newDestNameEnInput ? newDestNameEnInput.value.trim() : '') || '';

    if (context === 'newDestModal') {
      if (type === 'first') {
        currentTitle = modalProgramState.first.t || `الوصول إلى ${destName}`;
        currentTitleEn = modalProgramState.first.tEn || modalProgramState.first.t_en || (destNameEn ? `Arrival in ${destNameEn}` : 'Arrival');
        currentDesc = modalProgramState.first.s || 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.';
        currentDescEn = modalProgramState.first.sEn || modalProgramState.first.s_en || '';
      } else {
        currentTitle = modalProgramState.last.t || 'العودة إلى الوطن';
        currentTitleEn = modalProgramState.last.tEn || modalProgramState.last.t_en || 'Return Home';
        currentDesc = modalProgramState.last.s || 'التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن.';
        currentDescEn = modalProgramState.last.sEn || modalProgramState.last.s_en || '';
      }
    } else {
      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest) return;
      if (!dest.program) {
        dest.program = {
          first: { t: `الوصول إلى ${dest.name}`, tEn: '', s: 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.', sEn: '' },
          last: { t: 'العودة إلى الوطن', tEn: '', s: 'التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن.', sEn: '' }
        };
      }
      if (type === 'first') {
        currentTitle = dest.program.first?.t || `الوصول إلى ${dest.name}`;
        currentTitleEn = dest.program.first?.tEn || dest.program.first?.t_en || '';
        currentDesc = dest.program.first?.s || 'الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة.';
        currentDescEn = dest.program.first?.sEn || dest.program.first?.s_en || '';
      } else {
        currentTitle = dest.program.last?.t || 'العودة إلى الوطن';
        currentTitleEn = dest.program.last?.tEn || dest.program.last?.t_en || '';
        currentDesc = dest.program.last?.s || 'التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن.';
        currentDescEn = dest.program.last?.sEn || dest.program.last?.s_en || '';
      }
    }

    const programNoteModalIconWrap = document.getElementById('programNoteModalIconWrap');
    const programNoteLabelTitle = document.getElementById('programNoteLabelTitle');
    const programNoteLabelTitleEn = document.getElementById('programNoteLabelTitleEn');
    const programNoteLabelDesc = document.getElementById('programNoteLabelDesc');
    const programNoteLabelDescEn = document.getElementById('programNoteLabelDescEn');
    const btnSaveProgramNoteText = document.getElementById('btnSaveProgramNoteText');

    if (type === 'first') {
      if (programNoteModalTitle) programNoteModalTitle.textContent = 'تعديل إجراءات الوصول (اليوم 1)';
      if (programNoteModalSubtitle) programNoteModalSubtitle.textContent = 'تعديل العنوان وتفاصيل الاستقبال المعروضة في بداية جدول الرحلة بالعربية والإنجليزية';
      if (programNoteModalBadge) {
        programNoteModalBadge.textContent = 'اليوم 1';
        programNoteModalBadge.style.background = 'linear-gradient(135deg, #dfb46e, #c99846)';
        programNoteModalBadge.style.color = '#0b141e';
      }
      if (programNoteModalIconWrap) {
        programNoteModalIconWrap.innerHTML = `
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z"></path>
          </svg>
        `;
      }
      if (programNoteLabelTitle) programNoteLabelTitle.textContent = 'عنوان إجراءات الوصول (بالعربية) *';
      if (programNoteLabelTitleEn) programNoteLabelTitleEn.textContent = 'عنوان إجراءات الوصول (English)';
      if (programNoteInputTitle) programNoteInputTitle.placeholder = `مثال: الوصول إلى ${destName} أو الاستقبال`;
      if (programNoteInputTitleEn) programNoteInputTitleEn.placeholder = `e.g. Arrival in ${destNameEn || 'Destination'}`;

      if (programNoteLabelDesc) programNoteLabelDesc.textContent = 'نص وتفاصيل إجراءات الاستقبال (بالعربية) *';
      if (programNoteLabelDescEn) programNoteLabelDescEn.textContent = 'نص وتفاصيل إجراءات الاستقبال (English)';
      if (programNoteInputDesc) programNoteInputDesc.placeholder = 'مثال: الاستقبال في المطار والنقل إلى الفندق بسيارة خاصة...';
      if (programNoteInputDescEn) programNoteInputDescEn.placeholder = 'e.g. Airport reception and private transfer to the hotel...';

      if (btnSaveProgramNoteText) btnSaveProgramNoteText.textContent = 'حفظ إجراءات الوصول';
    } else {
      if (programNoteModalTitle) programNoteModalTitle.textContent = 'تعديل إجراءات المغادرة (اليوم الأخير)';
      if (programNoteModalSubtitle) programNoteModalSubtitle.textContent = 'تعديل العنوان وتفاصيل التوديع المعروضة في نهاية جدول الرحلة بالعربية والإنجليزية';
      if (programNoteModalBadge) {
        programNoteModalBadge.textContent = 'اليوم الأخير';
        programNoteModalBadge.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
        programNoteModalBadge.style.color = '#ffffff';
      }
      if (programNoteModalIconWrap) {
        programNoteModalIconWrap.innerHTML = `
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        `;
      }
      if (programNoteLabelTitle) programNoteLabelTitle.textContent = 'عنوان إجراءات المغادرة (بالعربية) *';
      if (programNoteLabelTitleEn) programNoteLabelTitleEn.textContent = 'عنوان إجراءات المغادرة (English)';
      if (programNoteInputTitle) programNoteInputTitle.placeholder = 'مثال: العودة إلى الوطن أو المغادرة والتوديع';
      if (programNoteInputTitleEn) programNoteInputTitleEn.placeholder = 'e.g. Return Home or Departure';

      if (programNoteLabelDesc) programNoteLabelDesc.textContent = 'نص وتفاصيل إجراءات التوديع والمغادرة (بالعربية) *';
      if (programNoteLabelDescEn) programNoteLabelDescEn.textContent = 'نص وتفاصيل إجراءات التوديع والمغادرة (English)';
      if (programNoteInputDesc) programNoteInputDesc.placeholder = 'مثال: التوصيل من مكان الإقامة إلى المطار للعودة إلى الوطن...';
      if (programNoteInputDescEn) programNoteInputDescEn.placeholder = 'e.g. Hotel checkout and transfer to the airport for return flight...';

      if (btnSaveProgramNoteText) btnSaveProgramNoteText.textContent = 'حفظ إجراءات المغادرة';
    }

    if (programNoteInputTitle) programNoteInputTitle.value = currentTitle;
    if (programNoteInputTitleEn) programNoteInputTitleEn.value = currentTitleEn;
    if (programNoteInputDesc) programNoteInputDesc.value = currentDesc;
    if (programNoteInputDescEn) programNoteInputDescEn.value = currentDescEn;

    programNoteModal.classList.add('is-active', 'active');
    programNoteModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (programNoteInputTitle) programNoteInputTitle.focus();
  }

  window.openProgramNoteModal = openProgramNoteModal;

  function closeProgramNoteModal() {
    if (!programNoteModal) return;
    programNoteModal.classList.remove('is-active', 'active');
    programNoteModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (btnCloseProgramNoteModal) btnCloseProgramNoteModal.addEventListener('click', closeProgramNoteModal);
  if (btnCancelProgramNoteModal) btnCancelProgramNoteModal.addEventListener('click', closeProgramNoteModal);
  if (programNoteModalBackdrop) programNoteModalBackdrop.addEventListener('click', closeProgramNoteModal);

  if (btnEditArrivalNote) {
    btnEditArrivalNote.addEventListener('click', () => openProgramNoteModal('first', 'destination'));
  }

  if (btnEditDepartureNote) {
    btnEditDepartureNote.addEventListener('click', () => openProgramNoteModal('last', 'destination'));
  }

  if (programNoteModalForm) {
    programNoteModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ctxInput = document.getElementById('programNoteContext');
      const context = ctxInput ? ctxInput.value : 'destination';
      const type = (programNoteTargetType ? programNoteTargetType.value : 'first');
      const titleVal = (programNoteInputTitle ? programNoteInputTitle.value.trim() : '');
      const titleEnVal = (programNoteInputTitleEn ? programNoteInputTitleEn.value.trim() : '');
      const descVal = (programNoteInputDesc ? programNoteInputDesc.value.trim() : '');
      const descEnVal = (programNoteInputDescEn ? programNoteInputDescEn.value.trim() : '');

      if (!titleVal) {
        showToast('يرجى إدخال العنوان الرئيسي بالعربية');
        return;
      }

      if (context === 'newDestModal') {
        if (type === 'first') {
          modalProgramState.first = {
            t: titleVal,
            tEn: titleEnVal,
            t_en: titleEnVal,
            s: descVal,
            sEn: descEnVal,
            s_en: descEnVal
          };
          modalProgramState._customFirstTitle = true;
          renderModalProgramNotes();
          showToast('تم تحديث إجراءات الوصول بنجاح');
        } else {
          modalProgramState.last = {
            t: titleVal,
            tEn: titleEnVal,
            t_en: titleEnVal,
            s: descVal,
            sEn: descEnVal,
            s_en: descEnVal
          };
          renderModalProgramNotes();
          showToast('تم تحديث إجراءات المغادرة بنجاح');
        }
        closeProgramNoteModal();
        return;
      }

      const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
      if (!dest) return;
      if (!dest.program) {
        dest.program = {
          first: { t: 'الوصول', tEn: '', s: '', sEn: '' },
          last: { t: 'المغادرة', tEn: '', s: '', sEn: '' }
        };
      }

      if (type === 'first') {
        dest.program.first = {
          t: titleVal,
          tEn: titleEnVal,
          t_en: titleEnVal,
          s: descVal,
          sEn: descEnVal,
          s_en: descEnVal
        };
        if (programFirstTitle) programFirstTitle.textContent = titleVal;
        if (programFirstDesc) programFirstDesc.textContent = descVal;
        showToast('تم تحديث إجراءات الوصول بنجاح');
      } else {
        dest.program.last = {
          t: titleVal,
          tEn: titleEnVal,
          t_en: titleEnVal,
          s: descVal,
          sEn: descEnVal,
          s_en: descEnVal
        };
        if (programLastTitle) programLastTitle.textContent = titleVal;
        if (programLastDesc) programLastDesc.textContent = descVal;
        showToast('تم تحديث إجراءات المغادرة بنجاح');
      }

      saveCustomDestinationsToStorage();
      closeProgramNoteModal();
    });
  }

  // Cover Photo Upload Handlers

  const btnChangeCoverPhoto = document.getElementById('btnChangeCoverPhoto');
  const customDestCoverFileInput = document.getElementById('customDestCoverFileInput');
  if (btnChangeCoverPhoto && customDestCoverFileInput) {
    btnChangeCoverPhoto.addEventListener('click', () => customDestCoverFileInput.click());
    customDestCoverFileInput.addEventListener('change', () => {
      const file = customDestCoverFileInput.files[0];
      if (file && customDestCoverImgPreview) {
        const reader = new FileReader();
        reader.onload = (e) => {
          customDestCoverImgPreview.src = e.target.result;
        };
        reader.readAsDataURL(file);

        if (typeof fetch === 'function') {
          const fd = new FormData();
          fd.append('file', file);
          fetch('api/upload.php', { method: 'POST', body: fd })
            .then(r => r.ok ? r.json() : null)
            .then(res => {
              if (res && res.success && res.data && res.data.url) {
                const dest = CUSTOM_DESTINATIONS[currentActiveDestKey];
                if (dest) {
                  dest.coverImg = res.data.url;
                  customDestCoverImgPreview.src = res.data.url;
                  saveCustomDestinationsToStorage();
                  renderCustomDestinationsGrid();
                  showToast('تم رفع وتحديث صورة الغلاف بنجاح ومزامنتها مع قاعدة البيانات!');
                }
              }
            })
            .catch(() => {});
        }
      }
    });
  }

  const btnSelectFromGallery = document.getElementById('btnSelectFromGallery');
  if (btnSelectFromGallery) {
    btnSelectFromGallery.addEventListener('click', () => {
      openCustomItemModal('اختيار وتعديل صورة غلاف الوجهة', 'صورة غلاف الوجهة', 'resort', currentActiveDestKey, 'اختر صورة من جهازك بدقة عالية', customDestCoverImgPreview ? customDestCoverImgPreview.src : '');
    });
  }

  // Ensure scroll is completely free on load
  document.body.style.overflow = '';

  // 1. Initial Render of Published Offers (Default Active Tab)
  try {
    renderPublishedOffers();
  } catch (err) {
    console.error('Error rendering published offers:', err);
  }

  // 2. Initialize Custom Trip Destination Render
  try {
    renderCustomDestinationsGrid();
  } catch (err) {
    console.error('Error rendering custom destinations:', err);
  }

  // 3. Live MySQL Backend Initial Fetch & Auto Sync
  if (typeof fetch === 'function') {
    // Sync Offers from MySQL
    fetch('api/offers.php?all=1')
      .then(r => r.ok ? r.json() : null)
      .then(res => {
        if (res && res.success && Array.isArray(res.data)) {
          offers = res.data.map(o => mergeWithDefaultOffer(o));
          renderPublishedOffers();
        }
      })
      .catch(() => {});

    // Sync Destinations from MySQL
    fetch('api/destinations.php')
      .then(r => r.ok ? r.json() : null)
      .then(res => {
      if (res && res.success && res.data && typeof res.data === 'object' && !Array.isArray(res.data)) {
          CUSTOM_DESTINATIONS = res.data;
          Object.values(CUSTOM_DESTINATIONS).forEach(d => {
            if (d && Array.isArray(d.acts)) {
              d.acts.forEach(a => { if (a) a.dur = ''; });
            }
          });
          renderCustomDestinationsGrid();
          const dKeys = Object.keys(CUSTOM_DESTINATIONS);
          if (dKeys.length > 0 && !CUSTOM_DESTINATIONS[currentActiveDestKey]) {
            currentActiveDestKey = dKeys[0];
          }
        }
      })
      .catch(() => {});
  }

  // =========================================================================
  // FAQ KNOWLEDGE BASE ADMIN CONTROLLER (إدارة الأسئلة الشائعة)
  // =========================================================================
  const DEFAULT_FAQ_DESTINATIONS = {};
  /*
  const UNUSED_FAQ_DEFAULTS = {
    bali: {
      id: "bali",
      nameAr: "بالي",
      nameEn: "Bali",
      tagline: "معابد وشواطئ وحقول أرز",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى بالي",
      countryCode: "indonesia",
      ctaTitle: "هل تخطط لزيارة بالي؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "ما هي إجراءات الدخول إلى بالي؟",
          a: "يتطلب الدخول جواز سفر ساري المفعول لمدة لا تقل عن 6 أشهر من تاريخ السفر، وتعبئة الإقرار الجمركي الإلكتروني الإندونيسي (e-CD) عبر الإنترنت قبل الوصول بـ 3 أيام، مع سداد ضريبة السياحة في بالي (حوالي 150,000 روبية) عبر البوابة الرسمية Love Bali."
        },
        {
          q: "هل يوجد طيران مباشر إلى بالي؟",
          a: "تتوفر رحلات موسمية مباشرة من بعض مطارات الخليج، بالإضافة إلى رحلات ترانزيت منتظمة ويومية ممتازة ومريحة جداً عبر الخطوط القطرية، طيران الإمارات، أو الخطوط السنغافورية بتوقف قصير وخدمات فاخرة."
        },
        {
          q: "هل أحتاج إلى تأشيرة؟",
          a: "يحصل مواطنو دول مجلس التعاون الخليجي والعديد من الدول العربية على تأشيرة سياحية فورية عند الوصول (Visa on Arrival - VoA) في المطار لمدة 30 يوماً قابلة للتمديد، أو التقديم المسبق عبر البوابة الإلكترونية الرسمية (e-VoA)."
        },
        {
          q: "ما أفضل وقت لزيارة بالي؟",
          a: "الفترة من أبريل إلى أكتوبر تُعتبر الموسم الجاف والمثالي، حيث تتميز بأجواء مشمسة وممتعة ورطوبة معتدلة، وهي الأنسب للاستمتاع بالشواطئ والأنشطة والمنتجعات الفاخرة وحقول الأرز الخضراء."
        },
        {
          q: "ما الفنادق التي توفرها رويال للسياحة والسفر في بالي؟",
          a: "نوفر اختيارات حصرية من أرقى المنتجعات العالمية والفلل الخاصة الفاخرة (5 نجوم) المجهزة بمسابح خاصة في أشهر مناطق بالي: أوبود (وسط الطبيعة والغابات)، وسيمينياك، ونوسا دوا، وأولواتو مع إطلالات المحيط البانورامية."
        },
        {
          q: "هل النقل من المطار مشمول؟",
          a: "نعم، تتضمن جميع باقات رويال للسياحة والسفر استقبالاً VIP خاصاً في مطار نجوراه راي بسيارة حديثة فاخرة وسائق خاص يتولى نقلك مباشرة إلى مقر إقامتك بأعلى معايير الراحة والخصوصية."
        },
        {
          q: "هل يمكن إضافة برنامج رحلات إلى الباقة؟",
          a: "بكل تأكيد، نصمم لك برنامج رحلات يومي مخصص يشمل معبد تانا لوت، مزارع أرز تيجالالانج، شلالات تيجينونجان، تجربة الأرجوحة الشهيرة (Bali Swing)، والرياضات المائية في نوسا دوا."
        },
        {
          q: "ما العملة المستخدمة في بالي؟",
          a: "الروبية الإندونيسية (IDR). وتُقبل بطاقات الائتمان الدولية (Visa و Mastercard) في غالبية الفنادق والمطاعم الكبرى، وننصح بحمل مبالغ نقدية للمشتريات من الأسواق الشعبية."
        },
        {
          q: "هل السعر يشمل جميع الوجبات؟",
          a: "تشمل الباقات الأساسية بوفيه إفطار يومي فاخر في الفندق. كما يمكننا ترقية الحجز ليشمل نصف إقامة أو إقامة كاملة، وترتيب تجارب عشاء رومانسية خاصة على شاطئ البحر أو وسط الطبيعة."
        }
      ]
    },
    thailand: {
      id: "thailand",
      nameAr: "تايلند",
      nameEn: "Thailand",
      tagline: "جزر استوائية ومدن نابضة",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى تايلند",
      countryCode: "thailand",
      ctaTitle: "هل تخطط لزيارة تايلند؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "ما شروط وتأشيرة السفر إلى تايلند؟",
          a: "يحصل مواطنو المملكة العربية السعودية ومعظم دول الخليج على إعفاء كامل من التأشيرة لمدة تصل إلى 60 يوماً، مع اشتراط صلاحية الجواز لمدة لا تقل عن 6 أشهر وتذكرة عودة مؤكدة."
        },
        {
          q: "ما أفضل وقت لزيارة تايلند؟",
          a: "الفترة من نوفمبر إلى أوائل أبريل هي الفترة الذهبية؛ حيث الطقس جاف ومعتدل ودرجات الحرارة لطيفة، وهي الأنسب لزيارة الجزر والشواطئ الاستوائية."
        },
        {
          q: "ما أفضل المدن والجزر التي تنصحون بدمجها في جدول الرحلة؟",
          a: "نوصي ببرنامج سياحي متكامل يجمع بين جزيرة بوكيت (للشواطئ والجزر البحرية وجزر بي بي)، وكوه ساموي (للفخامة والاستجمام والهدوء)، والعاصمة بانكوك (للتسوق والمعالم العصرية الفخمة)."
        },
        {
          q: "ما هي مستويات الفنادق والمنتجعات التي توفرونها في تايلند؟",
          a: "نختار لك نخبة من المنتجعات والفلل الشاطئية الخاصة 5 نجوم (مثل أنانتارا، فور سيزونز، وبانيان تري) ذات المسابح الخاصة والإطلالات المباشرة على بحر أندامان."
        },
        {
          q: "هل يتوفر سائق ومرشد خاص يتحدث العربية؟",
          a: "نعم، نوفر سيارات خاصة فارهة مع سائقين محترفين ومرشدين يتحدثون العربية لمرافقتك في الجولات وتسهيل كافة تنقلاتك بمنتهى الراحة والاطمئنان."
        },
        {
          q: "هل الأكل الحلال متوفر بسهولة؟",
          a: "نعم، يتوفر الطعام الحلال والمطاعم العربية والعالمية الراقية بكثرة في بوكيت وبانكوك وكوه ساموي، كما توفر غالبية المنتجعات الفاخرة خيارات طعام حلال معتمدة."
        },
        {
          q: "ما العملة الرسمية في تايلند؟",
          a: "البات التايلندي (THB). تتوفر أجهزة الصراف الآلي ومكاتب الصرافة الرسمية في كل مكان، وتُقبل البطاقات البنكية الدولية في أغلب المتاجر والمنتجعات."
        }
      ]
    },
    mauritius: {
      id: "mauritius",
      nameAr: "موريشيوس",
      nameEn: "Mauritius",
      tagline: "بحيرات فيروزية وهدوء راقٍ",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى موريشيوس",
      countryCode: "mauritius",
      ctaTitle: "هل تخطط لزيارة موريشيوس؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "هل يحتاج مواطنو الخليج والدول العربية إلى تأشيرة لموريشيوس؟",
          a: "يُعفى مواطنو دول الخليج والعديد من الدول العربية من تأشيرة الدخول المسبقة، ويُمنحون ختماً سياحياً مجانياً فورياً في المطار لمدة تصل إلى 90 يوماً."
        },
        {
          q: "ما أفضل شهور السنة لزيارة موريشيوس؟",
          a: "من مايو إلى ديسمبر تكون الأجواء معتدلة ولطيفة جداً، مع نسيم بحري عليل ومعدلات رطوبة منخفضة، وتعتبر وجهة استجمام راقية على مدار العام."
        },
        {
          q: "ما هي أبرز الأنشطة والتجارب السياحية في موريشيوس؟",
          a: "السباحة مع الدلافين في خليج تامارين، رحلات اليخوت الخاصة إلى جزيرة إيل أو سيرف، زيارة أرض السبعة ألوان وشلالات تشاماريل، وجولات طائرات الهليكوبتر لمشاهدة الشلال الغارق تحت الماء."
        },
        {
          q: "ما الذي يميز باقات شهر العسل والعائلات مع رويال في موريشيوس؟",
          a: "نوفر مزايا ملكية حصرية تشمل ترقيات مجانية للغرف والفلل الشاطئية، جلسات مساج وسبا للأزواج، عشاء رومانسي خاص على الشاطئ، وسيارات مرسيدس خاصة للتنقلات."
        }
      ]
    },
    zanzibar: {
      id: "zanzibar",
      nameAr: "زنجبار",
      nameEn: "Zanzibar",
      tagline: "ستون تاون وشواطئ البهارات",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى زنجبار",
      countryCode: "tanzania",
      ctaTitle: "هل تخطط لزيارة زنجبار؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "هل يحتاج المسافر إلى تأشيرة لدخول زنجبار وتنزانيا؟",
          a: "يمكن استخراج التأشيرة السياحية بسهولة عبر البوابة الإلكترونية الرسمية، أو الحصول عليها فوراً عند الوصول في مطار زنجبار الدولي لمعظم الجنسيات العربية."
        },
        {
          q: "ما أفضل أوقات السفر إلى زنجبار؟",
          a: "الفترة من يونيو إلى أكتوبر، وكذلك من ديسمبر إلى فبراير؛ حيث تتميز بأجواء مشمسة وجافة والشواطئ الفيروزية تكون في أبهى حالاتها الساحرة."
        },
        {
          q: "هل يمكن الجمع بين سفاري سيرينغيتي والاستجمام في زنجبار؟",
          a: "نعم، باقة رويال الملكية المتكاملة تجمع بين 3 أو 4 أيام سفاري فاخر في محميات تنزانيا الكبرى (سيرينغيتي ونغورونغورو) بطيران داخلي خاص، ثم الاسترخاء في أفخم منتجعات زنجبار الشاطئية."
        },
        {
          q: "ما أهم الأماكن التي يجب زيارتها في زنجبار؟",
          a: "مدينة الحجر التاريخية (Stone Town)، جزيرة السلاحف العملاقة (Prison Island)، شواطئ نونغوي وكينغوا، وتجربة تناول العشاء في مطعم ذا روك (The Rock Restaurant) الشهير وسط المحيط."
        }
      ]
    },
    dubai: {
      id: "dubai",
      nameAr: "دبي",
      nameEn: "Dubai",
      tagline: "أفق حديث وصحراء ذهبية",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى دبي",
      countryCode: "uae",
      ctaTitle: "هل تخطط لزيارة دبي؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "ما هي خيارات الإقامة الفاخرة التي توفرونها في دبي؟",
          a: "أجنحة فندقية 5 نجوم و7 نجوم في برج العرب، نخلة جميرا (مثل أتلانتس ذا رويال وون أند أونلي)، بالإضافة إلى المنتجعات الصحراوية الملكية الخاصة مثل باب الشمس والمها."
        },
        {
          q: "ما هي أبرز التجارب السياحية الحصرية المتاحة مع رويال؟",
          a: "رحلات يخوت خاصة مجهزة بطاقم كامل حول دبي مارينا وبرج العرب، جولات هليكوبتر فوق أفق دبي، تجارب سفاري صحراوي VIP مع عشاء ملكي خاص تحت النجوم، وتذاكر دخول كبار الشخصيات لأبرز المعالم."
        },
        {
          q: "هل تشمل الباقة الاستقبال في صالات الطيران الخاص والمطار؟",
          a: "نعم، نقدم خدمة الاستقبال والتوديع VIP من باب الطائرة (خدمة أهلاً ومرحباً)، والتنقل بسيارات فارهة (مرسيدس S-Class أو رولز رويس) مع سائق خاص على مدار الساعة."
        }
      ]
    },
    srilanka: {
      id: "srilanka",
      nameAr: "سريلانكا",
      nameEn: "Sri Lanka",
      tagline: "شاي ومنارات وتراث عريق",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى سريلانكا",
      countryCode: "srilanka",
      ctaTitle: "هل تخطط لزيارة سريلانكا؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "ما طريقة استخراج تأشيرة سريلانكا السياحية؟",
          a: "التقديم يتم إلكترونياً وبكل سهولة عبر نظام التأشيرة الإلكترونية (ETA)، وتصدر الموافقة السريعة خلال فترة وجيزة لجميع الجنسيات."
        },
        {
          q: "ما أجمل الأماكن والمدن لزيارتها في سريلانكا؟",
          a: "كاندي (بحيرتها وطبيعتها الجبلية)، ونوراليا (عاصمة الضباب ومزارع الشاي والشلالات)، وبينتوتة (الشواطئ والرياضات النهرية والبحرية)، وحديقة يالا الوطنية لرحلات السفاري."
        },
        {
          q: "كيف يتم التنقل بين المدن الجبلية والشاطئية في سريلانكا؟",
          a: "نخصص لك سيارة حديثة ومريحة مع سائق خبير طوال الرحلة، بالإضافة إلى ترتيب مقاعد الدرجة الأولى في قطار الشاي الجبلي الشهير بين كاندي وإيلا الذي يُعد من أروع رحلات القطار في العالم."
        },
        {
          q: "ما نوع المنتجعات والفنادق المتاحة؟",
          a: "نختار لك منتجعات بوتيك فاخرة وسط مزارع الشاي التاريخية، وفنادق 5 نجوم شاطئية راقية على المحيط الهندي مع خدمات سبا متخصصة واستجمام استثنائي."
        }
      ]
    },
    azerbaijan: {
      id: "azerbaijan",
      nameAr: "أذربيجان",
      nameEn: "Azerbaijan",
      tagline: "باكو الحديثة وجبال القوقاز",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى أذربيجان",
      countryCode: "azerbaijan",
      ctaTitle: "هل تخطط لزيارة أذربيجان؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "كيف يتم استخراج تأشيرة أذربيجان؟",
          a: "يحصل مواطنو دول مجلس التعاون الخليجي على تأشيرة فورية عند الوصول في مطار حيدر علييف الدولي، كما تتوفر التأشيرة الإلكترونية الميسرة (ASAN Visa) لبقية الجنسيات وتصدر خلال ساعات معدودة."
        },
        {
          q: "ما هي أفضل المدن التي ننصح بزيارتها في أذربيجان؟",
          a: "العاصمة باكو (أبراج الشعلة، المدينة القديمة، البوليفارد البحري)، ومنتجع قبالا الجبلي الساحر (شلالات وتلفريك)، ومنطقة شاهداغ الجبلية المتميزة بالأنشطة الترفيهية والتزلج شتاءً."
        },
        {
          q: "هل الوجهة ملائمة للعائلات والأطفال؟",
          a: "أذربيجان من أكثر الوجهات أماناً وملاءمة للعائلات؛ الطعام جميعه حلال وشهي ومتنوع، والأسعار مناسبة جداً، والشعب مضياف ودود يرحب بالزوار العرب بحفاوة."
        },
        {
          q: "هل توفرون سيارات عائلية وسائقين يتحدثون العربية؟",
          a: "نعم، نوفر فانات وسيارات VIP عائلية حديثة ومكيفة مع سائقين محترفين يتحدثون العربية ومرشدين سياحيين لمرافقتك في كافة الجولات والتنقلات الجبلية."
        }
      ]
    },
    georgia: {
      id: "georgia",
      nameAr: "جورجيا",
      nameEn: "Georgia",
      tagline: "أديرة جبلية وطبيعة خضراء",
      heroDesc: "أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى جورجيا",
      countryCode: "georgia",
      ctaTitle: "هل تخطط لزيارة جورجيا؟",
      ctaDesc: "دع فريق رويال ترافل يساعدك في تصميم رحلتك واختيار أفضل الفنادق والفلل والأنشطة، لتستمتع بتجربة سياحية متكاملة دون عناء التخطيط.",
      ctaWhatsapp: "972502400674",
      questions: [
        {
          q: "هل يتطلب السفر إلى جورجيا تأشيرة مسبقة؟",
          a: "يدخل مواطنو دول الخليج ومقيمو الإقامات الخليجية السارية جورجيا بدون أي تأشيرة مسبقة لمدة تصل إلى 90 يوماً بكل سهولة ويسر."
        },
        {
          q: "ما أفضل خطة لبرنامج سياحي متكامل في جورجيا؟",
          a: "برنامج 8 إلى 10 أيام يجمع بين العاصمة تبليسي وتلفريك ناريكالا، جبال القوقاز الشامخة في كازبيجي وجوداوري، غابات ومنتجعات بورجومي العلاجية، وشواطئ باتومي على البحر الأسود."
        },
        {
          q: "ما هو أفضل وقت للزيارة؟",
          a: "من مايو حتى سبتمبر للتمتع بالطبيعة الخضراء الخلابة والأجواء العائلية المعتدلة، بينما الفترة من ديسمبر إلى مارس لعشاق الثلوج والرياضات الشتوية في منتجعات جوداوري وبكورياني."
        },
        {
          q: "هل السيارات مجهزة للمناطق الجبلية والعائلات؟",
          a: "نعم، نوفر سيارات دفع رباعي وفانات مرسيدس فيتو وسبرنتر حديثة ومجهزة بأعلى درجات الأمان والراحة للرحلات الجبلية، مع سائقين أمناء ومرشدين يتحدثون العربية."
        }
      ]
    }
  };
  */

  let faqDestinations = {};
  let currentActiveFaqDestKey = null;
  let faqDataLoaded = false;

  // Initial load
  async function loadFaqDataFromDatabase() {
    try {
      const response = await fetch('api/faq.php', { cache: 'no-store' });
      if (!response.ok) throw new Error(`FAQ request failed: ${response.status}`);
      const parsed = await response.json();
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Invalid FAQ response');
      }
      faqDestinations = parsed;
      faqDataLoaded = true;
      if (typeof renderFaqAdmin === 'function') renderFaqAdmin();
    } catch (error) {
      faqDataLoaded = true;
      if (typeof renderFaqAdmin === 'function') renderFaqAdmin();
      console.error('تعذر تحميل الأسئلة الشائعة من قاعدة البيانات:', error);
    }
  }

  loadFaqDataFromDatabase();

  // Helper: Return Circular Flag SVG or Custom Uploaded Image for Admin (Matching Screenshot)
  function getAdminCountryFlagSvg(destOrCode, name = '') {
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
        return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1;" title="علم ${label}">${escapeHtml(customFlag)}</div>`;
      }
      return `<img src="${escapeHtml(customFlag)}" alt="علم ${label}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;">`;
    }

    switch (c) {
      case 'indonesia':
      case 'bali':
        return `<svg viewBox="0 0 36 36" aria-label="علم إندونيسيا">
          <rect width="36" height="18" fill="#CE1126"/>
          <rect y="18" width="36" height="18" fill="#FFFFFF"/>
        </svg>`;

      case 'tanzania':
      case 'zanzibar':
        return `<svg viewBox="0 0 36 36" aria-label="علم زنجبار وتنزانيا">
          <polygon points="0,0 36,0 0,36" fill="#1EB53A"/>
          <polygon points="36,0 36,36 0,36" fill="#00A3DD"/>
          <polygon points="0,36 0,24 36,0 36,12" fill="#FFD500"/>
          <polygon points="0,33 0,27 36,3 36,9" fill="#000000"/>
        </svg>`;

      case 'mauritius':
        return `<svg viewBox="0 0 36 36" aria-label="علم موريشيوس">
          <rect y="0" width="36" height="9" fill="#EA2839"/>
          <rect y="9" width="36" height="9" fill="#1A206D"/>
          <rect y="18" width="36" height="9" fill="#FFD500"/>
          <rect y="27" width="36" height="9" fill="#00A551"/>
        </svg>`;

      case 'thailand':
        return `<svg viewBox="0 0 36 36" aria-label="علم تايلاند">
          <rect width="36" height="36" fill="#A51931"/>
          <rect y="6" width="36" height="24" fill="#FFFFFF"/>
          <rect y="12" width="36" height="12" fill="#2D2A4A"/>
        </svg>`;

      case 'srilanka':
        return `<svg viewBox="0 0 36 36" aria-label="علم سريلانكا">
          <rect width="36" height="36" fill="#FFBE29"/>
          <rect x="3" y="3" width="5" height="30" fill="#005F41"/>
          <rect x="9" y="3" width="5" height="30" fill="#EB7A28"/>
          <rect x="15" y="3" width="18" height="30" fill="#8D153A"/>
          <circle cx="24" cy="18" r="4.5" fill="#FFBE29"/>
        </svg>`;

      case 'uae':
      case 'dubai':
        return `<svg viewBox="0 0 36 36" aria-label="علم الإمارات">
          <rect x="11" y="0" width="25" height="12" fill="#00732F"/>
          <rect x="11" y="12" width="25" height="12" fill="#FFFFFF"/>
          <rect x="11" y="24" width="25" height="12" fill="#000000"/>
          <rect x="0" y="0" width="11" height="36" fill="#FF0000"/>
        </svg>`;

      case 'azerbaijan':
        return `<svg viewBox="0 0 36 36" aria-label="علم أذربيجان">
          <rect y="0" width="36" height="12" fill="#00B9E4"/>
          <rect y="12" width="36" height="12" fill="#ED1B34"/>
          <rect y="24" width="36" height="12" fill="#3F9C35"/>
          <circle cx="17" cy="18" r="4.5" fill="#FFFFFF"/>
          <circle cx="18.2" cy="18" r="3.6" fill="#ED1B34"/>
          <polygon fill="#FFFFFF" points="22.5,15.5 23.3,17 25,17 23.7,18 24.3,19.5 22.5,18.7 20.7,19.5 21.3,18 20,17 21.7,17"/>
        </svg>`;

      case 'georgia':
        return `<svg viewBox="0 0 36 36" aria-label="علم جورجيا">
          <rect width="36" height="36" fill="#FFFFFF"/>
          <rect x="14" y="0" width="8" height="36" fill="#DA291C"/>
          <rect x="0" y="14" width="36" height="8" fill="#DA291C"/>
          <path d="M6 5v6M3 8h6M27 5v6M24 8h6M6 25v6M3 28h6M27 25v6M24 28h6" stroke="#DA291C" stroke-width="2.5" stroke-linecap="square"/>
        </svg>`;

      case 'maldives':
        return `<svg viewBox="0 0 36 36" aria-label="علم المالديف">
          <rect width="36" height="36" fill="#D21034"/>
          <rect x="6" y="7" width="24" height="22" rx="3" fill="#007E3A"/>
          <path d="M20 12a6 6 0 0 0 0 12 6.5 6.5 0 0 1-3-6 6.5 6.5 0 0 1 3-6z" fill="#FFFFFF"/>
        </svg>`;

      case 'turkey':
        return `<svg viewBox="0 0 36 36" aria-label="علم تركيا">
          <rect width="36" height="36" fill="#E30A17"/>
          <circle cx="16" cy="18" r="8" fill="#FFFFFF"/>
          <circle cx="18" cy="18" r="6.4" fill="#E30A17"/>
          <polygon fill="#FFFFFF" points="23,18 27.5,16.5 25,20.5 25,15.5 27.5,19.5"/>
        </svg>`;

      case 'italy':
        return `<svg viewBox="0 0 36 36" aria-label="علم إيطاليا">
          <rect width="12" height="36" fill="#009246"/>
          <rect x="12" width="12" height="36" fill="#FFFFFF"/>
          <rect x="24" width="12" height="36" fill="#CE2B37"/>
        </svg>`;

      case 'spain':
        return `<svg viewBox="0 0 36 36" aria-label="علم إسبانيا">
          <rect width="36" height="9" fill="#AA151B"/>
          <rect y="9" width="36" height="18" fill="#F1BF00"/>
          <rect y="27" width="36" height="9" fill="#AA151B"/>
        </svg>`;

      case 'greece':
        return `<svg viewBox="0 0 36 36" aria-label="علم اليونان">
          <rect width="36" height="36" fill="#0D5EAF"/>
          <rect y="4" width="36" height="4" fill="#FFFFFF"/>
          <rect y="12" width="36" height="4" fill="#FFFFFF"/>
          <rect y="20" width="36" height="4" fill="#FFFFFF"/>
          <rect y="28" width="36" height="4" fill="#FFFFFF"/>
          <rect width="16" height="16" fill="#0D5EAF"/>
          <rect x="6" width="4" height="16" fill="#FFFFFF"/>
          <rect y="6" width="16" height="4" fill="#FFFFFF"/>
        </svg>`;

      case 'switzerland':
        return `<svg viewBox="0 0 36 36" aria-label="علم سويسرا">
          <rect width="36" height="36" fill="#DA291C"/>
          <rect x="14" y="6" width="8" height="24" fill="#FFFFFF"/>
          <rect x="6" y="14" width="24" height="8" fill="#FFFFFF"/>
        </svg>`;

      default:
        return `<svg viewBox="0 0 36 36" aria-label="${label}">
          <rect width="36" height="36" fill="#0e1f33"/>
          <circle cx="18" cy="18" r="11" fill="none" stroke="#dfb46e" stroke-width="1.8"/>
          <ellipse cx="18" cy="18" rx="5" ry="11" fill="none" stroke="#dfb46e" stroke-width="1.5"/>
          <line x1="7" y1="18" x2="29" y2="18" stroke="#dfb46e" stroke-width="1.5"/>
        </svg>`;
    }
  }

  // Helper: Return Subtitle (Country / Region) directly from destination data
  function getDestRegionOrCountryName(dest, key) {
    if (!dest) return "وجهة سياحية";
    return dest.region || dest.tagline || dest.nameAr || "وجهة سياحية";
  }

  // Helper: Return Flag Emoji or Name for Admin Modals/Dropdowns
  function getFlagDisplayName(code) {
    const map = {
      indonesia: "إندونيسيا 🇮🇩",
      thailand: "تايلاند 🇹🇭",
      mauritius: "موريشيوس 🇲🇺",
      tanzania: "تنزانيا وزنجبار 🇹🇿",
      uae: "الإمارات 🇦🇪",
      srilanka: "سريلانكا 🇱🇰",
      azerbaijan: "أذربيجان 🇦🇿",
      georgia: "جورجيا 🇬🇪",
      maldives: "المالديف 🇲🇻",
      turkey: "تركيا 🇹🇷",
      italy: "إيطاليا 🇮🇹",
      spain: "إسبانيا 🇪🇸",
      greece: "اليونان 🇬🇷",
      switzerland: "سويسرا 🇨🇭"
    };
    return map[code] || "عالمي 🌍";
  }

  // Render Full FAQ Admin Tab
  function renderFaqAdmin() {
    if (!faqDataLoaded) return;

    const destKeys = Object.keys(faqDestinations);
    const destCountEl = document.getElementById('faqDestCountNumber');
    const tabFaqBadge = document.getElementById('tabFaqCountBadge');

    if (destCountEl) destCountEl.textContent = destKeys.length;
    if (tabFaqBadge) tabFaqBadge.textContent = `${destKeys.length} وجهات`;

    renderFaqDestinationsGrid();
  }

  // Render FAQ Destinations in Section 1 (Horizontal Rows matching Reference Screenshot)
  function renderFaqDestinationsGrid() {
    const grid = document.getElementById('faqDestGrid');
    if (!grid) return;

    const destKeys = Object.keys(faqDestinations);
    if (destKeys.length === 0) {
      grid.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-muted); width: 100%;">لا توجد وجهات مسجلة بعد. أضف وجهتك الأولى بالضغط على "إضافة وجهة جديدة".</div>';
      return;
    }

    grid.innerHTML = destKeys.map(key => {
      const dest = faqDestinations[key];
      const isSelected = key === currentActiveFaqDestKey;
      const qCount = Array.isArray(dest.questions) ? dest.questions.length : 0;
      const subText = getDestRegionOrCountryName(dest, key);
      const flagSvg = getAdminCountryFlagSvg(dest, dest.nameAr || key);

      let badgeHtml = '';
      if (qCount === 0) {
        badgeHtml = `<span class="faq-badge-pill faq-badge-zero">لا توجد أسئلة</span>`;
      } else if (qCount === 1) {
        badgeHtml = `<span class="faq-badge-pill faq-badge-has-questions">سؤال واحد</span>`;
      } else if (qCount === 2) {
        badgeHtml = `<span class="faq-badge-pill faq-badge-has-questions">سؤالان</span>`;
      } else if (qCount >= 3 && qCount <= 10) {
        badgeHtml = `<span class="faq-badge-pill faq-badge-has-questions">${qCount} أسئلة</span>`;
      } else {
        badgeHtml = `<span class="faq-badge-pill faq-badge-has-questions">${qCount} سؤالاً</span>`;
      }

      return `
        <div class="faq-dest-row-card ${isSelected ? 'is-selected' : ''}" data-dest-key="${key}" tabindex="0" role="button" aria-label="وجهة ${escapeHtml(dest.nameAr || key)}" onclick="if(!event.target.closest('.btn-faq-row-delete') && window.openFaqDestModal) window.openFaqDestModal('${key}');">
          
          <!-- Right: Handle + Flag + Info -->
          <div class="faq-dest-row-right">
            <div class="faq-dest-drag-handle" title="ترتيب">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="9" cy="5" r="1.5" fill="currentColor"></circle>
                <circle cx="9" cy="12" r="1.5" fill="currentColor"></circle>
                <circle cx="9" cy="19" r="1.5" fill="currentColor"></circle>
                <circle cx="15" cy="5" r="1.5" fill="currentColor"></circle>
                <circle cx="15" cy="12" r="1.5" fill="currentColor"></circle>
                <circle cx="15" cy="19" r="1.5" fill="currentColor"></circle>
              </svg>
            </div>

            <div class="faq-dest-circle-flag" title="علم ${escapeHtml(dest.nameAr || '')}">
              ${flagSvg}
            </div>

            <div class="faq-dest-row-info">
              <div class="faq-dest-row-name">${escapeHtml(dest.nameAr || key)}</div>
              <div class="faq-dest-row-sub">${escapeHtml(subText)}</div>
              <div class="faq-dest-row-badge-wrap">
                ${badgeHtml}
              </div>
            </div>
          </div>

          <!-- Left: Actions + Circular Chevron -->
          <div class="faq-dest-row-left">
            <div class="faq-dest-row-actions">
              <button type="button" class="btn-faq-row-tool btn-faq-row-edit" data-edit-dest-key="${key}" onclick="event.stopPropagation(); if(window.openFaqDestModal) window.openFaqDestModal('${key}');" title="تعديل بيانات الوجهة (الاسم، الغلاف، العلم)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                <span>تعديل</span>
              </button>
              <button type="button" class="btn-faq-row-tool btn-faq-row-delete" data-delete-dest-key="${key}" title="حذف هذه الوجهة بالكامل">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                <span>حذف</span>
              </button>
            </div>

            <button type="button" class="faq-dest-circle-btn ${isSelected ? 'is-active' : ''}" data-select-dest-key="${key}" onclick="event.stopPropagation(); if(window.openFaqDestModal) window.openFaqDestModal('${key}');" title="${isSelected ? 'الوجهة المحددة حالياً' : 'تحديد وتعديل أسئلة هذه الوجهة'}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
          </div>

        </div>
      `;
    }).join('');

    // Attach Click Events to Row Cards & Action Buttons
    grid.querySelectorAll('.faq-dest-row-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Prevent trigger if clicking on delete tool button
        if (e.target.closest('.btn-faq-row-delete')) {
          return;
        }
        const key = card.getAttribute('data-dest-key');
        openFaqDestModal(key);
      });
    });

    // Edit Destination button trigger
    grid.querySelectorAll('.btn-faq-row-edit').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.getAttribute('data-edit-dest-key');
        openFaqDestModal(key);
      });
    });

    // Chevron circle button trigger
    grid.querySelectorAll('.faq-dest-circle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = btn.getAttribute('data-select-dest-key');
        openFaqDestModal(key);
      });
    });

    // Delete Destination trigger
    grid.querySelectorAll('.btn-faq-row-delete').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const key = btn.getAttribute('data-delete-dest-key');
        const dest = faqDestinations[key];
        if (!dest) return;
        if (confirm(`هل أنت متأكد من حذف وجهة "${dest.nameAr}" وجميع أسئلتها وقالبها من صفحة الأسئلة الشائعة؟`)) {
          try {
            const response = await fetch(`api/faq.php?slug=${encodeURIComponent(key)}`, { method: 'DELETE' });
            const result = await response.json();
            if (!response.ok || !result.success) {
              throw new Error(result.error || 'فشل حذف واجهة الأسئلة الشائعة');
            }
          } catch (error) {
            console.error('FAQ delete error:', error);
            alert('تعذر حذف الواجهة من قاعدة البيانات. حاول مرة أخرى.');
            return;
          }
          delete faqDestinations[key];
          showToast(`تم حذف وجهة ${dest.nameAr} بنجاح`);
          const remainingKeys = Object.keys(faqDestinations);
          if (remainingKeys.length > 0) {
            currentActiveFaqDestKey = remainingKeys[0];
          }
          renderFaqAdmin();
        }
      });
    });
  }


  // ==================== STATE FOR DESTINATION MODAL QUESTIONS ====================
  let modalFaqQuestionsState = [];
  let currentModalFaqDestKey = '';

  // Render Questions list inside the Destination Modal
  function renderModalFaqQuestions() {
    const list = document.getElementById('faqModalQuestionsList');
    const countBadge = document.getElementById('faqModalQuestionsCount');
    if (!list) return;

    if (countBadge) countBadge.textContent = modalFaqQuestionsState.length;

    if (modalFaqQuestionsState.length === 0) {
      list.innerHTML = `
        <div style="padding: 22px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(223, 180, 110, 0.25); border-radius: 10px; text-align: center; color: var(--text-muted); font-size: 0.88rem;">
          لا توجد أسئلة مضافة لهذه الوجهة حتى الآن. اضغط على زر "إضافة سؤال لهذه الوجهة" بالأعلى لإضافة سؤال.
        </div>
      `;
      return;
    }

    list.innerHTML = modalFaqQuestionsState.map((item, idx) => {
      const qNum = String(idx + 1).padStart(2, '0');
      const isFirst = idx === 0;
      const isLast = idx === modalFaqQuestionsState.length - 1;

      return `
        <div class="faq-admin-q-item">
          <div class="faq-admin-q-left">
            <span class="faq-admin-q-num">${qNum}</span>
            <div class="faq-admin-q-content">
              <div class="faq-admin-q-title">${escapeHtml(item.q || '')}</div>
              ${(item.qEn || item.q_en) ? `<div class="faq-admin-q-title-en" style="font-size: 0.82rem; color: var(--gold); margin-top: 2px;" dir="ltr">${escapeHtml(item.qEn || item.q_en)}</div>` : ''}
              <div class="faq-admin-q-answer">${escapeHtml(item.a || '')}</div>
              ${(item.aEn || item.a_en) ? `<div class="faq-admin-q-answer-en" style="font-size: 0.78rem; color: var(--text-muted); margin-top: 2px;" dir="ltr">${escapeHtml(item.aEn || item.a_en)}</div>` : ''}
            </div>
          </div>

          <div class="faq-admin-q-actions">
            <button type="button" class="btn-faq-action btn-move-modal-q-up" data-q-idx="${idx}" title="تحريك لأعلى" ${isFirst ? 'disabled style="opacity:0.3;cursor:not-allowed;"' : ''}>
              ▲
            </button>
            <button type="button" class="btn-faq-action btn-move-modal-q-down" data-q-idx="${idx}" title="تحريك لأسفل" ${isLast ? 'disabled style="opacity:0.3;cursor:not-allowed;"' : ''}>
              ▼
            </button>
            <button type="button" class="btn-faq-action btn-edit-modal-q" data-q-idx="${idx}" title="تعديل هذا السؤال">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </button>
            <button type="button" class="btn-faq-action btn-delete btn-delete-modal-q" data-q-idx="${idx}" title="حذف هذا السؤال">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Attach question actions inside destination modal
    list.querySelectorAll('.btn-edit-modal-q').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-q-idx'), 10);
        openInlineQForm(idx);
      });
    });

    list.querySelectorAll('.btn-delete-modal-q').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-q-idx'), 10);
        const item = modalFaqQuestionsState[idx];
        if (!item) return;
        if (confirm(`هل أنت متأكد من حذف سؤال "${item.q}"؟`)) {
          modalFaqQuestionsState.splice(idx, 1);
          closeInlineQForm();
          renderModalFaqQuestions();
        }
      });
    });

    list.querySelectorAll('.btn-move-modal-q-up').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-q-idx'), 10);
        if (idx > 0) {
          const temp = modalFaqQuestionsState[idx];
          modalFaqQuestionsState[idx] = modalFaqQuestionsState[idx - 1];
          modalFaqQuestionsState[idx - 1] = temp;
          renderModalFaqQuestions();
        }
      });
    });

    list.querySelectorAll('.btn-move-modal-q-down').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute('data-q-idx'), 10);
        if (idx < modalFaqQuestionsState.length - 1) {
          const temp = modalFaqQuestionsState[idx];
          modalFaqQuestionsState[idx] = modalFaqQuestionsState[idx + 1];
          modalFaqQuestionsState[idx + 1] = temp;
          renderModalFaqQuestions();
        }
      });
    });
  }

  // ==================== INLINE QUESTION FORM CONTROLS ====================
  const btnToggleAddFaqQuestion = document.getElementById('btnToggleAddFaqQuestion');
  const faqInlineQBox = document.getElementById('faqInlineQBox');
  const faqInlineQTitle = document.getElementById('faqInlineQTitle');
  const faqInlineQEditIdx = document.getElementById('faqInlineQEditIdx');
  const faqInlineInputQ = document.getElementById('faqInlineInputQ');
  const faqInlineInputQEn = document.getElementById('faqInlineInputQEn');
  const faqInlineInputA = document.getElementById('faqInlineInputA');
  const faqInlineInputAEn = document.getElementById('faqInlineInputAEn');
  const btnSaveInlineQ = document.getElementById('btnSaveInlineQ');
  const btnSaveInlineQText = document.getElementById('btnSaveInlineQText');
  const btnCancelInlineQ = document.getElementById('btnCancelInlineQ');
  const btnCancelInlineQTop = document.getElementById('btnCancelInlineQTop');

  function openInlineQForm(editIdx = -1) {
    if (!faqInlineQBox) return;
    if (faqInlineQEditIdx) faqInlineQEditIdx.value = editIdx;

    if (editIdx >= 0 && modalFaqQuestionsState[editIdx]) {
      const itm = modalFaqQuestionsState[editIdx];
      if (faqInlineQTitle) faqInlineQTitle.textContent = `تعديل السؤال #${editIdx + 1}`;
      if (btnSaveInlineQText) btnSaveInlineQText.textContent = 'تحديث السؤال';
      if (faqInlineInputQ) faqInlineInputQ.value = itm.q || '';
      if (faqInlineInputQEn) faqInlineInputQEn.value = itm.qEn || itm.q_en || '';
      if (faqInlineInputA) faqInlineInputA.value = itm.a || '';
      if (faqInlineInputAEn) faqInlineInputAEn.value = itm.aEn || itm.a_en || '';
    } else {
      if (faqInlineQTitle) faqInlineQTitle.textContent = 'إضافة سؤال جديد';
      if (btnSaveInlineQText) btnSaveInlineQText.textContent = 'إضافة السؤال للقائمة';
      if (faqInlineInputQ) faqInlineInputQ.value = '';
      if (faqInlineInputQEn) faqInlineInputQEn.value = '';
      if (faqInlineInputA) faqInlineInputA.value = '';
      if (faqInlineInputAEn) faqInlineInputAEn.value = '';
    }

    faqInlineQBox.style.display = 'block';
    if (faqInlineInputQ) setTimeout(() => faqInlineInputQ.focus(), 60);
  }

  function closeInlineQForm() {
    if (!faqInlineQBox) return;
    faqInlineQBox.style.display = 'none';
    if (faqInlineInputQ) faqInlineInputQ.value = '';
    if (faqInlineInputQEn) faqInlineInputQEn.value = '';
    if (faqInlineInputA) faqInlineInputA.value = '';
    if (faqInlineInputAEn) faqInlineInputAEn.value = '';
    if (faqInlineQEditIdx) faqInlineQEditIdx.value = '-1';
  }

  if (btnToggleAddFaqQuestion) {
    btnToggleAddFaqQuestion.addEventListener('click', (e) => {
      e.stopPropagation();
      if (faqInlineQBox && faqInlineQBox.style.display !== 'none' && faqInlineQEditIdx && faqInlineQEditIdx.value === '-1') {
        closeInlineQForm();
      } else {
        openInlineQForm(-1);
      }
    });
  }

  if (btnCancelInlineQ) btnCancelInlineQ.addEventListener('click', closeInlineQForm);
  if (btnCancelInlineQTop) btnCancelInlineQTop.addEventListener('click', closeInlineQForm);

  if (btnSaveInlineQ) {
    btnSaveInlineQ.addEventListener('click', () => {
      const qVal = faqInlineInputQ ? faqInlineInputQ.value.trim() : '';
      const qEnVal = faqInlineInputQEn ? faqInlineInputQEn.value.trim() : '';
      const aVal = faqInlineInputA ? faqInlineInputA.value.trim() : '';
      const aEnVal = faqInlineInputAEn ? faqInlineInputAEn.value.trim() : '';

      if (!qVal || !aVal) {
        alert('يرجى كتابة نص السؤال والإجابة');
        return;
      }

      const qObj = { q: qVal, a: aVal };
      if (qEnVal) qObj.qEn = qEnVal;
      if (aEnVal) qObj.aEn = aEnVal;

      const editIdx = parseInt(faqInlineQEditIdx ? faqInlineQEditIdx.value : '-1', 10);
      if (editIdx >= 0 && modalFaqQuestionsState[editIdx]) {
        modalFaqQuestionsState[editIdx] = { ...modalFaqQuestionsState[editIdx], ...qObj };
        showToast('تم تحديث السؤال بنجاح');
      } else {
        modalFaqQuestionsState.push(qObj);
        showToast('تمت إضافة السؤال للقائمة بنجاح');
      }

      closeInlineQForm();
      renderModalFaqQuestions();
    });
  }

  // ==================== MAIN MODAL: DESTINATION & QUESTIONS ADD / EDIT ====================
  const faqDestModal = document.getElementById('faqDestModal');
  const btnCloseFaqDestModal = document.getElementById('btnCloseFaqDestModal');
  const btnCancelFaqDestModal = document.getElementById('btnCancelFaqDestModal');
  const faqDestModalBackdrop = document.getElementById('faqDestModalBackdrop');
  const faqDestModalForm = document.getElementById('faqDestModalForm');
  const faqDestModalEditKey = document.getElementById('faqDestModalEditKey');
  const faqDestModalNameAr = document.getElementById('faqDestModalNameAr');
  const faqDestModalNameEn = document.getElementById('faqDestModalNameEn');
  const faqDestModalRegion = document.getElementById('faqDestModalRegion');
  const faqDestModalRegionEn = document.getElementById('faqDestModalRegionEn');
  const faqCustomFlagContainer = document.getElementById('faqCustomFlagContainer');
  const faqDestFlagFileInput = document.getElementById('faqDestFlagFileInput');
  const btnTriggerFlagUpload = document.getElementById('btnTriggerFlagUpload');
  const btnRemoveCustomFlag = document.getElementById('btnRemoveCustomFlag');
  const faqDestCustomFlagInput = document.getElementById('faqDestCustomFlagInput');
  function updateFaqDestModalFlagPreview(val) {
    const flagBox = document.getElementById('faqDestModalFlagPreview');
    if (!flagBox) return;
    
    const flagVal = val ? String(val).trim() : '';
    if (flagVal) {
      flagBox.innerHTML = getAdminCountryFlagSvg({ customFlag: flagVal, nameAr: 'علم الواجهة' });
      if (btnRemoveCustomFlag) btnRemoveCustomFlag.style.display = 'inline-block';
    } else {
      flagBox.innerHTML = getAdminCountryFlagSvg('custom', 'علم افتراضي');
      if (btnRemoveCustomFlag) btnRemoveCustomFlag.style.display = 'none';
    }
  }

  if (btnTriggerFlagUpload && faqDestFlagFileInput) {
    btnTriggerFlagUpload.addEventListener('click', () => faqDestFlagFileInput.click());
  }

  if (faqDestFlagFileInput) {
    faqDestFlagFileInput.addEventListener('change', () => {
      const file = faqDestFlagFileInput.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const dataUrl = e.target.result;
          if (faqDestCustomFlagInput) faqDestCustomFlagInput.value = dataUrl;
          updateFaqDestModalFlagPreview(dataUrl);
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (btnRemoveCustomFlag) {
    btnRemoveCustomFlag.addEventListener('click', () => {
      if (faqDestCustomFlagInput) faqDestCustomFlagInput.value = '';
      if (faqDestFlagFileInput) faqDestFlagFileInput.value = '';
      btnRemoveCustomFlag.style.display = 'none';
      updateFaqDestModalFlagPreview('');
    });
  }

  if (faqDestCustomFlagInput) {
    faqDestCustomFlagInput.addEventListener('input', () => {
      const v = faqDestCustomFlagInput.value.trim();
      updateFaqDestModalFlagPreview(v);
    });
  }

  function openFaqDestModal(editKey = null) {
    if (!faqDestModal) return;
    currentModalFaqDestKey = editKey || '';
    if (faqDestModalEditKey) faqDestModalEditKey.value = currentModalFaqDestKey;

    closeInlineQForm();

    const isEdit = Boolean(editKey && faqDestinations[editKey]);
    const modalTitle = document.getElementById('faqDestModalTitle');
    const modalSub = document.getElementById('faqDestModalSubtitle');
    const submitBtnText = document.getElementById('btnSaveFaqDestText');

    if (isEdit) {
      const d = faqDestinations[editKey];
      if (modalTitle) modalTitle.textContent = `تعديل واجهة (${d.nameAr}) والأسئلة`;
      if (modalSub) modalSub.textContent = `تعديل بيانات الواجهة، العلم، والأسئلة الشائعة الخاصة بها`;
      if (submitBtnText) submitBtnText.textContent = 'حفظ التعديلات على الواجهة والأسئلة';

      if (faqDestModalNameAr) faqDestModalNameAr.value = d.nameAr || '';
      if (faqDestModalNameEn) faqDestModalNameEn.value = d.nameEn || d.name_en || '';
      if (faqDestModalRegion) faqDestModalRegion.value = d.region || d.tagline || '';
      if (faqDestModalRegionEn) faqDestModalRegionEn.value = d.regionEn || d.region_en || d.taglineEn || d.tagline_en || '';
      
      const flagVal = d.customFlag || '';
      if (faqDestCustomFlagInput) faqDestCustomFlagInput.value = flagVal;
      if (flagVal) {
        updateFaqDestModalFlagPreview(flagVal);
      } else {
        const cCode = d.countryCode || editKey || 'custom';
        const flagBox = document.getElementById('faqDestModalFlagPreview');
        if (flagBox) flagBox.innerHTML = getAdminCountryFlagSvg(cCode, d.nameAr || 'علم');
        if (btnRemoveCustomFlag) btnRemoveCustomFlag.style.display = 'none';
      }

      modalFaqQuestionsState = Array.isArray(d.questions) ? JSON.parse(JSON.stringify(d.questions)) : [];
    } else {
      if (modalTitle) modalTitle.textContent = 'إضافة واجهة جديدة وأسئلتها';
      if (modalSub) modalSub.textContent = 'أدخل اسم الواجهة، المنطقة، العلم، والأسئلة الشائعة';
      if (submitBtnText) submitBtnText.textContent = 'حفظ الواجهة والأسئلة';

      if (faqDestModalNameAr) faqDestModalNameAr.value = '';
      if (faqDestModalNameEn) faqDestModalNameEn.value = '';
      if (faqDestModalRegion) faqDestModalRegion.value = '';
      if (faqDestModalRegionEn) faqDestModalRegionEn.value = '';
      
      if (faqDestCustomFlagInput) faqDestCustomFlagInput.value = '';
      if (faqDestFlagFileInput) faqDestFlagFileInput.value = '';
      updateFaqDestModalFlagPreview('');

      modalFaqQuestionsState = [];
    }

    renderModalFaqQuestions();

    faqDestModal.style.display = 'flex';
    faqDestModal.classList.add('is-active', 'active');
    faqDestModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (faqDestModalNameAr) setTimeout(() => faqDestModalNameAr.focus(), 60);
  }

  function closeFaqDestModal() {
    if (!faqDestModal) return;
    faqDestModal.classList.remove('is-active', 'active');
    faqDestModal.setAttribute('aria-hidden', 'true');
    faqDestModal.style.display = 'none';
    document.body.style.overflow = '';
    closeInlineQForm();
  }

  window.openFaqDestModal = openFaqDestModal;
  window.closeFaqDestModal = closeFaqDestModal;

  if (btnCloseFaqDestModal) btnCloseFaqDestModal.addEventListener('click', closeFaqDestModal);
  if (btnCancelFaqDestModal) btnCancelFaqDestModal.addEventListener('click', closeFaqDestModal);
  if (faqDestModalBackdrop) faqDestModalBackdrop.addEventListener('click', closeFaqDestModal);

  if (faqDestModalForm) {
    faqDestModalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const editKey = faqDestModalEditKey ? faqDestModalEditKey.value.trim() : '';
      const nameAr = faqDestModalNameAr ? faqDestModalNameAr.value.trim() : '';
      const nameEn = faqDestModalNameEn ? faqDestModalNameEn.value.trim() : '';
      const region = faqDestModalRegion ? faqDestModalRegion.value.trim() : '';
      const regionEn = faqDestModalRegionEn ? faqDestModalRegionEn.value.trim() : '';
      const customFlagVal = faqDestCustomFlagInput ? faqDestCustomFlagInput.value.trim() : '';
      const finalCustomFlag = customFlagVal;
      const existingDest = editKey ? faqDestinations[editKey] : null;
      const countryCode = finalCustomFlag ? 'custom' : (existingDest?.countryCode || 'custom');
      if (!nameAr) {
        alert('يرجى إدخال اسم الواجهة');
        return;
      }

      const key = editKey || `dest_${Date.now()}`;

      const destinationData = {
        id: key,
        nameAr: nameAr,
        nameEn: nameEn || (editKey && faqDestinations[editKey]?.nameEn ? faqDestinations[editKey].nameEn : nameAr),
        region: region || nameAr,
        regionEn: regionEn || nameEn || nameAr,
        tagline: region || nameAr,
        taglineEn: regionEn || nameEn || nameAr,
        heroDesc: `أهم الأسئلة والإجابات لمساعدتك في التخطيط لرحلتك إلى ${nameAr}`,
        heroDescEn: `Essential questions and answers to help you plan your journey to ${nameEn || nameAr}`,
        countryCode: countryCode,
        customFlag: finalCustomFlag,
        questions: [...modalFaqQuestionsState]
      };

      try {
        if (finalCustomFlag.startsWith('data:image/')) {
          const response = await fetch(finalCustomFlag);
          const blob = await response.blob();
          const file = new File([blob], `faq-flag-${key}`, { type: blob.type });
          const formData = new FormData();
          formData.append('file', file);
          const uploadResponse = await fetch('api/upload.php', { method: 'POST', body: formData });
          const uploadResult = await uploadResponse.json();
          if (!uploadResponse.ok || !uploadResult.success || !uploadResult.data?.url) {
            throw new Error('فشل رفع علم الواجهة');
          }
          destinationData.customFlag = uploadResult.data.url;
          destinationData.countryCode = 'custom';
        }

        const saveResponse = await fetch('api/faq.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(destinationData)
        });
        const saveResult = await saveResponse.json();
        if (!saveResponse.ok || !saveResult.success) {
          throw new Error(saveResult.error || 'فشل حفظ واجهة الأسئلة الشائعة');
        }
        faqDestinations[key] = destinationData;
        faqDestinations[key] = destinationData;
      } catch (error) {
        console.error('FAQ save error:', error);
        alert('تعذر حفظ التعديل على الخادم. تأكد من اتصال قاعدة البيانات ثم حاول مرة أخرى.');
        return;
      }

      if (editKey) {
        showToast(`تم حفظ تعديلات واجهة "${nameAr}" وأسئلتها بنجاح`);
      } else {
        showToast(`تمت إضافة واجهة "${nameAr}" وأسئلتها بنجاح`);
      }

      currentActiveFaqDestKey = key;
      renderFaqAdmin();
      closeFaqDestModal();
    });
  }

  const btnAddNewFaqDest = document.getElementById('btnAddNewFaqDest');
  if (btnAddNewFaqDest) {
    btnAddNewFaqDest.addEventListener('click', () => {
      openFaqDestModal(null);
    });
  }

  // Admin Logout Handler
  const btnAdminLogout = document.getElementById('btnAdminLogout');
  if (btnAdminLogout) {
    btnAdminLogout.addEventListener('click', () => {
      if (confirm('هل ترغب بتسجيل الخروج من لوحة التحكم؟')) {
        sessionStorage.removeItem('royal_admin_auth');
        fetch('api/auth.php?action=logout')
          .finally(() => {
            window.location.replace('login.html');
          });
      }
    });
  }

});
