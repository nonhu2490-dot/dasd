// server/coreHandler.ts
import crypto2 from "node:crypto";
import fs3 from "node:fs";
import path3 from "node:path";

// firebase-applet-config.json
var firebase_applet_config_default = {
  projectId: "gen-lang-client-0246841778",
  appId: "1:632743494309:web:8123dc490f2fca5057c34c",
  apiKey: "AIzaSyAWkfCvmzy1ANRknzXa88T-jrxDMJgholU",
  authDomain: "gen-lang-client-0246841778.firebaseapp.com",
  firestoreDatabaseId: "ai-studio-b2baf16f-632f-4e72-8bc5-ea8507631126",
  storageBucket: "gen-lang-client-0246841778.firebasestorage.app",
  messagingSenderId: "632743494309",
  measurementId: "",
  oAuthClientId: "632743494309-km7l6ue5njggru02ippq40dgugv8d1kn.apps.googleusercontent.com",
  recaptchaSiteKey: ""
};

// src/data/defaults.ts
var DEFAULT_TENANT_ID = "imovel-ici-df";
var THEME_PRESETS = {
  "imobiliario-contemporaneo": {
    name: "Portal DF Azul (Padr\xE3o)",
    description: "Azul institucional estilo DFim\xF3veis, branco puro e destaque laranja.",
    tokens: {
      canvasBg: "#F4F6F9",
      surfaceBg: "#FFFFFF",
      inkPrimary: "#1A2B44",
      inkMuted: "#52657E",
      accentColor: "#004488",
      accentText: "#FFFFFF",
      borderColor: "#DCE3EC",
      displayFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Manrope', system-ui, sans-serif",
      borderRadius: "refined",
      cardElevation: "subtle",
      heroGradient: "linear-gradient(180deg, rgba(0, 40, 85, 0.58) 0%, rgba(0, 40, 85, 0.72) 55%, rgba(0, 32, 68, 0.86) 100%)"
    }
  },
  "moderno-profissional": {
    name: "Bras\xEDlia Alto Padr\xE3o",
    description: "Alabastro editorial, carv\xE3o arquitet\xF4nico e bronze refinado.",
    tokens: {
      canvasBg: "#F8F7F4",
      surfaceBg: "#FFFFFF",
      inkPrimary: "#14171A",
      inkMuted: "#5C636B",
      accentColor: "#8C6D46",
      accentText: "#FFFFFF",
      borderColor: "#E5E1D8",
      displayFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Manrope', system-ui, sans-serif",
      borderRadius: "refined",
      cardElevation: "subtle",
      heroGradient: "linear-gradient(180deg, rgba(16,18,22,0.34) 0%, rgba(16,18,22,0.82) 100%)"
    }
  },
  "minimalista-premium": {
    name: "Minimalista Galeria",
    description: "Branco puro, contraste absoluto e tra\xE7o geom\xE9trico.",
    tokens: {
      canvasBg: "#FFFFFF",
      surfaceBg: "#F7F8FA",
      inkPrimary: "#0D1321",
      inkMuted: "#525E75",
      accentColor: "#111827",
      accentText: "#FFFFFF",
      borderColor: "#E2E8F0",
      displayFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Manrope', system-ui, sans-serif",
      borderRadius: "sharp",
      cardElevation: "flat",
      heroGradient: "linear-gradient(180deg, rgba(13,19,33,0.38) 0%, rgba(13,19,33,0.85) 100%)"
    }
  },
  "confianca-oportunidade": {
    name: "Verde Esmeralda DF",
    description: "P\xE9rola serena com verde profundo e foco em convers\xE3o.",
    tokens: {
      canvasBg: "#F4F7F6",
      surfaceBg: "#FFFFFF",
      inkPrimary: "#10201B",
      inkMuted: "#4A5F57",
      accentColor: "#0E5A43",
      accentText: "#FFFFFF",
      borderColor: "#D6E2DD",
      displayFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Manrope', system-ui, sans-serif",
      borderRadius: "soft",
      cardElevation: "subtle",
      heroGradient: "linear-gradient(180deg, rgba(10,32,26,0.40) 0%, rgba(10,32,26,0.86) 100%)"
    }
  }
};
var OFFICIAL_LOGO_LOCAL = "/src/assets/images/logo_imovel_ici_emblem_1797785542918.jpg";
var OFFICIAL_LOGO_URL = OFFICIAL_LOGO_LOCAL;
var HERO_FALLBACK_IMAGE = "/src/assets/images/imovel_ici_hero_df_1797785542284.jpg";
var COBERTURA_NOROESTE_IMAGE = "/src/assets/images/prop_cobertura_noroeste_1797785542163.jpg";
var VENICE_PARK_IMAGE = "/src/assets/images/prop_venice_park_1797785542477.jpg";
var PORTAL_PARQUE_IMAGE = "/src/assets/images/prop_portal_parque_guara_1797785542402.jpg";
var QUATTRE_SOBRADINHO_IMAGE = "/src/assets/images/prop_quattre_sobradinho_1797785543254.jpg";
var ASSISTANT_AVATAR_IMAGE = "/src/assets/images/assistant_sofia_portrait_1795782604601.jpg";
var DEFAULT_TENANT_CONFIG = {
  tenantId: DEFAULT_TENANT_ID,
  companyName: "Im\xF3vel Ici \u2014 Im\xF3vel Aqui",
  slogan: "Seu im\xF3vel, no lugar certo!",
  creci: "Credenciada Quadraimob",
  city: "Bras\xEDlia - DF",
  regions: [
    "Noroeste",
    "Guar\xE1 II",
    "Park Sul",
    "Samambaia",
    "Sobradinho",
    "Ceil\xE2ndia",
    "Taguatinga",
    "\xC1guas Claras"
  ],
  whatsapp: "5561984481401",
  phone: "(61) 98448-1401",
  email: "",
  address: "Atendimento em todo o Distrito Federal \xB7 Bras\xEDlia - DF",
  instagramUrl: "https://www.instagram.com/imovel_ici/",
  youtubeUrl: "https://www.youtube.com/@imovel_ici?si=0WYL4kD47slpgGZQ",
  facebookUrl: "https://www.facebook.com/search/top?q=Im%C3%B3vel%20Ici",
  partnerLabel: "Credenciada Quadraimob",
  domain: "",
  heroHeadline: "Seu im\xF3vel, no lugar certo em Bras\xEDlia e no DF",
  heroSubheadline: "Vendas de im\xF3veis prontos para morar, lan\xE7amentos na planta, coberturas exclusivas e condi\xE7\xF5es facilitadas em todo o Distrito Federal \u2014 Credenciada Quadraimob.",
  aboutTitle: "Im\xF3vel Aqui (@imovel_ici) \xB7 Especialista em vendas no Distrito Federal",
  aboutText: "A Im\xF3vel Ici / Im\xF3vel Aqui atua como credenciada Quadraimob conectando compradores e investidores \xE0s melhores oportunidades do Distrito Federal.\n\nTrabalhamos com empreendimentos prontos para morar, lan\xE7amentos e pr\xE9-lan\xE7amentos nas principais regi\xF5es administrativas: Setor Noroeste, Guar\xE1 II, Park Sul, Sobradinho, Samambaia (incluindo op\xE7\xF5es Minha Casa Minha Vida em frente ao metr\xF4), Ceil\xE2ndia e Taguatinga.\n\nAtendimento \xE1gil e consultivo direto pelo WhatsApp (61) 98448-1401, Instagram @imovel_ici e YouTube oficial.",
  logoUrl: OFFICIAL_LOGO_URL,
  faviconUrl: OFFICIAL_LOGO_URL,
  themePreset: "imobiliario-contemporaneo",
  themeTokens: THEME_PRESETS["imobiliario-contemporaneo"].tokens,
  seoTitle: "Im\xF3vel Ici \u2014 Im\xF3vel Aqui | Vendas de Im\xF3veis em Bras\xEDlia e DF",
  seoDescription: "Portal imobili\xE1rio Im\xF3vel Ici (@imovel_ici), credenciada Quadraimob. Coberturas, apartamentos prontos para morar, lan\xE7amentos e MCMV em Bras\xEDlia - DF. WhatsApp: (61) 98448-1401.",
  assistantName: "Clara",
  assistantRole: "Consultora Virtual DF",
  assistantAvatarUrl: ASSISTANT_AVATAR_IMAGE,
  updatedAt: (/* @__PURE__ */ new Date()).toISOString()
};
var nowIso = (/* @__PURE__ */ new Date()).toISOString();
var DEFAULT_PROPERTIES = [
  {
    id: "prop-cobertura-duplex-noroeste-sqnw106",
    tenantId: DEFAULT_TENANT_ID,
    slug: "cobertura-duplex-sqnw-106-noroeste",
    title: "Cobertura Duplex Exclusiva \u2014 SQNW 106 Noroeste",
    subtitle: "613 m\xB2 \xB7 4 su\xEDtes \xB7 6 vagas \xB7 Vista livre para o Parque Burle Marx",
    description: "Cobertura duplex exclusiva, totalmente reformada e com arm\xE1rios planejados na SQNW 106, Bloco A, no Setor Noroeste em Bras\xEDlia.\n\nS\xE3o 613 m\xB2 de \xE1rea privativa com vista livre permanente para o Parque Burle Marx, 4 su\xEDtes amplas, living com p\xE9-direito elevado, \xE1rea gourmet panor\xE2mica e 6 vagas de garagem.\n\nCondom\xEDnio: R$ 6.440,00 \xB7 IPTU: R$ 17.934,00. Visitas mediante agendamento direto pelo WhatsApp (61) 98448-1401.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Noroeste",
    city: "Bras\xEDlia - DF",
    regionHighlight: "SQNW 106, Bloco A \xB7 Vista Parque Burle Marx",
    salePrice: 95e5,
    rentPrice: 0,
    condoFee: 6440,
    iptuFee: 17934,
    areaSqm: 613,
    bedrooms: 4,
    bathrooms: 6,
    suites: 4,
    parkingSpaces: 6,
    furnished: true,
    fullLeisure: true,
    features: [
      "Cobertura duplex exclusiva",
      "Vista livre para o Parque Burle Marx",
      "Totalmente reformada com arm\xE1rios",
      "4 su\xEDtes espa\xE7osas",
      "6 vagas de garagem",
      "Visitas agendadas: (61) 98448-1401"
    ],
    images: [COBERTURA_NOROESTE_IMAGE, HERO_FALLBACK_IMAGE],
    videoUrl: "",
    virtualTourMode: "hotspot_explorer",
    virtualTourData: {
      panoramicSceneTitle: "Living Duplo & Vista Parque Burle Marx \u2014 SQNW 106",
      panoramicHighlights: [
        "Vista livre definitiva para o Parque Burle Marx",
        "P\xE9-direito duplo com integra\xE7\xE3o \xE0 varanda panor\xE2mica",
        "Acabamento em m\xE1rmore travertino e marcenaria sob medida"
      ],
      chapters: [
        {
          id: "ch-nw1",
          title: "Living e Terra\xE7o Panor\xE2mico",
          narration: "Ambiente social amplo voltado para o nascente com vista direta para a \xE1rea verde do Parque Burle Marx.",
          cameraHint: "Travelling panor\xE2mico da sala para o terra\xE7o",
          imageIndex: 0,
          durationSec: 5
        },
        {
          id: "ch-nw2",
          title: "Setor Noroeste \u2014 Bras\xEDlia",
          narration: "Localiza\xE7\xE3o mais valorizada de Bras\xEDlia, pr\xF3ximo ao eixo monumental e ao Parque Burle Marx.",
          cameraHint: "Vista a\xE9rea da fachada e entorno verde",
          imageIndex: 1,
          durationSec: 5
        }
      ],
      hotspots: [
        {
          id: "hs-nw1",
          x: 36,
          y: 48,
          title: "Terra\xE7o Vista Parque",
          description: "Vista livre e definitiva para o Parque Burle Marx no Setor Noroeste.",
          roomLabel: "Terra\xE7o",
          imageIndex: 0
        },
        {
          id: "hs-nw2",
          x: 68,
          y: 56,
          title: "Sala em Dois Ambientes",
          description: "Reforma completa com mobili\xE1rio refinado e escada em vidro e a\xE7o.",
          roomLabel: "Living",
          imageIndex: 0
        }
      ]
    },
    featured: true,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-venice-park-205d",
    tenantId: DEFAULT_TENANT_ID,
    slug: "venice-park-apto-205d-pronto",
    title: "Venice Park \u2014 Apto 205 D \xB7 Vazado com 2 Varandas",
    subtitle: "Pronto para morar \xB7 42,05 m\xB2 \xB7 Vista lazer \xB7 De R$ 671.220 por R$ 591.000",
    description: "Excelente oportunidade pronta para morar no condom\xEDnio clube Venice Park!\n\nUnidade 205 D com 42,05 m\xB2, planta vazada, 2 varandas, vista privilegiada para o lazer e 1 vaga de garagem.\n\nCondi\xE7\xE3o especial publicada:\n\u2022 VTB: R$ 671.220,00 \u2192 Valor promocional: R$ 591.000,00\n\u2022 Sinal: R$ 72.000 (ato) + R$ 72.000 (30 dias)\n\u2022 72x mensais de R$ 4.800,00\n\u2022 12x semestrais de R$ 8.540,00\n(Parcelas com corre\xE7\xE3o IGPM + 1% a.m.)",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "\xC1guas Claras",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Condom\xEDnio Venice Park \xB7 Pronto para morar",
    salePrice: 591e3,
    rentPrice: 0,
    condoFee: 520,
    iptuFee: 140,
    areaSqm: 42.05,
    bedrooms: 1,
    bathrooms: 1,
    suites: 1,
    parkingSpaces: 1,
    furnished: false,
    fullLeisure: true,
    features: [
      "Pronto para morar",
      "Apartamento vazado",
      "2 varandas com vista lazer",
      "Plano em 72x mensais + semestrais",
      "Complexo com piscina resort",
      "Credenciada Quadraimob"
    ],
    images: [VENICE_PARK_IMAGE, PORTAL_PARQUE_IMAGE],
    videoUrl: "",
    virtualTourMode: "guided_story",
    featured: true,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-demartini-noroeste-609",
    tenantId: DEFAULT_TENANT_ID,
    slug: "demartini-noroeste-apto-609",
    title: "Demartini Noroeste \u2014 Apto 609 com 2 Vagas Soltas",
    subtitle: "Oportunidade exclusiva \xB7 80,84 m\xB2 total (77 m\xB2 privativos) \xB7 Plano de 72 meses sem burocracia",
    description: "Oportunidade exclusiva no Demartini Noroeste!\n\nApto 609 com 77 m\xB2 privativos (80,84 m\xB2 de \xE1rea total), 2 vagas de garagem soltas e dep\xF3sito privativo na garagem.\n\nValor total: R$ 1.535.018,00 (condi\xE7\xE3o especial com desconto para ~R$ 1.458.000).\nOp\xE7\xE3o de financiamento direto em 72 meses sem burocracia:\n\u2022 Sinal 1: R$ 177.500 (no ato) \xB7 Sinal 2: R$ 177.500 (em 30 dias)\n\u2022 72x parcelas mensais + 12x parcelas semestrais.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Noroeste",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Setor Noroeste \xB7 Dep\xF3sito na garagem",
    salePrice: 1535018,
    rentPrice: 0,
    condoFee: 980,
    iptuFee: 280,
    areaSqm: 80.84,
    bedrooms: 2,
    bathrooms: 2,
    suites: 1,
    parkingSpaces: 2,
    furnished: false,
    fullLeisure: true,
    features: [
      "2 vagas de garagem soltas",
      "Dep\xF3sito privativo na garagem",
      "Plano 72 meses sem burocracia",
      "Desconto especial de tabela",
      "Localiza\xE7\xE3o premium no Noroeste"
    ],
    images: [HERO_FALLBACK_IMAGE, "/src/assets/images/apt_furnished_modern_1795781790675.jpg"],
    videoUrl: "",
    virtualTourMode: "panoramic_360",
    featured: true,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-portal-do-parque-guara-ii",
    tenantId: DEFAULT_TENANT_ID,
    slug: "residencial-portal-do-parque-i-guara-ii",
    title: "Residencial Portal do Parque I \u2014 Unidade 504 \xB7 Guar\xE1 II",
    subtitle: "3 quartos (1 su\xEDte) \xB7 62,7 m\xB2 \xB7 De R$ 752.667 por R$ 677.310 \xB7 Lazer completo",
    description: "Um novo estilo de vida ao lado do Parque Bosque dos Eucaliptos no Guar\xE1 II (QE 48, Conjunto A)!\n\nUnidade 504 \u2014 3 quartos (1 su\xEDte), 62,7 m\xB2, planta inteligente 100% aproveitada, op\xE7\xF5es de 1 ou 2 vagas de garagem.\n\nValor promocional: de R$ 752.667,00 por apenas R$ 677.310,00.\nInfraestrutura completa: academia moderna, piscina com deck, sal\xE3o de festas e seguran\xE7a 24h.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Guar\xE1 II",
    city: "Bras\xEDlia - DF",
    regionHighlight: "QE 48, Conj. A \xB7 Ao lado do Parque Bosque dos Eucaliptos",
    salePrice: 677310,
    rentPrice: 0,
    condoFee: 560,
    iptuFee: 145,
    areaSqm: 62.7,
    bedrooms: 3,
    bathrooms: 2,
    suites: 1,
    parkingSpaces: 1,
    furnished: false,
    fullLeisure: true,
    features: [
      "Pronto para morar",
      "Ao lado do Parque Bosque dos Eucaliptos",
      "Op\xE7\xF5es de 2 ou 3 quartos com su\xEDte",
      "Piscina com deck e academia moderna",
      "Parceria Quadraimob / Conbral"
    ],
    images: [PORTAL_PARQUE_IMAGE, VENICE_PARK_IMAGE],
    videoUrl: "",
    virtualTourMode: "hotspot_explorer",
    featured: true,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-quattre-sobradinho",
    tenantId: DEFAULT_TENANT_ID,
    slug: "quattre-sobradinho-100m2-3-quartos",
    title: "Quattre Sobradinho \u2014 100 m\xB2 \xB7 3 Quartos com Su\xEDte",
    subtitle: "Lazer na cobertura \xB7 Brinquedoteca \xB7 Academia \xB7 A partir de R$ 928.995",
    description: "Seu pr\xF3ximo apartamento com mais espa\xE7o para a vida acontecer em Sobradinho!\n\nApartamento de 100 m\xB2, 3 quartos com su\xEDte, vaga de garagem coberta, brinquedoteca, academia e lazer panor\xE2mico na cobertura.\n\nCondi\xE7\xE3o de entrada facilitada a partir de R$ 928.995,22 com parcelas mensais a partir de R$ 2.903,11.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Sobradinho",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Sobradinho - DF \xB7 Lazer exclusivo na cobertura",
    salePrice: 928995,
    rentPrice: 0,
    condoFee: 690,
    iptuFee: 190,
    areaSqm: 100,
    bedrooms: 3,
    bathrooms: 2,
    suites: 1,
    parkingSpaces: 1,
    furnished: false,
    fullLeisure: true,
    features: [
      "Apartamento amplo de 100 m\xB2",
      "Lazer completo na cobertura",
      "Parcelas a partir de R$ 2.903,11",
      "Vaga de garagem coberta",
      "Brinquedoteca e academia"
    ],
    images: [QUATTRE_SOBRADINHO_IMAGE, PORTAL_PARQUE_IMAGE],
    videoUrl: "",
    virtualTourMode: "guided_story",
    featured: true,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-venice-park-522e",
    tenantId: DEFAULT_TENANT_ID,
    slug: "venice-park-apto-522e-marcenaria",
    title: "Venice Park \u2014 Apto 522 E \xB7 Promo\xE7\xE3o com Marcenaria",
    subtitle: "1 quarto com marcenaria \xB7 34,5 m\xB2 \xB7 Vazado \xB7 De R$ 602.814 por R$ 513.000",
    description: "Promo\xE7\xE3o exclusiva Soltec / Quadraimob no Venice Park!\n\nApto 522 E com 34,5 m\xB2, 1 quarto j\xE1 com marcenaria planejada, planta vazada e pronto para morar.\n\n\u2022 VTB: R$ 602.814,00 \u2192 Valor promocional: R$ 513.000,00\n\u2022 Sinal: R$ 64.125 (ato) + R$ 64.125 (30 dias)\n\u2022 72x mensais de R$ 3.800,00\n\u2022 12x semestrais de R$ 9.262,50",
    transactionType: "venda",
    propertyType: "studio",
    neighborhood: "\xC1guas Claras",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Promo\xE7\xE3o Soltec / Quadraimob \xB7 Pronto para morar",
    salePrice: 513e3,
    rentPrice: 0,
    condoFee: 480,
    iptuFee: 115,
    areaSqm: 34.5,
    bedrooms: 1,
    bathrooms: 1,
    suites: 1,
    parkingSpaces: 1,
    furnished: true,
    fullLeisure: true,
    features: [
      "Com marcenaria planejada",
      "Desconto promocional de R$ 89.814",
      "Condi\xE7\xE3o direta em 72x",
      "Pronto para morar"
    ],
    images: ["/src/assets/images/apt_furnished_modern_1795781790675.jpg", VENICE_PARK_IMAGE],
    videoUrl: "",
    virtualTourMode: "panoramic_360",
    featured: true,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-edificio-viseu-samambaia",
    tenantId: DEFAULT_TENANT_ID,
    slug: "edificio-viseu-samambaia-metro-furnas",
    title: "Edif\xEDcio Viseu \u2014 1 Quarto em Frente ao Metr\xF4 Furnas",
    subtitle: "Minha Casa Minha Vida \xB7 Pronto para morar \xB7 Condi\xE7\xE3o facilitada em Samambaia - DF",
    description: "Seu ap\xEA de 1 quarto pronto para morar em localiza\xE7\xE3o privilegiada em Samambaia - DF!\n\nLocalizado em frente \xE0 esta\xE7\xE3o do metr\xF4 de Furnas, com enquadramento no programa Minha Casa Minha Vida e condi\xE7\xE3o facilitada de pagamento direto via Quadraimob.",
    transactionType: "venda",
    propertyType: "studio",
    neighborhood: "Samambaia",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Em frente \xE0 esta\xE7\xE3o do Metr\xF4 Furnas \xB7 MCMV",
    salePrice: 245e3,
    rentPrice: 0,
    condoFee: 320,
    iptuFee: 85,
    areaSqm: 32,
    bedrooms: 1,
    bathrooms: 1,
    suites: 0,
    parkingSpaces: 0,
    furnished: false,
    fullLeisure: false,
    features: [
      "Minha Casa Minha Vida",
      "Em frente ao Metr\xF4 Furnas",
      "Pronto para morar",
      "Condi\xE7\xE3o facilitada de pagamento"
    ],
    images: ["/src/assets/images/apt_ipiranga_living_1795781790107.jpg", PORTAL_PARQUE_IMAGE],
    videoUrl: "",
    virtualTourMode: "panoramic_360",
    featured: false,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-residencial-vitta-ceilandia",
    tenantId: DEFAULT_TENANT_ID,
    slug: "residencial-vitta-ceilandia-df",
    title: "Residencial Vitta \u2014 Localiza\xE7\xE3o Estrat\xE9gica em Ceil\xE2ndia",
    subtitle: "QNM 29, \xC1rea Especial C \xB7 Ao lado do CAD-DF \xB7 Parcelas facilitadas",
    description: "Localiza\xE7\xE3o estrat\xE9gica em Ceil\xE2ndia/DF: QNM 29, \xC1rea Especial C, ao lado do CAD-DF!\n\nCondi\xE7\xF5es facilitadas de entrada e financiamento banc\xE1rio. Ideal para quem busca o primeiro im\xF3vel pr\xF3prio ou investimento com alta liquidez de loca\xE7\xE3o.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Ceil\xE2ndia",
    city: "Bras\xEDlia - DF",
    regionHighlight: "QNM 29 \xB7 Ao lado do CAD-DF",
    salePrice: 268e3,
    rentPrice: 0,
    condoFee: 310,
    iptuFee: 90,
    areaSqm: 44,
    bedrooms: 2,
    bathrooms: 1,
    suites: 0,
    parkingSpaces: 1,
    furnished: false,
    fullLeisure: true,
    features: [
      "Ao lado do CAD-DF",
      "Parcelas facilitadas",
      "Excelente liquidez",
      "Condom\xEDnio com \xE1rea de lazer"
    ],
    images: ["/src/assets/images/region_sao_paulo_avenue_1795781792260.jpg", VENICE_PARK_IMAGE],
    videoUrl: "",
    virtualTourMode: "panoramic_360",
    featured: false,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-villa-bianco-park-sul",
    tenantId: DEFAULT_TENANT_ID,
    slug: "villa-bianco-park-sul-3-e-4-quartos",
    title: "Villa Bianco \u2014 Park Sul \xB7 3 e 4 Quartos de Alto Padr\xE3o",
    subtitle: "Realize o sonho da sua fam\xEDlia com o melhor do Park Sul \xB7 Condi\xE7\xF5es imperd\xEDveis",
    description: "Localizado no Park Sul, uma das regi\xF5es mais desejadas e completas de Bras\xEDlia!\n\nApartamentos de 3 e 4 quartos com planta espa\xE7osa, lazer de alto padr\xE3o e condi\xE7\xF5es especiais de pagamento.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Park Sul",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Park Sul \xB7 Pr\xF3ximo ao ParkShopping e Eixo",
    salePrice: 149e4,
    rentPrice: 0,
    condoFee: 1150,
    iptuFee: 340,
    areaSqm: 128,
    bedrooms: 4,
    bathrooms: 4,
    suites: 2,
    parkingSpaces: 2,
    furnished: false,
    fullLeisure: true,
    features: [
      "3 e 4 quartos no Park Sul",
      "Condi\xE7\xF5es imperd\xEDveis de tabela",
      "Lazer estilo clube",
      "Alto padr\xE3o de acabamento"
    ],
    images: [COBERTURA_NOROESTE_IMAGE, QUATTRE_SOBRADINHO_IMAGE],
    videoUrl: "",
    virtualTourMode: "hotspot_explorer",
    featured: false,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "prop-vento-serrano-sobradinho",
    tenantId: DEFAULT_TENANT_ID,
    slug: "vento-serrano-residencial-sobradinho",
    title: "Residencial Vento Serrano \u2014 2 Quartos com 2 Vagas em Sobradinho",
    subtitle: "Pronto para morar \xB7 Piscina com vista aberta \xB7 \xC1rea gourmet",
    description: "Seu novo cap\xEDtulo come\xE7a aqui no Residencial Vento Serrano em Sobradinho!\n\nUnidade pronta para morar com 2 quartos, 2 vagas de garagem, piscina panor\xE2mica e \xE1rea gourmet equipada.",
    transactionType: "venda",
    propertyType: "apartamento",
    neighborhood: "Sobradinho",
    city: "Bras\xEDlia - DF",
    regionHighlight: "Sobradinho - DF \xB7 Pronto para morar",
    salePrice: 54e4,
    rentPrice: 0,
    condoFee: 490,
    iptuFee: 135,
    areaSqm: 66,
    bedrooms: 2,
    bathrooms: 2,
    suites: 1,
    parkingSpaces: 2,
    furnished: false,
    fullLeisure: true,
    features: [
      "Pronto para morar",
      "2 vagas de garagem",
      "Piscina e espa\xE7o gourmet",
      "Condi\xE7\xF5es especiais de visita"
    ],
    images: [QUATTRE_SOBRADINHO_IMAGE, VENICE_PARK_IMAGE],
    videoUrl: "",
    virtualTourMode: "panoramic_360",
    featured: false,
    published: true,
    status: "disponivel",
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  }
];
var DEFAULT_DEVELOPMENTS = [
  {
    id: "dev-moment-noroeste",
    tenantId: DEFAULT_TENANT_ID,
    slug: "moment-noroeste-brasilia",
    name: "Moment Noroeste",
    neighborhood: "Noroeste",
    city: "Bras\xEDlia - DF",
    stage: "lancamento",
    summary: "Arquitetura contempor\xE2nea no Setor Noroeste com plantas inteligentes, fachada moderna e proximidade aos parques ecol\xF3gicos de Bras\xEDlia.",
    coverImage: HERO_FALLBACK_IMAGE,
    amenities: [
      "Lazer elevado na cobertura",
      "Academia panor\xE2mica",
      "Seguran\xE7a perimetral 24h",
      "Garagem com ponto de recarga"
    ],
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "dev-venice-park",
    tenantId: DEFAULT_TENANT_ID,
    slug: "venice-park-condominio-clube",
    name: "Venice Park \u2014 Condom\xEDnio Clube",
    neighborhood: "\xC1guas Claras",
    city: "Bras\xEDlia - DF",
    stage: "pronto",
    summary: "Complexo residencial pronto para morar com lazer estilo resort, piscina ampla, op\xE7\xF5es de 1 quarto com marcenaria e plantas vazadas com 2 varandas.",
    coverImage: VENICE_PARK_IMAGE,
    amenities: [
      "Piscina estilo resort",
      "Deck molhado e solarium",
      "Espa\xE7o gourmet equipado",
      "Fluxo direto em 72x"
    ],
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "dev-lauro-taguatinga",
    tenantId: DEFAULT_TENANT_ID,
    slug: "lauro-taguatinga-pre-lancamento",
    name: "Lauro Taguatinga",
    neighborhood: "Taguatinga",
    city: "Bras\xEDlia - DF",
    stage: "lancamento",
    summary: "Pr\xE9-lan\xE7amento exclusivo em Taguatinga: entre a natureza e a cidade, um novo jeito de viver com condi\xE7\xF5es especiais de pr\xE9-venda.",
    coverImage: "/src/assets/images/editorial_terrace_sp_1795782591415.jpg",
    amenities: [
      "Pr\xE9-lan\xE7amento com tabela zero",
      "\xC1reas comuns equipadas",
      "Localiza\xE7\xE3o estrat\xE9gica em Taguatinga",
      "Atendimento direto: (61) 98448-1401"
    ],
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "dev-portal-parque-guara",
    tenantId: DEFAULT_TENANT_ID,
    slug: "portal-do-parque-i-guara-ii",
    name: "Residencial Portal do Parque I",
    neighborhood: "Guar\xE1 II",
    city: "Bras\xEDlia - DF",
    stage: "pronto",
    summary: "Ao lado do Parque Bosque dos Eucaliptos (QE 48, Conj. A). Unidades de 2 e 3 quartos (1 su\xEDte) com lazer completo pronto para morar.",
    coverImage: PORTAL_PARQUE_IMAGE,
    amenities: [
      "Piscina com deck",
      "Academia moderna",
      "Ao lado do Parque dos Eucaliptos",
      "1 ou 2 vagas de garagem"
    ],
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  }
];
var DEFAULT_LANDING_PAGES = [
  {
    id: "lp-noroeste-df",
    tenantId: DEFAULT_TENANT_ID,
    slug: "imoveis-setor-noroeste-brasilia",
    title: "Apartamentos e Coberturas no Noroeste",
    headline: "Alto padr\xE3o e vista para o Parque Burle Marx no Noroeste",
    subheadline: "Cobertura duplex SQNW 106, Demartini Noroeste e Moment Noroeste com atendimento exclusivo Im\xF3vel Ici.",
    heroImage: COBERTURA_NOROESTE_IMAGE,
    ctaLabel: "Solicitar tabela Noroeste",
    targetRegion: "Noroeste",
    propertyFilterType: "apartamento",
    bodyText: "O Setor Noroeste concentra os empreendimentos mais desejados de Bras\xEDlia, unindo sustentabilidade, arquitetura contempor\xE2nea e proximidade ao Parque Burle Marx. Fale com a Im\xF3vel Ici (@imovel_ici) pelo WhatsApp (61) 98448-1401.",
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "lp-guara-sobradinho",
    tenantId: DEFAULT_TENANT_ID,
    slug: "prontos-guara-ii-sobradinho",
    title: "Prontos para Morar no Guar\xE1 II e Sobradinho",
    headline: "Apartamentos de 2 e 3 quartos com lazer completo no DF",
    subheadline: "Portal do Parque I no Guar\xE1 II, Quattre Sobradinho e Vento Serrano com condi\xE7\xF5es especiais de financiamento.",
    heroImage: PORTAL_PARQUE_IMAGE,
    ctaLabel: "Agendar visita no im\xF3vel",
    targetRegion: "Guar\xE1 II",
    propertyFilterType: "apartamento",
    bodyText: "Excelente custo-benef\xEDcio com plantas inteligentes, \xE1reas verdes vizinhas e infraestrutura completa de clube para sua fam\xEDlia. Atendimento credenciado Quadraimob.",
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  },
  {
    id: "lp-mcmv-samambaia-ceilandia",
    tenantId: DEFAULT_TENANT_ID,
    slug: "minha-casa-minha-vida-samambaia-ceilandia",
    title: "Minha Casa Minha Vida \u2014 Samambaia e Ceil\xE2ndia",
    headline: "Seu primeiro im\xF3vel pr\xF3ximo ao metr\xF4 e com parcelas que cabem no bolso",
    subheadline: "Edif\xEDcio Viseu em frente ao Metr\xF4 Furnas e Residencial Vitta ao lado do CAD-DF.",
    heroImage: VENICE_PARK_IMAGE,
    ctaLabel: "Simular entrada facilitada",
    targetRegion: "Samambaia",
    propertyFilterType: "",
    bodyText: "Saia do aluguel com condi\xE7\xF5es facilitadas de entrada e financiamento pelo programa Minha Casa Minha Vida. Converse com nossa equipe no WhatsApp (61) 98448-1401.",
    published: true,
    ownerId: "system-seed",
    createdAt: nowIso,
    updatedAt: nowIso
  }
];

// server/store.ts
import fs from "node:fs";
import path from "node:path";
var DEFAULT_SCRYPT_SALT = "ads_imoveis_sp_226079";
var DEFAULT_SCRYPT_HASH = "3ad89ce1240b6ffdf2baac729f256423a96106f7d8d7506c044f218462f5cc642242c8086b2697d002f364c751c98fbefb9d0908199e3da8661f508050a58619";
function createInitialState() {
  return {
    tenants: {
      [DEFAULT_TENANT_ID]: DEFAULT_TENANT_CONFIG
    },
    properties: DEFAULT_PROPERTIES,
    developments: DEFAULT_DEVELOPMENTS,
    landingPages: DEFAULT_LANDING_PAGES,
    leads: [],
    adminPasswordHash: {
      salt: DEFAULT_SCRYPT_SALT,
      hashHex: DEFAULT_SCRYPT_HASH
    }
  };
}
function resolveStoreFilePath() {
  const localDir = path.resolve(process.cwd(), ".data");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    const testPath = path.join(localDir, ".write-check");
    fs.writeFileSync(testPath, "ok", "utf-8");
    fs.unlinkSync(testPath);
    return path.join(localDir, "store.json");
  } catch {
    try {
      const tmpDir = "/tmp/ads-imoveis-data";
      if (!fs.existsSync(tmpDir)) {
        fs.mkdirSync(tmpDir, { recursive: true });
      }
      return path.join(tmpDir, "store.json");
    } catch {
      return null;
    }
  }
}
var memoryStore = null;
var storeFilePath = void 0;
function getStore() {
  if (memoryStore) return memoryStore;
  if (storeFilePath === void 0) {
    storeFilePath = resolveStoreFilePath();
  }
  try {
    if (storeFilePath && fs.existsSync(storeFilePath)) {
      const raw = fs.readFileSync(storeFilePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (!parsed.tenants || !parsed.tenants[DEFAULT_TENANT_ID]) {
        parsed.tenants = {
          ...parsed.tenants || {},
          [DEFAULT_TENANT_ID]: DEFAULT_TENANT_CONFIG
        };
      } else {
        const storedTenant = parsed.tenants[DEFAULT_TENANT_ID];
        parsed.tenants[DEFAULT_TENANT_ID] = {
          ...DEFAULT_TENANT_CONFIG,
          ...storedTenant,
          logoUrl: storedTenant.logoUrl || DEFAULT_TENANT_CONFIG.logoUrl,
          faviconUrl: storedTenant.faviconUrl || DEFAULT_TENANT_CONFIG.faviconUrl
        };
      }
      if (!parsed.adminPasswordHash) {
        parsed.adminPasswordHash = {
          salt: DEFAULT_SCRYPT_SALT,
          hashHex: DEFAULT_SCRYPT_HASH
        };
      }
      memoryStore = parsed;
      return memoryStore;
    }
  } catch {
  }
  memoryStore = createInitialState();
  saveStore(memoryStore);
  return memoryStore;
}
function saveStore(next) {
  memoryStore = next;
  if (storeFilePath === void 0) {
    storeFilePath = resolveStoreFilePath();
  }
  if (!storeFilePath) return;
  try {
    fs.writeFileSync(storeFilePath, JSON.stringify(next, null, 2), "utf-8");
  } catch {
  }
}

// server/shared.ts
import crypto from "node:crypto";
import fs2 from "node:fs";
import path2 from "node:path";
var SESSION_SECRET = process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16 ? process.env.SESSION_SECRET.trim() : crypto.createHash("sha256").update(
  [
    firebase_applet_config_default.projectId,
    firebase_applet_config_default.firestoreDatabaseId,
    firebase_applet_config_default.appId,
    process.env.ADMIN_EMAIL || "admin@x.com"
  ].join(":")
).digest("hex");
var VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
function isValidId(id) {
  return typeof id === "string" && VALID_ID_REGEX.test(id);
}
function sanitizeUrl(url) {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/src/assets/") || trimmed.startsWith("/uploads/") || trimmed.startsWith("https://") || trimmed.startsWith("http://") || trimmed.startsWith("data:image/") || trimmed.startsWith("data:video/")) {
    return trimmed;
  }
  return "";
}
function getUploadDir() {
  const dir = path2.resolve(process.cwd(), ".uploads");
  try {
    if (!fs2.existsSync(dir)) {
      fs2.mkdirSync(dir, { recursive: true });
    }
    const check = path2.join(dir, ".write-check");
    fs2.writeFileSync(check, "ok", "utf-8");
    fs2.unlinkSync(check);
    return dir;
  } catch {
    const tmpDir = "/tmp/ads-imoveis-uploads";
    try {
      if (!fs2.existsSync(tmpDir)) {
        fs2.mkdirSync(tmpDir, { recursive: true });
      }
      return tmpDir;
    } catch {
      return null;
    }
  }
}
function signSessionToken(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
function verifySessionToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8")
    );
    if (!parsed.email || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}
function verifyAdminPassword(password) {
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  if (envPass) {
    const a = Buffer.from(password, "utf-8");
    const b = Buffer.from(envPass, "utf-8");
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const store = getStore();
  const creds = store.adminPasswordHash;
  if (!creds) return false;
  const derived = crypto.scryptSync(password, creds.salt, 64);
  const stored = Buffer.from(creds.hashHex, "hex");
  return derived.length === stored.length && crypto.timingSafeEqual(derived, stored);
}
function requireAdminSession(req, res) {
  const rawHeader = req.headers.authorization;
  const authHeader = Array.isArray(rawHeader) ? rawHeader[0] : rawHeader;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    sendJson(res, 401, { error: "Sess\xE3o administrativa n\xE3o autenticada." });
    return null;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  const payload = verifySessionToken(token);
  if (!payload) {
    sendJson(res, 401, { error: "Sess\xE3o administrativa expirada ou inv\xE1lida." });
    return null;
  }
  return payload;
}
function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}
function sendText(res, statusCode, text) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(text);
}
async function readJsonBody(req) {
  if (req.body !== void 0 && req.body !== null) {
    if (typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
      return req.body;
    }
    if (typeof req.body === "string") {
      return req.body ? JSON.parse(req.body) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const str = req.body.toString("utf-8");
      return str ? JSON.parse(str) : {};
    }
  }
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;
    const maxBytes = 15 * 1024 * 1024;
    req.on("data", (chunk) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > maxBytes) {
        reject(new Error("Corpo da requisi\xE7\xE3o excede o limite permitido."));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });
    req.on("end", () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      const raw = Buffer.concat(chunks).toString("utf-8").trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("JSON inv\xE1lido na requisi\xE7\xE3o."));
      }
    });
    req.on("error", (err) => reject(err));
  });
}
function getMimeType(filename) {
  const ext = path2.extname(filename).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  if (ext === ".svg") return "image/svg+xml";
  if (ext === ".webm") return "video/webm";
  if (ext === ".mp4") return "video/mp4";
  return "image/jpeg";
}
function resolveRequestRoute(req) {
  const rawUrl = req.url || "/";
  const parsedUrl = new URL(rawUrl, "http://localhost");
  const routeOverride = parsedUrl.searchParams.get("__route");
  const pathname = routeOverride && (routeOverride.startsWith("/api/") || routeOverride.startsWith("/uploads/")) ? routeOverride.split("?")[0] : parsedUrl.pathname;
  const method = (req.method || "GET").toUpperCase();
  return { parsedUrl, pathname, method };
}

// server/coreHandler.ts
async function handleCoreApiRequest(req, res) {
  const { parsedUrl, pathname, method } = resolveRequestRoute(req);
  if (!pathname.startsWith("/api/") && !pathname.startsWith("/uploads/")) {
    return false;
  }
  if (method === "GET" && pathname.startsWith("/uploads/")) {
    const filename = decodeURIComponent(pathname.slice("/uploads/".length));
    if (!/^[a-zA-Z0-9._-]+$/.test(filename)) {
      sendText(res, 400, "Invalid filename");
      return true;
    }
    const uploadDir = getUploadDir();
    if (!uploadDir) {
      sendText(res, 404, "Not found");
      return true;
    }
    const resolved = path3.resolve(uploadDir, filename);
    if (!resolved.startsWith(uploadDir + path3.sep) || !fs3.existsSync(resolved)) {
      sendText(res, 404, "Not found");
      return true;
    }
    const buf = fs3.readFileSync(resolved);
    res.statusCode = 200;
    res.setHeader("Content-Type", getMimeType(filename));
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.end(buf);
    return true;
  }
  if (method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
    return true;
  }
  if (method === "POST" && pathname === "/api/admin/login") {
    const body = await readJsonBody(req);
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const expectedEmail = (process.env.ADMIN_EMAIL || "admin@x.com").trim().toLowerCase();
    if (!email || !password) {
      sendJson(res, 400, { error: "Informe e-mail e senha." });
      return true;
    }
    if (email !== expectedEmail || !verifyAdminPassword(password)) {
      sendJson(res, 401, { error: "Credenciais inv\xE1lidas para o painel administrativo." });
      return true;
    }
    const token = signSessionToken({
      email,
      role: "admin",
      tenantId: DEFAULT_TENANT_ID,
      exp: Date.now() + 1e3 * 60 * 60 * 24 * 7
    });
    sendJson(res, 200, {
      token,
      user: {
        email,
        role: "admin",
        tenantId: DEFAULT_TENANT_ID
      }
    });
    return true;
  }
  if (method === "POST" && pathname === "/api/admin/firebase-session") {
    const body = await readJsonBody(req);
    const idToken = typeof body.idToken === "string" ? body.idToken.trim() : "";
    if (!idToken) {
      sendJson(res, 400, { error: "Token de autentica\xE7\xE3o Firebase ausente." });
      return true;
    }
    try {
      const lookupRes = await fetch(
        `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebase_applet_config_default.apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ idToken })
        }
      );
      if (!lookupRes.ok) {
        sendJson(res, 401, { error: "Token Firebase inv\xE1lido ou expirado." });
        return true;
      }
      const lookupData = await lookupRes.json();
      const fbUser = lookupData.users?.[0];
      const fbEmail = (fbUser?.email || "").trim().toLowerCase();
      if (!fbEmail || fbUser?.disabled) {
        sendJson(res, 401, { error: "Conta Firebase inv\xE1lida ou desativada." });
        return true;
      }
      const allowedAdmins = new Set(
        [
          "admin@x.com",
          "nonhu2490@gmail.com",
          (process.env.ADMIN_EMAIL || "").trim().toLowerCase()
        ].filter(Boolean)
      );
      if (!allowedAdmins.has(fbEmail)) {
        sendJson(res, 403, {
          error: `O e-mail ${fbEmail} n\xE3o est\xE1 autorizado como administrador deste painel.`
        });
        return true;
      }
      const token = signSessionToken({
        email: fbEmail,
        role: "admin",
        tenantId: DEFAULT_TENANT_ID,
        exp: Date.now() + 1e3 * 60 * 60 * 24 * 7
      });
      sendJson(res, 200, {
        token,
        user: {
          email: fbEmail,
          role: "admin",
          tenantId: DEFAULT_TENANT_ID
        }
      });
      return true;
    } catch {
      sendJson(res, 502, {
        error: "N\xE3o foi poss\xEDvel validar o token no Firebase neste momento."
      });
      return true;
    }
  }
  if (method === "GET" && pathname === "/api/admin/session") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    sendJson(res, 200, {
      authenticated: true,
      user: session
    });
    return true;
  }
  if (method === "POST" && pathname === "/api/admin/password") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const body = await readJsonBody(req);
    const currentPassword = typeof body.currentPassword === "string" ? body.currentPassword : "";
    const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";
    if (!verifyAdminPassword(currentPassword)) {
      sendJson(res, 403, { error: "Senha atual incorreta." });
      return true;
    }
    if (newPassword.length < 6 || newPassword.length > 128) {
      sendJson(res, 400, { error: "A nova senha deve ter entre 6 e 128 caracteres." });
      return true;
    }
    const salt = crypto2.randomBytes(16).toString("hex");
    const hashHex = crypto2.scryptSync(newPassword, salt, 64).toString("hex");
    const store = getStore();
    store.adminPasswordHash = { salt, hashHex };
    saveStore(store);
    sendJson(res, 200, { ok: true });
    return true;
  }
  if (method === "GET" && pathname === "/api/store/bootstrap") {
    const qTid = parsedUrl.searchParams.get("tenantId");
    const tenantId = isValidId(qTid) ? qTid : DEFAULT_TENANT_ID;
    const store = getStore();
    const tenant = store.tenants[tenantId] || store.tenants[DEFAULT_TENANT_ID] || DEFAULT_TENANT_CONFIG;
    const activeTenantId = tenant.tenantId;
    sendJson(res, 200, {
      tenant,
      tenants: Object.values(store.tenants),
      properties: store.properties.filter(
        (p) => p.tenantId === activeTenantId && p.published
      ),
      developments: store.developments.filter(
        (d) => d.tenantId === activeTenantId && d.published
      ),
      landingPages: store.landingPages.filter(
        (l) => l.tenantId === activeTenantId && l.published
      )
    });
    return true;
  }
  if (method === "POST" && pathname === "/api/store/leads") {
    const body = await readJsonBody(req);
    const tenantId = isValidId(body.tenantId) ? body.tenantId : DEFAULT_TENANT_ID;
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : "";
    const email = typeof body.email === "string" ? body.email.trim().slice(0, 140) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 2e3) : "";
    const lgpdConsent = body.lgpdConsent === true;
    if (!lgpdConsent) {
      sendJson(res, 400, {
        error: "\xC9 necess\xE1rio concordar com a pol\xEDtica de privacidade (LGPD)."
      });
      return true;
    }
    if (name.length < 2 || phone.length < 8) {
      sendJson(res, 400, {
        error: "Informe nome completo e telefone/WhatsApp v\xE1lido."
      });
      return true;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const lead = {
      id: `lead_${Date.now()}_${crypto2.randomBytes(3).toString("hex")}`,
      tenantId,
      name,
      email,
      phone,
      message,
      interestType: [
        "venda",
        "aluguel",
        "avaliacao",
        "visita",
        "comercial"
      ].includes(String(body.interestType)) ? body.interestType : "visita",
      propertyId: typeof body.propertyId === "string" ? body.propertyId.slice(0, 128) : "",
      propertyTitle: typeof body.propertyTitle === "string" ? body.propertyTitle.slice(0, 180) : "",
      sourcePage: typeof body.sourcePage === "string" ? body.sourcePage.slice(0, 160) : "/",
      status: "novo",
      lgpdConsent: true,
      createdAt: now,
      updatedAt: now
    };
    const store = getStore();
    store.leads.unshift(lead);
    saveStore(store);
    sendJson(res, 201, { lead });
    return true;
  }
  if (method === "GET" && pathname === "/api/store/admin/all") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const qTid = parsedUrl.searchParams.get("tenantId");
    const tenantId = isValidId(qTid) ? qTid : DEFAULT_TENANT_ID;
    const store = getStore();
    const tenant = store.tenants[tenantId] || store.tenants[DEFAULT_TENANT_ID];
    sendJson(res, 200, {
      tenant,
      tenants: Object.values(store.tenants),
      properties: store.properties.filter((p) => p.tenantId === tenant.tenantId),
      developments: store.developments.filter(
        (d) => d.tenantId === tenant.tenantId
      ),
      landingPages: store.landingPages.filter(
        (l) => l.tenantId === tenant.tenantId
      ),
      leads: store.leads.filter((l) => l.tenantId === tenant.tenantId)
    });
    return true;
  }
  if (method === "PUT" && pathname === "/api/store/admin/tenant") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const body = await readJsonBody(req);
    const tenantId = isValidId(body?.tenantId) ? body.tenantId : DEFAULT_TENANT_ID;
    const store = getStore();
    const existing = store.tenants[tenantId] || {
      ...DEFAULT_TENANT_CONFIG,
      tenantId
    };
    const updated = {
      ...existing,
      ...body,
      tenantId,
      logoUrl: body?.logoUrl !== void 0 ? sanitizeUrl(body.logoUrl) : existing.logoUrl,
      faviconUrl: body?.faviconUrl !== void 0 ? sanitizeUrl(body.faviconUrl) : existing.faviconUrl,
      assistantAvatarUrl: body?.assistantAvatarUrl !== void 0 ? sanitizeUrl(body.assistantAvatarUrl) : existing.assistantAvatarUrl,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    store.tenants[tenantId] = updated;
    saveStore(store);
    sendJson(res, 200, { tenant: updated });
    return true;
  }
  if (method === "POST" && pathname === "/api/store/admin/tenants") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const body = await readJsonBody(req);
    if (!isValidId(body?.tenantId) || !body.companyName) {
      sendJson(res, 400, {
        error: "ID do tenant e nome comercial s\xE3o obrigat\xF3rios."
      });
      return true;
    }
    const store = getStore();
    const created = {
      ...DEFAULT_TENANT_CONFIG,
      ...body,
      tenantId: body.tenantId,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    store.tenants[created.tenantId] = created;
    saveStore(store);
    sendJson(res, 201, { tenant: created });
    return true;
  }
  if (method === "POST" && pathname === "/api/store/admin/properties") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const body = await readJsonBody(req);
    const tenantId = isValidId(body?.tenantId) ? body.tenantId : DEFAULT_TENANT_ID;
    if (!body?.title || body.title.trim().length < 3) {
      sendJson(res, 400, { error: "T\xEDtulo do im\xF3vel \xE9 obrigat\xF3rio." });
      return true;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const id = isValidId(body.id) ? body.id : `prop_${Date.now()}_${crypto2.randomBytes(2).toString("hex")}`;
    const slugBase = (body.slug || body.title).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
    const property = {
      id,
      tenantId,
      slug: slugBase || id,
      title: body.title.trim().slice(0, 160),
      subtitle: (body.subtitle || "").slice(0, 240),
      description: (body.description || "").slice(0, 6e3),
      transactionType: body.transactionType || "venda",
      propertyType: body.propertyType || "apartamento",
      neighborhood: (body.neighborhood || "Noroeste").slice(0, 100),
      city: (body.city || "Bras\xEDlia - DF").slice(0, 80),
      regionHighlight: (body.regionHighlight || "").slice(0, 160),
      salePrice: Number(body.salePrice) || 0,
      rentPrice: Number(body.rentPrice) || 0,
      condoFee: Number(body.condoFee) || 0,
      iptuFee: Number(body.iptuFee) || 0,
      areaSqm: Number(body.areaSqm) || 0,
      bedrooms: Number(body.bedrooms) || 0,
      bathrooms: Number(body.bathrooms) || 0,
      suites: Number(body.suites) || 0,
      parkingSpaces: Number(body.parkingSpaces) || 0,
      furnished: Boolean(body.furnished),
      fullLeisure: Boolean(body.fullLeisure),
      features: Array.isArray(body.features) ? body.features.slice(0, 30) : [],
      images: Array.isArray(body.images) ? body.images.map(sanitizeUrl).filter(Boolean).slice(0, 20) : [],
      videoUrl: sanitizeUrl(body.videoUrl),
      virtualTourMode: body.virtualTourMode || "panoramic_360",
      virtualTourData: body.virtualTourData,
      aiAnalysis: body.aiAnalysis,
      featured: Boolean(body.featured),
      published: body.published !== false,
      status: body.status || "disponivel",
      ownerId: session.email || "admin",
      createdAt: body.createdAt || now,
      updatedAt: now
    };
    const store = getStore();
    const idx = store.properties.findIndex((p) => p.id === property.id);
    if (idx >= 0) {
      store.properties[idx] = {
        ...store.properties[idx],
        ...property,
        createdAt: store.properties[idx].createdAt,
        updatedAt: now
      };
    } else {
      store.properties.unshift(property);
    }
    saveStore(store);
    sendJson(res, 200, { property });
    return true;
  }
  if (method === "DELETE" && pathname.startsWith("/api/store/admin/properties/")) {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const id = decodeURIComponent(
      pathname.slice("/api/store/admin/properties/".length)
    );
    const store = getStore();
    store.properties = store.properties.filter((p) => p.id !== id);
    saveStore(store);
    sendJson(res, 200, { ok: true });
    return true;
  }
  if (method === "POST" && pathname === "/api/store/admin/developments") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const body = await readJsonBody(req);
    const tenantId = isValidId(body?.tenantId) ? body.tenantId : DEFAULT_TENANT_ID;
    if (!body?.name) {
      sendJson(res, 400, { error: "Nome do empreendimento \xE9 obrigat\xF3rio." });
      return true;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const id = isValidId(body.id) ? body.id : `dev_${Date.now()}`;
    const dev = {
      id,
      tenantId,
      slug: (body.slug || id).replace(/[^a-zA-Z0-9_-]/g, "-"),
      name: body.name.trim().slice(0, 160),
      neighborhood: (body.neighborhood || "Noroeste").slice(0, 100),
      city: (body.city || "Bras\xEDlia - DF").slice(0, 80),
      stage: body.stage || "pronto",
      summary: (body.summary || "").slice(0, 2e3),
      coverImage: sanitizeUrl(body.coverImage),
      amenities: Array.isArray(body.amenities) ? body.amenities.slice(0, 25) : [],
      published: body.published !== false,
      ownerId: session.email || "admin",
      createdAt: body.createdAt || now,
      updatedAt: now
    };
    const store = getStore();
    const idx = store.developments.findIndex((d) => d.id === dev.id);
    if (idx >= 0) store.developments[idx] = dev;
    else store.developments.unshift(dev);
    saveStore(store);
    sendJson(res, 200, { development: dev });
    return true;
  }
  if (method === "DELETE" && pathname.startsWith("/api/store/admin/developments/")) {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const id = decodeURIComponent(
      pathname.slice("/api/store/admin/developments/".length)
    );
    const store = getStore();
    store.developments = store.developments.filter((d) => d.id !== id);
    saveStore(store);
    sendJson(res, 200, { ok: true });
    return true;
  }
  if (method === "POST" && pathname === "/api/store/admin/landing-pages") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const body = await readJsonBody(req);
    const tenantId = isValidId(body?.tenantId) ? body.tenantId : DEFAULT_TENANT_ID;
    if (!body?.title || !body?.headline) {
      sendJson(res, 400, { error: "T\xEDtulo e manchete s\xE3o obrigat\xF3rios." });
      return true;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const id = isValidId(body.id) ? body.id : `lp_${Date.now()}`;
    const lp = {
      id,
      tenantId,
      slug: (body.slug || body.title).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100),
      title: body.title.trim().slice(0, 160),
      headline: body.headline.trim().slice(0, 220),
      subheadline: (body.subheadline || "").slice(0, 400),
      heroImage: sanitizeUrl(body.heroImage),
      ctaLabel: (body.ctaLabel || "Falar com a Corretora").slice(0, 80),
      targetRegion: (body.targetRegion || "Bras\xEDlia - DF").slice(0, 100),
      propertyFilterType: (body.propertyFilterType || "").slice(0, 60),
      bodyText: (body.bodyText || "").slice(0, 5e3),
      published: body.published !== false,
      ownerId: session.email || "admin",
      createdAt: body.createdAt || now,
      updatedAt: now
    };
    const store = getStore();
    const idx = store.landingPages.findIndex((l) => l.id === lp.id);
    if (idx >= 0) store.landingPages[idx] = lp;
    else store.landingPages.unshift(lp);
    saveStore(store);
    sendJson(res, 200, { landingPage: lp });
    return true;
  }
  if (method === "DELETE" && pathname.startsWith("/api/store/admin/landing-pages/")) {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const id = decodeURIComponent(
      pathname.slice("/api/store/admin/landing-pages/".length)
    );
    const store = getStore();
    store.landingPages = store.landingPages.filter((l) => l.id !== id);
    saveStore(store);
    sendJson(res, 200, { ok: true });
    return true;
  }
  if (method === "PATCH" && pathname.startsWith("/api/store/admin/leads/")) {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const id = decodeURIComponent(
      pathname.slice("/api/store/admin/leads/".length)
    );
    const body = await readJsonBody(req);
    const store = getStore();
    const lead = store.leads.find((l) => l.id === id);
    if (!lead) {
      sendJson(res, 404, { error: "Lead n\xE3o encontrado." });
      return true;
    }
    if ([
      "novo",
      "em_atendimento",
      "agendado",
      "convertido",
      "arquivado"
    ].includes(String(body.status))) {
      lead.status = body.status;
    }
    lead.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    saveStore(store);
    sendJson(res, 200, { lead });
    return true;
  }
  if (method === "DELETE" && pathname.startsWith("/api/store/admin/leads/")) {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    const id = decodeURIComponent(
      pathname.slice("/api/store/admin/leads/".length)
    );
    const store = getStore();
    store.leads = store.leads.filter((l) => l.id !== id);
    saveStore(store);
    sendJson(res, 200, { ok: true });
    return true;
  }
  return false;
}

// server/aiHandler.ts
import fs4 from "node:fs";
import path4 from "node:path";
async function getGenAIClient() {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY n\xE3o configurada no ambiente do servidor.");
  }
  const { GoogleGenAI, Type } = await import("@google/genai");
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
  return { ai, Type };
}
function extractGeminiErrorMessage(err, fallback) {
  const raw = err instanceof Error ? err.message : fallback;
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.error?.message) {
      if (parsed.error.code === 503) {
        return "O servi\xE7o de intelig\xEAncia artificial est\xE1 temporariamente sobrecarregado. Tente novamente em instantes.";
      }
      return parsed.error.message;
    }
  } catch {
  }
  return raw || fallback;
}
function isTransientGeminiError(err) {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.includes("503") || msg.includes("UNAVAILABLE") || msg.includes("high demand") || msg.includes("429") || msg.includes("RESOURCE_EXHAUSTED");
}
async function generateContentResilient(ai, params) {
  const models = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];
  let lastError;
  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await ai.models.generateContent({
          ...params,
          model
        });
      } catch (err) {
        lastError = err;
        if (!isTransientGeminiError(err)) {
          throw err;
        }
        await new Promise((r) => setTimeout(r, 450 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}
async function resolveImageAsInlinePart(imageUrl) {
  if (!imageUrl) return null;
  if (imageUrl.startsWith("data:image/")) {
    const match = imageUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
    if (match) {
      return {
        inlineData: {
          mimeType: match[1],
          data: match[2]
        }
      };
    }
  }
  if (imageUrl.startsWith("/src/assets/")) {
    const resolved = path4.resolve(process.cwd(), imageUrl.slice(1));
    const baseDir = path4.resolve(process.cwd(), "src", "assets");
    if (resolved.startsWith(baseDir + path4.sep) && fs4.existsSync(resolved)) {
      const buf = fs4.readFileSync(resolved);
      const ext = path4.extname(resolved).toLowerCase();
      const mimeType = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
      return {
        inlineData: {
          mimeType,
          data: buf.toString("base64")
        }
      };
    }
  }
  if (imageUrl.startsWith("/uploads/")) {
    const filename = path4.basename(imageUrl);
    const uploadDir = getUploadDir();
    if (uploadDir) {
      const resolved = path4.resolve(uploadDir, filename);
      if (resolved.startsWith(uploadDir + path4.sep) && fs4.existsSync(resolved)) {
        const buf = fs4.readFileSync(resolved);
        const ext = path4.extname(resolved).toLowerCase();
        const mimeType = ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";
        return {
          inlineData: {
            mimeType,
            data: buf.toString("base64")
          }
        };
      }
    }
  }
  if (imageUrl.startsWith("https://")) {
    const parsed = new URL(imageUrl);
    if (parsed.hostname.endsWith(".public.blob.vercel-storage.com") || parsed.hostname.endsWith(".vercel-storage.com")) {
      const resp = await fetch(imageUrl);
      if (resp.ok) {
        const arrayBuf = await resp.arrayBuffer();
        const mimeType = resp.headers.get("content-type") || "image/jpeg";
        return {
          inlineData: {
            mimeType,
            data: Buffer.from(arrayBuf).toString("base64")
          }
        };
      }
    }
  }
  return null;
}
async function handleAiApiRequest(req, res) {
  const { pathname, method } = resolveRequestRoute(req);
  if (!pathname.startsWith("/api/")) {
    return false;
  }
  if (method === "POST" && pathname === "/api/blob/upload") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    try {
      const body = await readJsonBody(req);
      const filenameRaw = typeof body.filename === "string" ? body.filename : "media.jpg";
      const dataUrl = typeof body.dataUrl === "string" ? body.dataUrl : "";
      const match = dataUrl.match(
        /^data:((?:image|video)\/[a-zA-Z0-9+.-]+);base64,(.+)$/
      );
      if (!match) {
        sendJson(res, 400, {
          error: "Formato de m\xEDdia inv\xE1lido. Envie imagem ou v\xEDdeo em base64."
        });
        return true;
      }
      const mimeType = match[1];
      const base64Data = match[2];
      const buffer = Buffer.from(base64Data, "base64");
      if (buffer.length > 10 * 1024 * 1024) {
        sendJson(res, 400, { error: "Arquivo excede o limite de 10 MB." });
        return true;
      }
      const safeBase = filenameRaw.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 60) || "asset";
      const uniqueName = `${Date.now()}_${safeBase}`;
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        const { put } = await import("@vercel/blob");
        const blob = await put(`ads-imoveis/${uniqueName}`, buffer, {
          access: "public",
          contentType: mimeType,
          token: process.env.BLOB_READ_WRITE_TOKEN
        });
        sendJson(res, 200, { url: blob.url, provider: "vercel-blob" });
        return true;
      }
      const uploadDir = getUploadDir();
      if (uploadDir) {
        const target = path4.resolve(uploadDir, uniqueName);
        if (target.startsWith(uploadDir + path4.sep)) {
          fs4.writeFileSync(target, buffer);
          sendJson(res, 200, {
            url: `/uploads/${uniqueName}`,
            provider: "local-storage"
          });
          return true;
        }
      }
      sendJson(res, 200, { url: dataUrl, provider: "inline-fallback" });
      return true;
    } catch (err) {
      sendJson(res, 500, {
        error: err instanceof Error ? err.message : "Erro ao enviar m\xEDdia."
      });
      return true;
    }
  }
  if (method === "POST" && pathname === "/api/ai/analyze-photo") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    try {
      const body = await readJsonBody(req);
      const imageUrl = typeof body.imageUrl === "string" ? body.imageUrl : "";
      const propertyContext = typeof body.context === "string" ? body.context : "Im\xF3vel em Bras\xEDlia - DF";
      const imagePart = await resolveImageAsInlinePart(imageUrl);
      if (!imagePart) {
        sendJson(res, 400, {
          error: "Imagem n\xE3o encontrada ou formato n\xE3o suportado para an\xE1lise."
        });
        return true;
      }
      const { ai, Type } = await getGenAIClient();
      const response = await generateContentResilient(ai, {
        contents: {
          parts: [
            imagePart,
            {
              text: `Voc\xEA \xE9 um diretor de fotografia arquitet\xF4nica e consultor da Im\xF3vel Ici (@imovel_ici, Credenciada Quadraimob, Bras\xEDlia - DF). Analise esta foto do im\xF3vel (${propertyContext}) e retorne diagn\xF3stico t\xE9cnico, recomenda\xE7\xF5es de staging/enquadramento e par\xE2metros ideais de melhoria visual (brightness entre 0.95 e 1.18, contrast entre 1.0 e 1.22, saturate entre 0.95 e 1.2, warmth entre -10 e 15, sharpness entre 0 e 1).`
            }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              qualityScore: { type: Type.INTEGER },
              roomType: { type: Type.STRING },
              lightingNotes: { type: Type.STRING },
              stagingRecommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              recommendedPreset: { type: Type.STRING },
              enhancementParams: {
                type: Type.OBJECT,
                properties: {
                  brightness: { type: Type.NUMBER },
                  contrast: { type: Type.NUMBER },
                  saturate: { type: Type.NUMBER },
                  warmth: { type: Type.NUMBER },
                  sharpness: { type: Type.NUMBER }
                }
              }
            }
          }
        }
      });
      const parsed = JSON.parse((response.text ?? "{}").trim());
      sendJson(res, 200, parsed);
      return true;
    } catch (err) {
      sendJson(res, 500, {
        error: extractGeminiErrorMessage(
          err,
          "Erro ao analisar foto com Gemini AI."
        )
      });
      return true;
    }
  }
  if (method === "POST" && pathname === "/api/ai/cinematic-director") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    try {
      const body = await readJsonBody(req);
      const property = body.property;
      if (!property?.title) {
        sendJson(res, 400, { error: "Dados do im\xF3vel s\xE3o obrigat\xF3rios." });
        return true;
      }
      const { ai, Type } = await getGenAIClient();
      const response = await generateContentResilient(ai, {
        contents: `Crie um roteiro cinematogr\xE1fico de apresenta\xE7\xE3o imobili\xE1ria para a Im\xF3vel Ici \u2014 Im\xF3vel Aqui (@imovel_ici, Credenciada Quadraimob, Bras\xEDlia - DF).
Im\xF3vel: ${property.title}
Bairro: ${property.neighborhood}, Bras\xEDlia - DF (${property.regionHighlight || ""})
Tipo: ${property.propertyType} | Transa\xE7\xE3o: ${property.transactionType}
\xC1rea: ${property.areaSqm} m\xB2 | Quartos: ${property.bedrooms} | Vagas: ${property.parkingSpaces} | Mobiliado: ${property.furnished ? "Sim" : "N\xE3o"}
Diferenciais: ${(property.features || []).join(", ")}
Quantidade de fotos dispon\xEDveis: ${(property.images || []).length || 2}
Gere um t\xEDtulo de v\xEDdeo, gancho inicial, clima musical e de 3 a 4 cenas curtas com legenda na tela (m\xE1x 7 palavras), locu\xE7\xE3o comercial realista e dire\xE7\xE3o de movimento de c\xE2mera ('zoom-in', 'pan-left', 'pan-right', 'zoom-out').`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              hook: { type: Type.STRING },
              musicMood: { type: Type.STRING },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sceneNumber: { type: Type.INTEGER },
                    caption: { type: Type.STRING },
                    voiceover: { type: Type.STRING },
                    motion: { type: Type.STRING },
                    durationSec: { type: Type.INTEGER }
                  }
                }
              }
            }
          }
        }
      });
      const parsed = JSON.parse((response.text ?? "{}").trim());
      sendJson(res, 200, parsed);
      return true;
    } catch (err) {
      sendJson(res, 500, {
        error: extractGeminiErrorMessage(
          err,
          "Erro ao gerar roteiro cinematogr\xE1fico."
        )
      });
      return true;
    }
  }
  if (method === "POST" && pathname === "/api/ai/virtual-tour") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    try {
      const body = await readJsonBody(req);
      const property = body.property;
      if (!property?.title) {
        sendJson(res, 400, { error: "Dados do im\xF3vel s\xE3o obrigat\xF3rios." });
        return true;
      }
      const { ai, Type } = await getGenAIClient();
      const imageParts = [];
      for (const img of (property.images || []).slice(0, 2)) {
        const part = await resolveImageAsInlinePart(img);
        if (part) imageParts.push(part);
      }
      imageParts.push({
        text: `Crie os dados completos de Visita Virtual nas 3 modalidades (Panor\xE2mico 360\xB0, Hist\xF3ria Guiada e Explorador de Hotspots) para o im\xF3vel "${property.title}" em ${property.neighborhood}, Bras\xEDlia - DF, da Im\xF3vel Ici (@imovel_ici).
Posicione de 3 a 4 hotspots com coordenadas percentuais x (15 a 85) e y (20 a 80), roomLabel curto, t\xEDtulo e descri\xE7\xE3o real\xEDstica dos ambientes e localiza\xE7\xE3o em Bras\xEDlia - DF.`
      });
      const response = await generateContentResilient(ai, {
        contents: { parts: imageParts },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              panoramicSceneTitle: { type: Type.STRING },
              panoramicHighlights: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              chapters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    narration: { type: Type.STRING },
                    cameraHint: { type: Type.STRING },
                    imageIndex: { type: Type.INTEGER },
                    durationSec: { type: Type.INTEGER }
                  }
                }
              },
              hotspots: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    x: { type: Type.NUMBER },
                    y: { type: Type.NUMBER },
                    title: { type: Type.STRING },
                    description: { type: Type.STRING },
                    roomLabel: { type: Type.STRING },
                    imageIndex: { type: Type.INTEGER }
                  }
                }
              }
            }
          }
        }
      });
      const parsed = JSON.parse((response.text ?? "{}").trim());
      sendJson(res, 200, parsed);
      return true;
    } catch (err) {
      sendJson(res, 500, {
        error: extractGeminiErrorMessage(err, "Erro ao gerar Visita Virtual.")
      });
      return true;
    }
  }
  if (method === "POST" && pathname === "/api/ai/generate-description") {
    const session = requireAdminSession(req, res);
    if (!session) return true;
    try {
      const body = await readJsonBody(req);
      const property = body.property;
      if (!property?.title) {
        sendJson(res, 400, { error: "Dados do im\xF3vel s\xE3o obrigat\xF3rios." });
        return true;
      }
      const { ai, Type } = await getGenAIClient();
      const response = await generateContentResilient(ai, {
        contents: `Escreva textos comerciais profissionais e sem clich\xEAs exagerados para a Im\xF3vel Ici \u2014 Im\xF3vel Aqui (@imovel_ici), credenciada Quadraimob, focada em oportunidades reais de venda e lan\xE7amentos em Bras\xEDlia - DF.
Dados do im\xF3vel:
T\xEDtulo: ${property.title}
Tipo: ${property.propertyType} | Finalidade: ${property.transactionType}
Regi\xE3o/Bairro: ${property.neighborhood} | Refer\xEAncia: ${property.regionHighlight || "Bras\xEDlia - DF"}
\xC1rea: ${property.areaSqm} m\xB2 | Quartos: ${property.bedrooms} | Su\xEDtes: ${property.suites} | Banheiros: ${property.bathrooms} | Vagas: ${property.parkingSpaces}
Mobiliado: ${property.furnished ? "Sim" : "N\xE3o"} | Lazer Completo: ${property.fullLeisure ? "Sim" : "N\xE3o"}
Diferenciais: ${(property.features || []).join(", ")}

N\xE3o invente telefones al\xE9m de (61) 98448-1401, n\xE3o invente nomes de outros corretores ou depoimentos. Retorne JSON com subtitle (1 frase), portalDescription (2 a 3 par\xE1grafos refinados), instagramCaption (texto pronto para Instagram com hashtags de Bras\xEDlia/DF e men\xE7\xE3o a @imovel_ici / Credenciada Quadraimob) e seoKeywords.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              subtitle: { type: Type.STRING },
              portalDescription: { type: Type.STRING },
              instagramCaption: { type: Type.STRING },
              seoKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            }
          }
        }
      });
      const parsed = JSON.parse((response.text ?? "{}").trim());
      sendJson(res, 200, parsed);
      return true;
    } catch (err) {
      sendJson(res, 500, {
        error: extractGeminiErrorMessage(
          err,
          "Erro ao gerar descri\xE7\xE3o comercial."
        )
      });
      return true;
    }
  }
  if (method === "POST" && pathname === "/api/assistant/chat") {
    const body = await readJsonBody(req);
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 500) : "";
    const tenantId = isValidId(body.tenantId) ? body.tenantId : DEFAULT_TENANT_ID;
    if (!message) {
      sendJson(res, 400, { error: "Digite sua d\xFAvida para continuar." });
      return true;
    }
    const store = getStore();
    const tenant = store.tenants[tenantId] || store.tenants[DEFAULT_TENANT_ID] || DEFAULT_TENANT_CONFIG;
    const assistantName = tenant.assistantName || "Sofia";
    try {
      const { ai } = await getGenAIClient();
      const response = await generateContentResilient(ai, {
        contents: `Pergunta do cliente: "${message}"`,
        config: {
          systemInstruction: `Voc\xEA \xE9 ${assistantName}, assistente virtual da ${tenant.companyName} (${tenant.slogan}, CRECI ${tenant.creci}).
Responda em portugu\xEAs do Brasil de forma objetiva, acolhedora e simples (m\xE1ximo 2 a 3 frases curtas).
Fatos oficiais que voc\xEA conhece:
- Atua\xE7\xE3o: vendas e loca\xE7\xF5es em ${tenant.city}.
- Regi\xF5es principais: ${tenant.regions.join(", ")}.
- Tipos de im\xF3veis: apartamentos residenciais (venda e aluguel), apartamentos mobiliados, lojas e im\xF3veis comerciais, op\xE7\xF5es com ou sem vaga de garagem e condom\xEDnios com lazer completo.
- Nunca invente telefones, endere\xE7os, nomes de corretores ou pre\xE7os espec\xEDficos que n\xE3o foram perguntados.
- Sempre convide o cliente a continuar o atendimento pelas redes sociais oficiais (Instagram ou WhatsApp) usando os bot\xF5es exibidos logo abaixo da sua mensagem.`
        }
      });
      sendJson(res, 200, {
        reply: response.text?.trim() || `Ol\xE1! Aqui \xE9 a ${assistantName}, da ${tenant.companyName}. Posso te ajudar com im\xF3veis em Bras\xEDlia - DF \u2014 fale direto pelo WhatsApp (61) 98448-1401 ou Instagram @imovel_ici.`
      });
      return true;
    } catch (err) {
      sendJson(res, 503, {
        error: extractGeminiErrorMessage(
          err,
          "Assistente temporariamente indispon\xEDvel."
        )
      });
      return true;
    }
  }
  return false;
}

// server/apiHandler.ts
async function handleApiRequest(req, res) {
  const { pathname } = resolveRequestRoute(req);
  if (!pathname.startsWith("/api/") && !pathname.startsWith("/uploads/")) {
    return false;
  }
  if (await handleCoreApiRequest(req, res)) {
    return true;
  }
  if (await handleAiApiRequest(req, res)) {
    return true;
  }
  sendJson(res, 404, { error: "Endpoint n\xE3o encontrado." });
  return true;
}

// server/vercel-entry.ts
async function handler(req, res) {
  try {
    const handled = await handleApiRequest(req, res);
    if (!handled && !res.headersSent) {
      sendJson(res, 404, { error: "Rota API n\xE3o encontrada." });
    }
  } catch (err) {
    if (!res.headersSent) {
      sendJson(res, 500, {
        error: err instanceof Error ? err.message : "Erro interno no servidor."
      });
    }
  }
}
export {
  handler as default
};
