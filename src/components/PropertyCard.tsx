import {
  Bath,
  BedDouble,
  Camera,
  Car,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
} from 'lucide-react';
import type { Property } from '../types/realEstate';
import {
  buildWhatsAppLink,
  formatBRL,
  formatPropertyTypeLabel,
  formatTransactionLabel,
} from '../lib/formatters';
import { SafeImage } from './SafeImage';

interface PropertyCardProps {
  property: Property;
  onSelect: (slug: string) => void;
  whatsapp?: string;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

export function PropertyCard({
  property,
  onSelect,
  whatsapp = '5561984481401',
  isFavorite = false,
  onToggleFavorite,
}: PropertyCardProps) {
  const primaryPrice =
    property.transactionType === 'aluguel'
      ? formatBRL(property.rentPrice)
      : formatBRL(property.salePrice);

  const secondaryPrice =
    property.transactionType === 'venda_aluguel' && property.rentPrice > 0
      ? `Aluguel ${formatBRL(property.rentPrice)}/mês`
      : property.transactionType === 'aluguel'
        ? '/mês'
        : null;

  const waUrl = buildWhatsAppLink(
    whatsapp,
    `Olá! Vi o imóvel "${property.title}" (${property.neighborhood} - DF) no site Imóvel Ici e gostaria de mais informações.`
  );

  const photoCount = Math.max(1, property.images?.length || 1);

  return (
    <article
      onClick={() => onSelect(property.slug)}
      className="group cursor-pointer h-full bg-white border border-[#DCE3EC] rounded-lg overflow-hidden flex flex-col shadow-[0_1px_4px_rgba(0,47,95,0.06)] hover:border-[#004488]/50 hover:shadow-[0_10px_24px_-10px_rgba(0,47,95,0.22)] transition-all duration-200"
    >
      {/* Top 4:3 Photo Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <SafeImage
          src={property.images[0]}
          alt={property.title}
          fallbackLabel={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
        />

        {/* Subtle bottom scrim for photo metadata */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#001F3F]/80 via-[#001F3F]/30 to-transparent pointer-events-none" />

        {/* Quiet top-left label */}
        <div className="absolute top-2.5 left-2.5 bg-[#004488]/92 text-white text-[11px] font-semibold px-2.5 py-1 rounded">
          {formatTransactionLabel(property.transactionType)}
        </div>

        {/* Interactive Favorite Heart */}
        {onToggleFavorite && (
          <button
            type="button"
            aria-label={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(property.id);
            }}
            className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shadow-sm ${
              isFavorite
                ? 'bg-[#F58220] text-white'
                : 'bg-white/92 text-[#1A2B44] hover:text-[#F58220]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        )}

        {/* Bottom photo info line */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white/95 font-medium">
          <span className="truncate">
            {formatPropertyTypeLabel(property.propertyType)}
            {property.fullLeisure ? ' · Lazer completo' : ''}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
            <Camera className="w-3.5 h-3.5" />
            {photoCount}
          </span>
        </div>
      </div>

      {/* DFimóveis Scannable Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-1.5">
          {/* Price First (DFimóveis signature hierarchy) */}
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono-tabular text-[22px] font-extrabold text-[#004488] leading-tight">
              {primaryPrice}
              {secondaryPrice && (
                <span className="text-xs font-medium text-[#52657E] ml-1.5">
                  {secondaryPrice}
                </span>
              )}
            </p>
          </div>

          {(property.condoFee > 0 || property.iptuFee > 0) && (
            <p className="text-[11px] text-[#52657E] tabular-nums truncate">
              {property.condoFee > 0 ? `Cond. ${formatBRL(property.condoFee)}` : ''}
              {property.condoFee > 0 && property.iptuFee > 0 ? ' · ' : ''}
              {property.iptuFee > 0 ? `IPTU ${formatBRL(property.iptuFee)}` : ''}
            </p>
          )}

          {/* Location */}
          <p className="flex items-center gap-1 text-xs font-semibold text-[#1A2B44] pt-1">
            <MapPin className="w-3.5 h-3.5 text-[#F58220] shrink-0" />
            <span className="truncate">{property.neighborhood}, Brasília - DF</span>
          </p>

          {/* Title */}
          <h3 className="font-display text-[15px] font-bold text-[#1A2B44] leading-snug line-clamp-2 group-hover:text-[#004488] transition-colors">
            {property.title}
          </h3>

          {property.regionHighlight && (
            <p className="text-xs text-[#52657E] line-clamp-1">
              {property.regionHighlight}
            </p>
          )}
        </div>

        {/* Bottom Specs + Action */}
        <div className="space-y-3 pt-3 border-t border-[#E6ECF3]">
          <div className="grid grid-cols-4 gap-1 text-[11px] font-semibold text-[#334155] tabular-nums">
            <span className="inline-flex items-center gap-1 truncate" title="Área útil">
              <Maximize2 className="w-3.5 h-3.5 text-[#004488] shrink-0" />
              {property.areaSqm > 0 ? `${property.areaSqm}m²` : 'N/I'}
            </span>
            <span className="inline-flex items-center gap-1 truncate" title="Quartos">
              <BedDouble className="w-3.5 h-3.5 text-[#004488] shrink-0" />
              {property.bedrooms > 0 ? `${property.bedrooms} qto${property.bedrooms > 1 ? 's' : ''}` : '-'}
            </span>
            <span className="inline-flex items-center gap-1 truncate" title="Banheiros">
              <Bath className="w-3.5 h-3.5 text-[#004488] shrink-0" />
              {property.bathrooms > 0 ? `${property.bathrooms} ban.` : '-'}
            </span>
            <span className="inline-flex items-center gap-1 truncate" title="Vagas">
              <Car className="w-3.5 h-3.5 text-[#004488] shrink-0" />
              {property.parkingSpaces > 0 ? `${property.parkingSpaces} vag.` : '0 vag.'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(property.slug);
              }}
              className="flex-1 h-9 rounded-md border border-[#004488] text-[#004488] hover:bg-[#004488] hover:text-white text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              Ver detalhes
            </button>
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label="Falar no WhatsApp"
                className="btn-shimmer h-9 px-3.5 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#F58220] text-white hover:bg-[#DE6F10] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Contato
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
