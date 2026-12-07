/**
 * ============================================================================
 * MOMEN TAREK FATHY — PERSONAL CREATIVE PORTFOLIO
 * Vanilla JavaScript Controller (Modular, Zero Dependencies)
 * ============================================================================
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const INITIAL_VISIBLE_COUNT = 12;

  /* Automatic multi-extension fallback (.webp, .jpg, .png) so converted images always load */
  const getCandidateSrcs = (src) => {
    if (typeof src !== 'string' || !src) return [];
    const base = src.replace(/\.(webp|png|jpg|jpeg)$/i, '');
    const candidates = [
      `${base}.webp`,
      src,
      `${base}.jpg`,
      `${base}.png`
    ];
    return Array.from(new Set(candidates));
  };

  const resolveImgSrc = (src) => {
    const list = getCandidateSrcs(src);
    return list[0] || src;
  };

  window.handlePortfolioImgError = function (imgEl) {
    if (!imgEl || !imgEl.dataset.candidates) return;
    try {
      const list = JSON.parse(decodeURIComponent(imgEl.dataset.candidates));
      const nextIdx = Number(imgEl.dataset.candIdx || '0') + 1;
      if (nextIdx < list.length) {
        imgEl.dataset.candIdx = String(nextIdx);
        imgEl.src = encodeURI(list[nextIdx]);
      } else {
        imgEl.onerror = null;
      }
    } catch (_) {
      imgEl.onerror = null;
    }
  };
  const imgItem = (src, alt) => ({ type: 'image', src, alt });
  const vidItem = (src, alt) => ({ type: 'video', src, alt });
  const ytItem = (videoId, alt) => ({ type: 'youtube', videoId, alt });
  const buildImgTag = (src, alt, extraStyle = '', extraClass = '') => {
    const candidates = getCandidateSrcs(src);
    const firstSrc = candidates[0] || src;
    const encodedCandidates = encodeURIComponent(JSON.stringify(candidates));
    const styleAttr = extraStyle ? ` style="${escapeHtml(extraStyle)}"` : '';
    const classAttr = extraClass ? ` class="${escapeHtml(extraClass)}"` : '';
    return `<img src="${escapeHtml(encodeURI(firstSrc))}" data-candidates="${encodedCandidates}" data-cand-idx="0" onerror="window.handlePortfolioImgError(this)" alt="${escapeHtml(alt)}"${classAttr}${styleAttr} loading="lazy" />`;
  };

  /* --------------------------------------------------------------------------
   * 1. PORTFOLIO PROJECTS DATA (Populated from Real Portfolio Assets)
   * -------------------------------------------------------------------------- */
  const PORTFOLIO_PROJECTS = [
    {
      id: 'brand-logos-collection',
      number: '01',
      title: 'Brand Logos & Visual Marks',
      industry: 'Multi-Industry Identity',
      category: 'Graphic Design / Brand Identity',
      tags: ['Graphic Design', 'Branding'],
      layout: 'feature',
      description:
        'A curated collection of custom Arabic and English logotypes, 3D brand mockups, and corporate visual marks crafted across retail, medical, real estate, and hospitality sectors.',
      showcase: [
        'Custom Arabic calligraphy & wordmarks',
        'Minimalist commercial brand logos',
        '3D signage & stationery mockups',
        'Business cards & visual profiles'
      ],
      media: [
        imgItem('assets/projects/01-graphic-design/LOGO-تجميعة.png', 'Brand Logo Compilation Grid by Momen Tarek Fathy'),
        imgItem('assets/projects/02-branding/logo-mockup-with-3D-logo.jpg', '3D Logo Mockup Presentation'),
        imgItem('assets/projects/02-branding/ابو فارس شعار.jpg', 'Abu Fares Brand Logo'),
        imgItem('assets/projects/02-branding/اسماء-نصير-بروفايل.png', 'Brand Profile Visual'),
        imgItem('assets/projects/02-branding/الكرت222.png', 'Business Card Identity Design'),
        imgItem('assets/projects/02-branding/LOGO (2).png', 'Custom Brand Mark Variant'),
        imgItem('assets/projects/02-branding/logo.png', 'Primary Logo Presentation'),
        imgItem('assets/projects/02-branding/LOGO.psd22.png33.png', 'Brand Emblem Showcase'),
        imgItem('assets/projects/02-branding/اسماء (2).png', 'Typography Logo Design')
      ],
      externalUrl: 'https://www.behance.net/momeno'
    },
    {
      id: 'commercial-videography-reels',
      number: '02',
      title: 'Commercial Videography & Reels',
      industry: 'Video Production & Motion',
      category: 'Videography / Commercial Reels / Editing',
      tags: ['Videography', 'Advertising', 'Social Media'],
      layout: 'tall',
      description:
        'Commercial shoots, product reels, skincare spots, retail campaigns (Home Gate), and real estate promos produced for high-retention social media storytelling.',
      showcase: [
        'Skincare commercial spot',
        'Home Gate retail promo video',
        'Venecia real estate video',
        'Short-form Reels editing & pacing',
        'Product & lifestyle camera framing'
      ],
      media: [
        ytItem('xfWKsvzLZm0', 'فيديو إعلاني 1 — NICHEY Skin Quiz'),
        ytItem('stBHY-cxdVI', 'فيديو إعلاني 2 — SMART TECH'),
        ytItem('VLyh3WFttk0', 'فيديو إعلاني 2 — مطبعة البداية'),
        ytItem('8blBy4BoZVM', 'فيديو إعلاني — THE CURVE STUDIO'),
        ytItem('yoJ19fxu2fM', 'فيديو إعلاني 4 — Tasty & Healthy'),
        ytItem('7v-tsgiHk2E', 'فيديو إعلاني 5 — كينوز فطائر ومشلتت'),
        ytItem('XftNWPSTgQU', 'فيديو إعلاني 8 — كينوز بيتزا'),
        ytItem('veqtP4lVA98', 'فيديو إعلاني 7 — فينسيا للتطوير العقاري'),
        ytItem('e5T12RAFbsE', 'فيديو إعلاني 6 — كينوز كريب')
      ],
      externalUrl: null
    },
    {
      id: 'anime-house-store-shopify',
      number: '03',
      title: 'Anime House Store',
      industry: 'Anime Retail & E-Commerce',
      category: 'E-Commerce / Shopify Store Design & Customization',
      tags: ['E-commerce', 'Branding'],
      layout: 'wide',
      customType: 'shopify',
      domain: 'animehousestore.com',
      storeTags: ['Apparel & Hoodies', 'Manga & Books', 'Figures & Legos', 'Mystery Boxes'],
      description:
        'Complete Shopify e-commerce visual setup and store customization for The Anime House — organizing multi-category collections (apparel, manga, figures, accessories, and gift boxes) for a clear, high-converting shopping experience across Egypt.',
      showcase: [
        'Shopify store layout customization',
        'Multi-category collection architecture',
        'Product presentation & merchandising',
        'Mobile-first visual shopping UX',
        'Live storefront deployment'
      ],
      media: [],
      externalUrl: 'https://animehousestore.com/'
    },
    {
      id: 'ai-commercial-production',
      number: '04',
      title: 'AI Food & Commercial Production',
      industry: 'F&B, Dairy & Retail Brands',
      category: 'AI Image Production / Commercial Advertising',
      tags: ['AI Production', 'Advertising'],
      layout: 'wide',
      description:
        'Art-directed AI commercial visuals combining prompt engineering, product integration, and Arabic advertising typography for restaurants, food brands, and retail businesses.',
      showcase: [
        'AI-generated food & culinary scenes',
        'Al Mohandes Dairy commercial visuals',
        'Ahmed Thabet & El Sultan campaigns',
        'Product visualization & composite design'
      ],
      media: [
        imgItem('assets/projects/05-ai-production/فربيتزا-الفرفرشة-بتحب-القرمشه.png', 'Fritza AI Commercial Campaign'),
        imgItem('assets/projects/05-ai-production/السلطان-ريحه-تغرى.png', 'El Sultan AI Advertising Visual'),
        imgItem('assets/projects/05-ai-production/ألبان-المهندس-الراعي-الرسمي-للسفرة-الأسيوطية.png', 'Al Mohandes Dairy AI Campaign'),
        imgItem('assets/projects/05-ai-production/احمد-ثابت-الموزة-الضانى.jpg', 'Ahmed Thabet AI Food Visual 01'),
        imgItem('assets/projects/05-ai-production/احمد-ثابت-حواوشى.jpg', 'Ahmed Thabet AI Food Visual 02'),
        imgItem('assets/projects/05-ai-production/احمد-ثابت-طاجن-فريك-باللحمة.jpg', 'Ahmed Thabet AI Food Visual 03'),
        imgItem('assets/projects/05-ai-production/احمد-ثابت-طاجن-لحمة-بالبصل.png', 'Ahmed Thabet AI Food Visual 04'),
        imgItem('assets/projects/05-ai-production/احمد-ثابت-طاجن-لحمة.png', 'Ahmed Thabet AI Food Visual 05'),
        imgItem('assets/projects/05-ai-production/احمد-ثابت-مشكل.jpg', 'Ahmed Thabet AI Food Visual 06'),
        imgItem('assets/projects/05-ai-production/البيت المعمور الزلابيا.jpg', 'Al Bait Al Mamour AI Dessert Campaign'),
        imgItem('assets/projects/05-ai-production/الناحل على اصولة.jpg', 'Al Nahel Honey AI Advertising'),
        imgItem('assets/projects/05-ai-production/باب الرزق نرجسكو.jpg', 'Bab Al Rizq AI Commercial'),
        imgItem('assets/projects/05-ai-production/ريهام انكل تاك 2.jpg', 'Uncle Tak AI Food Visual'),
        imgItem('assets/projects/05-ai-production/زند التاج السورى.jpg', 'Zand Syrian Food AI Visual'),
        imgItem('assets/projects/05-ai-production/سهيلة ابو فارس الراحة اللى جسمك يستحقها.jpg', 'Abu Fares AI Lifestyle Campaign')
      ],
      externalUrl: null
    },
    {
      id: 'al-shaer-shop',
      number: '05',
      title: 'Al Shaer Shop',
      industry: 'Smartphones & Electronics',
      category: 'Electronics Advertising / AI & Social Media',
      tags: ['Advertising', 'Social Media', 'AI Production', 'E-commerce'],
      layout: 'standard',
      description:
        'Commercial smartphone campaigns and product specification visuals for Al Shaer Shop, spotlighting flagship devices and installment partner offers.',
      showcase: [
        'OPPO A6 Pro AI campaign visual',
        'Infinix Hot 60 Pro Plus launch ad',
        'Product spec storytelling & branding'
      ],
      media: [
        imgItem('assets/projects/05-ai-production/الشاعر-oppo-a06-pro.png', 'Al Shaer Shop OPPO A6 Pro Campaign'),
        imgItem('assets/projects/03-social-media/الشاعر-Infinix-Hot-60-Pro-Plus.jpg', 'Al Shaer Shop Infinix Hot 60 Pro Plus'),
        imgItem('assets/projects/03-social-media/الشاعر-شوب-انفنكس-هوت-60.jpg', 'Al Shaer Shop Infinix Hot 60 Ad')
      ],
      externalUrl: null
    },
    {
      id: 'marketera-agency',
      number: '06',
      title: 'Marketera Agency',
      industry: 'Marketing & Creative Agency',
      category: 'Advertising / Brand Voice / Social Media',
      tags: ['Advertising', 'Branding', 'Social Media'],
      layout: 'standard',
      description:
        'Bold yellow-and-black strategic advertising campaign for Marketera, positioning the agency as the authentic voice behind memorable brands.',
      showcase: [
        'Agency cover & brand positioning',
        '10-part Arabic copywriting & visual series',
        'Before & after brand transformation visuals'
      ],
      media: [
        imgItem('assets/projects/07-advertising/marketera/cover.png22.png', 'Marketera Brand Cover'),
        imgItem('assets/projects/07-advertising/marketera/البراند اتكلم.png', 'Marketera Campaign — The Brand Spoke'),
        imgItem('assets/projects/07-advertising/marketera/البراند-ماكانش-ضعيف...jpg', 'Marketera Campaign — Brand Strength'),
        imgItem('assets/projects/07-advertising/marketera/التسويق-الحقيقى.jpg', 'Marketera Campaign — Real Marketing'),
        imgItem('assets/projects/07-advertising/marketera/الضجة-مش-صدفة.jpg', 'Marketera Campaign — Buzz Is Not Coincidence'),
        imgItem('assets/projects/07-advertising/marketera/الكــــل-عـــــــــايز-يتسمّع،.png', 'Marketera Campaign — Everyone Wants to Be Heard'),
        imgItem('assets/projects/07-advertising/marketera/قبل-وبعد.png', 'Marketera Campaign — Before & After'),
        imgItem('assets/projects/07-advertising/marketera/مش-واصل.png', 'Marketera Campaign — Clarity'),
        imgItem('assets/projects/07-advertising/marketera/من-غموض-لهوية-بتنطق-بيه.png', 'Marketera Campaign — From Ambiguity to Identity'),
        imgItem('assets/projects/07-advertising/marketera/من-مجهول-لحديث-المدينة.jpg', 'Marketera Campaign — Talk of the City')
      ],
      externalUrl: null
    },
    {
      id: 'pyramids-venecia-real-estate',
      number: '07',
      title: 'Pyramids, Venecia & Vienna',
      industry: 'Real Estate & Residential Compounds',
      category: 'Real Estate / Advertising & Video Production',
      tags: ['Advertising', 'Videography', 'Social Media'],
      layout: 'standard',
      description:
        'Integrated real estate advertising campaigns and promotional video for Pyramids, Venecia, and Vienna residential developments across Assiut and New Assiut.',
      showcase: [
        'Venecia promotional commercial video',
        '20-design investment & lifestyle series',
        'Client testimonials & launch visuals'
      ],
      media: [
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/الحدث-الاضخم.jpg', 'Pyramids & Venecia — The Biggest Event'),
        ytItem('veqtP4lVA98', 'Venecia Real Estate Promotional Video'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/بيرامدز-برج.jpg', 'Pyramids Tower Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/استثمار-ولا-رفاهية.png', 'Investment vs Luxury Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/اسيوط-ولا-اسيوط-الجديدة.png', 'Assiut vs New Assiut Campaign'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/3-اخطاء.png', 'Real Estate Buying Tips Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/اراء-العملاء.jpg', 'Client Testimonials Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/المفتاح.png', 'Key Handover Campaign'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/الملكى.png', 'Royal Unit Campaign'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/انهى-دور-فى-حياتك.jpg', 'Lifestyle Floor Selection Ad'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/اى-اكتر-حاجة-بتخوفك-لما-تشترى.jpg', 'Buyer Trust Campaign'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/ايجارك-بعد-10-سنين.jpg', 'Long-term Investment Ad'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/بيحفظ-فلزسك.png', 'Value Preservation Campaign'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/تعرف--الفرق.png', 'Project Comparison Ad'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/خرافات-عقارات.png', 'Real Estate Myths Series'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/شركاء-النجاح.jpg', 'Partners in Success Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/فلوس-اللايجار-رايحة-فين-؟.png', 'Rent vs Ownership Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/فيلم-عن-قرار.jpg', 'Decision Film Campaign'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/كل-قرار-اليوم.jpg', 'Today Decision Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/مفاجئة.png', 'Launch Surprise Visual'),
        imgItem('assets/projects/07-advertising/بيرميدز و فينيسا و فينا/مليون-جنية.jpg', 'Investment Offer Visual')
      ],
      externalUrl: null
    },
    {
      id: 'tedx-event-campaign',
      number: '08',
      title: 'TEDx Visual Campaign',
      industry: 'Events & Conferences',
      category: 'Event Branding / Graphic Design / Advertising',
      tags: ['Advertising', 'Branding', 'Graphic Design'],
      layout: 'feature',
      description:
        'Full event visual system for TEDx covering theme artwork, speaker portraits, sponsor announcements, ticketing posts, and stage program graphics.',
      showcase: [
        'Event color & theme direction',
        'Speaker & guest announcement cards',
        'Sponsor & ticketing campaign designs',
        '23 cohesive event assets'
      ],
      media: [
        imgItem('assets/projects/07-advertising/tedx/Color.png', 'TEDx Theme Color Visual'),
        imgItem('assets/projects/07-advertising/tedx/cfs.png', 'TEDx Call for Speakers'),
        imgItem('assets/projects/07-advertising/tedx/بوست التيكت.png', 'TEDx Ticket Launch Poster'),
        imgItem('assets/projects/07-advertising/tedx/الفقرات.png', 'TEDx Event Segments'),
        imgItem('assets/projects/07-advertising/tedx/الشفرة2.png', 'TEDx Concept Visual'),
        imgItem('assets/projects/07-advertising/tedx/المرايه.png', 'TEDx Mirror Concept'),
        imgItem('assets/projects/07-advertising/tedx/المنهجية-أفضل-من-العشوائية،-والعشوائية-أفضل-من-لا-شئ.png', 'TEDx Quote Poster'),
        imgItem('assets/projects/07-advertising/tedx/speaker.png', 'TEDx Speaker Template'),
        imgItem('assets/projects/07-advertising/tedx/speaker.png22.png', 'TEDx Speaker Reveal'),
        imgItem('assets/projects/07-advertising/tedx/speaker.psdاحمد عبد المنصف.png', 'TEDx Speaker Ahmed Abdelmonsef'),
        imgItem('assets/projects/07-advertising/tedx/SPONSER5ش.png', 'TEDx Sponsor Visual 01'),
        imgItem('assets/projects/07-advertising/tedx/SPONSER5ش.png2.png', 'TEDx Sponsor Visual 02'),
        imgItem('assets/projects/07-advertising/tedx/SPONSER5ش.png6.png', 'TEDx Sponsor Visual 03'),
        imgItem('assets/projects/07-advertising/tedx/3.png', 'TEDx Poster 03'),
        imgItem('assets/projects/07-advertising/tedx/Untitled-1.png', 'TEDx Artwork Composition'),
        imgItem('assets/projects/07-advertising/tedx/أحمد الفقي.png', 'TEDx Speaker — Ahmed El Feky'),
        imgItem('assets/projects/07-advertising/tedx/ابراهيم محمد.png', 'TEDx Speaker — Ibrahim Mohamed'),
        imgItem('assets/projects/07-advertising/tedx/افنان.png', 'TEDx Speaker — Afnan'),
        imgItem('assets/projects/07-advertising/tedx/د احمد محمد.png', 'TEDx Speaker — Dr. Ahmed Mohamed'),
        imgItem('assets/projects/07-advertising/tedx/ساره.png', 'TEDx Speaker — Sarah'),
        imgItem('assets/projects/07-advertising/tedx/عبد الرحمن.png', 'TEDx Speaker — Abdelrahman'),
        imgItem('assets/projects/07-advertising/tedx/عمر خالد.png', 'TEDx Speaker — Omar Khaled'),
        imgItem('assets/projects/07-advertising/tedx/فادية.png', 'TEDx Speaker — Fadia')
      ],
      externalUrl: null
    },
    {
      id: 'recon-anime-event',
      number: '09',
      title: 'RECON S2 — Anime & Gaming Event',
      industry: 'Entertainment & Pop Culture',
      category: 'Event Advertising / Print & Social Media',
      tags: ['Advertising', 'Graphic Design', 'Social Media'],
      layout: 'tall',
      description:
        'High-energy visual campaign, ticket mockups, cosplay showcases, and interactive social contests for RECON Season 2 (Dragon Slayer).',
      showcase: [
        'RECON S2 Dragon Slayer key visual',
        'Printed ticket & pass mockups',
        'Cosplay, drawing & wheel contests',
        '16-piece event marketing rollout'
      ],
      media: [
        imgItem('assets/projects/07-advertising/recon/cover2.png', 'RECON S2 Dragon Slayer Cover'),
        imgItem('assets/projects/07-advertising/recon/dragon-slyeer.png', 'RECON Dragon Slayer Poster'),
        imgItem('assets/projects/07-advertising/recon/Free_Ticket_Mockup_2.jpg', 'RECON Event Ticket Mockup 01'),
        imgItem('assets/projects/07-advertising/recon/Free_Ticket_Mockup_22.jpg', 'RECON Event Ticket Mockup 02'),
        imgItem('assets/projects/07-advertising/recon/Free_Ticket_Mockup_23.jpg', 'RECON Event Ticket Mockup 03'),
        imgItem('assets/projects/07-advertising/recon/Free_Ticket_Mockup_24.jpg', 'RECON Event Ticket Mockup 04'),
        imgItem('assets/projects/07-advertising/recon/Free_Ticket_Mockup_26.jpg', 'RECON Event Ticket Mockup 05'),
        imgItem('assets/projects/07-advertising/recon/كوسبلاى.jpg', 'RECON Cosplay Competition'),
        imgItem('assets/projects/07-advertising/recon/الرسم.jpg', 'RECON Art Contest'),
        imgItem('assets/projects/07-advertising/recon/دراجن-بول.jpg', 'RECON Dragon Ball Visual'),
        imgItem('assets/projects/07-advertising/recon/الصياد.jpg', 'RECON Hunter Visual'),
        imgItem('assets/projects/07-advertising/recon/اليابانى.jpg', 'RECON Japanese Culture Visual'),
        imgItem('assets/projects/07-advertising/recon/dm.jpg', 'RECON Interactive Visual'),
        imgItem('assets/projects/07-advertising/recon/الفورم.jpg', 'RECON Registration Poster'),
        imgItem('assets/projects/07-advertising/recon/لفة الحظ2.jpg', 'RECON Lucky Wheel Visual'),
        imgItem('assets/projects/07-advertising/recon/مسابقة-التفاعل.jpg', 'RECON Engagement Contest')
      ],
      externalUrl: null
    },
    {
      id: 'otaku-em-branding',
      number: '10',
      title: 'Otaku Em',
      industry: 'Apparel & Merch Brand',
      category: 'Brand Identity / Merch Mockups',
      tags: ['Branding', 'Graphic Design', 'E-commerce'],
      layout: 'standard',
      description:
        'Complete visual identity and merchandise presentation for Otaku Em — spanning monogram emblem, apparel, mugs, keychains, and pin buttons.',
      showcase: [
        'OE monogram brand emblem',
        'T-shirt apparel presentation',
        'Mug, keychain & pin mockups'
      ],
      media: [
        imgItem('assets/projects/02-branding/otaku em/Simple-Black-Men-Tee-Mockup-Free-Psd-by-GraphicsFamily.png', 'Otaku Em Apparel Tee Mockup'),
        imgItem('assets/projects/02-branding/otaku em/Coffee_Mug_Mockup_4.png', 'Otaku Em Mug Mockup'),
        imgItem('assets/projects/02-branding/otaku em/Free_Key_Chain_Mockup_3.png', 'Otaku Em Keychain Mockup'),
        imgItem('assets/projects/02-branding/otaku em/Free_Pin_Button_Mockup_3.png', 'Otaku Em Pin Button Mockup'),
        imgItem('assets/projects/02-branding/otaku em/oe.png', 'Otaku Em Monogram Logo'),
        imgItem('assets/projects/02-branding/otaku em/Untitled-1.jpg', 'Otaku Em Visual Presentation 01'),
        imgItem('assets/projects/02-branding/otaku em/Untitled-2.jpg', 'Otaku Em Visual Presentation 02')
      ],
      externalUrl: null
    },
    {
      id: 'lamps-barber-shop',
      number: '11',
      title: 'Lamps Barber Shop',
      industry: 'Grooming & Lifestyle',
      category: 'Brand Identity / Logo Design',
      tags: ['Branding', 'Graphic Design'],
      layout: 'standard',
      description:
        'Custom brand mark and 3D presentation system designed for Lamps Barber Shop, merging grooming icons cleanly into bold typography.',
      showcase: [
        'Primary wordmark & symbol fusion',
        '3D luxury store mockup',
        'Monochrome & color logo variations'
      ],
      media: [
        imgItem('assets/projects/02-branding/lamps/02 Logo Mockup - by PuneDesign.jpg', 'Lamps 3D Logo Mockup'),
        imgItem('assets/projects/02-branding/lamps/logo.jpg', 'Lamps Brand Logo Presentation'),
        imgItem('assets/projects/02-branding/lamps/logo.ai2.png', 'Lamps Vector Logo'),
        imgItem('assets/projects/02-branding/lamps/logo.ai2.jpg32.jpg', 'Lamps Identity Showcase'),
        imgItem('assets/projects/02-branding/lamps/2p4O2LMPZsc.jpg', 'Lamps Brand Mockup Application'),
        imgItem('assets/projects/02-branding/lamps/logo.aرلاىرلاىرلاىi2.jpg', 'Lamps Alternate Brand Presentation')
      ],
      externalUrl: null
    },
    {
      id: 'swaggo-branding',
      number: '12',
      title: 'Swaggo Brand Identity',
      industry: 'Consumer & Lifestyle Brand',
      category: 'Brand Identity / Visual System',
      tags: ['Branding', 'Graphic Design'],
      layout: 'standard',
      description:
        'Cohesive brand identity presentation for Swaggo, featuring logo construction, color systems, and multi-slide brand applications.',
      showcase: [
        'Brand identity guideline slides',
        'Logo mark & typography lockups',
        'Visual pattern applications'
      ],
      media: [
        imgItem('assets/projects/02-branding/swaggo/1.png', 'Swaggo Brand Identity Slide 01'),
        imgItem('assets/projects/02-branding/swaggo/2.png', 'Swaggo Brand Identity Slide 02'),
        imgItem('assets/projects/02-branding/swaggo/3.png', 'Swaggo Brand Identity Slide 03'),
        imgItem('assets/projects/02-branding/swaggo/4.png', 'Swaggo Brand Identity Slide 04'),
        imgItem('assets/projects/02-branding/swaggo/5.png', 'Swaggo Brand Identity Slide 05'),
        imgItem('assets/projects/02-branding/swaggo/6.png', 'Swaggo Brand Identity Slide 06'),
        imgItem('assets/projects/02-branding/swaggo/c28628554b22033dff40a279c1fe5c00.png', 'Swaggo Logo Visual'),
        imgItem('assets/projects/02-branding/swaggo/ss.png', 'Swaggo Brand Sheet 01'),
        imgItem('assets/projects/02-branding/swaggo/ss.pngs.png', 'Swaggo Brand Sheet 02')
      ],
      externalUrl: null
    },
    {
      id: 'dr-ahmed-hamza',
      number: '13',
      title: 'Dr. Ahmed Hamza Clinic',
      industry: 'Medical & Healthcare',
      category: 'Healthcare Advertising / Educational Social Media',
      tags: ['Advertising', 'Social Media', 'Graphic Design'],
      layout: 'wide',
      description:
        'Trust-driven medical communication and educational carousel/poster series covering fertility, IVF awareness, and patient guidance.',
      showcase: [
        '15 medical awareness campaign visuals',
        'Clean clinical typography & hierarchy',
        'Empathetic patient-first visual tone'
      ],
      media: [
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/نجاح-الحمل-مع.jpg', 'Dr. Ahmed Hamza — Medical Success Visual'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/الحقن-المجهرى.jpg', 'Dr. Ahmed Hamza — IVF Awareness'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/إزاي-؟.jpg', 'Dr. Ahmed Hamza — Educational Post'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/اختزال-الأجنة.jpg', 'Dr. Ahmed Hamza — Clinical Guidance 01'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/الحمل-الثاني.jpg', 'Dr. Ahmed Hamza — Clinical Guidance 02'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/العمر.jpg', 'Dr. Ahmed Hamza — Age & Fertility'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/الفرق-بين.jpg', 'Dr. Ahmed Hamza — Medical Comparison'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/امتى-بنلجأ-لتجميد-الأجنة.jpg', 'Dr. Ahmed Hamza — Embryo Freezing'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/امتى-بنلجأ-لتجميد-البويضات؟.jpg', 'Dr. Ahmed Hamza — Egg Freezing'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/امتى-نكرر-محاولة.jpg', 'Dr. Ahmed Hamza — Treatment Guidance'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/بلاش-تستعجلي.jpg', 'Dr. Ahmed Hamza — Patient Advice'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/تكيسات-المبايض-مش.jpg', 'Dr. Ahmed Hamza — PCOS Awareness'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/توقف.jpg', 'Dr. Ahmed Hamza — Medical Post'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/حـــــــــــامل-و-عندك.jpg', 'Dr. Ahmed Hamza — Maternity Care'),
        imgItem('assets/projects/07-advertising/دكتور احمد حمزة/طريقك-للتخلص-من-قلق.jpg', 'Dr. Ahmed Hamza — Reassurance Campaign')
      ],
      externalUrl: null
    },
    {
      id: 'barakat-travel',
      number: '14',
      title: 'Barakat Travel & Tourism',
      industry: 'Tourism & Visa Services',
      category: 'Tourism Advertising / Social Media',
      tags: ['Advertising', 'Social Media', 'Graphic Design'],
      layout: 'wide',
      description:
        'Extensive tourism and visa advertising campaign covering China business trips, Oman travel, visa services, and seasonal brand greetings.',
      showcase: [
        '22 travel & visa campaign designs',
        'China & Oman destination series',
        'Direct-response visa offer layouts'
      ],
      media: [
        imgItem('assets/projects/07-advertising/بركات/سافر-للصين.jpg', 'Barakat Travel — Travel to China'),
        imgItem('assets/projects/07-advertising/بركات/China.jpg', 'Barakat Travel — China Campaign'),
        imgItem('assets/projects/07-advertising/بركات/عمان.jpg', 'Barakat Travel — Oman Destination'),
        imgItem('assets/projects/07-advertising/بركات/سافر-على-الصين.jpg', 'Barakat Travel — China Business Trip 01'),
        imgItem('assets/projects/07-advertising/بركات/سافر-على-الصين3.jpg', 'Barakat Travel — China Business Trip 02'),
        imgItem('assets/projects/07-advertising/بركات/سافر-للصين2.jpg', 'Barakat Travel — China Offer'),
        imgItem('assets/projects/07-advertising/بركات/سافر-مباشرة.png', 'Barakat Travel — Direct Flight Ad 01'),
        imgItem('assets/projects/07-advertising/بركات/سافر-مباشرة2.png', 'Barakat Travel — Direct Flight Ad 02'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك.jpg', 'Barakat Visa Campaign 01'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك2.jpg', 'Barakat Visa Campaign 02'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك3.jpg', 'Barakat Visa Campaign 03'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك4.jpg', 'Barakat Visa Campaign 04'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك5.jpg', 'Barakat Visa Campaign 05'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك6.jpg', 'Barakat Visa Campaign 06'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك7.jpg', 'Barakat Visa Campaign 07'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك8.jpg', 'Barakat Visa Campaign 08'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك9.jpg', 'Barakat Visa Campaign 09'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك10.jpg', 'Barakat Visa Campaign 10'),
        imgItem('assets/projects/07-advertising/بركات/تأشيرتك11.jpg', 'Barakat Visa Campaign 11'),
        imgItem('assets/projects/07-advertising/بركات/happy.jpg', 'Barakat Greeting Visual 01'),
        imgItem('assets/projects/07-advertising/بركات/happy2.jpg', 'Barakat Greeting Visual 02'),
        imgItem('assets/projects/07-advertising/بركات/جمعة-مباركة-بركات.png', 'Barakat Friday Greeting')
      ],
      externalUrl: null
    },
    {
      id: 'titos-restaurant',
      number: '15',
      title: 'Titos Restaurant',
      industry: 'Fast Food & Restaurants',
      category: 'Food Advertising / Social Media',
      tags: ['Advertising', 'Social Media', 'Graphic Design'],
      layout: 'standard',
      description:
        'Appetizing, high-impact food advertising posters for Titos featuring smash burgers, chicken zinger, crepes, and combo offers.',
      showcase: [
        'Smash burger & zinger visuals',
        'Superhero & adventure ad themes',
        'Promotional combo offer layouts'
      ],
      media: [
        imgItem('assets/projects/07-advertising/titos/تيتوس-سماش.jpg', 'Titos Smash Burger Ad'),
        imgItem('assets/projects/07-advertising/titos/تشيكن-زنجر.jpg', 'Titos Chicken Zinger Ad'),
        imgItem('assets/projects/07-advertising/titos/تيتوس-كريب-يشبّعك-من-غير-ندم.png', 'Titos Crepe Campaign'),
        imgItem('assets/projects/07-advertising/titos/تيتوس-هتاخد-بريك-لذيييذ.png', 'Titos Break Campaign'),
        imgItem('assets/projects/07-advertising/titos/سوبر-هيرو.jpg', 'Titos Superhero Burger Poster'),
        imgItem('assets/projects/07-advertising/titos/طعم-المغامرة.jpg', 'Titos Taste of Adventure Poster'),
        imgItem('assets/projects/07-advertising/titos/عرض-100.jpg', 'Titos 100 Offer Ad'),
        imgItem('assets/projects/07-advertising/titos/نص-ونص.png', 'Titos Half & Half Offer')
      ],
      externalUrl: null
    },
    {
      id: 'social-media-campaigns',
      number: '16',
      title: 'Social Media Campaigns',
      industry: 'Restaurants & Local Brands',
      category: 'Social Media / Graphic Design',
      tags: ['Social Media', 'Graphic Design', 'Advertising'],
      layout: 'standard',
      description:
        'Scroll-stopping social media campaign designs created for local Assiut brands, hospitality, and promotional announcements.',
      showcase: [
        'Mix El Shark launch visual',
        'Zand Five Stars social ads',
        'High-engagement feed compositions'
      ],
      media: [
        imgItem('assets/projects/03-social-media/مكس-الشرق-جاى-يهز-اسيوط.png', 'Mix El Shark Assiut Launch Ad'),
        imgItem('assets/projects/03-social-media/عرض التصميمات ء1.jpg', 'Social Media Design Showcase'),
        imgItem('assets/projects/03-social-media/زند خمس نجوم.jpg', 'Zand Five Stars Social Post 01'),
        imgItem('assets/projects/03-social-media/زند خمس نجوم 2.jpg', 'Zand Five Stars Social Post 02'),
        imgItem('assets/projects/03-social-media/2.jpg', 'Commercial Social Campaign')
      ],
      externalUrl: null
    },
    {
      id: 'syriana-gym',
      number: '17',
      title: 'Syriana Gym',
      industry: 'Fitness & Sports',
      category: 'Fitness Advertising / Social Media',
      tags: ['Advertising', 'Social Media'],
      layout: 'standard',
      description:
        'Dynamic fitness and gym membership campaigns crafted with bold lighting, athletic contrast, and clear motivational messaging.',
      showcase: [
        '7 fitness campaign visuals',
        'Athletic typography & contrast',
        'Membership & training promo posts'
      ],
      media: [
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy.jpg', 'Syriana Gym Campaign 01'),
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy5.jpg', 'Syriana Gym Campaign 02'),
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy6.jpg', 'Syriana Gym Campaign 03'),
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy8.jpg', 'Syriana Gym Campaign 04'),
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy9.jpg', 'Syriana Gym Campaign 05'),
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy11.jpg', 'Syriana Gym Campaign 06'),
        imgItem('assets/projects/07-advertising/SYRIANA GYM/اسماء sy12.jpg', 'Syriana Gym Campaign 07')
      ],
      externalUrl: null
    },
    {
      id: 'halley-travel-lifestyle',
      number: '18',
      title: 'Halley Travel & Lifestyle',
      industry: 'Tourism & Personal Care',
      category: 'Advertising / Commercial Design',
      tags: ['Advertising', 'Graphic Design', 'Social Media'],
      layout: 'standard',
      description:
        'Clean destination and product campaign designs spanning Istanbul, Georgia, Sharm El Sheikh, and consumer care visuals.',
      showcase: [
        'Istanbul, Georgia & Sharm El Sheikh ads',
        'Product showcase composition',
        'Consistent multi-post visual framing'
      ],
      media: [
        imgItem('assets/projects/07-advertising/halley/استنطبول.png', 'Halley Istanbul Travel Ad'),
        imgItem('assets/projects/07-advertising/halley/جورجيا.png', 'Halley Georgia Travel Ad'),
        imgItem('assets/projects/07-advertising/halley/شرم-الشيخ.png', 'Halley Sharm El Sheikh Travel Ad'),
        imgItem('assets/projects/07-advertising/halley/بانتين.png', 'Halley Product Campaign')
      ],
      externalUrl: null
    }
  ];

  /* --------------------------------------------------------------------------
   * 2. THEME SWITCHER (Dark-First with Persistent Preference)
   * -------------------------------------------------------------------------- */
  function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      root.setAttribute('data-theme', theme);
      const isLight = theme === 'light';
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(isLight));
        toggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      }
      if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isLight ? '#F4F5F8' : '#08090C');
      }
    };

    try {
      const saved = localStorage.getItem('mtf-theme');
      if (saved === 'light' || saved === 'dark') {
        applyTheme(saved);
      }
    } catch (_) {
      // Ignore storage errors
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try {
          localStorage.setItem('mtf-theme', next);
        } catch (_) {
          // Ignore storage errors
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 3. MOBILE NAVIGATION DRAWER
   * -------------------------------------------------------------------------- */
  function initMobileNav() {
    const menuBtn = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    if (!menuBtn || !mobileNav) return;

    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open navigation menu');
      mobileNav.hidden = true;
      document.body.classList.remove('is-menu-open');
    };

    const openMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'Close navigation menu');
      mobileNav.hidden = false;
      document.body.classList.add('is-menu-open');
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 4. ACTIVE SECTION INDICATOR
   * -------------------------------------------------------------------------- */
  function initActiveNav() {
    const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.section))
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* --------------------------------------------------------------------------
   * 5. SCROLL REVEAL ANIMATIONS
   * -------------------------------------------------------------------------- */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-enhanced');

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
   * 6. ANIMATED NUMERICAL COUNTERS
   * -------------------------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const formatNumber = (value) => value.toLocaleString('en-US');

    const animateCounter = (el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';

      if (prefersReducedMotion) {
        el.textContent = `${formatNumber(target)}${suffix}`;
        return;
      }

      const duration = 1300;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = `${formatNumber(current)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  /* --------------------------------------------------------------------------
   * 7. PORTFOLIO RENDERING, FILTERING, ARCHIVE EXPANSION & MODAL
   * -------------------------------------------------------------------------- */
  function createShopifyShowcaseMarkup(project) {
    const tagsHtml = (project.storeTags || [])
      .map((t) => `<span>${escapeHtml(t)}</span>`)
      .join('');

    return `
      <div class="shopify-showcase">
        <div class="shopify-showcase__bar">
          <span class="shopify-showcase__dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="shopify-showcase__url">${escapeHtml(project.domain || 'shopify-store')}</span>
          <span class="shopify-showcase__live">LIVE</span>
        </div>
        <div class="shopify-showcase__center">
          <span class="shopify-showcase__kicker">SHOPIFY STOREFRONT // E-COMMERCE</span>
          <h4 class="shopify-showcase__title">${escapeHtml(project.title)}</h4>
          <div class="shopify-showcase__tags">${tagsHtml}</div>
        </div>
        <div class="shopify-showcase__foot">
          <span>VISUAL SETUP &amp; CUSTOMIZATION</span>
          <span>HTTPS &nearr;</span>
        </div>
      </div>
    `;
  }

  function createCardMediaMarkup(project) {
    if (project.customType === 'shopify') {
      return createShopifyShowcaseMarkup(project);
    }

    const mediaList = project.media || [];
    const primary = mediaList[0];
    const countLabel =
      mediaList.length > 1
        ? `${mediaList.length} ${primary && primary.type === 'video' ? 'REELS' : 'ASSETS'}`
        : primary && primary.type === 'video'
        ? 'REEL'
        : 'CASE';

    if (primary && primary.type === 'image' && primary.src) {
      return `
        <span class="project-card__media-badge">${escapeHtml(countLabel)}</span>
        ${buildImgTag(primary.src, primary.alt || project.title)}
      `;
    }

    if (primary && primary.type === 'youtube' && primary.videoId) {
      const thumbUrl = `https://img.youtube.com/vi/${encodeURIComponent(primary.videoId)}/hqdefault.jpg`;
      return `
        <span class="project-card__media-badge">${escapeHtml(mediaList.length > 1 ? `${mediaList.length} REELS` : 'REEL')}</span>
        <span class="project-card__video-play" aria-hidden="true">&#9654; YOUTUBE</span>
        <img src="${escapeHtml(thumbUrl)}" alt="${escapeHtml(primary.alt || project.title)}" loading="lazy" />
      `;
    }

    if (primary && primary.type === 'video' && primary.src) {
      return `
        <span class="project-card__media-badge">${escapeHtml(countLabel)}</span>
        <span class="project-card__video-play" aria-hidden="true">&#9654; VIDEO</span>
        <video src="${escapeHtml(encodeURI(primary.src))}#t=0.5" muted loop playsinline preload="metadata" aria-label="${escapeHtml(primary.alt || project.title)}"></video>
      `;
    }

    return `
      <div class="project-card__slot">
        <span class="project-card__slot-ghost" aria-hidden="true">MZ // ${escapeHtml(project.number)}</span>
      </div>
    `;
  }

  function initPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const allCountBadge = document.getElementById('filter-count-all');
    const loadMoreWrap = document.getElementById('portfolio-more-wrap');
    const loadMoreBtn = document.getElementById('portfolio-load-more');
    const modal = document.getElementById('project-modal');
    if (!grid || !modal) return;

    if (allCountBadge) {
      allCountBadge.textContent = String(PORTFOLIO_PROJECTS.length);
    }

    const modalDialog = modal.querySelector('.project-modal__dialog');
    const modalIndex = document.getElementById('modal-project-index');
    const modalIndustry = document.getElementById('modal-project-industry');
    const modalCategory = document.getElementById('modal-project-category');
    const modalTitle = document.getElementById('modal-project-title');
    const modalDescription = document.getElementById('modal-project-description');
    const modalShowcase = document.getElementById('modal-project-showcase');
    const modalMediaStage = document.getElementById('modal-media-stage');
    const modalMetaBar = document.getElementById('modal-media-meta-bar');
    const modalMediaCounter = document.getElementById('modal-media-counter');
    const modalMediaPrev = document.getElementById('modal-media-prev');
    const modalMediaNext = document.getElementById('modal-media-next');
    const modalThumbs = document.getElementById('modal-media-thumbs');
    const modalExternalLink = document.getElementById('modal-external-link');
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');

    let activeFilter = 'all';
    let isExpandedAll = false;
    let currentModalIndex = 0;
    let currentMediaIndex = 0;
    let lastFocusedElement = null;

    // Render cards
    const fragment = document.createDocumentFragment();
    PORTFOLIO_PROJECTS.forEach((project, idx) => {
      const card = document.createElement('article');
      const layoutClass = project.layout && project.layout !== 'standard' ? ` project-card--${project.layout}` : '';
      card.className = `project-card${layoutClass} reveal`;
      card.dataset.projectId = project.id;
      card.dataset.tags = project.tags.join('|');
      card.dataset.orderIndex = String(idx);

      const externalHtml = project.externalUrl
        ? `<a href="${escapeHtml(project.externalUrl)}" target="_blank" rel="noopener noreferrer" class="project-card__ext">${project.customType === 'shopify' ? 'Visit Store &nearr;' : 'Behance &nearr;'}</a>`
        : `<span class="project-card__ext">${project.media.length} Items</span>`;

      card.innerHTML = `
        <div class="project-card__media">
          ${createCardMediaMarkup(project)}
          <div class="project-card__overlay" aria-hidden="true">
            <span class="project-card__view-pill">${project.customType === 'shopify' ? 'Inspect Case &rarr;' : 'View Gallery &rarr;'}</span>
          </div>
        </div>
        <div class="project-card__body">
          <div class="project-card__meta">
            <span>${escapeHtml(project.category)}</span>
            <span class="project-card__industry">${escapeHtml(project.industry)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <p class="project-card__desc">${escapeHtml(project.description)}</p>
          <div class="project-card__footer">
            <button type="button" class="project-card__btn" data-open-project="${idx}" data-cursor="OPEN">
              <span>View Project</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7"></path>
              </svg>
            </button>
            ${externalHtml}
          </div>
        </div>
      `;

      // Hover play/pause for video cards on fine pointer devices
      const cardVideo = card.querySelector('.project-card__media video');
      if (cardVideo && isFinePointer && !prefersReducedMotion) {
        card.addEventListener('mouseenter', () => {
          cardVideo.play().catch(() => {});
        });
        card.addEventListener('mouseleave', () => {
          cardVideo.pause();
        });
      }

      const mediaArea = card.querySelector('.project-card__media');
      if (mediaArea) {
        mediaArea.style.cursor = 'pointer';
        mediaArea.addEventListener('click', () => openModal(idx));
      }

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);

    // Filter & Load More logic
    const updateGridVisibility = () => {
      const cards = Array.from(grid.querySelectorAll('.project-card'));
      const normalizedFilter = String(activeFilter || 'all').trim().toLowerCase();
      let matchedTotal = 0;

      cards.forEach((card) => {
        const tags = (card.dataset.tags || '')
          .split('|')
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean);
        const matchesFilter = normalizedFilter === 'all' || tags.includes(normalizedFilter);
        if (!matchesFilter) {
          card.hidden = true;
          return;
        }

        matchedTotal += 1;
        const shouldHideForCollapse =
          normalizedFilter === 'all' && !isExpandedAll && matchedTotal > INITIAL_VISIBLE_COUNT;

        card.hidden = shouldHideForCollapse;
        if (!shouldHideForCollapse) {
          card.classList.add('is-visible');
        }
      });

      if (loadMoreWrap && loadMoreBtn) {
        if (activeFilter === 'all' && matchedTotal > INITIAL_VISIBLE_COUNT) {
          loadMoreWrap.hidden = false;
          const remaining = matchedTotal - INITIAL_VISIBLE_COUNT;
          loadMoreBtn.querySelector('span').textContent = isExpandedAll
            ? 'Show Less Works'
            : `Show Full Archive (+${remaining})`;
        } else {
          loadMoreWrap.hidden = true;
        }
      }
    };

    const applyFilter = (category) => {
      activeFilter = category;
      filterButtons.forEach((btn) => {
        const isMatch = btn.dataset.filter === category;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });
      updateGridVisibility();
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        isExpandedAll = !isExpandedAll;
        updateGridVisibility();
      });
    }

    updateGridVisibility();

    // Modal media stage helper
    const renderModalMediaItem = (project, mediaIndex) => {
      if (project.customType === 'shopify') {
        modalMediaStage.innerHTML = createShopifyShowcaseMarkup(project);
        if (modalMetaBar) modalMetaBar.hidden = true;
        return;
      }

      const items = project.media || [];
      currentMediaIndex = (mediaIndex + items.length) % Math.max(items.length, 1);
      const item = items[currentMediaIndex];

      if (!item) {
        modalMediaStage.innerHTML = '';
        if (modalMetaBar) modalMetaBar.hidden = true;
        return;
      }

      if (modalMetaBar) {
        modalMetaBar.hidden = items.length <= 1;
      }
      if (modalMediaCounter) {
        modalMediaCounter.textContent = `${currentMediaIndex + 1} / ${items.length}`;
      }

      const activeVideo = modalMediaStage.querySelector('video');
      if (activeVideo) activeVideo.pause();

      if (item.type === 'youtube' && item.videoId) {
        const embedUrl = `https://www.youtube.com/embed/${encodeURIComponent(item.videoId)}?rel=0`;
        modalMediaStage.innerHTML = `
          <div style="position:relative;width:100%;aspect-ratio:9/16;max-height:70vh;background:#000;margin:0 auto;border-radius:12px;overflow:hidden;">
            <iframe
              src="${escapeHtml(embedUrl)}"
              title="${escapeHtml(item.alt || project.title)}"
              style="position:absolute;inset:0;width:100%;height:100%;border:0;"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
        `;
      } else if (item.type === 'video' && item.src) {
        modalMediaStage.innerHTML = `
          <video src="${escapeHtml(encodeURI(item.src))}" controls playsinline preload="metadata"></video>
        `;
      } else if (item.src) {
        const candidates = getCandidateSrcs(item.src);
        const encodedCandidates = encodeURIComponent(JSON.stringify(candidates));
        modalMediaStage.innerHTML = `
          <img src="${escapeHtml(encodeURI(candidates[0] || item.src))}" data-candidates="${encodedCandidates}" data-cand-idx="0" onerror="window.handlePortfolioImgError(this)" alt="${escapeHtml(item.alt || project.title)}" />
        `;
      }

      if (modalThumbs && !modalThumbs.hidden) {
        modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn, i) => {
          btn.classList.toggle('is-active', i === currentMediaIndex);
          if (i === currentMediaIndex) {
            btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          }
        });
      }
    };

    const populateModal = (index) => {
      currentModalIndex = (index + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
      const project = PORTFOLIO_PROJECTS[currentModalIndex];
      currentMediaIndex = 0;

      modalIndex.textContent = `PROJECT ${project.number}`;
      modalIndustry.textContent = project.industry;
      modalCategory.textContent = project.category;
      modalTitle.textContent = project.title;
      modalDescription.textContent = project.description;

      modalShowcase.innerHTML = project.showcase
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('');

      if (project.media && project.media.length > 1) {
        modalThumbs.hidden = false;
        modalThumbs.innerHTML = project.media
          .map((m, i) => {
            if (m.type === 'youtube' && m.videoId) {
              const thumbSrc = `https://img.youtube.com/vi/${encodeURIComponent(m.videoId)}/mqdefault.jpg`;
              return `
                <button type="button" class="modal-thumb-btn modal-thumb-btn--video${i === 0 ? ' is-active' : ''}" data-media-index="${i}" aria-label="${escapeHtml(m.alt || `Reel ${i + 1}`)}">
                  <img src="${escapeHtml(thumbSrc)}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;" />
                </button>
              `;
            }
            if (m.type === 'video') {
              return `
                <button type="button" class="modal-thumb-btn modal-thumb-btn--video${i === 0 ? ' is-active' : ''}" data-media-index="${i}" aria-label="Video ${i + 1}">
                  <span>&#9654;</span>
                  <span>VID ${i + 1}</span>
                </button>
              `;
            }
            return `
              <button type="button" class="modal-thumb-btn${i === 0 ? ' is-active' : ''}" data-media-index="${i}" aria-label="${escapeHtml(m.alt || `Image ${i + 1}`)}">
                ${buildImgTag(m.src, '')}
              </button>
            `;
          })
          .join('');

        modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            renderModalMediaItem(project, Number(btn.dataset.mediaIndex));
          });
        });
      } else {
        modalThumbs.hidden = true;
        modalThumbs.innerHTML = '';
      }

      renderModalMediaItem(project, 0);

      if (project.externalUrl) {
        modalExternalLink.hidden = false;
        modalExternalLink.href = project.externalUrl;
        modalExternalLink.querySelector('span').textContent =
          project.customType === 'shopify' ? 'Visit Live Store' : 'View on Behance';
      } else {
        modalExternalLink.hidden = true;
        modalExternalLink.removeAttribute('href');
      }
    };

    const openModal = (index) => {
      lastFocusedElement = document.activeElement;
      populateModal(index);
      modal.hidden = false;
      document.body.classList.add('is-modal-open');
      if (modalDialog) modalDialog.focus();
    };

    const closeModal = () => {
      const activeVideo = modalMediaStage.querySelector('video');
      if (activeVideo) activeVideo.pause();

      modal.hidden = true;
      document.body.classList.remove('is-modal-open');
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    grid.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-project]');
      if (!btn) return;
      openModal(Number(btn.dataset.openProject));
    });

    modal.querySelectorAll('[data-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    if (modalMediaPrev) {
      modalMediaPrev.addEventListener('click', () => {
        renderModalMediaItem(PORTFOLIO_PROJECTS[currentModalIndex], currentMediaIndex - 1);
      });
    }

    if (modalMediaNext) {
      modalMediaNext.addEventListener('click', () => {
        renderModalMediaItem(PORTFOLIO_PROJECTS[currentModalIndex], currentMediaIndex + 1);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => populateModal(currentModalIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => populateModal(currentModalIndex + 1));
    }

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;
      if (event.key === 'Escape') closeModal();
      const project = PORTFOLIO_PROJECTS[currentModalIndex];
      if (event.key === 'ArrowLeft') {
        if (project.media && project.media.length > 1) {
          renderModalMediaItem(project, currentMediaIndex - 1);
        } else {
          populateModal(currentModalIndex - 1);
        }
      }
      if (event.key === 'ArrowRight') {
        if (project.media && project.media.length > 1) {
          renderModalMediaItem(project, currentMediaIndex + 1);
        } else {
          populateModal(currentModalIndex + 1);
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 8. DESKTOP MOTION: PARALLAX, MAGNETIC CTAS & CUSTOM CURSOR
   * -------------------------------------------------------------------------- */
  function initDesktopMotion() {
    if (prefersReducedMotion || !isFinePointer) return;

    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    if (parallaxEls.length) {
      let ticking = false;
      const updateParallax = () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight * 1.4) {
          parallaxEls.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax || '0');
            el.style.transform = `translate3d(0, ${Math.round(scrollY * speed)}px, 0)`;
          });
        }
        ticking = false;
      };

      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
          }
        },
        { passive: true }
      );
    }

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (event) => {
        const rect = btn.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });

    const cursor = document.getElementById('custom-cursor');
    const cursorLabel = document.getElementById('cursor-label');
    if (!cursor || !cursorLabel) return;

    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let posX = -100;
    let posY = -100;

    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    const renderCursor = () => {
      posX += (mouseX - posX) * 0.22;
      posY += (mouseY - posY) * 0.22;
      cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    document.addEventListener('mouseover', (event) => {
      const target = event.target.closest('[data-cursor]');
      if (target) {
        cursorLabel.textContent = target.dataset.cursor || '';
        cursor.classList.add('is-active');
      } else {
        cursor.classList.remove('is-active');
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 9. CONTACT FORM (Mailto-Backed Submission)
   * -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const projectType = form.elements.projectType.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !projectType || !message) {
        feedback.textContent = 'Please complete your name, email, project type, and brief message.';
        feedback.className = 'form-note is-error';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.className = 'form-note is-error';
        return;
      }

      const subject = encodeURIComponent(`[Portfolio Brief] ${projectType} — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\n\nProject Brief:\n${message}`
      );

      feedback.textContent = 'Opening your email client with your prepared brief to otakusuperx2@gmail.com.';
      feedback.className = 'form-note is-success';

      window.location.href = `mailto:otakusuperx2@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* --------------------------------------------------------------------------
   * 10. FOOTER YEAR & BACK TO TOP
   * -------------------------------------------------------------------------- */
  function initFooterUtilities() {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
   * UTILITY
   * -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* --------------------------------------------------------------------------
   * INITIALIZE APPLICATION
   * -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initActiveNav();
    initPortfolio();
    initScrollReveals();
    initCounters();
    initDesktopMotion();
    initContactForm();
    initFooterUtilities();
  });
})();
