import { useMemo, useState } from 'react';
import { Check, MapPin, Plus, X } from 'lucide-react';

export const DEFAULT_CITY_OPTIONS = [
  'Brasília - DF',
  'Águas Claras - DF',
  'Taguatinga - DF',
  'Guará - DF',
  'Samambaia - DF',
  'Ceilândia - DF',
  'Sobradinho - DF',
  'Planaltina - DF',
  'Gama - DF',
  'Vicente Pires - DF',
  'Recanto das Emas - DF',
  'Santa Maria - DF',
  'Riacho Fundo - DF',
  'Jardim Botânico - DF',
  'Lago Sul - DF',
  'Lago Norte - DF',
  'Núcleo Bandeirante - DF',
  'Cruzeiro - DF',
  'Valparaíso de Goiás - GO',
  'Águas Lindas de Goiás - GO',
  'Novo Gama - GO',
  'Luziânia - GO',
  'Formosa - GO',
  'Goiânia - GO',
];

export const DEFAULT_NEIGHBORHOOD_OPTIONS = [
  'Noroeste',
  'Asa Sul',
  'Asa Norte',
  'Sudoeste',
  'Octogonal',
  'Park Sul',
  'Guará I',
  'Guará II',
  'Águas Claras',
  'Águas Claras Norte',
  'Águas Claras Sul',
  'Taguatinga Norte',
  'Taguatinga Sul',
  'Taguatinga Centro',
  'Samambaia Norte',
  'Samambaia Sul',
  'Ceilândia',
  'Sobradinho',
  'Sobradinho II',
  'Lago Sul',
  'Lago Norte',
  'Vicente Pires',
  'Jardim Botânico',
  'Arniqueira',
  'Park Way',
  'Gama',
  'Cruzeiro',
  'Núcleo Bandeirante',
  'Lúcio Costa',
  'Planaltina',
  'Recanto das Emas',
  'Santa Maria',
  'Riacho Fundo',
  'Riacho Fundo II',
];

const ADD_CUSTOM_SENTINEL = '__ADD_CUSTOM__';

export function mergeUniqueOptions(groups: (string | undefined | null)[][]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const list of groups) {
    for (const raw of list) {
      const clean = (raw || '').trim();
      if (!clean) continue;
      const key = clean.toLocaleLowerCase('pt-BR');
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(clean);
    }
  }
  return out;
}

interface SelectOrAddFieldProps {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  addOptionLabel: string;
  addButtonLabel?: string;
  maxLength?: number;
  icon?: boolean;
  onChange: (nextValue: string) => void;
  onAddNew?: (newValue: string) => void;
}

export function SelectOrAddField({
  label,
  value,
  options,
  placeholder,
  addOptionLabel,
  addButtonLabel = 'Novo',
  maxLength = 100,
  icon = false,
  onChange,
  onAddNew,
}: SelectOrAddFieldProps) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState('');

  const mergedOptions = useMemo(
    () => mergeUniqueOptions([[value], options]),
    [options, value]
  );

  const commitDraft = () => {
    const clean = draft.trim().slice(0, maxLength);
    if (!clean) return;
    onChange(clean);
    if (onAddNew) onAddNew(clean);
    setDraft('');
    setAdding(false);
  };

  return (
    <div className="space-y-1 text-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium inline-flex items-center gap-1">
          {icon && <MapPin className="w-3 h-3 text-[var(--accent-color)]" />}
          {label}
        </span>
        {!adding && (
          <button
            type="button"
            onClick={() => {
              setDraft('');
              setAdding(true);
            }}
            className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[var(--accent-color)] hover:underline cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            {addButtonLabel}
          </button>
        )}
      </div>

      {adding ? (
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={draft}
            autoFocus
            maxLength={maxLength}
            placeholder={placeholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitDraft();
              } else if (e.key === 'Escape') {
                setAdding(false);
                setDraft('');
              }
            }}
            className="flex-1 min-w-0 h-9 px-3 bg-[var(--canvas-bg)] border border-[var(--accent-color)] rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/25"
          />
          <button
            type="button"
            onClick={commitDraft}
            title="Adicionar e selecionar"
            aria-label="Adicionar e selecionar"
            className="h-9 px-2.5 rounded-lg bg-[var(--accent-color)] text-[var(--accent-text)] inline-flex items-center gap-1 font-medium shrink-0 cursor-pointer hover:opacity-90"
          >
            <Check className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Adicionar</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAdding(false);
              setDraft('');
            }}
            title="Cancelar"
            aria-label="Cancelar"
            className="h-9 px-2 rounded-lg border border-[var(--border-color)] bg-[var(--canvas-bg)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <select
          value={value || ''}
          onChange={(e) => {
            const next = e.target.value;
            if (next === ADD_CUSTOM_SENTINEL) {
              setDraft('');
              setAdding(true);
              return;
            }
            onChange(next);
          }}
          className="w-full h-9 px-3 bg-[var(--canvas-bg)] border border-[var(--border-color)] rounded-lg text-xs"
        >
          {!value && <option value="">Selecione...</option>}
          {mergedOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
          <option value={ADD_CUSTOM_SENTINEL}>+ {addOptionLabel}</option>
        </select>
      )}
    </div>
  );
}
