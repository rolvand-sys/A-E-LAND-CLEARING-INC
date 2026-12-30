export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Lot Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Capabilities',
      reviews: 'References',
      faq: 'FAQ',
      callNow: 'Call Now',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Serving Florida Since 2000 · Loxahatchee, FL',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Robert Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(561) 555-0199',
      locationLabel: 'Property Address or Area',
      locationPlaceholder: 'e.g. Loxahatchee, Wellington or West Palm Beach',
      acreageLabel: 'Lot Size / Project Scope',
      acreageOptions: [
        'Land Clearing, Lot Prep & Stump Removal',
        'Yard Waste & Wood Grinding (Horizontal / Tub)',
        'Dirt Work, House Pad, Driveway or Horse Arena',
        'Excavation, Grading, Demolition & Re-Sloping',
        'Brush Mowing, Canal Cleanup & Storm Hauling',
      ],
      submitButton: 'Get Your Free Quote',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Quote Request Received',
      successMessage:
        'Thank you! Eric & Amanda Goss (A&E Land Clearing, Inc.) will review your project and follow up promptly — or call (561) 784-8525 Mon–Fri.',
      successReset: 'Submit another project',
    },
    estimator: {
      step1Title: '1. Select Your Parcel or Lot Size',
      customAcreageLabel: 'Lot Size in Acres (decimals supported, e.g. 0.50)',
      customAcreagePlaceholder: 'e.g. 0.50',
      customAcreageHint: 'Enter any property size from 0.10 to 50 acres, or tap a quick preset below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Clearing, Grinding & Dirt Work Scope',
      step3Title: '3. Optional Grinding, Dirt Work, Mowing & Hauling',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Land Clearing / Site Work',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. A quick free on-site walkthrough is required to inspect vegetation density, access, excavation or fill specs, grinding volume, and haul distance. Book directly with Alison, our virtual assistant, or using the calendar right below.',
      estimateNoteAssistantCta: 'Book with Alison (AI Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Sarah Bennett',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(561) 555-0142',
      addressLabel: 'Property Address / Area',
      addressPlaceholder: 'Loxahatchee / Wellington / West Palm Beach, FL',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Pre-construction (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'A&E Land Clearing, Inc. will review your property details and follow up to coordinate your free on-site walkthrough.',
      summaryAcreage: 'Property Size',
      summaryDensity: 'Scope',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge capability diagram',
      fallbackLabel: 'A&E Land Clearing, Inc.',
      closeLightbox: 'Close viewer',
      prevPhoto: 'Previous item',
      nextPhoto: 'Next item',
    },
    reviews: {
      googleBadge: 'Verified Reference',
    },
    footer: {
      contactTitle: 'Contact & Office',
      hoursTitle: 'Office Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Property Owner / GC',
      clientNameFallback: 'Property Owner / Builder',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(561) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / Parcel ID',
      propertyAddressPlaceholder: 'Loxahatchee / Wellington / West Palm Beach, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Lot / Scope Size',
      acreagePlaceholder: 'e.g. 2.5 Acres / Lot Clearing & Pad Prep',
      estimatedAreaPrefix: 'Project Scope',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Land Clearing',
          line: '• Complete land clearing, tree & stump removal, and debris staging per site plan.',
        },
        {
          label: 'Wood Grinding',
          line: '• On-site horizontal/tub wood grinding of yard waste, logs, and vegetative debris.',
        },
        {
          label: 'Dirt Work & Pad',
          line: '• Full-service dirt work including house pad, driveway, pond, or horse arena grading.',
        },
        {
          label: 'Brush / Canal Mowing',
          line: '• Heavy brush & fuel reduction mowing, right-of-way maintenance, and canal clean-up.',
        },
        {
          label: 'Storm Haul & Lowboy',
          line: '• Debris hauling via dump trucks, emergency storm clean-up, and lowboy mobilization.',
        },
      ],
      scopePlaceholder:
        'Describe land clearing, wood grinding, dirt work, excavation, demolition, brush mowing, canal maintenance, or hauling...',
      scopeFallback:
        'Land clearing, wood grinding, dirt work, excavation, and site cleanup per on-site evaluation.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote:
        'Standard A&E Land Clearing, Inc. SBE-certified, licensed & insured Florida terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Clearing & Dirt Work Terms',
      standardTerms: [
        {
          title: 'Private Utilities & Survey Markers:',
          body: 'Property owner or builder will flag lot corners, sprinkler heads, septic tanks/drainfields, and private underground lines prior to mobilization. Public 811 locate requested prior to excavation or stump removal.',
        },
        {
          title: 'Scope Boundaries & Debris Processing:',
          body: 'Work includes land clearing, wood grinding, dirt work, excavation, demolition, mowing, or hauling strictly as itemized above.',
        },
        {
          title: 'Insurance, Permits & Equipment Access:',
          body: 'A&E Land Clearing, Inc. is licensed, insured, and SBE Certified. Client confirms property authorization, applicable permits, and clear access for heavy loaders, grinders, excavators, and lowboy trailers.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Severe weather or ground saturation adjusts scheduling as needed for safety and finish quality. Balance is due promptly upon walkthrough and completion of work.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote:
        'A&E Land Clearing, Inc. · 7040 Seminole Pratt Whitney Rd, Suite 25-157, Loxahatchee, FL 33470 · (561) 784-8525',
      authorizedContractorLabel: 'Authorized Representative',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Capacidades',
      reviews: 'Referencias',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Sirviendo a Florida Desde el 2000 · Loxahatchee, FL',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Roberto Morales',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(561) 555-0199',
      locationLabel: 'Dirección o Zona del Terreno',
      locationPlaceholder: 'Ej. Loxahatchee, Wellington o West Palm Beach',
      acreageLabel: 'Tamaño del Lote / Alcance',
      acreageOptions: [
        'Desmonte, Limpieza de Lote y Retiro de Tocones',
        'Triturado de Madera y Restos Vegetales',
        'Movimiento de Tierra, Plataforma, Acceso o Pista',
        'Excavación, Nivelación, Demolición y Pendientes',
        'Chapeo, Limpieza de Canales y Acarreo por Tormenta',
      ],
      submitButton: 'Solicitar Cotización Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación del terreno.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! Eric y Amanda Goss (A&E Land Clearing, Inc.) revisarán tu proyecto y te responderán pronto — o llama al (561) 784-8525 de lunes a viernes.',
      successReset: 'Enviar otro proyecto',
    },
    estimator: {
      step1Title: '1. Selecciona el Tamaño de Tu Terreno',
      customAcreageLabel: 'Superficie en acres (admite decimales, ej. 0.50)',
      customAcreagePlaceholder: 'Ej. 0.50',
      customAcreageHint: 'Escribe cualquier medida desde 0.10 hasta 50 acres, o toca un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Alcance de Desmonte, Triturado y Terracería',
      step3Title: '3. Triturado, Terracería, Chapeo y Acarreo Opcional',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Desmonte / Trabajo de Sitio',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una visita gratuita en sitio para revisar densidad vegetal, acceso, especificaciones de relleno o excavación, volumen de triturado y distancia de acarreo. Agenda con Alison, nuestra asistente virtual, o en el calendario de abajo.',
      estimateNoteAssistantCta: 'Reservar con Alison (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Sofía Herrera',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(561) 555-0142',
      addressLabel: 'Dirección o Zona',
      addressPlaceholder: 'Loxahatchee / Wellington / West Palm Beach, FL',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Pre-obra (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección del terreno.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'A&E Land Clearing, Inc. revisará los datos de tu propiedad y te contactará para coordinar la visita gratuita en sitio.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Alcance',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar diagrama de capacidad',
      fallbackLabel: 'A&E Land Clearing, Inc.',
      closeLightbox: 'Cerrar visor',
      prevPhoto: 'Elemento anterior',
      nextPhoto: 'Elemento siguiente',
    },
    reviews: {
      googleBadge: 'Referencia Verificada',
    },
    footer: {
      contactTitle: 'Contacto y Oficina',
      hoursTitle: 'Horario de Oficina',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Cotización en Campo',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Propietario / Constructora',
      clientNameFallback: 'Propietario / Constructora',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(561) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Lote o Parcela',
      propertyAddressPlaceholder: 'Loxahatchee / Wellington / West Palm Beach, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Superficie / Alcance',
      acreagePlaceholder: 'Ej. 2.5 Acres / Desmonte y Plataforma',
      estimatedAreaPrefix: 'Alcance del Proyecto',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Desmonte',
          line: '• Desmonte completo de terreno, retiro de árboles y tocones, y acopio según plano.',
        },
        {
          label: 'Triturado de Madera',
          line: '• Triturado horizontal/de tambor en sitio de restos vegetales, troncos y madera.',
        },
        {
          label: 'Terracería y Plataforma',
          line: '• Movimiento de tierra para plataforma de casa, camino, estanque o pista ecuestre.',
        },
        {
          label: 'Chapeo y Canales',
          line: '• Chapeo de maleza/combustible, mantenimiento de derecho de vía y limpieza de canales.',
        },
        {
          label: 'Tormentas y Lowboy',
          line: '• Acarreo con volteo, limpieza de emergencia por tormenta y transporte lowboy.',
        },
      ],
      scopePlaceholder:
        'Describe desmonte, triturado de madera, movimiento de tierra, excavación, demolición, chapeo, limpieza de canales o acarreo...',
      scopeFallback:
        'Desmonte, triturado de madera, movimiento de tierra, excavación y limpieza según evaluación en sitio.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote:
        'Incluye términos estándar de A&E Land Clearing, Inc. certificado SBE, con licencia y seguro en Florida.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Servicios Privados y Linderos:',
          body: 'El propietario o constructor señalará mojones de lindero, aspersores, fosas sépticas y tuberías privadas antes de iniciar. Se solicita marcación 811 antes de excavar o retirar tocones.',
        },
        {
          title: 'Alcance y Procesamiento de Material:',
          body: 'El trabajo cubre desmonte, triturado de madera, terracería, excavación, demolición, chapeo o acarreo estrictamente según lo listado arriba.',
        },
        {
          title: 'Seguro, Permisos y Acceso:',
          body: 'A&E Land Clearing, Inc. cuenta con licencia, seguro y certificación SBE. El cliente confirma autorización de entrada, permisos aplicables y acceso libre para maquinaria pesada, trituradoras y lowboys.',
        },
        {
          title: 'Clima y Forma de Pago:',
          body: 'Ante clima severo o saturación del suelo se ajusta la fecha por seguridad y calidad. El saldo se liquida al revisar y concluir el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote:
        'A&E Land Clearing, Inc. · 7040 Seminole Pratt Whitney Rd, Suite 25-157, Loxahatchee, FL 33470 · (561) 784-8525',
      authorizedContractorLabel: 'Representante Autorizado',
    },
  },
};
