import type { ShopLang } from '../context/ShopLanguageContext'

export const SHOP_NAV_STRINGS: Record<
  ShopLang,
  {
    brand: string
    home: string
    products: string
    contact: string
    searchPlaceholder: string
    cart: string
    openMenu: string
    closeMenu: string
    storeNav: string
    storeNavMobile: string
    search: string
    language: string
    whatsapp: string
    adminConsole: string
    contactExpertFloat: string
    shopByBrandTitle: string
    shopByBrandSubtitle: string
    bestSellersTitle: string
    bestSellersSubtitle: string
    addToCart: string
    addToCartShort: string
    whatsappHelpTitle: string
    whatsappHelpSubtitle: string
    whatsappHelpCta: string
    companyStatParts: string
    companyStatClients: string
    companyStatSupport: string
    companyStatYears: string
    footerTagline: string
    footerHeadingShop: string
    footerHeadingHelp: string
    footerHeadingLegal: string
    footerLinkAllProducts: string
    footerLinkBestSellers: string
    footerLinkContact: string
    footerLinkWhatsapp: string
    footerLinkPrivacy: string
    footerLinkTerms: string
    footerCopyright: string
    heroTitle: string
    heroSubtitle: string
    heroModeVehicle: string
    heroModePart: string
    heroSearchModeAria: string
    heroMake: string
    heroSeries: string
    heroChassis: string
    heroSelectMake: string
    heroSeriesPh: string
    heroSeriesPhNeedMake: string
    heroChassisPh: string
    heroChassisPhNeedMake: string
    heroFindParts: string
    heroPartType: string
    heroOemLabel: string
    heroOemPlaceholder: string
    listingTitle: string
    listingFilters: string
    listingFilterBrand: string
    listingFilterCategory: string
    listingFilterPrice: string
    listingSearchLabel: string
    listingToolbarAria: string
    listingResultsSuffix: string
    listingSort: string
    listingSortBy: string
    listingSortRelevance: string
    listingSortPriceLow: string
    listingSortPriceHigh: string
    listingSortNewest: string
    listingGridSearchPlaceholder: string
    listingGridSearchClear: string
    listingManufacturerHeading: string
    listingPartCategoryHeading: string
    listingPriceRangeHeading: string
    listingPriceMinLabel: string
    listingPriceMaxLabel: string
    listingFilterSheetClose: string
    productDetailDescription: string
    productDetailTechnicalSpecs: string
    productDetailGalleryAria: string
    productDetailBuyBoxAria: string
    productDetailSku: string
    productDetailInStock: string
    productDetailPrevImage: string
    productDetailNextImage: string
    productDetailAskSpecialist: string
    productDetailPriceLabel: string
    productDetailVatNote: string
    productDetailStickyBuyAria: string
    cartPageHeading: string
    cartCountParenOne: string
    cartCountParenMany: string
    cartEmptyTitle: string
    cartEmptySubtitle: string
    cartContinueShopping: string
    cartOrderSummary: string
    cartSubtotal: string
    cartShipping: string
    cartShippingNote: string
    cartEstimatedTotal: string
    cartConfirmOrderWhatsapp: string
    cartConfirmOrderWhatsappNote: string
    cartRemoveLine: string
    cartItemsListAria: string
    cartEachShort: string
    cartLineTotalPrefix: string
    cartStickyBarAria: string
    cartStickyCartTotalLabel: string
    cartMobileBarTotal: string
    cartMobileBarOrder: string
    cartMobileOpenSummaryAria: string
    cartMobileCloseSummaryAria: string
    contactPageTitle: string
    contactPageSubtitle: string
    contactPageCardsAria: string
    contactPageWaTitle: string
    contactPageWaDesc: string
    contactPageWaCta: string
    contactPagePhoneTitle: string
    contactPagePhoneDesc: string
    contactPageBeforeMessageTitle: string
    contactPageBeforeMessageBody: string
    contactPageBeforeMessageAria: string
    contactPageOperatingHoursTitle: string
    contactPageOperatingHoursValue: string
    contactPageSupportLanguagesNote: string
  }
> = {
  en: {
    brand: 'Genuine German Parts',
    home: 'Home',
    products: 'Products',
    contact: 'Contact Us',
    searchPlaceholder: 'Search parts, OEM #…',
    cart: 'Cart',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    storeNav: 'Store',
    storeNavMobile: 'Store mobile',
    search: 'Search',
    language: 'Language',
    whatsapp: 'WhatsApp',
    adminConsole: 'Admin console',
    contactExpertFloat: 'Contact an Expert',
    shopByBrandTitle: 'Shop by Brand',
    shopByBrandSubtitle: 'Select your manufacturer to find compatible parts',
    bestSellersTitle: 'Best Sellers',
    bestSellersSubtitle:
      'Genuine quality and OEM performance parts for your German vehicle. Engineered for precision.',
    addToCart: 'Add to cart',
    addToCartShort: 'Add',
    whatsappHelpTitle: "Can't find the exact part you're looking for?",
    whatsappHelpSubtitle:
      "Our German car specialists are ready to help. Send us your VIN or part details, and we'll source it for you instantly.",
    whatsappHelpCta: 'Chat with a Specialist',
    companyStatParts: 'Parts',
    companyStatClients: 'Happy clients',
    companyStatSupport: 'Support',
    companyStatYears: 'Years experience',
    footerTagline:
      'Premium spare parts for BMW, Mini Cooper, Volkswagen, and Audi. Engineered for precision and performance.',
    footerHeadingShop: 'Shop',
    footerHeadingHelp: 'Help',
    footerHeadingLegal: 'Legal',
    footerLinkAllProducts: 'All Products',
    footerLinkBestSellers: 'Best Sellers',
    footerLinkContact: 'Contact Us',
    footerLinkWhatsapp: 'WhatsApp Support',
    footerLinkPrivacy: 'Privacy Policy',
    footerLinkTerms: 'Terms of Service',
    footerCopyright: '© 2026 Genuine German Parts. All rights reserved.',
    heroTitle: 'Precision German parts',
    heroSubtitle:
      'Find exactly what your car needs — engineered for BMW, Mini Cooper, Audi & Volkswagen.',
    heroModeVehicle: 'By vehicle',
    heroModePart: 'By part / OEM',
    heroSearchModeAria: 'Search mode',
    heroMake: 'Make',
    heroSeries: 'Series / model',
    heroChassis: 'Chassis / VIN',
    heroSelectMake: 'Select make',
    heroSeriesPh: 'Type or choose series…',
    heroSeriesPhNeedMake: 'Select make first',
    heroChassisPh: 'Type or choose chassis…',
    heroChassisPhNeedMake: 'Select make first',
    heroFindParts: 'Find Parts',
    heroPartType: 'Part type',
    heroOemLabel: 'OEM number',
    heroOemPlaceholder: 'OEM or part number',
    listingTitle: 'All products',
    listingFilters: 'Filters',
    listingFilterBrand: 'Brand',
    listingFilterCategory: 'Category',
    listingFilterPrice: 'Price',
    listingSearchLabel: 'Search products',
    listingToolbarAria: 'Product listing controls',
    listingResultsSuffix: 'products',
    listingSort: 'Sort',
    listingSortBy: 'Sort by',
    listingSortRelevance: 'Relevance',
    listingSortPriceLow: 'Price: Low to High',
    listingSortPriceHigh: 'Price: High to Low',
    listingSortNewest: 'Newest Arrivals',
    listingGridSearchPlaceholder:
      'Search by part name, SKU, or OEM factory number...',
    listingGridSearchClear: 'Clear search',
    listingManufacturerHeading: 'Car manufacturer',
    listingPartCategoryHeading: 'Part category',
    listingPriceRangeHeading: 'Price range',
    listingPriceMinLabel: 'Min',
    listingPriceMaxLabel: 'Max',
    listingFilterSheetClose: 'Close filters',
    productDetailDescription: 'Description',
    productDetailTechnicalSpecs: 'Technical specifications',
    productDetailGalleryAria: 'Product images',
    productDetailBuyBoxAria: 'Purchase options',
    productDetailSku: 'SKU',
    productDetailInStock: 'In stock',
    productDetailPrevImage: 'Previous image',
    productDetailNextImage: 'Next image',
    productDetailAskSpecialist: 'Have a technical question? Ask our specialist',
    productDetailPriceLabel: 'Price',
    productDetailVatNote: 'Prices include VAT where applicable.',
    productDetailStickyBuyAria: 'Quick purchase',
    cartPageHeading: 'Your Shopping Cart',
    cartCountParenOne: '(1 item)',
    cartCountParenMany: '({{n}} items)',
    cartEmptyTitle: 'Your cart is empty',
    cartEmptySubtitle: 'Browse parts and add items to see them here.',
    cartContinueShopping: 'Continue shopping',
    cartOrderSummary: 'Order summary',
    cartSubtotal: 'Subtotal',
    cartShipping: 'Estimated shipping',
    cartShippingNote: 'Calculated by Agent',
    cartEstimatedTotal: 'Estimated total',
    cartConfirmOrderWhatsapp: 'Confirm Order via WhatsApp',
    cartConfirmOrderWhatsappNote:
      'An agent will confirm availability and shipping costs with you.',
    cartRemoveLine: 'Remove',
    cartItemsListAria: 'Cart line items',
    cartEachShort: 'ea.',
    cartLineTotalPrefix: 'Line total',
    cartStickyBarAria: 'Cart total and quick checkout',
    cartStickyCartTotalLabel: 'Cart total',
    cartMobileBarTotal: 'Total',
    cartMobileBarOrder: 'Order',
    cartMobileOpenSummaryAria: 'Open order summary',
    cartMobileCloseSummaryAria: 'Close order summary',
    contactPageTitle: 'Get Expert Advice',
    contactPageSubtitle:
      'Having trouble finding a part? Need fitment verification? Our German car specialists are just a message away.',
    contactPageCardsAria: 'Contact options',
    contactPageWaTitle: 'Chat with an Expert',
    contactPageWaDesc:
      'Send us your VIN for 100% fitment guarantee. Average response time: 10 mins.',
    contactPageWaCta: 'Start Chat',
    contactPagePhoneTitle: 'Call Us',
    contactPagePhoneDesc: 'For urgent orders or business inquiries.',
    contactPageBeforeMessageTitle: 'Before You Message',
    contactPageBeforeMessageBody:
      'To help us find your part faster, please have your 17-digit VIN (Chassis Number) ready. You can find it on your dashboard or car registration documents.',
    contactPageBeforeMessageAria: 'Preparation tip before contacting us',
    contactPageOperatingHoursTitle: 'Operating hours',
    contactPageOperatingHoursValue: 'Monday - Saturday: 9:00 AM - 7:00 PM',
    contactPageSupportLanguagesNote:
      'Support available in English and Arabic | الدعم متوفر باللغتين الإنجليزية والعربي',
  },
  ar: {
    brand: 'قطع غيار اصلى',
    home: 'الرئيسية',
    products: 'المنتجات',
    contact: 'تواصل',
    searchPlaceholder: 'ابحث عن قطع، رقم OEM…',
    cart: 'السلة',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    storeNav: 'المتجر',
    storeNavMobile: 'المتجر — الجوال',
    search: 'بحث',
    language: 'اللغة',
    whatsapp: 'واتساب',
    adminConsole: 'لوحة الإدارة',
    contactExpertFloat: 'تواصل مع خبير',
    shopByBrandTitle: 'تسوق حسب العلامة',
    shopByBrandSubtitle: 'اختر الصانع للعثور على القطع المتوافقة',
    bestSellersTitle: 'الأكثر مبيعاً',
    bestSellersSubtitle:
      'جودة أصلية وقطع بأداء OEM لسيارتك الألمانية. مصممة بدقة من أجل الأداء.',
    addToCart: 'أضف إلى السلة',
    addToCartShort: 'أضف',
    whatsappHelpTitle: 'ألا تجد القطعة التي تبحث عنها بالتحديد؟',
    whatsappHelpSubtitle:
      'متخصصونا في السيارات الألمانية جاهزون لمساعدتك. أرسل لنا رقم الهيكل (VIN) أو تفاصيل القطعة، وسنوفرها لك فوراً.',
    whatsappHelpCta: 'تحدث مع أخصائي',
    companyStatParts: 'قطع متوفرة',
    companyStatClients: 'عملاء سعداء',
    companyStatSupport: 'دعم',
    companyStatYears: 'سنوات خبرة',
    footerTagline:
      'قطع غيار متميزة لسيارات BMW وMercedes وAudi. مصممة بدقة وأداء عالٍ.',
    footerHeadingShop: 'المتجر',
    footerHeadingHelp: 'مساعدة',
    footerHeadingLegal: 'قانوني',
    footerLinkAllProducts: 'جميع المنتجات',
    footerLinkBestSellers: 'الأكثر مبيعاً',
    footerLinkContact: 'اتصل بنا',
    footerLinkWhatsapp: 'دعم واتساب',
    footerLinkPrivacy: 'سياسة الخصوصية',
    footerLinkTerms: 'شروط الاستخدام',
    footerCopyright: '© 2026 قطع جرمان أصيل. جميع الحقوق محفوظة.',
    heroTitle: 'قطع ألمانية بدقة',
    heroSubtitle:
      'اعثر على ما تحتاجه لسيارتك — مصمّمة لـ BMW وميني كوبر وأودي وفولكس فاجن.',
    heroModeVehicle: 'حسب السيارة',
    heroModePart: 'حسب القطعة / OEM',
    heroSearchModeAria: 'وضع البحث',
    heroMake: 'العلامة',
    heroSeries: 'السلسلة / الموديل',
    heroChassis: 'الهيكل / VIN',
    heroSelectMake: 'اختر العلامة',
    heroSeriesPh: 'اكتب أو اختر السلسلة…',
    heroSeriesPhNeedMake: 'اختر العلامة أولاً',
    heroChassisPh: 'اكتب أو اختر الهيكل…',
    heroChassisPhNeedMake: 'اختر العلامة أولاً',
    heroFindParts: 'ابحث عن القطع',
    heroPartType: 'نوع القطعة',
    heroOemLabel: 'رقم OEM',
    heroOemPlaceholder: 'OEM أو رقم القطعة',
    listingTitle: 'جميع المنتجات',
    listingFilters: 'تصفية',
    listingFilterBrand: 'العلامة',
    listingFilterCategory: 'الفئة',
    listingFilterPrice: 'السعر',
    listingSearchLabel: 'ابحث في المنتجات',
    listingToolbarAria: 'أدوات قائمة المنتجات',
    listingResultsSuffix: 'منتجاً',
    listingSort: 'الترتيب',
    listingSortBy: 'ترتيب حسب',
    listingSortRelevance: 'الأنسب',
    listingSortPriceLow: 'السعر: من الأقل للأعلى',
    listingSortPriceHigh: 'السعر: من الأعلى للأقل',
    listingSortNewest: 'الأحدث وصولاً',
    listingGridSearchPlaceholder:
      'ابحث باسم القطعة أو رقم المخزن أو رقم المصنع OEM…',
    listingGridSearchClear: 'مسح البحث',
    listingManufacturerHeading: 'الصانع',
    listingPartCategoryHeading: 'فئة القطعة',
    listingPriceRangeHeading: 'نطاق السعر',
    listingPriceMinLabel: 'الحد الأدنى',
    listingPriceMaxLabel: 'الحد الأقصى',
    listingFilterSheetClose: 'إغلاق التصفية',
    productDetailDescription: 'الوصف',
    productDetailTechnicalSpecs: 'المواصفات التقنية',
    productDetailGalleryAria: 'صور المنتج',
    productDetailBuyBoxAria: 'خيارات الشراء',
    productDetailSku: 'رمز المنتج',
    productDetailInStock: 'متوفر',
    productDetailPrevImage: 'الصورة السابقة',
    productDetailNextImage: 'الصورة التالية',
    productDetailAskSpecialist: 'لديك سؤال تقني؟ اسأل أخصائيّنا',
    productDetailPriceLabel: 'السعر',
    productDetailVatNote: 'الأسعار شاملة ضريبة القيمة المضافة حيثما تنطبق.',
    productDetailStickyBuyAria: 'شراء سريع',
    cartPageHeading: 'سلة التسوق',
    cartCountParenOne: '(عنصر واحد)',
    cartCountParenMany: '({{n}} عناصر)',
    cartEmptyTitle: 'سلتك فارغة',
    cartEmptySubtitle: 'تصفّح القطع وأضِف المنتجات إلى السلة من هنا.',
    cartContinueShopping: 'متابعة التسوق',
    cartOrderSummary: 'ملخص الطلب',
    cartSubtotal: 'المجموع الفرعي',
    cartShipping: 'الشحن التقديري',
    cartShippingNote: 'يُحدّده المندوب',
    cartEstimatedTotal: 'الإجمالي التقريبي',
    cartConfirmOrderWhatsapp: 'تأكيد الطلب عبر واتساب',
    cartConfirmOrderWhatsappNote:
      'سيؤكّد لك المندوب توفر القطع وتكاليف الشحن.',
    cartRemoveLine: 'إزالة',
    cartItemsListAria: 'عناصر السلة',
    cartEachShort: 'للوحدة',
    cartLineTotalPrefix: 'مجموع السطر',
    cartStickyBarAria: 'المجموع وإتمام الطلب السريع',
    cartStickyCartTotalLabel: 'مجموع السلة',
    cartMobileBarTotal: 'الإجمالي',
    cartMobileBarOrder: 'اطلب',
    cartMobileOpenSummaryAria: 'فتح ملخص الطلب',
    cartMobileCloseSummaryAria: 'إغلاق ملخص الطلب',
    contactPageTitle: 'احصل على استشارة الخبراء',
    contactPageSubtitle:
      'تواجه صعوبة في العثور على قطعة؟ أو تريد التأكّد من التوافق؟ متخصصونا في السيارات الألمانية معك برسالة واحدة.',
    contactPageCardsAria: 'طرق التواصل',
    contactPageWaTitle: 'تحدث مع أخصائي',
    contactPageWaDesc:
      'أرسل لنا رقم الهيكل (VIN) لمطابقة مضمونة. متوسط وقت الاستجابة: 10 دقائق.',
    contactPageWaCta: 'بدء المحادثة',
    contactPagePhoneTitle: 'اتصل بنا',
    contactPagePhoneDesc: 'للطلبات العاجلة واستفسارات الشركات والتجارة.',
    contactPageBeforeMessageTitle: 'قبل أن تتواصل معنا',
    contactPageBeforeMessageBody:
      'لنساعدك أسرع في إيجاد القطعة، جهِّز رقم الهيكل (VIN) المكوّن من 17 خانة. ستجده لوحة المركبة أو في وثائق تسجيل السيارة.',
    contactPageBeforeMessageAria: 'نصيحة قبل مراسلة فريق الدعم',
    contactPageOperatingHoursTitle: 'ساعات العمل',
    contactPageOperatingHoursValue: 'من الإثنين إلى السبت: 9:00 صباحاً - 7:00 مساءً',
    contactPageSupportLanguagesNote:
      'Support available in English and Arabic | الدعم متوفر باللغتين الإنجليزية والعربي',
  },
}

export function shopNavStrings(lang: ShopLang) {
  return lang === 'ar' ? SHOP_NAV_STRINGS.ar : SHOP_NAV_STRINGS.en
}
