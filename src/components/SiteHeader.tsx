import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { TenantConfig } from '../types/realEstate';
import { buildWhatsAppLink } from '../lib/formatters';
import { BrandLogo } from './BrandLogo';

interface SiteHeaderProps {
  tenant: TenantConfig;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function SiteHeader({ tenant, currentPath, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Comprar', path: '/imoveis' },
    { label: 'Imóvel Novo', path: '/empreendimentos' },
    { label: 'Regiões DF', path: '/#regioes' },
    { label: 'Sobre', path: '/sobre' },
    { label: 'Contato', path: '/#contato' },
  ];

  const whatsappUrl = buildWhatsAppLink(
    tenant.whatsapp,
    `Olá! Vim pelo site da ${tenant.companyName} (@imovel_ici) e gostaria de informações sobre imóveis no DF.`
  );

  const handleLink = (path: string) => {
    setMobileOpen(false);
    if (path === '/#contato' || path === '/#regioes') {
      const id = path.replace('/#', '');
      if (currentPath !== '/') {
        onNavigate('/');
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-t-[3px] border-t-[#004488] border-b border-b-[#DCE3EC] shadow-[0_1px_6px_rgba(0,47,95,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Classic DFimóveis split-tone wordmark */}
        <button
          type="button"
          onClick={() => handleLink('/')}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#004488] cursor-pointer"
        >
          <BrandLogo
            src={tenant.logoUrl}
            alt={tenant.companyName}
            className="h-9 w-9 shrink-0 rounded-md"
          />
          <span className="font-display text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0">
            <span className="text-[#004488]">Imóvel</span>
            <span className="text-[#F58220]">ici</span>
          </span>
        </button>

        {/* Zone 2: 5 clean single-line portal links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#334155]">
          {navItems.map((item) => {
            const active =
              item.path !== '/#contato' &&
              item.path !== '/#regioes' &&
              currentPath.startsWith(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleLink(item.path)}
                className={`relative whitespace-nowrap shrink-0 transition-colors hover:text-[#004488] py-1 cursor-pointer ${
                  active ? 'text-[#004488]' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[21px] h-[3px] bg-[#F58220] transition-transform duration-150 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 bold orange DFimóveis primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-[var(--radius-btn)] bg-[#F58220] text-white hover:bg-[#DE6F10] transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp {tenant.phone || '(61) 98448-1401'}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => handleLink('/#contato')}
              className="btn-shimmer hidden sm:inline-flex items-center px-4 py-2 text-xs font-bold rounded-[var(--radius-btn)] bg-[#F58220] text-white hover:bg-[#DE6F10] transition-colors whitespace-nowrap shrink-0"
            >
              Falar com corretor
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menu"
            className="md:hidden p-2 rounded-md text-[#1A2B44] hover:bg-[#F4F6F9]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE3EC] bg-white px-4 py-3 space-y-1 shadow-lg">
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => handleLink(item.path)}
              className="block w-full text-left py-2.5 text-sm font-semibold text-[#1A2B44] border-b border-[#EEF2F6] last:border-b-0"
            >
              {item.label}
            </button>
          ))}
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2.5 mt-2 rounded-md bg-[#F58220] text-white text-sm font-bold"
            >
              WhatsApp {tenant.phone || '(61) 98448-1401'}
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('/admin');
            }}
            className="block w-full text-left pt-2 text-xs font-medium text-[#52657E]"
          >
            Painel Administrativo
          </button>
        </div>
      )}
    </header>
  );
}
