import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'ae-v3',
  updatedAt: '2026-12-29T12:00:00.000Z',
  theme: {
    primaryColor: '#D90606',
    primaryDarkColor: '#B00404',
    accentColor: '#F00606',
    lightGreenColor: '#E4E4E7',
    darkSurfaceColor: '#181818',
    darkCardColor: '#242424',
  },
  business: {
    businessName: 'A&E Land Clearing, Inc.',
    shortName: 'A&E Land Clearing',
    brandMonogram: 'AE',
    ownerName: 'Eric & Amanda Goss',
    assistantName: 'Alison',
    primaryKeyword: {
      en: 'Land Clearing, Wood Grinding & Dirt Work',
      es: 'Desmonte, Triturado de Madera y Movimiento de Tierra',
    },
    cityState: 'Loxahatchee, FL',
    serviceArea:
      'Loxahatchee, West Palm Beach, Wellington, Royal Palm Beach, Jupiter, Palm Beach Gardens & Statewide Florida',
    serviceCities: [
      'Loxahatchee, FL',
      'West Palm Beach, FL',
      'Wellington, FL',
      'Royal Palm Beach, FL',
      'Jupiter, FL',
      'Palm Beach Gardens, FL',
    ],
    phone: '(561) 784-8525',
    phoneHref: 'tel:+15617848525',
    email: 'aelanclearing@aol.com',
    operatingHours: {
      en: 'Monday – Friday · 9:00 AM – 5:00 PM (Sat–Sun Closed)',
      es: 'Lunes – Viernes · 9:00 AM – 5:00 PM (Sáb–Dom Cerrado)',
    },
    googleRating: 5.0,
    googleReviewCount: 6,
    googleRatingLabel: {
      en: 'Est. 2000 · SBE Certified · Licensed & Insured',
      es: 'Desde el 2000 · Certificado SBE · Licencia y Seguro',
    },
    logoUrl: '/assets/aistudio/image_ba17dc60.png',
    heroImageUrl: '/assets/ae/land-clearing.jpg',
    assistantAvatarUrl: '/assets/branch/alison-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 850,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot prep, tree/stump removal & yard waste cleanup',
        subtitleEs: 'Limpieza residencial, retiro de árboles/tocones y escombros',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Selective clearing, brush mowing & driveway grading',
        subtitleEs: 'Desmonte selectivo, chapeo de maleza y nivelado de acceso',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full-acre clearing, wood grinding & house pad prep',
        subtitleEs: 'Desmonte completo de 1 acre, triturado y plataforma',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Multi-acre clearing, dirt work, ponds & hauling',
        subtitleEs: 'Desmonte amplio, terracería, estanques y acarreo',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Volume discount · Commercial, equestrian & governmental sites',
        subtitleEs: 'Descuento por volumen · Sitios comerciales, ecuestres y públicos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Brush Mowing, Yard Waste & Cleanup',
        labelEs: 'Chapeo de Maleza, Restos Vegetales y Limpieza',
        descriptionEn: 'Fuel reduction mowing, canal bank trimming & right-of-way clearing',
        descriptionEs: 'Corte de maleza, mantenimiento de canales y derecho de vía',
        fixedRates: {
          '0.25': [850, 1300],
          '0.50': [1300, 1950],
          '1.00': [1950, 2950],
          '2.00': [3600, 5200],
        },
        perAcreRange: [1500, 2250],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Lot Clearing, Stump Removal & Grading',
        labelEs: 'Desmonte de Lote, Tocones y Nivelación',
        descriptionEn: 'Full lot prep, tree & stump removal, grading & debris hauling',
        descriptionEs: 'Preparación de terreno, tala, destoconado, nivelado y retiro',
        fixedRates: {
          '0.25': [1250, 1900],
          '0.50': [1950, 2950],
          '1.00': [3100, 4600],
          '2.00': [5700, 8200],
        },
        perAcreRange: [2350, 3450],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Clearing, Wood Grinding & Dirt Work',
        labelEs: 'Desmonte Pesado, Triturado y Movimiento de Tierra',
        descriptionEn: 'Horizontal/tub grinding, excavation, house pads, ponds & arenas',
        descriptionEs: 'Triturado industrial, excavación, plataformas, estanques y pistas',
        fixedRates: {
          '0.25': [1850, 2850],
          '0.50': [2950, 4450],
          '1.00': [4600, 6900],
          '2.00': [8200, 12400],
        },
        perAcreRange: [3500, 5250],
      },
    ],
    addons: [
      {
        id: 'wood-grinding',
        icon: 'disc',
        price: 950,
        labelEn: 'Horizontal & Tub Wood Grinding',
        labelEs: 'Triturado Horizontal y de Tambor',
        descriptionEn: 'On-site processing of yard waste, logs, pallets & vegetative debris',
        descriptionEs: 'Procesamiento en sitio de restos vegetales, troncos y madera',
      },
      {
        id: 'dirt-work-pad',
        icon: 'shovel',
        price: 1400,
        labelEn: 'Dirt Work, House Pad & Re-Sloping',
        labelEs: 'Terracería, Plataforma y Re-Nivelación',
        descriptionEn: 'Excavation, driveways, ditches, embankments & horse arena grading',
        descriptionEs: 'Excavación, accesos, zanjas, taludes y pistas ecuestres',
      },
      {
        id: 'brush-mowing',
        icon: 'truck',
        price: 750,
        labelEn: 'Brush / Fuel Reduction & Canal Cleanup',
        labelEs: 'Chapeo de Combustible y Limpieza de Canales',
        descriptionEn: 'Heavy brush mowing, right-of-way maintenance & habitat restoration',
        descriptionEs: 'Mantenimiento de derechos de vía, canales y restauración',
      },
      {
        id: 'lowboy-hauling',
        icon: 'wrench',
        price: 850,
        labelEn: 'Storm Cleanup, Hauling & Lowboy Service',
        labelEs: 'Limpieza por Tormenta, Acarreo y Lowboy',
        descriptionEn: 'Emergency disaster relief, haul trucks, backend dumps & lowboy transport',
        descriptionEs: 'Atención de tormentas, volteos pesados y transporte lowboy',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Est. 2000 · SBE Certified · Loxahatchee & Statewide FL',
        es: 'Desde el 2000 · Certificado SBE · Loxahatchee y toda Florida',
      },
      licensedLabel: {
        en: 'Est. 2000 · SBE Certified',
        es: 'Desde el 2000 · Certificado SBE',
      },
      spanishBadge: {
        en: 'Licensed & Insured · Family Owned',
        es: 'Licencia y Seguro · Empresa Familiar',
      },
      subheadline: {
        en: 'Family-owned and operated since 2000, led by Eric & Amanda Goss out of Loxahatchee, FL. We serve residential, commercial, and governmental clients statewide with land clearing, horizontal & tub wood grinding, full-service dirt work, excavation, demolition, brush mowing, canal cleanup, storm relief, and lowboy hauling.',
        es: 'Empresa familiar operando desde el 2000, dirigida por Eric y Amanda Goss en Loxahatchee, FL. Atendemos clientes residenciales, comerciales y gubernamentales en toda Florida con desmonte, triturado de madera, movimiento de tierra, excavación, demolición, chapeo, limpieza de canales, atención a tormentas y transporte lowboy.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (561) 784-8525',
        es: 'Llamar al (561) 784-8525',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Mon – Fri · 9:00 AM – 5:00 PM · Call (561) 784-8525 for a site walkthrough.',
        es: 'Lun – Vie · 9:00 AM – 5:00 PM · Llama al (561) 784-8525 para agendar visita.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Budget Planning · Palm Beach County & Statewide FL',
        es: 'Estimado Instantáneo · Condado de Palm Beach y toda Florida',
      },
      title: {
        en: 'Land Clearing, Grinding & Dirt Work Estimator',
        es: 'Calculadora de Desmonte, Triturado y Terracería',
      },
      subtitle: {
        en: 'Get an immediate ballpark range for lot clearing, tree & stump removal, horizontal/tub wood grinding, dirt work, excavation, brush mowing, canal maintenance, and hauling.',
        es: 'Obtén un rango preliminar para desmonte, retiro de árboles y tocones, triturado de madera, movimiento de tierra, excavación, chapeo, limpieza de canales y acarreo.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed after a free on-site walkthrough inspecting vegetation density, access, excavation/fill requirements, grinding volume, and haul distance.',
        es: 'Cifras preliminares de referencia. El precio exacto se confirma tras una visita gratuita para evaluar densidad vegetal, acceso, volumen de excavación o relleno, triturado y distancia de acarreo.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Walkthrough',
        es: 'Agenda Tu Visita Gratis al Terreno',
      },
      lockFormSubtitle: {
        en: 'Send this estimate directly to A&E Land Clearing, Inc. to schedule your on-site quote.',
        es: 'Envía este estimado directo a A&E Land Clearing, Inc. para coordinar tu visita en sitio.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Fri · 9:00 AM – 5:00 PM · Loxahatchee & Florida',
        es: 'Lun – Vie · 9:00 AM – 5:00 PM · Loxahatchee y Florida',
      },
      title: {
        en: 'Schedule a Free Property Walkthrough',
        es: 'Agenda Tu Visita Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a Monday–Friday arrival window so Eric & Amanda Goss can walk your site, assess clearing or dirt work needs, and prepare a clear written estimate.',
        es: 'Elige una ventana de lunes a viernes para que el equipo de Eric y Amanda Goss evalúe tu terreno y te entregue una cotización escrita clara.',
      },
    },
    services: {
      kicker: {
        en: 'SBE Certified · Residential, Commercial & Governmental Fleet',
        es: 'Certificado SBE · Flota Residencial, Comercial y Gubernamental',
      },
      title: {
        en: 'Full-Service Clearing, Grinding & Dirt Work',
        es: 'Desmonte, Triturado de Madera y Movimiento de Tierra',
      },
      subtitle: {
        en: '25+ years serving Florida — backed by horizontal & tub grinders, excavators, dozers, loaders, skid steers, brush mowers, lowboy trailers, haul trucks, and backend dumps.',
        es: 'Más de 25 años sirviendo en Florida — respaldados por trituradoras horizontales y de tambor, excavadoras, bulldozers, cargadores, minicargadores, desbrozadoras, lowboys y camiones de volteo.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Equipment & Field Operations · South Florida',
        es: 'Equipo y Operaciones en Campo · Sur de Florida',
      },
      title: {
        en: 'Land Clearing, Grinding & Dirt Work Gallery',
        es: 'Galería de Desmonte, Triturado y Terracería',
      },
      subtitle: {
        en: 'Preview our six core land clearing, horizontal wood grinding, house pad grading, brush mowing, canal maintenance, and lowboy hauling capabilities across Palm Beach County & Statewide Florida.',
        es: 'Explora nuestras seis operaciones clave: desmonte, triturado horizontal de madera, nivelación de plataformas, chapeo de maleza, limpieza de canales y transporte lowboy en Florida.',
      },
    },
    reviews: {
      kicker: {
        en: 'Google Reviews · Serving Florida Since 2000',
        es: 'Reseñas de Google · Sirviendo a Florida Desde el 2000',
      },
      title: {
        en: 'What Our Florida Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes en Florida',
      },
      subtitle: {
        en: 'Real feedback from property owners across Florida who trusted A&E Land Clearing, Inc. for lot clearing, stump grinding, wood grinding, and site preparation.',
        es: 'Opiniones reales de propietarios que confiaron en A&E Land Clearing, Inc. para desmonte, retiro de tocones, triturado de madera y preparación de terrenos.',
      },
      leaveReviewNote: {
        en: 'Additional residential, commercial & governmental references available upon request — call (561) 784-8525.',
        es: 'Referencias residenciales, comerciales y gubernamentales adicionales disponibles a solicitud — llama al (561) 784-8525.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Grinding & Dirt Work FAQ',
        es: 'Preguntas Sobre Desmonte, Triturado y Terracería',
      },
      subtitle: {
        en: 'Quick answers about our Loxahatchee headquarters, statewide Florida coverage, SBE certification, heavy grinding & dirt work fleet, and free walkthrough estimates.',
        es: 'Respuestas rápidas sobre nuestra sede en Loxahatchee, cobertura en toda Florida, certificación SBE, flota pesada de triturado y movimiento de tierra, y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'A&E Land Clearing, Inc. — Family-owned & SBE Certified since 2000. Land clearing, wood grinding, dirt work, excavation, demolition, brush mowing, canal cleanup, storm relief & lowboy hauling.',
        es: 'A&E Land Clearing, Inc. — Empresa familiar certificada SBE desde el 2000. Desmonte, triturado de madera, movimiento de tierra, excavación, demolición, chapeo, limpieza de canales y acarreo lowboy.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Alison with A&E Land Clearing, Inc. in Loxahatchee, FL. Ask me about land clearing, wood grinding, dirt work, excavation, brush mowing, storm cleanup, ballpark pricing, or book a free walkthrough!",
      welcomeEs:
        '¡Hola! Soy Alison de A&E Land Clearing, Inc. en Loxahatchee, FL. Pregúntame sobre desmonte, triturado de madera, movimiento de tierra, excavación, chapeo, limpieza de tormentas, precios estimados o agenda una visita gratis.',
      extraInstructions:
        'You are Alison, the friendly bilingual virtual assistant for A&E Land Clearing, Inc., a family-owned & operated company established in 2000 and led by Eric Goss (Owner/President) and Amanda Goss (Vice President). SBE Certified, Licensed & Insured. Address: 7040 Seminole Pratt Whitney Rd, Suite 25-157, Loxahatchee, FL 33470. Phone: (561) 784-8525. Fax: (561) 784-1617. Email: aelanclearing@aol.com. Hours: Monday – Friday, 9:00 AM – 5:00 PM (Sat–Sun Closed). Google Maps: https://www.google.com/maps/search/?api=1&query=7040+Seminole+Pratt+Whitney+Rd+Suite+25-157+Loxahatchee+FL+33470. IMPORTANT: Never link to any external legacy website URL; keep visitors on this site. Service Area: Loxahatchee, West Palm Beach, Wellington, Royal Palm Beach, Jupiter, Palm Beach Gardens & Statewide Florida (Residential, Commercial & Governmental). Core Services: Land Clearing & Lot Prep (tree & stump removal), Yard Waste & Wood Grinding (horizontal & tub grinders), Full-Service Dirt Work (house pads, ponds, driveways, horse arenas, lakes, ditches, embankments), Excavation/Grading/Demolition & Re-sloping, Brush & Fuel Reduction Mowing / Right-of-Way Maintenance / Habitat Restoration, Canal Clean-up & Maintenance, Emergency Storm Clean-up & Disaster Relief, Hauling/Transportation & Lowboy Services, and Fencing. Equipment Fleet: Horizontal grinders, tub grinders, brush mowers, loaders, excavators, dozers, skid steers (Bobcats) with attachments, lowboy trailers, haul trucks, and backend dumps. Verified client reviews are featured on this page and additional references are available upon request. Pricing ballpark: Min mobilization $850; 1/4 acre ~$850–$2,850, 1/2 acre ~$1,300–$4,450, 1 acre ~$1,950–$6,900, 2 acres ~$3,600–$12,400, 5+ acres get 12% bulk discount. IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'land-clearing-lot-prep',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Lot Prep',
      titleEs: 'Desmonte y Preparación de Lotes',
      summaryEn:
        'Complete residential, commercial, and governmental clearing — selective or total lot prep, tree and stump removal, debris stacking, and site readiness for construction or fencing.',
      summaryEs:
        'Desmonte completo residencial, comercial y gubernamental — limpieza selectiva o total, retiro de árboles y tocones, apilado de material y preparación para construcción o cercado.',
      highlightsEn: [
        'Tree & stump removal with heavy loaders & dozers',
        'Residential, commercial & governmental parcels',
        'Selective preservation & perimeter fencing prep',
      ],
      highlightsEs: [
        'Retiro de árboles y tocones con maquinaria pesada',
        'Proyectos residenciales, comerciales y públicos',
        'Limpieza selectiva y despeje para cercas',
      ],
    },
    {
      id: 'wood-grinding',
      number: '02',
      icon: 'disc',
      titleEn: 'Yard Waste & Wood Grinding',
      titleEs: 'Triturado de Madera y Restos Vegetales',
      summaryEn:
        'High-capacity horizontal and tub grinding services converting land-clearing debris, logs, brush, and storm yard waste into manageable mulch or haul-ready material on site.',
      summaryEs:
        'Triturado de alta capacidad con molinos horizontales y de tambor para transformar restos de desmonte, troncos, maleza y desechos vegetales en material procesado en sitio.',
      highlightsEn: [
        'Industrial horizontal & tub grinder fleet',
        'Large-volume debris reduction & recycling',
        'On-site processing for developers & municipalities',
      ],
      highlightsEs: [
        'Flota de trituradoras horizontales y de tambor',
        'Reducción y reciclaje de grandes volúmenes',
        'Servicio en sitio para desarrollos y municipios',
      ],
    },
    {
      id: 'full-service-dirt-work',
      number: '03',
      icon: 'shovel',
      titleEn: 'Full-Service Dirt Work',
      titleEs: 'Movimiento de Tierra Completo',
      summaryEn:
        'Engineered earthwork tailored to Florida properties — house pads, equestrian horse arenas, driveways, retention ponds, lakes, ditches, and stabilized embankments.',
      summaryEs:
        'Terracería y movimiento de tierra para propiedades en Florida — plataformas para casa, pistas ecuestres, accesos, estanques, lagos, zanjas y taludes estabilizados.',
      highlightsEn: [
        'House pads, driveways & horse arenas',
        'Ponds, lakes, ditches & embankments',
        'Fill placement, compaction & finish shaping',
      ],
      highlightsEs: [
        'Plataformas de casa, caminos y pistas ecuestres',
        'Estanques, lagos, zanjas y bordos',
        'Relleno, compactación y perfilado final',
      ],
    },
    {
      id: 'excavation-grading-demo',
      number: '04',
      icon: 'layers',
      titleEn: 'Excavation, Grading & Demolition',
      titleEs: 'Excavación, Nivelación y Demolición',
      summaryEn:
        'Precision excavation, lot re-sloping for proper drainage, rough and finish grading, and structural demolition executed with excavators, dozers, and skid steers.',
      summaryEs:
        'Excavación precisa, re-nivelación de pendientes para drenaje, nivelado fino y demolición estructural con excavadoras, bulldozers y minicargadores.',
      highlightsEn: [
        'Site re-sloping & drainage grading',
        'Excavators, dozers & Bobcat attachments',
        'Safe structure demolition & debris removal',
      ],
      highlightsEs: [
        'Corrección de pendientes y drenaje',
        'Excavadoras, bulldozers y minicargadores',
        'Demolición controlada y retiro de escombros',
      ],
    },
    {
      id: 'brush-mowing-canals',
      number: '05',
      icon: 'wheat',
      titleEn: 'Brush Mowing, ROW & Canal Maintenance',
      titleEs: 'Chapeo de Maleza, Derecho de Vía y Canales',
      summaryEn:
        'Heavy brush and fuel-reduction mowing, right-of-way maintenance, habitat restoration, and canal clean-up protecting drainage flow and reducing wildfire fuel loads.',
      summaryEs:
        'Chapeo pesado para reducción de combustible vegetal, mantenimiento de derechos de vía, restauración de hábitat y limpieza de canales para asegurar el flujo hidráulico.',
      highlightsEn: [
        'Fuel reduction mowing & habitat restoration',
        'Utility & roadway right-of-way clearing',
        'Canal bank clean-up & ongoing maintenance',
      ],
      highlightsEs: [
        'Reducción de maleza y restauración ambiental',
        'Despeje de derechos de vía y caminos',
        'Limpieza y mantenimiento de canales',
      ],
    },
    {
      id: 'storm-cleanup-hauling',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Cleanup, Hauling & Lowboy',
      titleEs: 'Atención a Tormentas, Acarreo y Lowboy',
      summaryEn:
        'Rapid emergency storm clean-up and disaster relief paired with heavy hauling, backend dump service, and lowboy equipment transportation statewide across Florida.',
      summaryEs:
        'Respuesta rápida de limpieza por tormentas y recuperación ante desastres junto con acarreo pesado, camiones de volteo y transporte lowboy de maquinaria en toda Florida.',
      highlightsEn: [
        'Emergency storm clean-up & disaster relief',
        'Haul trucks & backend dump transport',
        'Lowboy trailer heavy equipment mobilization',
      ],
      highlightsEs: [
        'Limpieza de emergencia por huracanes y tormentas',
        'Camiones de acarreo y volteo pesado',
        'Transporte lowboy para maquinaria pesada',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'ae-photo-01',
      url: '/assets/ae/land-clearing.jpg',
      titleEn: 'Land Clearing & Lot Prep',
      titleEs: 'Desmonte y Preparación de Lotes',
      locationEn: 'Loxahatchee, FL · Clearing',
      locationEs: 'Loxahatchee, FL · Desmonte',
      captionEn:
        'Heavy excavator clearing slash pines, palmettos, and brush for residential acreage and commercial parcels.',
      captionEs:
        'Excavadora pesada despejando pinos, palmeto y maleza densa en lotes residenciales y comerciales.',
    },
    {
      id: 'ae-photo-02',
      url: '/assets/ae/wood-grinding.jpg',
      titleEn: 'Horizontal Wood & Yard Waste Grinding',
      titleEs: 'Triturado Horizontal de Madera y Vegetación',
      locationEn: 'Palm Beach County, FL · Grinding',
      locationEs: 'Condado de Palm Beach, FL · Triturado',
      captionEn:
        'High-capacity horizontal grinder and wheel loader processing cleared timber, logs, and brush into mulch on site.',
      captionEs:
        'Trituradora horizontal de alta capacidad y cargador frontal procesando troncos, ramas y desechos vegetales en sitio.',
    },
    {
      id: 'ae-photo-03',
      url: '/assets/ae/dirt-work.jpg',
      titleEn: 'House Pads, Grading & Driveways',
      titleEs: 'Plataformas, Nivelación y Accesos',
      locationEn: 'Wellington & Loxahatchee, FL · Dirt Work',
      locationEs: 'Wellington y Loxahatchee, FL · Terracería',
      captionEn:
        'Dozer and motor grader shaping and compacting elevated house pads, equestrian arenas, and limerock driveways.',
      captionEs:
        'Bulldozer y motoniveladora conformando plataformas elevadas, pistas ecuestres y caminos de acceso compactados.',
    },
    {
      id: 'ae-photo-04',
      url: '/assets/ae/brush-mowing.jpg',
      titleEn: 'Brush & Fuel Reduction Mowing',
      titleEs: 'Chapeo y Reducción de Combustible Vegetal',
      locationEn: 'Jupiter & Statewide FL · ROW',
      locationEs: 'Jupiter y toda Florida · Derecho de Vía',
      captionEn:
        'Tracked forestry mulcher clearing overgrown utility right-of-ways, fence lines, and heavy Brazilian pepper brush.',
      captionEs:
        'Desbrozadora forestal sobre orugas abriendo derechos de vía, líneas de cerca y maleza densa.',
    },
    {
      id: 'ae-photo-05',
      url: '/assets/ae/canal-cleanup.jpg',
      titleEn: 'Canal Clean-Up & Bank Maintenance',
      titleEs: 'Limpieza de Canales y Mantenimiento de Taludes',
      locationEn: 'West Palm Beach, FL · Excavation',
      locationEs: 'West Palm Beach, FL · Excavación',
      captionEn:
        'Long-reach excavator clearing aquatic brush and maintaining sloped canal embankments for stormwater flow.',
      captionEs:
        'Excavadora de largo alcance retirando vegetación acuática y manteniendo taludes de canales de drenaje.',
    },
    {
      id: 'ae-photo-06',
      url: '/assets/ae/lowboy-hauling.jpg',
      titleEn: 'Heavy Hauling & Lowboy Mobilization',
      titleEs: 'Transporte Pesado y Servicio Lowboy',
      locationEn: 'Statewide Florida · Logistics',
      locationEs: 'Toda Florida · Logística',
      captionEn:
        'Dedicated semi-truck and lowboy trailer mobilizing heavy equipment cleanly to jobsites across Florida.',
      captionEs:
        'Tractocamión y plataforma baja lowboy trasladando maquinaria pesada a proyectos en toda Florida.',
    },
  ],
  reviews: [
    {
      id: 'ae-review-01',
      author: 'JJ',
      location: 'Local Guide · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Just got my lot cleared and very happy! I would highly recommend this company! Thank you, Eric & Amanda!!',
      textEs:
        '¡Acabo de limpiar mi lote y estoy muy feliz! ¡Recomiendo muchísimo a esta empresa! ¡Gracias, Eric y Amanda!',
    },
    {
      id: 'ae-review-02',
      author: 'Lisa Goss',
      location: 'Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'I highly recommend this company. They are very professional, meticulous, conscientious, honest, and dependable. Thank you for your diligent, exceptional service!!!!',
      textEs:
        'Recomiendo ampliamente a esta empresa. Son muy profesionales, meticulosos, conscientes, honestos y confiables. ¡Gracias por su servicio diligente y excepcional!',
    },
    {
      id: 'ae-review-03',
      author: 'Pat Rogers',
      location: 'Local Guide · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Highly recommend this awesome company! Cannot say enough great things about them. The crew was absolutely the best and very knowledgeable. They came in, did a professional job from taking trees out to stump grinding, cleaned up, hauled away and were out of here in no time. Thank you Eric, Amanda and crew for a job well done!',
      textEs:
        '¡Recomiendo muchísimo a esta excelente empresa! No tengo suficientes cosas buenas que decir de ellos. El equipo fue el mejor y muy conocedor. Hicieron un trabajo profesional desde retirar árboles hasta triturar tocones, limpiaron, acarrearon todo y terminaron muy rápido. ¡Gracias Eric, Amanda y equipo por un gran trabajo!',
    },
    {
      id: 'ae-review-04',
      author: 'Ken Groves',
      location: 'Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'They cleared an acre plus lot for me with heavy vegetation. They did an excellent job and were wonderful to work with and I highly recommend them.',
      textEs:
        'Me limpiaron un lote de más de un acre con vegetación densa. Hicieron un trabajo excelente, fue maravilloso trabajar con ellos y los recomiendo totalmente.',
    },
    {
      id: 'ae-review-05',
      author: 'Marguerite Obryon',
      location: 'Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'A&E Land clearing cleaned my 5 acres and left all the trees as requested and grind it all the brush to mulch and they left the property clean and leveled ready for building condition. They were very professional and very prompt and quality…',
      textEs:
        'A&E Land Clearing limpió mis 5 acres, dejó todos los árboles tal como lo pedí, trituró toda la maleza en mantillo y dejó la propiedad limpia y nivelada lista para construir. Fueron muy profesionales, muy puntuales y de excelente calidad…',
    },
    {
      id: 'ae-review-06',
      author: 'Steve',
      location: 'Local Guide · Google Review',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Absolutely recommend this company. Previously hired a company that just cut the trees and left all the stumps and roots. I then hired A&E and they not only got the job done right but also fixed the last guys mess.',
      textEs:
        'Recomiendo absolutamente a esta empresa. Antes contraté otra compañía que solo cortó los árboles y dejó todos los tocones y raíces. Luego contraté a A&E y no solo hicieron el trabajo correctamente, sino que también arreglaron el desorden del equipo anterior.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does A&E Land Clearing, Inc. serve?',
      questionEs: '¿Qué zonas atiende A&E Land Clearing, Inc.?',
      answerEn:
        'Headquartered at 7040 Seminole Pratt Whitney Rd, Suite 25-157 in Loxahatchee, FL 33470, we serve West Palm Beach, Wellington, Royal Palm Beach, Jupiter, Palm Beach Gardens, and commercial or governmental jobsites statewide across Florida.',
      answerEs:
        'Con sede en 7040 Seminole Pratt Whitney Rd, Suite 25-157, Loxahatchee, FL 33470, atendemos West Palm Beach, Wellington, Royal Palm Beach, Jupiter, Palm Beach Gardens y proyectos en toda Florida.',
    },
    {
      id: 'faq-hours',
      questionEn: 'What are your office hours and phone number?',
      questionEs: '¿Cuál es su horario de oficina y teléfono?',
      answerEn:
        'Our office hours are Monday through Friday, 9:00 AM to 5:00 PM (closed Saturday and Sunday). Call (561) 784-8525, fax (561) 784-1617, or email aelanclearing@aol.com anytime.',
      answerEs:
        'Nuestro horario de oficina es de lunes a viernes de 9:00 AM a 5:00 PM (sábados y domingos cerrado). Llama al (561) 784-8525, fax (561) 784-1617 o escribe a aelanclearing@aol.com.',
    },
    {
      id: 'faq-certified',
      questionEn: 'Are you licensed, insured, and SBE Certified?',
      questionEs: '¿Cuentan con licencia, seguro y certificación SBE?',
      answerEn:
        'Yes! Family-owned and operated since 2000 by Eric & Amanda Goss, A&E Land Clearing, Inc. is SBE Certified, licensed, and insured for residential, commercial, and governmental contracts.',
      answerEs:
        '¡Sí! Empresa familiar operando desde el 2000 por Eric y Amanda Goss, A&E Land Clearing, Inc. está certificada SBE y cuenta con licencia y seguro para contratos residenciales, comerciales y gubernamentales.',
    },
    {
      id: 'faq-grinding',
      questionEn: 'Do you handle horizontal & tub wood grinding on site?',
      questionEs: '¿Realizan triturado de madera con equipo horizontal y de tambor?',
      answerEn:
        'Yes — our fleet includes industrial horizontal grinders and tub grinders to process cleared trees, stumps, yard waste, and storm debris directly on your property or staging site.',
      answerEs:
        'Sí — contamos con trituradoras horizontales y de tambor industriales para procesar árboles, tocones, restos vegetales y escombros de tormenta directamente en sitio.',
    },
    {
      id: 'faq-dirt-work',
      questionEn: 'What kinds of dirt work, excavation, and mowing do you offer?',
      questionEs: '¿Qué trabajos de movimiento de tierra, excavación y chapeo realizan?',
      answerEn:
        'We build house pads, horse arenas, driveways, ponds, lakes, ditches, and embankments, plus offer grading, re-sloping, demolition, brush/fuel reduction mowing, right-of-way maintenance, habitat restoration, and canal cleanup.',
      answerEs:
        'Construimos plataformas para casa, pistas ecuestres, accesos, estanques, lagos, zanjas y taludes, además de nivelación, demolición, chapeo, mantenimiento de derechos de vía, restauración y limpieza de canales.',
    },
    {
      id: 'faq-quote',
      questionEn: 'How do I request a free estimate or references?',
      questionEs: '¿Cómo solicito un estimado gratis o referencias?',
      answerEn:
        'Call (561) 784-8525, submit the quote form on this page, pick a Monday–Friday walkthrough window on the calendar, or ask Alison in chat. References are gladly provided upon request.',
      answerEs:
        'Llama al (561) 784-8525, envía el formulario de cotización, agenda una visita de lunes a viernes en el calendario o habla con Alison. Con gusto enviamos referencias a solicitud.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.templateVersion = 'starter-template-v1';
  clone.updatedAt = new Date().toISOString();
  clone.business = {
    ...clone.business,
    businessName: 'A&E Land Clearing, Inc.',
    shortName: 'A&E Land Clearing',
    brandMonogram: 'AE',
    ownerName: 'Eric & Amanda Goss',
    assistantName: 'Alison',
    cityState: 'Loxahatchee, FL',
    serviceArea: 'Palm Beach County & Statewide Florida',
  };
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const minFee = pricing.minimumMobilizationFee || 850;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 850;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 0.25;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 850;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[0] * lot.acres)
      : fixed[0];
  const rawBaseMax =
    isPerAcreRate || !fixed
      ? Math.round(density.perAcreRange[1] * lot.acres)
      : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
