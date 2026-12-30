import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, MapPin, Search, X } from 'lucide-react';
import {
  normalizeLegacyProvince,
  normalizeVietnamese,
  VIETNAM_PROVINCES,
} from '../data/vietnamProvinces';
import { useLanguage } from '../context/LanguageContext';
import { localizeProvinceName, PROVINCE_NAME_EN } from '../i18n/contentEn';

interface ProvinceSelectProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string | null;
  placeholder?: string;
  disabled?: boolean;
  compact?: boolean;
}

export const ProvinceSelect: React.FC<ProvinceSelectProps> = ({
  id,
  label,
  value,
  onChange,
  required = false,
  error = null,
  placeholder,
  disabled = false,
  compact = false,
}) => {
  const { lang, t } = useLanguage();
  const autoId = useId();
  const controlId = id ?? `province-select-${autoId}`;
  const listboxId = `${controlId}-listbox`;

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const canonicalValue = useMemo(() => normalizeLegacyProvince(value), [value]);
  const filtered = useMemo(() => {
    const q = normalizeVietnamese(query.trim());
    if (!q) return VIETNAM_PROVINCES;
    return VIETNAM_PROVINCES.filter((p) => {
      const viNorm = normalizeVietnamese(p.name);
      const enNorm = normalizeVietnamese(PROVINCE_NAME_EN[p.name] ?? '');
      return viNorm.includes(q) || enNorm.includes(q);
    });
  }, [query]);
  const resolvedPlaceholder = placeholder ?? t.province.placeholder;

  useEffect(() => {
    if (open) {
      setActiveIndex(
        Math.max(
          0,
          filtered.findIndex((p) => p.name === canonicalValue)
        )
      );
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.children[activeIndex] as HTMLElement | undefined;
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const handleSelect = (name: string) => {
    onChange(name);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled) setOpen(true);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(filtered.length - 1, prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = filtered[activeIndex];
      if (chosen) handleSelect(chosen.name);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label
          htmlFor={controlId}
          className="block text-[13px] font-medium text-[#343B32] mb-1.5"
        >
          {label}
          {required && ' *'}
        </label>
      )}

      <div className="relative">
        <button
          id={controlId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-invalid={Boolean(error)}
          onClick={() => !disabled && setOpen((v) => !v)}
          onKeyDown={handleKeyDown}
          className={`w-full flex items-center justify-between gap-2 text-left rounded-xl border bg-white transition-all duration-150 ${
            compact ? 'px-3 py-2.5 text-[13px]' : 'px-3.5 py-2.5 text-[14px]'
          } ${
            error
              ? 'border-[#B85C5C] ring-2 ring-[#F5E4E4]'
              : open
              ? 'border-[#496B4A] ring-2 ring-[#E8EDE4]'
              : 'border-[#D8CCB9] hover:border-[#A8B99B]'
          } ${disabled ? 'opacity-60 cursor-not-allowed bg-[#FAF5EE]' : ''}`}
        >
          <span className="flex items-center gap-2 min-w-0">
            <MapPin
              className={`w-4 h-4 shrink-0 ${
                canonicalValue ? 'text-[#496B4A]' : 'text-[#8B8F85]'
              }`}
            />
            <span
              className={`truncate ${
                canonicalValue ? 'text-[#343B32] font-medium' : 'text-[#8B8F85]'
              }`}
            >
              {canonicalValue ? localizeProvinceName(canonicalValue, lang) : resolvedPlaceholder}
            </span>
          </span>

          <span className="flex items-center gap-1 shrink-0">
            {canonicalValue && !disabled && !required && (
              <span
                role="button"
                tabIndex={0}
                aria-label={t.province.clearAria}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.stopPropagation();
                    e.preventDefault();
                    onChange('');
                  }
                }}
                className="p-0.5 rounded hover:bg-[#F5EBDD] text-[#7A7E75] hover:text-[#343B32]"
              >
                <X className="w-3.5 h-3.5" />
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-[#5C6459] transition-transform duration-200 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>

        {/* Hidden input so native form semantics reflect required state when desired */}
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          readOnly
          value={canonicalValue}
          className="sr-only"
        />

        {open && (
          <div
            className="sd-dropdown-enter absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-[#E5DACB] rounded-xl overflow-hidden"
            style={{ boxShadow: 'var(--sd-shadow-elevated)' }}
          >
            <div className="p-2.5 border-b border-[#F0E6D8] bg-[#FAF5EE]/70">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#5C6459] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t.province.searchPlaceholder}
                  aria-label={t.province.searchPlaceholder}
                  className="w-full pl-8 pr-7 py-2 rounded-lg border border-[#D8CCB9] bg-white text-[13px] text-[#343B32] placeholder:text-[#8B8F85] outline-none focus:border-[#496B4A]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t.common.clear}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7A7E75] hover:text-[#343B32] p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="mt-1.5 px-1 text-[11px] text-[#5C6459]">
                {t.province.countLabel(VIETNAM_PROVINCES.length)}
              </p>
            </div>

            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={t.province.listAria}
              className="max-h-56 overflow-y-auto py-1.5"
            >
              {filtered.length === 0 ? (
                <li className="px-4 py-5 text-center text-[13px] text-[#5C6459]">
                  {t.province.empty}
                </li>
              ) : (
                filtered.map((province, idx) => {
                  const selected = province.name === canonicalValue;
                  const highlighted = idx === activeIndex;
                  const typeLabel =
                    province.type === 'city' ? t.province.cityType : t.province.provinceType;
                  return (
                    <li
                      key={province.name}
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(province.name)}
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-2 text-[13px] cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#E8EDE4] text-[#3A563B] font-semibold'
                          : highlighted
                          ? 'bg-[#F5EBDD] text-[#343B32]'
                          : 'text-[#343B32] hover:bg-[#FAF5EE]'
                      }`}
                    >
                      <span className="truncate">{localizeProvinceName(province.name, lang)}</span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11px] text-[#7A7E75]">{typeLabel}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#496B4A]" />}
                      </span>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1.5 text-[12px] font-medium text-[#8F4A4A]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
