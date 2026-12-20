import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import type { Property } from '../types/realEstate';
import { formatBRL } from '../lib/formatters';

interface RegionMeta {
  name: string;
  x: number;
  y: number;
  summary: string;
  highlight: string;
}

const DF_REGIONS: RegionMeta[] = [
  {
    name: 'Noroeste',
    x: 56,
    y: 31,
    summary: 'Bairro planejado e sustentável ao lado do Parque Burle Marx, referência em alto padrão.',
    highlight: 'Coberturas e aptos de alto padrão',
  },
  {
    name: 'Sobradinho',
    x: 72,
    y: 19,
    summary: 'Qualidade de vida na região serrana do DF com condomínios modernos e vista ampla.',
    highlight: 'Prontos de 2 e 3 quartos',
  },
  {
    name: 'Park Sul',
    x: 52,
    y: 49,
    summary: 'Ao lado do ParkShopping, localização estratégica e condomínios clube sofisticados.',
    highlight: '3 e 4 quartos de alto padrão',
  },
  {
    name: 'Guará II',
    x: 42,
    y: 48,
    summary: 'Tradição residencial junto ao Parque Bosque dos Eucaliptos e fácil acesso ao Plano.',
    highlight: 'Lazer completo pronto para morar',
  },
  {
    name: 'Águas Claras',
    x: 34,
    y: 55,
    summary: 'Forte liquidez vertical com resorts residenciais e planos diretos em 72x.',
    highlight: 'Venice Park · Plano 72x',
  },
  {
    name: 'Taguatinga',
    x: 24,
    y: 48,
    summary: 'Polo comercial consolidado com novos pré-lançamentos entre natureza e conveniência.',
    highlight: 'Pré-lançamento Lauro Taguatinga',
  },
  {
    name: 'Ceilândia',
    x: 16,
    y: 40,
    summary: 'Localização estratégica ao lado do CAD-DF com parcelas acessíveis.',
    highlight: 'Residencial Vitta · QNM 29',
  },
  {
    name: 'Samambaia',
    x: 20,
    y: 66,
    summary: 'Alta mobilidade junto ao metrô com oportunidades Minha Casa Minha Vida.',
    highlight: 'Edifício Viseu · Metrô Furnas',
  },
];

interface DfRegionMapProps {
  properties: Property[];
  onExploreRegion: (regionName: string) => void;
}

export function DfRegionMap({ properties, onExploreRegion }: DfRegionMapProps) {
  const [selectedName, setSelectedName] = useState<string>('Noroeste');
  const active = DF_REGIONS.find((r) => r.name === selectedName) || DF_REGIONS[0];

  const matchingProps = properties.filter(
    (p) => p.published && p.neighborhood.toLowerCase() === active.name.toLowerCase()
  );
  const minPrice =
    matchingProps.length > 0
      ? Math.min(...matchingProps.map((p) => p.salePrice || p.rentPrice).filter((n) => n > 0))
      : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Interactive Stylized Map of Brasília / DF */}
      <div className="lg:col-span-7 relative bg-[#002F5F] rounded-lg p-5 sm:p-6 overflow-hidden border border-[#104173] min-h-[360px] flex flex-col justify-between shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 52% 40%, rgba(0,102,204,0.65), transparent 60%), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 40px 40px, 40px 40px',
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F5A65B]">
              Mapa Interativo · Distrito Federal
            </p>
            <p className="text-sm text-slate-200 mt-0.5">
              Clique em uma região para ver as oportunidades disponíveis
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-slate-300 hidden sm:inline">
            8 regiões atendidas
          </span>
        </div>

        {/* SVG Abstract DF Shape + Interactive Pins */}
        <div className="relative flex-1 min-h-[260px] my-3">
          <svg
            viewBox="0 0 100 84"
            className="w-full h-full max-h-[300px]"
            aria-label="Mapa esquemático das regiões do Distrito Federal"
          >
            {/* Stylized DF polygon */}
            <path
              d="M 8 28 L 32 10 L 84 12 L 92 48 L 78 76 L 14 74 L 6 50 Z"
              fill="rgba(0, 68, 136, 0.36)"
              stroke="rgba(147, 197, 253, 0.5)"
              strokeWidth="0.6"
            />
            {/* Stylized Lago Paranoá silhouette */}
            <path
              d="M 62 32 C 68 34, 72 44, 66 52 C 61 50, 60 40, 62 32 Z"
              fill="rgba(56, 189, 248, 0.25)"
              stroke="rgba(125, 211, 252, 0.45)"
              strokeWidth="0.4"
            />
            {/* Connecting lines from Plano Piloto / Noroeste hub */}
            {DF_REGIONS.map((reg) => (
              <line
                key={`line-${reg.name}`}
                x1={56}
                y1={31}
                x2={reg.x}
                y2={reg.y}
                stroke={
                  selectedName === reg.name
                    ? 'rgba(245, 130, 32, 0.9)'
                    : 'rgba(148, 163, 184, 0.22)'
                }
                strokeWidth={selectedName === reg.name ? '0.6' : '0.3'}
                strokeDasharray="1.5 1.5"
              />
            ))}
          </svg>

          {DF_REGIONS.map((reg) => {
            const isSelected = selectedName === reg.name;
            return (
              <button
                key={reg.name}
                type="button"
                onClick={() => setSelectedName(reg.name)}
                style={{ left: `${reg.x}%`, top: `${reg.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#F58220] text-white scale-110 shadow-[0_0_18px_rgba(245,130,32,0.55)] z-20'
                    : 'bg-white/95 text-[#1A2B44] hover:bg-white hover:scale-105 shadow-md z-10'
                }`}
              >
                <MapPin className="w-3 h-3 shrink-0" />
                <span>{reg.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Region Detail Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#F8FAFC] border border-[#DCE3EC] rounded-lg p-6 sm:p-7 shadow-[0_1px_4px_rgba(0,47,95,0.06)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F58220]">
                Região em Destaque · Brasília - DF
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1A2B44]">
                {active.name}
              </h3>
              <p className="text-sm text-[#52657E] leading-relaxed">
                {active.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#DCE3EC]">
              <div>
                <p className="text-xs text-[#52657E]">Imóveis no catálogo</p>
                <p className="font-mono-tabular text-2xl font-extrabold text-[#004488] mt-0.5">
                  {matchingProps.length > 0 ? matchingProps.length : 'Sob consulta'}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#52657E]">A partir de</p>
                <p className="font-mono-tabular text-lg font-bold text-[#1A2B44] mt-1">
                  {minPrice > 0 ? formatBRL(minPrice) : 'Consulte'}
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold text-[#1A2B44]">Perfil principal</p>
              <p className="text-sm text-[#52657E]">{active.highlight}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="pt-5 space-y-3">
          <button
            type="button"
            onClick={() => onExploreRegion(active.name)}
            className="btn-shimmer w-full h-11 inline-flex items-center justify-center gap-2 rounded-md bg-[#F58220] text-white text-sm font-bold hover:bg-[#DE6F10] transition-colors cursor-pointer"
          >
            Ver imóveis em {active.name}
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap gap-1.5">
            {DF_REGIONS.map((reg) => (
              <button
                key={`chip-${reg.name}`}
                type="button"
                onClick={() => setSelectedName(reg.name)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors cursor-pointer ${
                  selectedName === reg.name
                    ? 'bg-[#004488] text-white'
                    : 'bg-white border border-[#DCE3EC] text-[#52657E] hover:text-[#004488] hover:border-[#004488]'
                }`}
              >
                {reg.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
