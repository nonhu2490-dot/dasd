import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Crown,
  Heart,
  Home,
  Instagram,
  KeyRound,
  List,
  Map as MapIcon,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Youtube,
} from 'lucide-react';
import type {
  Development,
  LandingPage,
  Property,
  PropertyFilters,
  TenantConfig,
} from '../types/realEstate';
import { HERO_FALLBACK_IMAGE } from '../data/defaults';
import { buildWhatsAppLink, formatBRL } from '../lib/formatters';
import { PropertyCard } from '../components/PropertyCard';
import { LeadForm } from '../components/LeadForm';
import { SafeImage } from '../components/SafeImage';
import { BrandLogo } from '../components/BrandLogo';
import { DfRegionMap } from '../components/DfRegionMap';

interface HomePageProps {
  tenant: TenantConfig;
  properties: Property[];
  developments: Development[];
  landingPages: LandingPage[];
  onNavigate: (path: string) => void;
  onQuickSearch: (partial: Partial<PropertyFilters>) => void;
}

type SearchTab = 'venda' | 'lancamento' | 'pronto' | 'mcmv';
type ListingFilterTab =
  | 'todos'
  | 'Noroeste'
  | 'pronto'
  | 'alto_padrao'
  | 'facilitado'
  | 'favoritos';

const FAVORITES_KEY = 'imovel_ici_favorites_v1';

const STAGE_LABELS: Record<Development['stage'], string> = {
  lancamento: 'Lançamento',
  em_obras: 'Em construção',
  pronto: 'Pronto para morar',
};

export function HomePage({
  tenant,
  properties,
  developments,
  landingPages,
  onNavigate,
  onQuickSearch,
}: HomePageProps) {
  // DFimóveis Multi-Tab Search Hub State
  const [searchTab, setSearchTab] = useState<SearchTab>('venda');
  const [propType, setPropType] = useState<PropertyFilters['propertyType']>('todos');
  const [region, setRegion] = useState('');
  const [minBeds, setMinBeds] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [keyword, setKeyword] = useState('');

  // Quick Showcase Tab & Favorites (localStorage)
  const [listingTab, setListingTab] = useState<ListingFilterTab>('todos');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Regions section view toggle (Classic DFimóveis List vs Interactive SVG Map)
  const [regionView, setRegionView] = useState<'lista' | 'mapa'>('lista');

  // Interactive Financial Planner State (Banco/MCMV vs Plano Direto 72x)
  const [simMode, setSimMode] = useState<'financiamento' | 'direto72'>('financiamento');
  const [simValue, setSimValue] = useState(591000);
  const [simDownPct, setSimDownPct] = useState(20);
  const [simYears, setSimYears] = useState(30);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const publishedProps = properties.filter((p) => p.published);
  const publishedDevs = developments.filter((d) => d.published);

  const filteredShowcase = publishedProps.filter((p) => {
    if (listingTab === 'favoritos') return favorites.includes(p.id);
    if (listingTab === 'Noroeste') return p.neighborhood === 'Noroeste';
    if (listingTab === 'alto_padrao') return p.salePrice >= 1000000;
    if (listingTab === 'facilitado') return p.salePrice <= 600000;
    if (listingTab === 'pronto')
      return (
        p.description.toLowerCase().includes('pronto') ||
        p.subtitle.toLowerCase().includes('pronto') ||
        p.features.some((f) => f.toLowerCase().includes('pronto'))
      );
    return true;
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTab === 'lancamento') {
      onNavigate('/empreendimentos');
      return;
    }
    let queryTerm = keyword.trim();
    let effectiveMax = maxPrice;
    if (searchTab === 'mcmv' && !queryTerm && effectiveMax === 0) {
      effectiveMax = 300000;
    }
    if (searchTab === 'pronto' && !queryTerm) {
      queryTerm = 'pronto';
    }
    onQuickSearch({
      transactionType: 'venda',
      propertyType: propType,
      neighborhood: region,
      minBedrooms: minBeds,
      maxPrice: effectiveMax,
      query: queryTerm,
    });
    onNavigate('/imoveis');
  };

  const handleRegionExplore = (reg: string) => {
    const matchingLp = landingPages.find(
      (lp) => lp.published && lp.targetRegion.toLowerCase() === reg.toLowerCase()
    );
    if (matchingLp) {
      onNavigate(`/lp/${matchingLp.slug}`);
    } else {
      onQuickSearch({ neighborhood: reg });
      onNavigate('/imoveis');
    }
  };

  // Calculations
  const financedAmount = simValue * (1 - simDownPct / 100);
  const monthlyRate = 0.0085;
  const totalMonths = simYears * 12;
  const estimatedInstallment =
    totalMonths > 0
      ? (financedAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalMonths))
      : 0;

  const sinalTotal = simValue * 0.24;
  const semestraisTotal = simValue * 0.18;
  const saldoMensal = simValue - sinalTotal - semestraisTotal;
  const parcelaMensal72 = saldoMensal / 72;
  const parcelaSemestral12 = semestraisTotal / 12;

  const whatsappUrl = buildWhatsAppLink(
    tenant.whatsapp,
    `Olá! Vim pelo site da ${tenant.companyName} (@imovel_ici) e gostaria de atendimento sobre imóveis no DF.`
  );

  return (
    <div className="bg-[#F4F6F9] overflow-x-clip">
      {/* 1. HERO PORTAL DE BUSCA (Estrutura fiel ao DFimóveis) */}
      <section className="relative bg-[#002F5F] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_FALLBACK_IMAGE}
            alt="Panorama de Brasília e Setor Noroeste — Distrito Federal"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: tenant.themeTokens.heroGradient }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-6">
          <div className="max-w-3xl mx-auto text-center space-y-2.5">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-balance drop-shadow-sm">
              Encontre o seu imóvel no Distrito Federal
            </h1>
            <p className="text-sm sm:text-base text-slate-100/95 font-medium">
              {tenant.companyName} · {tenant.slogan} · {tenant.creci} · {tenant.phone}
            </p>
          </div>

          {/* Card Branco Central de Busca (assinatura visual do DFimóveis) */}
          <div className="max-w-6xl mx-auto">
            {/* Abas encostadas no topo do card branco */}
            <div className="flex items-end gap-1 pl-0 sm:pl-2 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'venda', label: 'Venda' },
                  { id: 'lancamento', label: 'Imóvel Novo' },
                  { id: 'pronto', label: 'Pronto para Morar' },
                  { id: 'mcmv', label: 'Minha Casa Minha Vida' },
                ] as const
              ).map((tab) => {
                const isActive = searchTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSearchTab(tab.id)}
                    className={`px-3.5 sm:px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-bold rounded-t-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#004488] border-t-[3px] border-t-[#F58220] shadow-xs'
                        : 'bg-[#002F5F]/75 text-white hover:bg-[#004488] backdrop-blur-xs'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Corpo branco com filtros hierárquicos DFimóveis */}
            <div className="bg-white text-[#1A2B44] rounded-b-lg rounded-tr-lg shadow-2xl border border-[#DCE3EC]">
              <form
                onSubmit={handleSearchSubmit}
                className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end"
              >
                <label className="lg:col-span-3 space-y-1 block">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#52657E] block">
                    Cidade / Região (DF)
                  </span>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full h-11 px-3 text-sm font-medium bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#004488] focus:ring-1 focus:ring-[#004488]"
                  >
                    <option value="">Todas as regiões do DF</option>
                    {tenant.regions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="lg:col-span-2 space-y-1 block">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#52657E] block">
                    Tipo de Imóvel
                  </span>
                  <select
                    value={propType}
                    onChange={(e) =>
                      setPropType(e.target.value as PropertyFilters['propertyType'])
                    }
                    className="w-full h-11 px-3 text-sm font-medium bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#004488] focus:ring-1 focus:ring-[#004488]"
                  >
                    <option value="todos">Todos os tipos</option>
                    <option value="apartamento">Apartamento</option>
                    <option value="studio">1 Quarto / Studio</option>
                    <option value="casa">Casa</option>
                    <option value="comercial">Comercial</option>
                    <option value="terreno">Lote / Terreno</option>
                  </select>
                </label>

                <label className="lg:col-span-2 space-y-1 block">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#52657E] block">
                    Quartos
                  </span>
                  <select
                    value={minBeds}
                    onChange={(e) => setMinBeds(Number(e.target.value))}
                    className="w-full h-11 px-3 text-sm font-medium bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#004488] focus:ring-1 focus:ring-[#004488]"
                  >
                    <option value={0}>Indiferente</option>
                    <option value={1}>1+ quarto</option>
                    <option value={2}>2+ quartos</option>
                    <option value={3}>3+ quartos</option>
                    <option value={4}>4+ quartos</option>
                  </select>
                </label>

                <label className="lg:col-span-2 space-y-1 block">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#52657E] block">
                    Valor até
                  </span>
                  <select
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full h-11 px-3 text-sm font-medium bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#004488] focus:ring-1 focus:ring-[#004488]"
                  >
                    <option value={0}>Sem limite</option>
                    <option value={300000}>Até R$ 300 mil</option>
                    <option value={600000}>Até R$ 600 mil</option>
                    <option value={1000000}>Até R$ 1 milhão</option>
                    <option value={2000000}>Até R$ 2 milhões</option>
                  </select>
                </label>

                <div className="lg:col-span-3 flex gap-2">
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Edifício ou bairro..."
                    aria-label="Edifício ou palavra-chave"
                    className="flex-1 min-w-0 h-11 px-3 text-sm bg-white border border-[#CBD5E1] rounded-md focus:outline-none focus:border-[#004488] focus:ring-1 focus:ring-[#004488]"
                  />
                  <button
                    type="submit"
                    className="btn-shimmer h-11 px-5 inline-flex items-center justify-center gap-1.5 text-sm font-extrabold uppercase tracking-wide rounded-md bg-[#F58220] text-white hover:bg-[#DE6F10] transition-colors whitespace-nowrap shrink-0 shadow-sm cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    Buscar
                  </button>
                </div>
              </form>

              {/* Atalhos rápidos dentro da barra de busca (padrão DFimóveis) */}
              <div className="px-4 sm:px-5 py-2.5 bg-[#F8FAFC] border-t border-[#E6ECF3] rounded-b-lg flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                <span className="font-bold text-[#52657E]">Mais buscados:</span>
                {[
                  { label: 'Noroeste', action: () => handleRegionExplore('Noroeste') },
                  {
                    label: 'Venice Park (72x)',
                    action: () => onNavigate('/imovel/venice-park-apto-205d-pronto'),
                  },
                  { label: 'Guará II', action: () => handleRegionExplore('Guará II') },
                  { label: 'Park Sul', action: () => handleRegionExplore('Park Sul') },
                  { label: 'Sobradinho', action: () => handleRegionExplore('Sobradinho') },
                  {
                    label: 'Samambaia MCMV',
                    action: () => {
                      onQuickSearch({ neighborhood: 'Samambaia' });
                      onNavigate('/imoveis');
                    },
                  },
                  {
                    label: 'Cobertura Duplex',
                    action: () => onNavigate('/imovel/cobertura-duplex-sqnw-106-noroeste'),
                  },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={link.action}
                    className="font-semibold text-[#004488] hover:text-[#F58220] hover:underline transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BARRA DE ATALHOS POR CATEGORIA (Limpa, branca, estilo portal) */}
      <section className="bg-white border-b border-[#DCE3EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-[#E6ECF3]">
            {[
              {
                label: 'Pronto para Morar',
                icon: KeyRound,
                action: () => {
                  onQuickSearch({ query: 'pronto' });
                  onNavigate('/imoveis');
                },
              },
              {
                label: 'Imóveis Novos',
                icon: Sparkles,
                action: () => onNavigate('/empreendimentos'),
              },
              {
                label: 'Coberturas & Luxo',
                icon: Crown,
                action: () => {
                  onQuickSearch({ neighborhood: 'Noroeste' });
                  onNavigate('/imoveis');
                },
              },
              {
                label: '2 e 3 Quartos',
                icon: Building2,
                action: () => {
                  onQuickSearch({ minBedrooms: 2 });
                  onNavigate('/imoveis');
                },
              },
              {
                label: 'MCMV / Até 300 mil',
                icon: Home,
                action: () => {
                  onQuickSearch({ maxPrice: 300000 });
                  onNavigate('/imoveis');
                },
              },
              {
                label: 'Plano Direto 72x',
                icon: Calculator,
                action: () => {
                  setSimMode('direto72');
                  document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
                },
              },
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={cat.action}
                  className="group py-4 px-3 flex items-center justify-center gap-2.5 text-center hover:bg-[#F4F6F9] transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#004488] group-hover:text-[#F58220] transition-colors shrink-0" />
                  <span className="text-xs font-bold text-[#1A2B44] group-hover:text-[#004488] whitespace-nowrap">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. IMÓVEIS EM DESTAQUE (Grade classificados DFimóveis + Favoritos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#DCE3EC] pb-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A2B44]">
              Imóveis em Destaque no DF
            </h2>
            <p className="text-sm text-[#52657E] mt-0.5 tabular-nums">
              {publishedProps.length} oportunidades selecionadas pela Imóvel Ici (@imovel_ici)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'todos', label: 'Todos' },
                { id: 'Noroeste', label: 'Noroeste' },
                { id: 'pronto', label: 'Prontos' },
                { id: 'alto_padrao', label: 'Alto Padrão' },
                { id: 'facilitado', label: 'Facilitados' },
                {
                  id: 'favoritos',
                  label: `Favoritos${favorites.length > 0 ? ` (${favorites.length})` : ''}`,
                },
              ] as const
            ).map((tab) => {
              const active = listingTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setListingTab(tab.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#004488] text-white border-[#004488]'
                      : 'bg-white text-[#334155] border-[#DCE3EC] hover:border-[#004488] hover:text-[#004488]'
                  }`}
                >
                  {tab.id === 'favoritos' && (
                    <Heart className={`w-3 h-3 ${active ? 'fill-current' : 'text-[#F58220]'}`} />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={listingTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {filteredShowcase.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredShowcase.slice(0, 9).map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    whatsapp={tenant.whatsapp}
                    isFavorite={favorites.includes(property.id)}
                    onToggleFavorite={toggleFavorite}
                    onSelect={(slug) => onNavigate(`/imovel/${slug}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#DCE3EC] rounded-lg p-10 text-center space-y-2">
                <p className="font-display text-lg font-bold text-[#1A2B44]">
                  {listingTab === 'favoritos'
                    ? 'Você ainda não salvou nenhum imóvel nos favoritos.'
                    : 'Nenhum imóvel encontrado nesta categoria.'}
                </p>
                <p className="text-xs text-[#52657E]">
                  {listingTab === 'favoritos'
                    ? 'Clique no ícone de coração nos imóveis para salvá-los aqui.'
                    : 'Experimente selecionar outra aba ou ver o catálogo completo.'}
                </p>
                <button
                  type="button"
                  onClick={() => setListingTab('todos')}
                  className="mt-2 px-4 py-2 text-xs font-bold rounded-md bg-[#004488] text-white cursor-pointer"
                >
                  Ver todos os imóveis
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => {
              onQuickSearch({
                transactionType: 'todos',
                propertyType: 'todos',
                neighborhood: '',
                maxPrice: 0,
                query: '',
              });
              onNavigate('/imoveis');
            }}
            className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#004488] text-white text-sm font-bold hover:bg-[#002F5F] transition-colors shadow-xs cursor-pointer"
          >
            Ver todos os imóveis ({publishedProps.length})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 4. IMÓVEIS NOVOS & LANÇAMENTOS (Faixa alternada estilo DFimóveis) */}
      <section className="bg-[#EEF3F9] border-y border-[#DCE3EC] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A2B44]">
                Imóveis Novos & Lançamentos
              </h2>
              <p className="text-sm text-[#52657E] mt-0.5">
                Empreendimentos diretos com tabela de construtora — Credenciada Quadraimob
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/empreendimentos')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#004488] hover:text-[#F58220] transition-colors whitespace-nowrap cursor-pointer"
            >
              Ver todos os lançamentos
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {publishedDevs.slice(0, 4).map((dev) => (
              <article
                key={dev.id}
                onClick={() => onNavigate('/empreendimentos')}
                className="group cursor-pointer bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col shadow-[0_1px_4px_rgba(0,47,95,0.06)] hover:border-[#004488]/50 hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={dev.coverImage}
                    alt={dev.name}
                    fallbackLabel={dev.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#F58220] text-white text-[11px] font-bold px-2.5 py-1 rounded">
                    {STAGE_LABELS[dev.stage] || 'Em destaque'}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-[#52657E]">
                      <MapPin className="w-3 h-3 text-[#004488] shrink-0" />
                      {dev.neighborhood} · {dev.city}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#1A2B44] group-hover:text-[#004488] transition-colors">
                      {dev.name}
                    </h3>
                    <p className="text-xs text-[#52657E] line-clamp-2 leading-relaxed">
                      {dev.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('/empreendimentos');
                    }}
                    className="w-full h-9 rounded-md border border-[#004488] text-[#004488] group-hover:bg-[#004488] group-hover:text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Ver empreendimento
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRINCIPAIS REGIÕES DO DF (Grade DFimóveis + alternância para Mapa Interativo) */}
      <section id="regioes" className="bg-white border-b border-[#DCE3EC] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A2B44]">
                Busque por Região no Distrito Federal
              </h2>
              <p className="text-sm text-[#52657E] mt-0.5">
                Principais bairros e regiões administrativas atendidas pela Imóvel Ici
              </p>
            </div>

            <div className="flex items-center p-1 bg-[#F4F6F9] border border-[#DCE3EC] rounded-lg w-fit">
              <button
                type="button"
                onClick={() => setRegionView('lista')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                  regionView === 'lista'
                    ? 'bg-[#004488] text-white'
                    : 'text-[#52657E] hover:text-[#004488]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                Lista de Regiões
              </button>
              <button
                type="button"
                onClick={() => setRegionView('mapa')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold transition-colors cursor-pointer ${
                  regionView === 'mapa'
                    ? 'bg-[#004488] text-white'
                    : 'text-[#52657E] hover:text-[#004488]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                Mapa Interativo
              </button>
            </div>
          </div>

          {regionView === 'lista' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {tenant.regions.map((reg) => {
                const count = publishedProps.filter(
                  (p) => p.neighborhood.toLowerCase() === reg.toLowerCase()
                ).length;
                const prices = publishedProps
                  .filter((p) => p.neighborhood.toLowerCase() === reg.toLowerCase())
                  .map((p) => p.salePrice || p.rentPrice)
                  .filter((n) => n > 0);
                const minPrice = prices.length > 0 ? Math.min(...prices) : 0;

                return (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => handleRegionExplore(reg)}
                    className="group bg-[#F8FAFC] hover:bg-white border border-[#DCE3EC] hover:border-[#004488] rounded-lg p-4 text-left flex items-center justify-between gap-3 transition-all hover:shadow-sm cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#1A2B44] group-hover:text-[#004488] truncate">
                        {reg}
                      </p>
                      <p className="text-xs text-[#52657E] tabular-nums mt-0.5">
                        {count > 0
                          ? `${count} ${count === 1 ? 'imóvel' : 'imóveis'}${minPrice > 0 ? ` · a partir de ${formatBRL(minPrice)}` : ''}`
                          : 'Consulte oportunidades'}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#004488] group-hover:text-[#F58220] group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                );
              })}
            </div>
          ) : (
            <DfRegionMap
              properties={publishedProps}
              onExploreRegion={handleRegionExplore}
            />
          )}
        </div>
      </section>

      {/* 6. SIMULADOR DE FINANCIAMENTO / 72x + CREDIBILIDADE IMÓVEL ICI */}
      <section
        id="simulador"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        {/* Left: Simulador DF */}
        <div className="lg:col-span-5 bg-white border border-[#DCE3EC] rounded-lg p-6 space-y-5 shadow-[0_1px_4px_rgba(0,47,95,0.06)] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap border-b border-[#E6ECF3] pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#F58220]" />
                <h2 className="font-display text-lg font-extrabold text-[#1A2B44]">
                  Simulador de Financiamento
                </h2>
              </div>
              <div className="flex p-0.5 bg-[#F4F6F9] border border-[#DCE3EC] rounded-md text-xs">
                <button
                  type="button"
                  onClick={() => setSimMode('financiamento')}
                  className={`px-2.5 py-1 rounded font-bold transition-colors cursor-pointer ${
                    simMode === 'financiamento'
                      ? 'bg-[#004488] text-white'
                      : 'text-[#52657E]'
                  }`}
                >
                  Banco
                </button>
                <button
                  type="button"
                  onClick={() => setSimMode('direto72')}
                  className={`px-2.5 py-1 rounded font-bold transition-colors cursor-pointer ${
                    simMode === 'direto72'
                      ? 'bg-[#004488] text-white'
                      : 'text-[#52657E]'
                  }`}
                >
                  Direto 72x
                </button>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <label className="block space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#52657E] font-semibold">Valor do imóvel</span>
                  <span className="font-mono-tabular font-bold text-[#1A2B44]">
                    {formatBRL(simValue)}
                  </span>
                </div>
                <input
                  type="range"
                  min={220000}
                  max={3000000}
                  step={15000}
                  value={simValue}
                  onChange={(e) => setSimValue(Number(e.target.value))}
                  className="w-full accent-[#004488]"
                />
              </label>

              {simMode === 'financiamento' ? (
                <>
                  <label className="block space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#52657E] font-semibold">
                        Entrada ({simDownPct}%)
                      </span>
                      <span className="font-mono-tabular font-bold text-[#1A2B44]">
                        {formatBRL((simValue * simDownPct) / 100)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={60}
                      step={5}
                      value={simDownPct}
                      onChange={(e) => setSimDownPct(Number(e.target.value))}
                      className="w-full accent-[#004488]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-[#52657E] font-semibold">Prazo</span>
                      <span className="font-mono-tabular font-bold text-[#1A2B44]">
                        {simYears} anos
                      </span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={35}
                      step={5}
                      value={simYears}
                      onChange={(e) => setSimYears(Number(e.target.value))}
                      className="w-full accent-[#004488]"
                    />
                  </label>

                  <div className="pt-3 border-t border-[#E6ECF3] flex items-baseline justify-between">
                    <span className="text-[#52657E] font-semibold">Parcela estimada</span>
                    <span className="font-mono-tabular text-2xl font-extrabold text-[#004488]">
                      {formatBRL(Math.round(estimatedInstallment))}
                      <span className="text-xs font-medium text-[#52657E]">/mês</span>
                    </span>
                  </div>
                </>
              ) : (
                <div className="bg-[#F4F6F9] border border-[#DCE3EC] rounded-lg p-3.5 space-y-2 tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-[#52657E]">Sinal (24% em 2x)</span>
                    <span className="font-bold text-[#1A2B44]">
                      {formatBRL(Math.round(sinalTotal))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52657E]">72x mensais estimadas</span>
                    <span className="font-extrabold text-[#004488]">
                      {formatBRL(Math.round(parcelaMensal72))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52657E]">12x semestrais</span>
                    <span className="font-bold text-[#1A2B44]">
                      {formatBRL(Math.round(parcelaSemestral12))}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#52657E] pt-1">
                    Simulação inspirada nos planos diretos Venice Park / Demartini. Valores
                    sujeitos à tabela vigente.
                  </p>
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onQuickSearch({
                transactionType: 'venda',
                maxPrice: simValue + 100000,
              });
              onNavigate('/imoveis');
            }}
            className="btn-shimmer w-full h-10 text-xs font-bold rounded-md bg-[#F58220] text-white hover:bg-[#DE6F10] transition-colors cursor-pointer"
          >
            Buscar imóveis até {formatBRL(simValue + 100000)}
          </button>
        </div>

        {/* Right: Credenciada Quadraimob & Official Info */}
        <div className="lg:col-span-7 bg-white border border-[#DCE3EC] rounded-lg p-6 shadow-[0_1px_4px_rgba(0,47,95,0.06)] flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 border-b border-[#E6ECF3] pb-4">
              <BrandLogo
                src={tenant.logoUrl}
                alt={tenant.companyName}
                className="h-14 w-14 rounded-lg border border-[#DCE3EC]"
              />
              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#1A2B44]">
                  <span className="text-[#004488]">Imóvel</span>
                  <span className="text-[#F58220]">Ici</span> — Imóvel Aqui
                </h2>
                <p className="text-xs font-bold text-[#52657E]">
                  {tenant.slogan} · {tenant.creci} · Brasília - DF
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Credenciada Quadraimob',
                  body: 'Acesso direto a tabelas de construtoras e unidades exclusivas em Brasília.',
                },
                {
                  title: 'Do MCMV ao Alto Padrão',
                  body: 'De 1 quarto em frente ao metrô em Samambaia a coberturas no Setor Noroeste.',
                },
                {
                  title: 'Planos Facilitados em até 72x',
                  body: 'Condições diretas com sinal + mensais + semestrais em empreendimentos selecionados.',
                },
                {
                  title: 'Atendimento Direto @imovel_ici',
                  body: 'Suporte rápido via WhatsApp (61) 98448-1401 e vídeos completos no YouTube.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-[#F8FAFC] border border-[#E6ECF3] rounded-md p-3.5 space-y-1"
                >
                  <p className="flex items-center gap-1.5 text-sm font-bold text-[#004488]">
                    <CheckCircle2 className="w-4 h-4 text-[#F58220] shrink-0" />
                    {item.title}
                  </p>
                  <p className="text-xs text-[#52657E] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md bg-[#25D366] text-white text-xs font-bold hover:opacity-95 transition-opacity"
              >
                <Phone className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            )}
            <a
              href="tel:+5561984481401"
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md border border-[#DCE3EC] bg-white text-[#1A2B44] text-xs font-bold hover:border-[#004488] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#004488]" />
              Ligar Agora
            </a>
            <a
              href={tenant.instagramUrl || 'https://www.instagram.com/imovel_ici/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md border border-[#DCE3EC] bg-white text-[#1A2B44] text-xs font-bold hover:border-[#004488] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-600" />
              Instagram
            </a>
            <a
              href={
                tenant.youtubeUrl ||
                'https://www.youtube.com/@imovel_ici?si=0WYL4kD47slpgGZQ'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-10 rounded-md border border-[#DCE3EC] bg-white text-[#1A2B44] text-xs font-bold hover:border-[#004488] transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-red-600" />
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* 7. CONTATO DIRETO / LEAD FORM */}
      <section id="contato" className="bg-white border-t border-[#DCE3EC] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A2B44] text-balance">
              Fale direto com a Imóvel Ici e receba as melhores opções
            </h2>
            <p className="text-sm text-[#52657E] leading-relaxed">
              Quer agendar visita, receber fotos, plantas ou consultar a tabela atualizada
              de imóveis no Noroeste, Guará II, Park Sul, Águas Claras, Sobradinho,
              Samambaia, Ceilândia ou Taguatinga? Envie sua mensagem.
            </p>
            <div className="pt-2 space-y-2 text-sm font-semibold text-[#1A2B44]">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F58220]" />
                {tenant.phone || '(61) 98448-1401'}
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-[#004488]" />
                @imovel_ici
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadForm
              tenant={tenant}
              sourcePage="/"
              heading="Receber opções no seu WhatsApp"
              subheading="Retorno rápido e direto da equipe Imóvel Ici (@imovel_ici · Credenciada Quadraimob)."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
