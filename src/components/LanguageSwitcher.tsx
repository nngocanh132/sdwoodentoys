import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { Language, useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
  align?: 'left' | 'right';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  align = 'right',
}) => {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const options: Array<{ code: Language; label: string; short: string }> = [
    { code: 'vi', label: t.common.vietnamese, short: 'VI' },
    { code: 'en', label: t.common.english, short: 'EN' },
  ];

  const handleSelect = (next: Language) => {
    setLang(next);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.common.language}: ${lang.toUpperCase()}`}
        className={`sd-btn inline-flex items-center gap-1.5 rounded-xl border border-[#E5DACB] bg-white text-[#343B32] hover:border-[#496B4A] hover:bg-[#FAF5EE] focus:outline-none focus:ring-2 focus:ring-[#A8B99B] transition-colors whitespace-nowrap ${
          compact ? 'px-2 py-2 text-[12px]' : 'px-2.5 py-2 text-[13px]'
        }`}
      >
        <Globe className="w-4 h-4 text-[#496B4A] shrink-0" />
        <span className="font-semibold tracking-tight">{lang.toUpperCase()}</span>
        {!compact && (
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#5C6459] transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
          />
        )}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.common.language}
          className={`sd-dropdown-enter absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } top-full mt-2 w-40 bg-white border border-[#E5DACB] rounded-xl py-1.5 z-50`}
          style={{ boxShadow: 'var(--sd-shadow-elevated)' }}
        >
          {options.map((opt) => {
            const active = lang === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(opt.code)}
                className={`w-full px-3 py-2 flex items-center justify-between text-left text-[13px] transition-colors ${
                  active
                    ? 'bg-[#E8EDE4] text-[#343B32] font-semibold'
                    : 'text-[#4C5449] hover:bg-[#FAF5EE] hover:text-[#343B32]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#F5EBDD] text-[#496B4A]">
                    {opt.short}
                  </span>
                  <span>{opt.label}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 text-[#496B4A]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
