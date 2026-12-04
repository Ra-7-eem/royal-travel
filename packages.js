/**
 * ROYAL TRAVEL & TOURISM (رويال للسياحة والسفر)
 * Packages & Offers Page Controller (packages.js) - v6.0
 * Interactive 4-tab accordion modal, hotel photo carousel, and policies
 */

document.addEventListener('DOMContentLoaded', () => {

  // Detailed Data Dictionary for Packages (Populated dynamically from MySQL Database)
  let PACKAGES_DATA = {};

  // State
  let currentPackage = '';
  let currentGalleryIndex = 0;
  let activeGallery = [];

  function formatDisplayDate(dateStr) {
    if (!dateStr) return '';
    const str = String(dateStr).trim();
    const m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) {
      return `${parseInt(m[3], 10)}.${parseInt(m[2], 10)}.${m[1]}`;
    }
    return str;
  }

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

  // Parse database offer row into rich package model
  function parseOfferToPackage(o) {
    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');
    const key = o.id || o.offer_key || ('pkg_' + (o.db_id || Math.random().toString(36).substr(2, 6)));
    const isTransit = (o.flightType === 'ترانزيت' || o.flightType === 'transit' || o.flightType === 'Transit');

    // Smart flight text localizer
    function locText(arVal, enVal) {
      if (!isEn) return arVal || '';
      if (enVal && String(enVal).trim()) return String(enVal).trim();
      if (!arVal) return '';
      let s = String(arVal).trim();
      const months = {
        'يناير': 'Jan', 'فبراير': 'Feb', 'مارس': 'Mar', 'أبريل': 'Apr', 'ابريل': 'Apr',
        'مايو': 'May', 'يونيو': 'Jun', 'يوليو': 'Jul', 'أغسطس': 'Aug', 'اغسطس': 'Aug',
        'سبتمبر': 'Sep', 'أكتوبر': 'Oct', 'اكتوبر': 'Oct', 'نوفمبر': 'Nov', 'ديسمبر': 'Dec'
      };
      for (const [arM, enM] of Object.entries(months)) {
        s = s.replace(new RegExp(arM, 'g'), enM);
      }
      s = s.replace(/ساعتان|ساعتين/g, '2h')
           .replace(/(\d+)\s*ساعات?/g, '$1h')
           .replace(/ساعة/g, '1h')
           .replace(/(\d+)\s*(?:دقائق|دقيقة)/g, '$1m')
           .replace(/\s*و\s*/g, ' ');
      return s;
    }

    // Flight Cards
    let flightCards = [];
    if (isTransit) {
      flightCards = [
        {
          tag: isEn ? 'Departure - Leg 1' : 'الذهاب - الرحلة الأولى',
          rightLabel: isEn ? 'Dept Airport' : 'مطار الإقلاع',
          rightCode: o.transitLeg1From || 'TLV',
          leftLabel: isEn ? 'Arr Airport' : 'مطار الهبوط',
          leftCode: o.transitLeg1To || 'ADD',
          leftTransit: true,
          subDate: locText(o.transitLeg1Date, o.transitLeg1DateEn),
          subTime: o.transitLeg1Time || '',
          subDuration: locText(o.transitLeg1Duration, o.transitLeg1DurationEn)
        },
        {
          tag: isEn ? 'Departure - Leg 2' : 'الذهاب - الرحلة الثانية',
          rightLabel: isEn ? 'Dept Airport' : 'مطار الإقلاع',
          rightCode: o.transitLeg2From || 'ADD',
          rightTransit: true,
          leftLabel: isEn ? 'Arr Airport' : 'مطار الهبوط',
          leftCode: o.transitLeg2To || 'MRU',
          subDate: locText(o.transitLeg2Date, o.transitLeg2DateEn),
          subTime: o.transitLeg2Time || '',
          subDuration: locText(o.transitLeg2Duration, o.transitLeg2DurationEn)
        },
        {
          tag: isEn ? 'Return - Leg 1' : 'العودة - الرحلة الأولى',
          rightLabel: isEn ? 'Dept Airport' : 'مطار الإقلاع',
          rightCode: o.transitLeg3From || 'MRU',
          leftLabel: isEn ? 'Arr Airport' : 'مطار الهبوط',
          leftCode: o.transitLeg3To || 'ADD',
          leftTransit: true,
          subDate: locText(o.transitLeg3Date, o.transitLeg3DateEn),
          subTime: o.transitLeg3Time || '',
          subDuration: locText(o.transitLeg3Duration, o.transitLeg3DurationEn)
        },
        {
          tag: isEn ? 'Return - Leg 2' : 'العودة - الرحلة الثانية',
          rightLabel: isEn ? 'Dept Airport' : 'مطار الإقلاع',
          rightCode: o.transitLeg4From || 'ADD',
          rightTransit: true,
          leftLabel: isEn ? 'Arr Airport' : 'مطار الهبوط',
          leftCode: o.transitLeg4To || 'TLV',
          subDate: locText(o.transitLeg4Date, o.transitLeg4DateEn),
          subTime: o.transitLeg4Time || '',
          subDuration: locText(o.transitLeg4Duration, o.transitLeg4DurationEn)
        }
      ];
    } else {
      const deptDate = locText(o.directDeptDate, o.directDeptDateEn);
      const deptTime = o.directDeptTime || '';
      const deptDuration = locText(o.directDeptDuration || o.directFlightDuration, o.directDeptDurationEn || o.directFlightDurationEn);

      const retDate = locText(o.directRetDate, o.directRetDateEn);
      const retTime = o.directRetTime || '';
      const retDuration = locText(o.directRetDuration || o.directFlightDuration, o.directRetDurationEn || o.directFlightDurationEn);

      flightCards = [
        {
          tag: isEn ? 'Departure Flight' : 'رحلة الذهاب',
          rightLabel: isEn ? 'Dept Airport' : 'مطار الإقلاع',
          rightCode: o.directDeptFrom || 'TLV',
          leftLabel: isEn ? 'Arr Airport' : 'مطار الهبوط',
          leftCode: o.directDeptTo || (o.destName && o.destName.includes('زنجبار') ? 'ZNZ' : (o.destName && o.destName.includes('موريشيوس') ? 'MRU' : 'BUS')),
          subDate: deptDate,
          subTime: deptTime,
          subDuration: deptDuration,
          pillTime: (!deptDate && !deptDuration && deptTime) ? `${deptTime} ${isEn ? 'Dept' : 'ذهاب'}` : '',
          typeBadge: isEn ? 'Direct' : 'مباشر'
        },
        {
          tag: isEn ? 'Return Flight' : 'رحلة العودة',
          rightLabel: isEn ? 'Dept Airport' : 'مطار الإقلاع',
          rightCode: o.directRetFrom || o.directDeptTo || (o.destName && o.destName.includes('زنجبار') ? 'ZNZ' : (o.destName && o.destName.includes('موريشيوس') ? 'MRU' : 'BUS')),
          leftLabel: isEn ? 'Arr Airport' : 'مطار الهبوط',
          leftCode: o.directRetTo || 'TLV',
          subDate: retDate,
          subTime: retTime,
          subDuration: retDuration,
          pillTime: (!retDate && !retDuration && retTime) ? `${retTime} ${isEn ? 'Return' : 'عودة'}` : '',
          typeBadge: isEn ? 'Direct' : 'مباشر'
        }
      ];
    }

    // Flight Rows
    let flightRows = [];
    if (isTransit) {
      flightRows.push({ label: isEn ? 'Flight Type' : 'نوع الطيران', val: isEn ? 'Transit' : 'ترانزيت' });
      if (o.airline) flightRows.push({ label: isEn ? 'Airline' : 'شركة الطيران', val: o.airline });
      const layover = locText(o.transitTotalLayover, o.transitTotalLayoverEn);
      if (layover) flightRows.push({ label: isEn ? 'Transit Layover' : 'مدة الترانزيت', val: layover });
      const flightTot = locText(o.transitTotalFlight, o.transitTotalFlightEn);
      if (flightTot) flightRows.push({ label: isEn ? 'Flight Time' : 'مدة الطيران', val: flightTot });
      flightRows.push({ label: isEn ? 'Baggage' : 'وزن الحقيبة', val: (o.baggage ? `${o.baggage} ${isEn ? 'kg' : 'كيلو'}` : (isEn ? '23 kg' : '23 كيلو')) });
      if (o.handBaggage) flightRows.push({ label: isEn ? 'Hand Baggage' : 'حقيبة اليد', val: `${o.handBaggage} ${isEn ? 'kg' : 'كيلو'}` });
      flightRows.push({ label: isEn ? 'Airport Transfer' : 'التوصيل من وإلى المطار', val: isEn ? (o.transfer === 'غير متوفر' ? 'Not included' : 'Included') : (o.transfer || 'متوفر') });
    } else {
      flightRows.push({ label: isEn ? 'Flight Type' : 'نوع الطيران', val: isEn ? 'Direct' : 'مباشر' });
      if (o.airline) flightRows.push({ label: isEn ? 'Airline' : 'شركة الطيران', val: o.airline });
      const directDuration = locText(o.directFlightDuration || o.directDeptDuration || '', o.directFlightDurationEn || o.directDeptDurationEn || '');
      if (directDuration) flightRows.push({ label: isEn ? 'Flight Duration' : 'مدة الرحلة', val: directDuration });
      flightRows.push({ label: isEn ? 'Baggage' : 'وزن الحقيبة', val: (o.baggage ? `${o.baggage} ${isEn ? 'kg' : 'كيلو'}` : (isEn ? '20 kg' : '20 كيلو')) });
      if (o.handBaggage) flightRows.push({ label: isEn ? 'Hand Baggage' : 'حقيبة اليد', val: `${o.handBaggage} ${isEn ? 'kg' : 'كيلو'}` });
      flightRows.push({ label: isEn ? 'Airport Transfer' : 'التوصيل من وإلى المطار', val: isEn ? (o.transfer === 'غير متوفر' ? 'Not included' : 'Included') : (o.transfer || 'متوفر') });
    }

    let cleanCoverImg = o.coverImg || '';
    if (cleanCoverImg.includes('assets/views')) {
      cleanCoverImg = '';
    }
    let cleanHotelImages = Array.isArray(o.hotelImages) ? o.hotelImages.filter(img => img && !img.includes('assets/views')) : [];

    // Process Hotels List (Multilingual support for multiple hotels per package)
    let hotelsList = [];
    const rawHList = Array.isArray(o.hotelsList) && o.hotelsList.length > 0 
      ? o.hotelsList 
      : (Array.isArray(o.hotels_list) && o.hotels_list.length > 0 ? o.hotels_list : []);
    if (rawHList.length > 0) {
      hotelsList = rawHList.map(h => ({
        ...h,
        dateFrom: h.dateFrom || h.date_from || '',
        dateTo: h.dateTo || h.date_to || ''
      }));
    } else {
      hotelsList = [
        {
          name: (isEn && o.hotelNameEn) ? o.hotelNameEn : (o.hotelName || (isEn ? 'Featured Hotel' : 'فندق الإقامة')),
          nameAr: o.hotelNameAr || o.hotelName || '',
          nameEn: o.hotelNameEn || '',
          roomType: (isEn && o.roomTypeEn) ? o.roomTypeEn : (o.roomType || (isEn ? 'Standard Room' : 'غرفة مميزة')),
          roomTypeAr: o.roomTypeAr || o.roomType || '',
          roomTypeEn: o.roomTypeEn || '',
          dateFrom: o.dateFrom || '',
          dateTo: o.dateTo || '',
          stars: Number(o.stars) || 5,
          images: cleanHotelImages.length > 0 ? cleanHotelImages : (cleanCoverImg ? [cleanCoverImg] : [])
        }
      ];
    }

    let hotelGallery = [];
    if (cleanHotelImages.length > 0) {
      hotelGallery = cleanHotelImages.map((src, i) => ({ src, caption: `${isEn ? 'Hotel Photo' : 'صورة فندق'} ${o.hotelName || ''} (${i+1})` }));
    } else if (cleanCoverImg) {
      hotelGallery = [{ src: cleanCoverImg, caption: o.hotelName || '' }];
    }

    return {
      id: key,
      title: isEn ? `${o.destName || ''} Package` : `عرض ${o.destName || ''}`,
      subtitle: isEn ? 'Package details & hotel photos' : 'تفاصيل الباقة وصور الفندق',
      destName: o.destName || '',
      dateFrom: formatDisplayDate(o.dateFrom),
      dateTo: formatDisplayDate(o.dateTo),
      days: String(o.days || '7'),
      nights: String(o.nights || '6'),
      hotelName: o.hotelName || (isEn ? 'Featured Hotel' : 'فندق الإقامة'),
      stars: '★'.repeat(Number(o.stars) || 5),
      roomType: o.roomType || (isEn ? 'Standard Room' : 'غرفة مميزة'),
      coverImg: cleanCoverImg,
      hotelGallery,
      hotelsList,
      flightCards,
      hasSummaryPills: false,
      sumPillDept: '',
      sumPillReturn: '',
      flightRows,
      boxLabel: isEn ? 'Price per person' : 'السعر للفرد',
      boxSub: o.priceSub || (isEn ? (isTransit ? 'Including hotel stay & taxes' : 'Per person in a double room') : (isTransit ? 'شامل الإيواء بالفندق والضريبة' : 'للفرد الواحد بالغرفة الزوجية')),
      price: Number(o.price || 0).toLocaleString(),
      priceSub: o.priceSub || (isEn ? (isTransit ? 'Including hotel stay & taxes' : 'Per person in a double room') : (isTransit ? 'شامل الإيواء بالفندق والضريبة' : 'للفرد الواحد بالغرفة الزوجية')),
      servicesList: Array.isArray(o.servicesList) ? o.servicesList : [],
      cancelTerms: (() => {
        let rawCancel = o.cancelTerms !== undefined ? o.cancelTerms : o.cancel_terms;
        if (typeof rawCancel === 'string') {
          try {
            const parsed = JSON.parse(rawCancel);
            if (Array.isArray(parsed)) rawCancel = parsed;
          } catch (e) {}
        }
        return Array.isArray(rawCancel) ? rawCancel.filter(Boolean) : [];
      })()
    };
  }

  // Render cards grid dynamically
  function renderPackagesCardsGrid(offers) {
    const gridEl = document.getElementById('packagesOffersCardsGrid');
    const counterEl = document.getElementById('offersCounterBadge');
    if (!gridEl) return;
    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');

    if (!Array.isArray(offers) || offers.length === 0) {
      gridEl.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 48px 20px; text-align: center; color: var(--gold-light); font-size: 1.05rem; background: rgba(14,25,41,0.5); border-radius: 16px; border: 1px dashed rgba(223,180,110,0.3);">
          <div style="font-size: 2rem; margin-bottom: 8px;">🌴</div>
          <div>${isEn ? 'No packages available at the moment. Check back soon!' : 'لا توجد عروض متاحة حالياً في قاعدة البيانات. يمكن إضافة عروض جديدة من لوحة التحكم.'}</div>
        </div>
      `;
      if (counterEl) counterEl.textContent = isEn ? '0 Offers' : '0 عروض متاحة';
      return;
    }

    if (counterEl) {
      counterEl.textContent = isEn ? `${offers.length} Offers Available` : `${offers.length} عروض متاحة`;
    }

    gridEl.innerHTML = offers.map(o => {
      const key = o.id || o.offer_key;
      const validCover = (o.coverImg && !o.coverImg.includes('assets/views')) ? o.coverImg : '';
      const mediaHtml = validCover
        ? `<img src="${validCover}" alt="${o.destName || (isEn ? 'Travel Offer' : 'عرض سياحي')}" class="offer-img">`
        : `
          <div class="offer-card-img-placeholder" style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 35%, #162438 0%, #0d1624 100%);color:var(--gold-primary);gap:8px;">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.75;">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:600;">${isEn ? 'Image coming soon' : 'صورة العرض قيد الإضافة'}</span>
          </div>
        `;

      const regionBadge = o.region ? `<span class="badge-country badge-georgia">${o.region}</span>` : '';
      const starsStr = '★'.repeat(Number(o.stars) || 5);
      const priceFmt = Number(o.price || 0).toLocaleString();
      const offerTitle = isEn ? `${o.destName || ''} Package` : `عرض ${o.destName || ''}`;
      const datesDuration = isEn 
        ? `${formatDisplayDate(o.dateFrom)} — ${formatDisplayDate(o.dateTo)}  |  ${o.days || ''} Days / ${o.nights || ''} Nights`
        : `${formatDisplayDate(o.dateFrom)} — ${formatDisplayDate(o.dateTo)}  |  ${o.days || ''} أيام / ${o.nights || ''} ليالي`;

      return `
        <article class="offer-card" data-package="${key}">
          <div class="offer-card-media">
            ${mediaHtml}
            <div class="offer-media-overlay"></div>
            ${regionBadge}
            <span class="badge-featured">${isEn ? 'Special Offer' : 'عرض خاص'}</span>
          </div>

          <div class="offer-card-body">
            <h3 class="offer-title">${offerTitle}</h3>
            <p class="offer-dates">${datesDuration}</p>
            
            <div class="offer-hotel-wrap">
              <span class="hotel-stars">${starsStr}</span>
              <span class="hotel-name">${o.hotelName || ''}${Array.isArray(o.hotelsList) && o.hotelsList.length > 1 ? ` (${isEn ? `+${o.hotelsList.length - 1} more` : `+${o.hotelsList.length - 1} فنادق`})` : ''}</span>
            </div>

            <button type="button" class="btn-cancel-terms" data-package="${key}">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <span>${isEn ? 'Cancellation Policy' : 'شروط الإلغاء'}</span>
            </button>
          </div>

          <div class="offer-card-footer">
            <div class="price-block">
              <span class="price-label">${isEn ? 'Starting from' : 'ابتداءً من'}</span>
              <div class="price-val-wrap">
                <span class="currency-symbol">₪</span>
                <span class="price-num">${priceFmt}</span>
              </div>
            </div>
            <button type="button" class="btn-offer-details" data-package="${key}">
              ${isEn ? 'Trip Details' : 'تفاصيل الرحلة'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  const DEFAULT_FALLBACK_OFFERS = [
    {
      id: 'batumi',
      offer_key: 'batumi',
      destName: 'باتومي، جورجيا',
      region: 'جورجيا',
      dateFrom: '2.12.2026',
      dateTo: '7.12.2026',
      days: '6',
      nights: '5',
      hotelName: 'Euphoria Hotel',
      stars: 5,
      roomType: 'غرفة ستاندر',
      price: '2850',
      currency: '₪',
      priceSub: 'للفرد الواحد بالغرفة الزوجية',
      flightType: 'مباشر',
      airline: 'الخطوط الجورجية',
      coverImg: 'assets/views/Georgia.jpeg',
      directDeptFrom: 'TLV',
      directDeptTo: 'BUS',
      directDeptDate: '2.12.2026',
      directDeptTime: '10:30',
      directFlightDuration: 'ساعتان و 20 دقيقة',
      directRetFrom: 'BUS',
      directRetTo: 'TLV',
      directRetDate: '7.12.2026',
      directRetTime: '16:45',
      baggage: '20',
      handBaggage: '7',
      transfer: 'متوفر',
      servicesList: ['فطور يومي مشمول', 'تنقلات خاصة من وإلى المطار', 'تأمين سفر', 'مرشد سياحي باللغة العربية'],
      cancelTerms: []
    },
    {
      id: 'mauritius',
      offer_key: 'mauritius',
      destName: 'موريشيوس',
      region: 'المحيط الهندي',
      dateFrom: '12.12.2026',
      dateTo: '19.12.2026',
      days: '8',
      nights: '7',
      hotelName: 'Veranda Palmar Beach Hotel',
      stars: 4,
      roomType: 'غرفة كومفورت',
      price: '8900',
      currency: '₪',
      priceSub: 'شامل الإيواء بالفندق والضريبة',
      flightType: 'ترانزيت',
      airline: 'طيران الإمارات',
      coverImg: 'assets/views/Mauritius.jpeg',
      transitLeg1From: 'TLV',
      transitLeg1To: 'DXB',
      transitLeg1Duration: '3 ساعات',
      transitLeg2From: 'DXB',
      transitLeg2To: 'MRU',
      transitLeg2Duration: '6 ساعات',
      transitLeg3From: 'MRU',
      transitLeg3To: 'DXB',
      transitLeg3Duration: '6 ساعات',
      transitLeg4From: 'DXB',
      transitLeg4To: 'TLV',
      transitLeg4Duration: '3 ساعات',
      transitTotalLayover: 'ساعتان و 30 دقيقة',
      transitTotalFlight: '9 ساعات',
      baggage: '23',
      handBaggage: '7',
      transfer: 'متوفر بسيارة خاصة',
      servicesList: ['إقامة شاملة كلياً All Inclusive', 'رياضات مائية شاطئية مجانية', 'استقبال وتوديع VIP'],
      cancelTerms: []
    },
    {
      id: 'zanzibar',
      offer_key: 'zanzibar',
      destName: 'زنجبار',
      region: 'تنزانيا',
      dateFrom: '15.12.2026',
      dateTo: '22.12.2026',
      days: '8',
      nights: '7',
      hotelName: 'Riu Jambo Resort',
      stars: 4,
      roomType: 'غرفة مطلة على المحيط',
      price: '7800',
      currency: '₪',
      priceSub: 'شامل كلياً وجبات ومشروبات 24 ساعة',
      flightType: 'ترانزيت',
      airline: 'الخطوط الإثيوبية',
      coverImg: 'assets/views/Zanzibar.jpeg',
      transitLeg1From: 'TLV',
      transitLeg1To: 'ADD',
      transitLeg1Duration: '4 ساعات',
      transitLeg2From: 'ADD',
      transitLeg2To: 'ZNZ',
      transitLeg2Duration: 'ساعتان و 40 دقيقة',
      transitLeg3From: 'ZNZ',
      transitLeg3To: 'ADD',
      transitLeg3Duration: 'ساعتان و 40 دقيقة',
      transitLeg4From: 'ADD',
      transitLeg4To: 'TLV',
      transitLeg4Duration: '4 ساعات',
      transitTotalLayover: 'ساعتان',
      transitTotalFlight: '6 ساعات و 40 دقيقة',
      baggage: '23',
      handBaggage: '7',
      transfer: 'متوفر',
      servicesList: ['وجبات ومشروبات مفتوحة 24 ساعة', 'شاطئ فيروزي خاص', 'أنشطة ترفيهية يومية'],
      cancelTerms: []
    }
  ];

  // Load offers from MySQL Backend
  function loadAndSyncOffers() {
    if (typeof fetch === 'function') {
      const curLang = (window.RoyalI18n && window.RoyalI18n.lang === 'en') ? 'en' : 'ar';
      fetch(`api/offers.php?lang=${curLang}`)
        .then(r => r.ok ? r.json() : null)
        .then(res => {
          if (res && res.success && Array.isArray(res.data)) {
            const liveOffers = res.data;
            PACKAGES_DATA = {};
            liveOffers.forEach(o => {
              const key = o.id || o.offer_key;
              if (key) PACKAGES_DATA[key] = parseOfferToPackage(o);
            });
            renderPackagesCardsGrid(liveOffers);
            if (liveOffers.length > 0) {
              currentPackage = liveOffers[0].id || liveOffers[0].offer_key;
            }
          }
        })
        .catch(err => {
          console.error('Backend API fetch error for offers:', err);
        });
    }
  }

  // Listen to language change to reload offers in active language
  window.addEventListener('royal:lang-change', () => {
    loadAndSyncOffers();
    if (detailsModal && detailsModal.classList.contains('is-active') && currentPackage) {
      renderPackageData(currentPackage);
    }
  });

  // Run initial load
  loadAndSyncOffers();

  // Modal DOM Elements
  const detailsModal = document.getElementById('tripDetailsModal');
  const detailsBackdrop = document.getElementById('tripDetailsBackdrop');
  const btnCloseDetails = document.getElementById('btnCloseTripDetails');
  const btnBookNow = document.getElementById('btnModalBookNow');

  const cancelModal = document.getElementById('cancellationModal');
  const cancelBackdrop = document.getElementById('cancelBackdrop');
  const btnCloseCancel = document.getElementById('btnCloseCancelModal');
  const btnDismissCancel = document.getElementById('btnDismissCancelModal');

  // Carousel DOM Elements
  const carouselImg = document.getElementById('hotelCarouselImg');
  const carouselCaption = document.getElementById('hotelCarouselCaption');
  const carouselCounter = document.getElementById('hotelCarouselCounter');
  const btnPrevHotel = document.getElementById('btnPrevHotelImg');
  const btnNextHotel = document.getElementById('btnNextHotelImg');

  // Multi-Hotel State for Package Details
  let currentPackageHotels = [];
  let currentActiveHotelIndex = 0;

  function switchActiveHotel(hIdx) {
    if (!currentPackageHotels || currentPackageHotels.length === 0) return;
    currentActiveHotelIndex = Math.max(0, Math.min(hIdx, currentPackageHotels.length - 1));
    const h = currentPackageHotels[currentActiveHotelIndex];
    if (!h) return;

    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');

    const hotelNameEl = document.getElementById('accHotelName');
    const hotelStarsEl = document.getElementById('accHotelStars');
    const roomTypeEl = document.getElementById('accRoomType');
    const hotelStayRow = document.getElementById('accHotelStayRow');
    const hotelStayLabel = document.getElementById('accHotelStayLabel');
    const hotelStayDates = document.getElementById('accHotelStayDates');

    const displayName = (isEn && h.nameEn) ? h.nameEn : (h.name || h.nameAr || '');
    const displayRoom = (isEn && h.roomTypeEn) ? h.roomTypeEn : (h.roomType || h.roomTypeAr || '');
    const starsCount = Number(h.stars) || 5;

    if (hotelNameEl) hotelNameEl.textContent = displayName;
    if (hotelStarsEl) hotelStarsEl.textContent = '★'.repeat(starsCount);
    if (roomTypeEl) roomTypeEl.textContent = displayRoom;

    if (hotelStayRow && hotelStayDates) {
      const dFrom = formatDisplayDate(h.dateFrom);
      const dTo = formatDisplayDate(h.dateTo);
      if (dFrom && dTo) {
        hotelStayRow.style.display = 'flex';
        if (hotelStayLabel) hotelStayLabel.textContent = isEn ? 'Stay Dates' : 'تاريخ الإقامة';
        
        // Ensure chronological order: start date always on left/beginning, end date on right
        let start = dFrom;
        let end = dTo;
        const isoF = toInputDateFormat(h.dateFrom);
        const isoT = toInputDateFormat(h.dateTo);
        if (isoF && isoT && isoF > isoT) {
          start = dTo;
          end = dFrom;
        }

        hotelStayDates.setAttribute('dir', 'ltr');
        hotelStayDates.style.direction = 'ltr';
        hotelStayDates.style.unicodeBidi = 'isolate';
        hotelStayDates.textContent = `${start} → ${end}`;
      } else if (dFrom || dTo) {
        hotelStayRow.style.display = 'flex';
        if (hotelStayLabel) hotelStayLabel.textContent = isEn ? 'Stay Date' : 'تاريخ الإقامة';
        hotelStayDates.setAttribute('dir', 'ltr');
        hotelStayDates.style.direction = 'ltr';
        hotelStayDates.style.unicodeBidi = 'isolate';
        hotelStayDates.textContent = dFrom || dTo;
      } else {
        hotelStayRow.style.display = 'none';
      }
    }

    // Update active gallery for the hotel
    const rawImgs = Array.isArray(h.images) && h.images.length > 0
      ? h.images
      : (Array.isArray(h.hotelImages) && h.hotelImages.length > 0 ? h.hotelImages : []);

    activeGallery = rawImgs.map((src, i) => ({
      src,
      caption: `${isEn ? 'Hotel Photo' : 'صورة الفندق'} ${displayName} (${i + 1})`
    }));
    currentGalleryIndex = 0;
    updateCarouselDisplay();

    // Update active class on nav pills
    const pills = document.querySelectorAll('.hotel-nav-pill-btn');
    pills.forEach((p, idx) => {
      if (idx === currentActiveHotelIndex) {
        p.classList.add('active');
      } else {
        p.classList.remove('active');
      }
    });
  }

  // Populate Package Data in Accordion
  function renderPackageData(pkgKey) {
    const data = PACKAGES_DATA[pkgKey];
    if (!data) return;

    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');

    currentPackage = pkgKey;
    activeGallery = data.hotelGallery || [];
    currentGalleryIndex = 0;

    // Header & Tag Badge
    const tripModalBadge = document.querySelector('#tripDetailsModal .modal-royal-pick, #tripDetailsModal .modal-tag-badge');
    if (tripModalBadge) tripModalBadge.textContent = isEn ? 'Selected by Royal' : 'مختارة من رويال';

    const titleEl = document.getElementById('modalTripTitle');
    const subEl = document.getElementById('modalTripSubtitle');
    if (titleEl) titleEl.textContent = data.title;
    if (subEl) subEl.textContent = isEn ? 'Package details & hotel photos' : (data.subtitle || 'تفاصيل الباقة وصور الفندق');

    // Localize Accordion Header Titles (Tabs 1 to 4)
    const p1Header = document.querySelector('#accPanel1 .acc-header-title');
    const p2Header = document.querySelector('#accPanel2 .acc-header-title');
    const p3Header = document.querySelector('#accPanel3 .acc-header-title');
    const p4Header = document.querySelector('#accPanel4 .acc-header-title');
    if (p1Header) p1Header.textContent = isEn ? 'Dates & Itinerary' : 'التواريخ';
    if (p2Header) p2Header.textContent = isEn ? 'Hotel & Stay' : 'الفندق والإقامة';
    if (p3Header) p3Header.textContent = isEn ? 'Flight Details' : 'الطيران';
    if (p4Header) p4Header.textContent = isEn ? 'Included Services' : 'خدمات أخرى';

    // Tab 1: التواريخ
    const t1Labels = document.querySelectorAll('#accPanel1 .acc-info-label');
    if (t1Labels && t1Labels.length >= 5) {
      t1Labels[0].textContent = isEn ? 'Destination' : 'اسم الوجهة';
      t1Labels[1].textContent = isEn ? 'Travel Date - From' : 'تاريخ الرحلة - من';
      t1Labels[2].textContent = isEn ? 'Travel Date - To' : 'تاريخ الرحلة - إلى';
      t1Labels[3].textContent = isEn ? 'Total Days' : 'عدد الأيام';
      t1Labels[4].textContent = isEn ? 'Total Nights' : 'عدد الليالي';
    }

    const destNameEl = document.getElementById('accDestName');
    const dateFromEl = document.getElementById('accDateFrom');
    const dateToEl = document.getElementById('accDateTo');
    const daysEl = document.getElementById('accDaysCount');
    const nightsEl = document.getElementById('accNightsCount');
    if (destNameEl) destNameEl.textContent = data.destName;
    if (dateFromEl) dateFromEl.textContent = data.dateFrom;
    if (dateToEl) dateToEl.textContent = data.dateTo;
    if (daysEl) daysEl.textContent = data.days;
    if (nightsEl) nightsEl.textContent = data.nights;

    // Tab 2: الفندق والإقامة (Multi-Hotel support)
    const labelHName = document.querySelector('#accPanel2 .acc-info-row:nth-child(1) .acc-info-label');
    const labelHStay = document.getElementById('accHotelStayLabel');
    const labelHStars = document.querySelector('#accHotelStars') ? document.querySelector('#accHotelStars').previousElementSibling : null;
    const labelHRoom = document.querySelector('#accRoomType') ? document.querySelector('#accRoomType').previousElementSibling : null;
    if (labelHName) labelHName.textContent = isEn ? 'Hotel Name' : 'اسم الفندق';
    if (labelHStay) labelHStay.textContent = isEn ? 'Stay Dates' : 'تاريخ الإقامة';
    if (labelHStars) labelHStars.textContent = isEn ? 'Hotel Rating' : 'تقييم الفندق';
    if (labelHRoom) labelHRoom.textContent = isEn ? 'Room Type' : 'نوع الغرفة';

    currentPackageHotels = Array.isArray(data.hotelsList) && data.hotelsList.length > 0
      ? data.hotelsList
      : [
          {
            name: data.hotelName,
            nameAr: data.hotelName,
            nameEn: data.hotelNameEn || '',
            stars: data.stars ? data.stars.length : 5,
            roomType: data.roomType,
            roomTypeAr: data.roomType,
            roomTypeEn: data.roomTypeEn || '',
            images: (data.hotelGallery || []).map(g => g.src)
          }
        ];

    const switcherWrap = document.getElementById('hotelsSwitcherWrap');
    const switcherTitle = document.getElementById('hotelsSwitcherTitle');
    const countBadge = document.getElementById('hotelsCountBadge');
    const navPills = document.getElementById('hotelsNavPills');

    if (switcherWrap) {
      if (currentPackageHotels.length > 1) {
        switcherWrap.style.display = 'block';
        if (switcherTitle) switcherTitle.textContent = isEn ? 'Hotels included in this package:' : 'الفنادق المتوفرة في العرض:';
        if (countBadge) countBadge.textContent = isEn ? `${currentPackageHotels.length} Hotels` : `${currentPackageHotels.length} فنادق`;

        if (navPills) {
          navPills.innerHTML = currentPackageHotels.map((h, i) => {
            const hTitle = (isEn && h.nameEn) ? h.nameEn : (h.name || h.nameAr || (isEn ? `Hotel ${i + 1}` : `فندق ${i + 1}`));
            const hStars = '★'.repeat(Number(h.stars) || 5);
            return `
              <button type="button" class="hotel-nav-pill-btn ${i === 0 ? 'active' : ''}" data-hotel-index="${i}">
                <span class="hotel-nav-pill-num">${i + 1}</span>
                <span class="hotel-nav-pill-name">${hTitle}</span>
                <span class="hotel-nav-pill-stars">${hStars}</span>
              </button>
            `;
          }).join('');

          navPills.querySelectorAll('.hotel-nav-pill-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const idx = parseInt(btn.getAttribute('data-hotel-index'), 10);
              switchActiveHotel(idx);
            });
          });
        }
      } else {
        switcherWrap.style.display = 'none';
      }
    }

    switchActiveHotel(0);

    // Tab 3: Render Flight Cards Dynamically
    const cardsContainer = document.getElementById('accFlightsCardsContainer');
    if (cardsContainer && data.flightCards) {
      cardsContainer.innerHTML = data.flightCards.map(fc => {
        let bottomContent = '';
        if (fc.subDate || fc.subTime || fc.subDuration) {
          bottomContent = `
            <div class="flight-card-subinfo">
              ${fc.subDate ? `<span class="flight-subinfo-date">${fc.subDate}</span>` : ''}
              ${fc.subTime ? `<span class="flight-subinfo-time">${fc.subTime}</span>` : ''}
              ${fc.subDuration ? `<span class="flight-subinfo-duration">${fc.subDuration}</span>` : ''}
            </div>
          `;
        } else if (fc.pillTime) {
          bottomContent = `
            <div class="flight-card-footer">
              <span class="flight-type-badge">${fc.typeBadge || 'مباشر'}</span>
              <span class="flight-time-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>${fc.pillTime}</span>
              </span>
            </div>
          `;
        } else if (fc.typeBadge) {
          bottomContent = `
            <div class="flight-card-footer has-no-time">
              <span class="flight-type-badge">${fc.typeBadge}</span>
            </div>
          `;
        }

        const rightLabel = fc.rightLabel || 'مطار الإقلاع';
        const rightCode = fc.rightCode || fc.deptCode;
        const leftLabel = fc.leftLabel || 'مطار الهبوط';
        const leftCode = fc.leftCode || fc.arrCode;
        const renderAirportPoint = (label, code, isTransitPoint) => `
          <div class="airport-point">
            <span class="airport-label">${label}</span>
            <span class="airport-code">${code}</span>
            ${isTransitPoint ? `<span class="airport-transit-marker">${isEn ? 'Transit' : 'ترانزيت'}</span>` : ''}
          </div>
        `;

        return `
          <div class="flight-card">
            <div class="flight-card-tag">${fc.tag}</div>
            <div class="flight-route-row">
              ${renderAirportPoint(rightLabel, rightCode, fc.rightTransit)}
              <div class="flight-line-wrap">
                <span class="flight-line-dash"></span>
                <div class="flight-plane-circle">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                  </svg>
                </div>
                <span class="flight-line-dash"></span>
              </div>
              ${renderAirportPoint(leftLabel, leftCode, fc.leftTransit)}
            </div>
            ${bottomContent}
          </div>
        `;
      }).join('');
    }

    // Summary pills
    const summaryPillsWrap = document.getElementById('flightSummaryPills');
    const sumDeptEl = document.getElementById('sumPillDept');
    const sumRetEl = document.getElementById('sumPillReturn');
    if (summaryPillsWrap) {
      if (data.hasSummaryPills) {
        summaryPillsWrap.style.display = 'flex';
        if (sumDeptEl) sumDeptEl.innerHTML = data.sumPillDept;
        if (sumRetEl) sumRetEl.innerHTML = data.sumPillReturn;
      } else {
        summaryPillsWrap.style.display = 'none';
      }
    }

    // Render Flight Rows
    const flightRowsList = document.getElementById('accFlightRowsList');
    if (flightRowsList && data.flightRows) {
      flightRowsList.innerHTML = data.flightRows.map(row => `
        <div class="acc-info-row">
          <span class="acc-info-label">${row.label}</span>
          <span class="acc-info-val">${row.val}</span>
        </div>
      `).join('');
    }

    // Price Box
    const boxLabelEl = document.getElementById('flightBoxLabel');
    const boxPriceEl = document.getElementById('flightBoxPrice');
    const boxSubEl = document.getElementById('flightBoxSub');
    if (boxLabelEl) boxLabelEl.textContent = data.boxLabel || 'السعر للفرد';
    if (boxPriceEl) boxPriceEl.textContent = `₪ ${data.price}`;
    if (boxSubEl) boxSubEl.textContent = data.boxSub || data.priceSub;

    // Tab 4: خدمات أخرى
    const servicesContainer = document.getElementById('accOtherServicesContainer');
    if (servicesContainer) {
      if (data.servicesList && data.servicesList.length > 0) {
        servicesContainer.innerHTML = `
          <div class="acc-services-list">
            ${data.servicesList.map(item => `
              <div class="acc-service-row">
                <span class="service-row-text">${item}</span>
                <span class="service-check-icon">✓</span>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        servicesContainer.innerHTML = `
          <div class="acc-empty-text">${(window.RoyalI18n && window.RoyalI18n.lang === 'en') ? 'No additional services listed.' : 'لا توجد خدمات إضافية حالياً.'}</div>
        `;
      }
    }

    // Fixed Bottom Bar
    const fixedPriceEl = document.getElementById('modalFixedPrice');
    const fixedSubEl = document.getElementById('modalFixedSub');
    if (fixedPriceEl) fixedPriceEl.textContent = data.price;
    if (fixedSubEl) fixedSubEl.textContent = data.priceSub;

    const btnModalBookNow = document.getElementById('btnModalBookNow');
    if (btnModalBookNow) btnModalBookNow.textContent = isEn ? 'Book Now' : 'احجز الآن';
  }

  // Update Carousel Image & Counter
  function updateCarouselDisplay() {
    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');
    if (!activeGallery || activeGallery.length === 0) {
      if (carouselImg) {
        carouselImg.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="100%" height="100%" fill="%230b1422"/><circle cx="300" cy="180" r="40" fill="%23162438"/><text x="50%" y="65%" fill="%23dfb46e" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">رويال للسياحة</text><text x="50%" y="75%" fill="%238fa0b5" font-family="sans-serif" font-size="14" text-anchor="middle">بانتظار رفع صور الفندق من لوحة التحكم</text></svg>';
        carouselImg.alt = isEn ? 'Hotel photos pending upload' : 'بانتظار رفع صور الفندق';
        carouselImg.style.opacity = '1';
      }
      if (carouselCaption) carouselCaption.textContent = isEn ? 'Hotel photos pending upload' : 'بانتظار رفع صور الفندق';
      if (carouselCounter) carouselCounter.textContent = '0/0';
      return;
    }
    const item = activeGallery[currentGalleryIndex];
    if (carouselImg) {
      carouselImg.style.opacity = '0';
      setTimeout(() => {
        carouselImg.src = item.src;
        carouselImg.alt = item.caption || (isEn ? 'Hotel Photo' : 'صورة الفندق');
        carouselImg.style.opacity = '1';
      }, 150);
    }
    if (carouselCaption) carouselCaption.textContent = item.caption || (isEn ? 'Hotel Photo' : 'صورة الفندق');
    if (carouselCounter) carouselCounter.textContent = `${currentGalleryIndex + 1}/${activeGallery.length}`;
  }

  // Carousel Navigation
  if (btnPrevHotel) {
    btnPrevHotel.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeGallery.length <= 1) return;
      currentGalleryIndex = (currentGalleryIndex - 1 + activeGallery.length) % activeGallery.length;
      updateCarouselDisplay();
    });
  }

  if (btnNextHotel) {
    btnNextHotel.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeGallery.length <= 1) return;
      currentGalleryIndex = (currentGalleryIndex + 1) % activeGallery.length;
      updateCarouselDisplay();
    });
  }

  // Accordion Expand/Collapse Functionality
  document.querySelectorAll('.acc-header-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.closest('.acc-panel');
      if (!panel) return;
      const isOpen = panel.classList.contains('is-open');

      // Toggle clicked panel
      if (isOpen) {
        panel.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        // Close other panels so only one tab is open at a time (matching screenshots)
        document.querySelectorAll('.acc-panel').forEach(p => {
          p.classList.remove('is-open');
          const b = p.querySelector('.acc-header-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        panel.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');

        // Smoothly ensure the opened panel is comfortably in view
        setTimeout(() => {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
      }
    });
  });

  // Open Details Modal
  function openTripDetails(pkgKey) {
    if ((!pkgKey || !PACKAGES_DATA[pkgKey]) && Object.keys(PACKAGES_DATA).length > 0) {
      pkgKey = Object.keys(PACKAGES_DATA)[0];
    }
    renderPackageData(pkgKey);
    if (!detailsModal) return;
    detailsModal.classList.add('is-active');
    detailsModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Reset accordion: ALL tabs closed by default (as requested by user)
    document.querySelectorAll('.acc-panel').forEach(p => {
      p.classList.remove('is-open');
      const headerBtn = p.querySelector('.acc-header-btn');
      if (headerBtn) headerBtn.setAttribute('aria-expanded', 'false');
    });

    // Reset scroll position to top
    const scrollContainer = document.getElementById('modalAccordionScroll');
    if (scrollContainer) scrollContainer.scrollTop = 0;
  }

  // Close Details Modal
  function closeTripDetails() {
    if (!detailsModal) return;
    detailsModal.classList.remove('is-active');
    detailsModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Cancellation Modal Functions
  function openCancellationModal(pkgKey) {
    if ((!pkgKey || !PACKAGES_DATA[pkgKey]) && Object.keys(PACKAGES_DATA).length > 0) {
      pkgKey = Object.keys(PACKAGES_DATA)[0];
    }
    const data = PACKAGES_DATA[pkgKey];
    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');

    // Localize Cancellation modal texts
    const cancelBadge = cancelModal ? cancelModal.querySelector('.modal-tag-badge') : null;
    const cancelTitle = cancelModal ? cancelModal.querySelector('.modal-title-acc') : null;
    const cancelSub = cancelModal ? cancelModal.querySelector('.modal-subtitle-acc') : null;
    const btnDismiss = document.getElementById('btnDismissCancelModal');

    if (cancelBadge) cancelBadge.textContent = isEn ? 'Cancellation Policy & Terms' : 'شروط الإلغاء والاسترجاع';
    if (cancelTitle) cancelTitle.textContent = isEn ? 'Cancellation Policy' : 'سياسة وشروط الإلغاء';
    if (cancelSub) cancelSub.textContent = isEn ? 'Official approved cancellation terms & conditions for this trip' : 'الشروط الرسمية المعتمدة للإلغاء والاسترجاع لهذه الرحلة بالتفصيل';
    if (btnDismiss) btnDismiss.textContent = isEn ? 'Close' : 'فهمت الشروط';

    const destEl = document.getElementById('cancelPackageDest');
    if (destEl) {
      destEl.textContent = data ? data.destName : (isEn ? 'Royal Travel & Tourism' : 'رويال للسياحة والسفر');
    }

    const modalBody = cancelModal ? cancelModal.querySelector('.modal-cancel-body') : null;
    if (modalBody) {
      if (data && Array.isArray(data.cancelTerms) && data.cancelTerms.length > 0) {
        modalBody.innerHTML = `
          <div class="cancel-terms-list">
            ${data.cancelTerms.map((term, i) => `
              <div class="cancel-term-row">
                <span class="cancel-term-bullet">${i + 1}</span>
                <span class="cancel-term-text">${term}</span>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        modalBody.innerHTML = `<p class="cancel-empty-msg">${isEn ? 'No cancellation terms added yet.' : 'لم تُضف شروط الإلغاء بعد.'}</p>`;
      }
    }

    if (!cancelModal) return;
    cancelModal.classList.add('is-active');
    cancelModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCancellationModal() {
    if (!cancelModal) return;
    cancelModal.classList.remove('is-active');
    cancelModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Dynamic Grid Delegated Click Handler for all dynamic cards
  const gridContainer = document.getElementById('packagesOffersCardsGrid');
  if (gridContainer) {
    gridContainer.addEventListener('click', (e) => {
      const detailsBtn = e.target.closest('.btn-offer-details');
      if (detailsBtn) {
        e.preventDefault();
        e.stopPropagation();
        const pkgKey = detailsBtn.getAttribute('data-package');
        openTripDetails(pkgKey);
        return;
      }

      const cancelBtn = e.target.closest('.btn-cancel-terms');
      if (cancelBtn) {
        e.preventDefault();
        e.stopPropagation();
        const pkgKey = cancelBtn.getAttribute('data-package');
        openCancellationModal(pkgKey);
        return;
      }

      const card = e.target.closest('.offer-card');
      if (card) {
        const pkgKey = card.getAttribute('data-package');
        openTripDetails(pkgKey);
      }
    });
  }

  // =========================================================================
  // PACKAGE BOOKING MODAL CONTROLLER (احجز الآن)
  // =========================================================================
  const bookingModal = document.getElementById('packageBookingModal');
  const bookingBackdrop = document.getElementById('pkgBookBackdrop');
  const btnCloseBooking = document.getElementById('btnClosePkgBookModal');
  const bookingForm = document.getElementById('pkgBookingForm');
  const bookingSuccess = document.getElementById('pkgBookingSuccess');
  const btnSuccessClose = document.getElementById('btnSuccessClose');

  let bookAdultsCount = 2;
  let bookKidsCount = 0;

  function openBookingModal(pkgKey) {
    if (!pkgKey && currentPackage) pkgKey = currentPackage;
    const data = PACKAGES_DATA[pkgKey];
    if (!data) return;

    const isEn = (window.RoyalI18n && window.RoyalI18n.lang === 'en');

    // Reset counters and values
    bookAdultsCount = 2;
    bookKidsCount = 0;
    const adultsValEl = document.getElementById('pkgAdultsVal');
    const kidsValEl = document.getElementById('pkgKidsVal');
    if (adultsValEl) adultsValEl.textContent = '2';
    if (kidsValEl) kidsValEl.textContent = '0';

    const custNameInput = document.getElementById('pkgCustName');
    const custPhoneInput = document.getElementById('pkgCustPhone');
    const custNotesInput = document.getElementById('pkgCustNotes');
    if (custNameInput) custNameInput.value = '';
    if (custPhoneInput) custPhoneInput.value = '';
    if (custNotesInput) custNotesInput.value = '';

    // Modal Badge, Title & Subtitle
    const bookBadge = bookingModal ? bookingModal.querySelector('.modal-tag-badge') : null;
    const titleEl = document.getElementById('pkgBookModalTitle');
    const bookSub = bookingModal ? bookingModal.querySelector('.modal-booking-sub') : null;

    if (bookBadge) bookBadge.textContent = isEn ? 'Package Booking Request' : 'طلب حجز عرض سياحي';
    if (titleEl) titleEl.textContent = isEn ? `Book ${data.destName || data.title}` : `حجز ${data.title || data.destName}`;
    if (bookSub) bookSub.textContent = isEn ? 'Enter your details and a Royal travel consultant will contact you immediately to confirm' : 'املأ بياناتك وسيقوم مستشار رويال بالتواصل معك فوراً لتأكيد الحجز';

    // Summary strip labels & values
    const stripItems = bookingModal ? bookingModal.querySelectorAll('.pkg-strip-item .pkg-strip-label') : [];
    if (stripItems && stripItems.length >= 4) {
      stripItems[0].textContent = isEn ? 'Destination:' : 'الوجهة:';
      stripItems[1].textContent = isEn ? 'Hotel:' : 'الفندق:';
      stripItems[2].textContent = isEn ? 'Dates:' : 'التواريخ:';
      stripItems[3].textContent = isEn ? 'Price per person:' : 'السعر للفرد:';
    }

    const destEl = document.getElementById('pkgBookDestVal');
    const datesEl = document.getElementById('pkgBookDatesVal');
    const hotelEl = document.getElementById('pkgBookHotelVal');
    const priceEl = document.getElementById('pkgBookPriceVal');

    if (destEl) destEl.textContent = data.destName;
    if (datesEl) datesEl.textContent = `${data.dateFrom} — ${data.dateTo} (${data.days} ${isEn ? 'days' : 'أيام'})`;
    if (hotelEl) {
      if (Array.isArray(data.hotelsList) && data.hotelsList.length > 1) {
        hotelEl.textContent = data.hotelsList.map(h => `${(isEn && h.nameEn) ? h.nameEn : (h.name || h.nameAr)} (${h.stars}★)`).join('  |  ');
      } else {
        hotelEl.textContent = `${data.hotelName} ${data.stars}`;
      }
    }
    if (priceEl) priceEl.textContent = `₪ ${data.price}`;

    // Form Field Labels & Placeholders
    const labelName = bookingModal ? bookingModal.querySelector('label[for="pkgCustName"]') : null;
    if (labelName) labelName.innerHTML = `${isEn ? 'Full Name' : 'الاسم الكامل'} <span class="req-star">*</span>`;
    if (custNameInput) custNameInput.placeholder = isEn ? 'Enter your full name' : 'اكتب اسمك الثلاثي';

    const labelPhone = bookingModal ? bookingModal.querySelector('label[for="pkgCustPhone"]') : null;
    if (labelPhone) labelPhone.innerHTML = `${isEn ? 'Phone / WhatsApp' : 'رقم الهاتف / الواتساب'} <span class="req-star">*</span>`;

    const counterLabels = bookingModal ? bookingModal.querySelectorAll('.counter-label') : [];
    if (counterLabels && counterLabels.length >= 2) {
      counterLabels[0].textContent = isEn ? 'Adults' : 'البالغين';
      counterLabels[1].textContent = isEn ? 'Children (<12)' : 'الأطفال (أقل من 12)';
    }

    const labelNotes = bookingModal ? bookingModal.querySelector('label[for="pkgCustNotes"]') : null;
    if (labelNotes) labelNotes.textContent = isEn ? 'Special requests or notes (optional)' : 'ملاحظات أو طلبات خاصة (اختياري)';
    if (custNotesInput) custNotesInput.placeholder = isEn ? 'Any requests regarding room, flight, or special arrangements...' : 'أي طلبات بخصوص الغرفة، موعد السفر، أو الترتيبات الخاصة...';

    const btnSubmitBooking = document.getElementById('btnSubmitBooking');
    if (btnSubmitBooking) {
      const span = btnSubmitBooking.querySelector('span');
      if (span) span.textContent = isEn ? 'Confirm & Send Booking Request' : 'تأكيد وإرسال طلب الحجز';
    }

    // Success confirmation labels
    const successTitle = bookingSuccess ? bookingSuccess.querySelector('.success-title') : null;
    const successCodeLabel = bookingSuccess ? bookingSuccess.querySelector('.success-code-label') : null;
    const successDesc = bookingSuccess ? bookingSuccess.querySelector('.success-desc') : null;
    const btnSuccessWaSpan = document.getElementById('btnSuccessWa') ? document.getElementById('btnSuccessWa').querySelector('span') : null;
    const btnSuccessCloseEl = document.getElementById('btnSuccessClose');

    if (successTitle) successTitle.textContent = isEn ? 'Your Booking Request Has Been Received!' : 'تم استلام طلب حجزك بنجاح!';
    if (successCodeLabel) successCodeLabel.textContent = isEn ? 'Booking Reference No:' : 'رقم مرجع الحجز:';
    if (successDesc) successDesc.textContent = isEn ? 'Your request has been saved and forwarded to Royal WhatsApp team for instant confirmation.' : 'تم حفظ طلبك في النظام وإرساله إلى واتساب الشركة لتأكيد الحجز.';
    if (btnSuccessWaSpan) btnSuccessWaSpan.textContent = isEn ? 'Continue on WhatsApp' : 'متابعة الحجز فوراً عبر واتساب';
    if (btnSuccessCloseEl) btnSuccessCloseEl.textContent = isEn ? 'Close' : 'إغلاق';

    if (bookingForm) bookingForm.style.display = 'flex';
    if (bookingSuccess) bookingSuccess.style.display = 'none';

    if (bookingModal) {
      bookingModal.classList.add('is-active');
      bookingModal.setAttribute('aria-hidden', 'false');
      const modalBookingCard = bookingModal.querySelector('.modal-card-booking');
      if (modalBookingCard) modalBookingCard.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('is-active');
    bookingModal.setAttribute('aria-hidden', 'true');
    const detailsModal = document.getElementById('tripDetailsModal');
    if (!detailsModal || !detailsModal.classList.contains('is-active')) {
      document.body.style.overflow = '';
    }
  }

  // Traveler Counters (+ / -)
  const btnAdultsMinus = document.getElementById('btnAdultsMinus');
  const btnAdultsPlus = document.getElementById('btnAdultsPlus');
  const btnKidsMinus = document.getElementById('btnKidsMinus');
  const btnKidsPlus = document.getElementById('btnKidsPlus');

  if (btnAdultsMinus) {
    btnAdultsMinus.addEventListener('click', () => {
      if (bookAdultsCount > 1) {
        bookAdultsCount--;
        const el = document.getElementById('pkgAdultsVal');
        if (el) el.textContent = bookAdultsCount;
      }
    });
  }
  if (btnAdultsPlus) {
    btnAdultsPlus.addEventListener('click', () => {
      if (bookAdultsCount < 10) {
        bookAdultsCount++;
        const el = document.getElementById('pkgAdultsVal');
        if (el) el.textContent = bookAdultsCount;
      }
    });
  }
  if (btnKidsMinus) {
    btnKidsMinus.addEventListener('click', () => {
      if (bookKidsCount > 0) {
        bookKidsCount--;
        const el = document.getElementById('pkgKidsVal');
        if (el) el.textContent = bookKidsCount;
      }
    });
  }
  if (btnKidsPlus) {
    btnKidsPlus.addEventListener('click', () => {
      if (bookKidsCount < 10) {
        bookKidsCount++;
        const el = document.getElementById('pkgKidsVal');
        if (el) el.textContent = bookKidsCount;
      }
    });
  }

  // Handle Booking Form Submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const custName = (document.getElementById('pkgCustName')?.value || '').trim();
      const phoneCode = document.getElementById('pkgCustCode')?.value || '+972';
      let phoneNum = (document.getElementById('pkgCustPhone')?.value || '').trim();
      const notes = (document.getElementById('pkgCustNotes')?.value || '').trim();

      if (!custName) {
        alert('يرجى كتابة الاسم الكامل');
        return;
      }
      if (!phoneNum) {
        alert('يرجى كتابة رقم الهاتف للتواصل');
        return;
      }

      // Format full phone
      const rawDigits = phoneNum.replace(/[^0-9]/g, '');
      const cleanPhone = phoneCode + (rawDigits.startsWith('0') ? rawDigits.slice(1) : rawDigits);

      const data = PACKAGES_DATA[currentPackage] || {};
      const bookingCode = `RY-PKG-${Math.floor(1000 + Math.random() * 9000)}`;
      const isMobileBooking = window.matchMedia('(max-width: 768px)').matches;
      const whatsappWindow = isMobileBooking ? null : window.open('about:blank', '_blank');

      // Format valid SQL dates (YYYY-MM-DD)
      function toSqlDate(dStr) {
        if (!dStr) return '';
        const s = String(dStr).trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
        const parts = s.split(/[\.\/\-]/);
        if (parts.length === 3) {
          if (parts[0].length === 4) {
            return `${parts[0]}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
          } else {
            return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
          }
        }
        return s;
      }

      let orderDateFrom = toSqlDate(data.dateFrom);
      let orderDateTo = toSqlDate(data.dateTo);
      if (!orderDateFrom && data.destName) {
        if (data.destName.includes('باتومي')) { orderDateFrom = '2026-12-02'; orderDateTo = '2026-12-07'; }
        else if (data.destName.includes('موريشيوس')) { orderDateFrom = '2026-12-12'; orderDateTo = '2026-12-19'; }
        else if (data.destName.includes('زنجبار')) { orderDateFrom = '2026-12-15'; orderDateTo = '2026-12-22'; }
      }

      const orderPayload = {
        code: bookingCode,
        type: 'package',
        dest: data.destName || 'باقة سياحية',
        from: orderDateFrom,
        to: orderDateTo,
        dateFrom: orderDateFrom,
        dateTo: orderDateTo,
        days: data.days || 7,
        adults: bookAdultsCount,
        kids: bookKidsCount,
        tier: 'عرض باقة جاهزة',
        stayType: 'single',
        hotels: [{ name: data.hotelName || '', nights: data.nights || 6, room: data.roomType || '' }],
        customer: {
          name: custName,
          phone: cleanPhone,
          code: phoneCode,
          notes: notes ? `حجز ${data.title || data.destName} (${data.hotelName}) - ملاحظات: ${notes}` : `حجز ${data.title || data.destName} (${data.hotelName})`
        },
        status: 'new',
        date: new Date().toISOString()
      };

      // Save to the admin bookings first, then send the same request to WhatsApp.
      try {
        const response = await fetch('api/requests.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderPayload)
        });
        if (!response.ok) {
          throw new Error(`Booking API returned ${response.status}`);
        }

        const travelersTxt = `${bookAdultsCount} بالغين${bookKidsCount > 0 ? ` و${bookKidsCount} أطفال` : ''}`;
        const waMsg = [
          'طلب حجز باقة سياحية - رويال للسياحة والسفر',
          'مصدر الطلب: صفحة الباقات والعروض',
          `رقم الحجز: ${bookingCode}`,
          `الاسم: ${custName}`,
          `الهاتف: ${cleanPhone}`,
          `الوجهة: ${data.destName || data.title || ''}`,
          `الفندق: ${data.hotelName || ''}`,
          `التواريخ: ${data.dateFrom || ''} - ${data.dateTo || ''}`,
          `المسافرون: ${travelersTxt}`,
          `السعر للفرد: ₪ ${data.price || ''}`,
          `ملاحظات: ${notes || 'لا يوجد'}`
        ].join('\n');
        const waUrl = `https://wa.me/972535950287?text=${encodeURIComponent(waMsg)}`;

        if (isMobileBooking) {
          window.location.href = waUrl;
        } else if (whatsappWindow && !whatsappWindow.closed) {
          whatsappWindow.location.href = waUrl;
        } else {
          window.open(waUrl, '_blank');
        }
      } catch (error) {
        if (whatsappWindow && !whatsappWindow.closed) whatsappWindow.close();
        console.error('Failed to save package booking:', error);
        alert('تعذر حفظ طلب الحجز. يرجى المحاولة مرة أخرى.');
        return;
      }

      // Show success view inside the modal after the request is submitted.
      if (bookingForm) bookingForm.style.display = 'none';
      if (bookingSuccess) {
        bookingSuccess.style.display = 'flex';
        const modalBookingCard = bookingModal?.querySelector('.modal-card-booking');
        if (modalBookingCard) modalBookingCard.scrollTop = 0;

        const successCodeEl = document.getElementById('pkgSuccessCode');
        if (successCodeEl) successCodeEl.textContent = bookingCode;

      }
    });
  }

  // Booking Modal Close handlers
  if (btnCloseBooking) btnCloseBooking.addEventListener('click', closeBookingModal);
  if (bookingBackdrop) bookingBackdrop.addEventListener('click', closeBookingModal);
  if (btnSuccessClose) {
    btnSuccessClose.addEventListener('click', () => {
      closeBookingModal();
      closeTripDetails();
    });
  }

  // Book now button inside modal: Opens the Booking Modal
  if (btnBookNow) {
    btnBookNow.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal(currentPackage);
    });
  }

  // Close handlers
  if (btnCloseDetails) btnCloseDetails.addEventListener('click', closeTripDetails);
  if (detailsBackdrop) detailsBackdrop.addEventListener('click', closeTripDetails);

  if (btnCloseCancel) btnCloseCancel.addEventListener('click', closeCancellationModal);
  if (btnDismissCancel) btnDismissCancel.addEventListener('click', closeCancellationModal);
  if (cancelBackdrop) cancelBackdrop.addEventListener('click', closeCancellationModal);

  // Close on Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeTripDetails();
      closeCancellationModal();
    }
  });

  // Smooth scroll down indicator
  const heroScrollDown = document.getElementById('heroScrollDown');
  if (heroScrollDown) {
    heroScrollDown.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('packagesFeaturesBar') || document.querySelector('.packages-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

});
