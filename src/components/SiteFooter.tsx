import { Instagram, Phone, Youtube } from 'lucide-react';
import type { LandingPage, PropertyFilters, TenantConfig } from '../types/realEstate';
import { buildWhatsAppLink } from '../lib/formatters';
import { BrandLogo } from './BrandLogo';

interface SiteFooterProps {
  tenant: TenantConfig;
  landingPages: LandingPage[];
  onNavigate: (path: string) => void;
  onQuickSearch?: (partial: Partial<PropertyFilters>) => void;
  onReplayIntro?: () => void;
}

export function SiteFooter({
  tenant,
  landingPages,
  onNavigate,
  onQuickSearch,
  onReplayIntro,
}: SiteFooterProps) {
  const waUrl = buildWhatsAppLink(
    tenant.whatsapp,
    `Olá! Vim pelo rodapé do site ${tenant.companyName} (@imovel_ici).`
  );

  const filterAndGo = (partial: Partial<PropertyFilters>) => {
    if (onQuickSearch) {
      onQuickSearch(partial);
    }
    onNavigate('/imoveis');
  };

  return (
    <footer className="bg-[#002F5F] text-white border-t-[4px] border-t-[#F58220]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9">
        {/* Column 1: Brand & Contact */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <BrandLogo
              src={tenant.logoUrl}
              alt={tenant.companyName}
              tone="on-dark"
              className="h-12 w-12 shrink-0 rounded-md"
            />
            <div>
              <p className="font-display text-2xl font-extrabold leading-tight">
                <span className="text-white">Imóvel</span>
                <span className="text-[#F58220]">Ici</span>
              </p>
              <p className="text-xs text-slate-300 font-medium">
                {tenant.slogan} · {tenant.creci}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
            Portal de vendas de imóveis prontos, lançamentos, coberturas e unidades
            Minha Casa Minha Vida em {tenant.city} e regiões do Distrito Federal.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#25D366] text-white text-xs font-bold hover:opacity-95 transition-opacity"
              >
                <Phone className="w-3.5 h-3.5" />
                {tenant.phone || '(61) 98448-1401'}
              </a>
            )}
            <a
              href={tenant.instagramUrl || 'https://www.instagram.com/imovel_ici/'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              @imovel_ici
            </a>
            <a
              href={
                tenant.youtubeUrl || 'https://www.youtube.com/@imovel_ici?si=0WYL4kD47slpgGZQ'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
              YouTube
            </a>
          </div>
        </div>

        {/* Column 2: DF Regions SEO Links */}
        <div className="lg:col-span-3 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F5A65B]">
            Imóveis por Região (DF)
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            {tenant.regions.map((reg) => (
              <li key={reg}>
                <button
                  type="button"
                  onClick={() => filterAndGo({ neighborhood: reg })}
                  className="hover:text-[#F58220] transition-colors cursor-pointer text-left"
                >
                  Imóveis em {reg}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Property Types & Intent */}
        <div className="lg:col-span-2 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F5A65B]">
            Categorias
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            <li>
              <button
                type="button"
                onClick={() => filterAndGo({ transactionType: 'venda' })}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Todos os imóveis
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/empreendimentos')}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Imóveis Novos & Lançamentos
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => filterAndGo({ query: 'pronto' })}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Prontos para morar
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => filterAndGo({ maxPrice: 600000 })}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Minha Casa Minha Vida (até R$ 600 mil)
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => filterAndGo({ minBedrooms: 3 })}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Apartamentos 3+ quartos
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => filterAndGo({ neighborhood: 'Noroeste' })}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Coberturas & Alto padrão
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Institutional & Guides */}
        <div className="lg:col-span-3 space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#F5A65B]">
            Institucional & Guias
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/sobre')}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Quem somos — Imóvel Ici
              </button>
            </li>
            {landingPages
              .filter((lp) => lp.published)
              .slice(0, 3)
              .map((lp) => (
                <li key={lp.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/lp/${lp.slug}`)}
                    className="text-left hover:text-[#F58220] transition-colors cursor-pointer"
                  >
                    {lp.title}
                  </button>
                </li>
              ))}
            <li>
              <button
                type="button"
                onClick={() => onNavigate('/privacidade')}
                className="hover:text-[#F58220] transition-colors cursor-pointer"
              >
                Política de Privacidade (LGPD)
              </button>
            </li>
            <li className="pt-2 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={onReplayIntro}
                  className="underline hover:text-white transition-colors cursor-pointer"
                >
                  Rever abertura
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('/admin')}
                className="underline hover:text-white transition-colors cursor-pointer"
              >
                Acesso do Corretor (Admin)
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#104173] bg-[#001F3F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-300">
          <span>
            © {new Date().getFullYear()} {tenant.companyName} (@imovel_ici) · {tenant.creci}
          </span>
          <span>Brasília — Distrito Federal · WhatsApp: {tenant.phone || '(61) 98448-1401'}</span>
        </div>
      </div>
    </footer>
  );
}
