import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Product } from '../types';

interface ProductVisualProps {
  product: Pick<Product, 'name' | 'imageUrl' | 'svgVariant' | 'sku' | 'imageIsIllustrative'>;
  className?: string;
  aspectClass?: string;
  showIllustrativeLabel?: boolean;
  overrideUrl?: string;
}

const WoodenToySvgIllustration: React.FC<{ variant: Product['svgVariant'] }> = ({ variant }) => {
  switch (variant) {
    case 'arch':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <ellipse cx="160" cy="196" rx="108" ry="12" fill="#E8DCCB" />
          <path d="M68 188 A92 92 0 0 1 252 188 L228 188 A68 68 0 0 0 92 188 Z" fill="#496B4A" />
          <path d="M96 188 A64 64 0 0 1 224 188 L202 188 A42 42 0 0 0 118 188 Z" fill="#C89B6D" />
          <path d="M122 188 A38 38 0 0 1 198 188 L178 188 A18 18 0 0 0 142 188 Z" fill="#A8B99B" />
          <path d="M144 188 A16 16 0 0 1 176 188 Z" fill="#E8D8C3" />
        </svg>
      );
    case 'beads':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <path
            d="M46 146 C96 76, 200 186, 272 104"
            stroke="#5C6459"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="64" y="102" width="32" height="32" rx="6" transform="rotate(-14 80 118)" fill="#C89B6D" />
          <circle cx="122" cy="116" r="18" fill="#496B4A" />
          <polygon points="164,106 184,142 144,142" fill="#A8B99B" />
          <rect x="194" y="118" width="30" height="30" rx="8" fill="#E0C3A0" />
          <circle cx="242" cy="126" r="16" fill="#496B4A" />
          <rect x="260" y="92" width="22" height="8" rx="4" transform="rotate(-40 271 96)" fill="#A67B4F" />
        </svg>
      );
    case 'abacus':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <ellipse cx="160" cy="196" rx="102" ry="10" fill="#E8DCCB" />
          <rect x="74" y="64" width="172" height="122" rx="10" fill="#C89B6D" />
          <rect x="88" y="78" width="144" height="94" rx="4" fill="#FAF5EE" />
          {[98, 125, 152].map((y, idx) => (
            <g key={y}>
              <line x1="88" y1={y} x2="232" y2={y} stroke="#A67B4F" strokeWidth="3" />
              {[0, 1, 2, 3, 4].map((i) => {
                const fill =
                  idx === 0 ? '#496B4A' : idx === 1 ? '#A8B99B' : '#C89B6D';
                const offset = i >= 3 ? 28 : 0;
                return (
                  <circle
                    key={i}
                    cx={104 + i * 20 + offset}
                    cy={y}
                    r="9"
                    fill={fill}
                  />
                );
              })}
            </g>
          ))}
          <rect x="64" y="180" width="192" height="14" rx="5" fill="#A67B4F" />
        </svg>
      );
    case 'balance':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <ellipse cx="160" cy="198" rx="92" ry="10" fill="#E8DCCB" />
          <polygon points="118,194 202,194 212,168 158,158 108,172" fill="#C89B6D" />
          <polygon points="122,166 196,158 188,128 134,132" fill="#496B4A" />
          <polygon points="134,130 186,126 192,98 142,96" fill="#A8B99B" />
          <polygon points="146,96 184,96 172,68 144,74" fill="#E0C3A0" />
          <polygon points="154,70 174,66 168,46 150,52" fill="#496B4A" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <ellipse cx="160" cy="202" rx="76" ry="9" fill="#E8DCCB" />
          <circle cx="160" cy="120" r="76" fill="#C89B6D" />
          <circle cx="160" cy="120" r="64" fill="#F5EBDD" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = ((i * 30 - 90) * Math.PI) / 180;
            const cx = 160 + Math.cos(angle) * 49;
            const cy = 120 + Math.sin(angle) * 49;
            const colors = ['#496B4A', '#A8B99B', '#C89B6D'];
            return <circle key={i} cx={cx} cy={cy} r="6.5" fill={colors[i % 3]} />;
          })}
          <line x1="160" y1="120" x2="160" y2="86" stroke="#343B32" strokeWidth="5" strokeLinecap="round" />
          <line x1="160" y1="120" x2="188" y2="128" stroke="#496B4A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="160" cy="120" r="6" fill="#A67B4F" />
        </svg>
      );
    case 'tangram':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <rect x="88" y="48" width="144" height="144" rx="8" fill="#C89B6D" />
          <g transform="translate(96,56)">
            <polygon points="0,0 128,0 64,64" fill="#496B4A" />
            <polygon points="0,0 64,64 0,128" fill="#E0C3A0" />
            <polygon points="64,64 96,96 64,128 32,96" fill="#A8B99B" />
            <polygon points="0,128 32,96 64,128" fill="#C89B6D" />
            <polygon points="128,0 128,64 96,32" fill="#E8D8C3" />
            <polygon points="96,32 128,64 128,96 96,64" fill="#A67B4F" />
            <polygon points="64,128 128,96 128,128" fill="#496B4A" />
          </g>
        </svg>
      );
    case 'math':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <rect x="64" y="138" width="192" height="44" rx="10" fill="#C89B6D" />
          {[96, 138, 180, 222].map((x, idx) => (
            <g key={x}>
              <rect x={x - 5} y="64" width="10" height="80" rx="5" fill="#E8D8C3" />
              {Array.from({ length: idx + 1 }).map((_, r) => (
                <rect
                  key={r}
                  x={x - 16}
                  y={124 - r * 14}
                  width="32"
                  height="11"
                  rx="5.5"
                  fill={r % 2 === 0 ? '#496B4A' : '#A8B99B'}
                />
              ))}
            </g>
          ))}
        </svg>
      );
    case 'sorter':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <rect x="86" y="96" width="148" height="92" rx="10" fill="#C89B6D" />
          <rect x="98" y="84" width="124" height="16" rx="4" fill="#E0C3A0" />
          <circle cx="132" cy="142" r="18" fill="#496B4A" />
          <rect x="172" y="124" width="34" height="34" rx="6" fill="#A8B99B" />
          <polygon points="160,52 178,80 142,80" fill="#496B4A" />
        </svg>
      );
    case 'mg026':
    case 'blocks':
    default:
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="240" fill="#FAF5EE" />
          <ellipse cx="160" cy="196" rx="100" ry="11" fill="#E8DCCB" />
          <rect x="84" y="138" width="52" height="52" rx="6" fill="#496B4A" />
          <rect x="142" y="138" width="52" height="52" rx="6" fill="#C89B6D" />
          <rect x="200" y="114" width="36" height="76" rx="6" fill="#A8B99B" />
          <polygon points="110,92 138,136 82,136" fill="#E0C3A0" />
          <path d="M142 136 A26 26 0 0 1 194 136 Z" fill="#A67B4F" />
          <circle cx="218" cy="96" r="14" fill="#496B4A" />
        </svg>
      );
  }
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  className = '',
  aspectClass = 'aspect-[4/3]',
  showIllustrativeLabel = false,
  overrideUrl,
}) => {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const src = overrideUrl ?? product.imageUrl;

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden bg-[#F5EBDD] ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={product.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.045]"
        />
      ) : (
        <WoodenToySvgIllustration variant={product.svgVariant} />
      )}
      {showIllustrativeLabel && product.imageIsIllustrative && (
        <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[11px] font-medium text-[#343B32] bg-[#FAF5EE]/90 rounded">
          {t.common.illustrativeImage}
        </span>
      )}
    </div>
  );
};
