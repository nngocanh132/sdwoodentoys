import React from 'react';
import { AgeRangeId, LearningGoalId } from '../types';

/**
 * Original minimalist Montessori wooden-toy SVG illustrations.
 * Strictly adheres to the SD Wooden Toys official palette:
 * Forest #496B4A · Sage #A8B99B · Cream #F5EBDD · Wood #C89B6D · Charcoal #343B32
 */

export const WoodenRainbowIllustration: React.FC<{ className?: string }> = ({ className = 'w-20 h-14' }) => (
  <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
    <path d="M12 66 A48 48 0 0 1 108 66" stroke="#496B4A" strokeWidth="10" strokeLinecap="round" />
    <path d="M24 66 A36 36 0 0 1 96 66" stroke="#A8B99B" strokeWidth="9" strokeLinecap="round" />
    <path d="M36 66 A24 24 0 0 1 84 66" stroke="#C89B6D" strokeWidth="9" strokeLinecap="round" />
    <path d="M48 66 A12 12 0 0 1 72 66" stroke="#E8D8C3" strokeWidth="8" strokeLinecap="round" />
  </svg>
);

export const WoodenStarIllustration: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-8 h-8',
  color = '#C89B6D',
}) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 5.5c1.1 0 2 .6 2.5 1.6l4.2 8.7 9.5 1.4c2.2.3 3.1 3 1.5 4.5l-6.9 6.7 1.6 9.5c.4 2.2-1.9 3.8-3.8 2.8L24 36.2l-8.6 4.5c-1.9 1-4.2-.6-3.8-2.8l1.6-9.5-6.9-6.7c-1.6-1.5-.7-4.2 1.5-4.5l9.5-1.4 4.2-8.7c.5-1 1.4-1.6 2.5-1.6Z"
      fill={color}
    />
    <circle cx="24" cy="24" r="2.2" fill="#F5EBDD" fillOpacity="0.55" />
  </svg>
);

export const WoodenCloudIllustration: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-16 h-10',
  color = '#E8EDE4',
}) => (
  <svg viewBox="0 0 88 52" fill="none" className={className} aria-hidden="true">
    <path
      d="M22 44h44c9 0 16-6.2 16-14 0-7.2-6-13.2-13.8-13.9C65.6 8.2 57.5 3 48 3c-10.7 0-19.6 7.3-21.5 17C24.9 19.3 23.5 19 22 19c-8.3 0-15 5.6-15 12.5S13.7 44 22 44Z"
      fill={color}
    />
    <path
      d="M18 44h50"
      stroke="#A8B99B"
      strokeOpacity="0.35"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const WoodenBirdIllustration: React.FC<{ className?: string }> = ({ className = 'w-16 h-14' }) => (
  <svg viewBox="0 0 80 68" fill="none" className={className} aria-hidden="true">
    {/* Little carved wooden bird on wheeled base */}
    <path
      d="M18 36c0-11 9.5-20 21-20 9.6 0 17.7 6.3 20.1 15l8.9 3.5-8.2 5.2C57.6 47.4 50.1 52 41 52H28c-5.5 0-10-4.5-10-10v-6Z"
      fill="#C89B6D"
    />
    <path d="M12 31c3.5 0 7.2 2 9.5 6.5L11 41c-1.8.6-3.1-1.1-2.2-2.8L12 31Z" fill="#A67B4F" />
    <path d="M29 36c2-5.5 8-9 14-8.5-2.2 6.2-7.8 10.5-14 8.5Z" fill="#E8D8C3" />
    <circle cx="51" cy="30" r="2.2" fill="#343B32" />
    <circle cx="27" cy="54" r="6" fill="#496B4A" />
    <circle cx="27" cy="54" r="2.2" fill="#F5EBDD" />
    <circle cx="48" cy="54" r="6" fill="#496B4A" />
    <circle cx="48" cy="54" r="2.2" fill="#F5EBDD" />
  </svg>
);

export const WoodenElephantIllustration: React.FC<{ className?: string }> = ({
  className = 'w-20 h-16',
}) => (
  <svg viewBox="0 0 96 76" fill="none" className={className} aria-hidden="true">
    <rect x="18" y="24" width="46" height="32" rx="14" fill="#A8B99B" />
    <circle cx="64" cy="32" r="14" fill="#A8B99B" />
    {/* Wooden ear */}
    <ellipse cx="56" cy="31" rx="8.5" ry="11" fill="#496B4A" />
    {/* Trunk */}
    <path d="M74 34c5.5 1 9 6 8 13-.5 3.5-3.5 5-6 4.5" stroke="#A8B99B" strokeWidth="7" strokeLinecap="round" />
    {/* Eye */}
    <circle cx="68" cy="29" r="2.1" fill="#343B32" />
    {/* Little wooden tail */}
    <path d="M18 36c-4 1-6 4-6 8" stroke="#496B4A" strokeWidth="3" strokeLinecap="round" />
    {/* Wheels */}
    <circle cx="30" cy="58" r="8" fill="#C89B6D" />
    <circle cx="30" cy="58" r="3" fill="#F5EBDD" />
    <circle cx="56" cy="58" r="8" fill="#C89B6D" />
    <circle cx="56" cy="58" r="3" fill="#F5EBDD" />
  </svg>
);

export const WoodenBearIllustration: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
    <circle cx="22" cy="18" r="7.5" fill="#C89B6D" />
    <circle cx="22" cy="18" r="4" fill="#E8D8C3" />
    <circle cx="50" cy="18" r="7.5" fill="#C89B6D" />
    <circle cx="50" cy="18" r="4" fill="#E8D8C3" />
    <rect x="16" y="18" width="40" height="34" rx="16" fill="#C89B6D" />
    <ellipse cx="36" cy="39" rx="11" ry="8.5" fill="#F5EBDD" />
    <circle cx="28" cy="31" r="2.2" fill="#343B32" />
    <circle cx="44" cy="31" r="2.2" fill="#343B32" />
    <ellipse cx="36" cy="36.5" rx="3.2" ry="2.2" fill="#343B32" />
    <path d="M32 41c2 1.8 6 1.8 8 0" stroke="#343B32" strokeWidth="1.8" strokeLinecap="round" />
    {/* Little forest bow tie block */}
    <polygon points="36,55 26,50 26,60" fill="#496B4A" />
    <polygon points="36,55 46,50 46,60" fill="#496B4A" />
    <circle cx="36" cy="55" r="2.5" fill="#A8B99B" />
  </svg>
);

export const WoodenBlockCluster: React.FC<{ className?: string }> = ({
  className = 'w-24 h-16',
}) => (
  <svg viewBox="0 0 112 72" fill="none" className={className} aria-hidden="true">
    <rect x="8" y="34" width="30" height="30" rx="5" fill="#496B4A" />
    <rect x="42" y="34" width="30" height="30" rx="5" fill="#C89B6D" />
    <polygon points="23,12 40,34 6,34" fill="#E8D8C3" />
    <path d="M76 64V44a14 14 0 0 1 28 0v20H76Z" fill="#A8B99B" />
    <circle cx="57" cy="21" r="10" fill="#A8B99B" />
    <circle cx="23" cy="49" r="5" fill="#F5EBDD" fillOpacity="0.65" />
  </svg>
);

export const WoodenPuzzlePattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 12"
    fill="none"
    preserveAspectRatio="xMidYMid slice"
    className={`w-full h-3 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0 6 H30 A4 4 0 0 1 38 6 H70 A4 4 0 0 0 78 6 H110 A4 4 0 0 1 118 6 H150 A4 4 0 0 0 158 6 H180"
      stroke="#C89B6D"
      strokeOpacity="0.45"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="15" cy="6" r="1.5" fill="#A8B99B" />
    <circle cx="94" cy="6" r="1.5" fill="#496B4A" fillOpacity="0.55" />
    <circle cx="168" cy="6" r="1.5" fill="#C89B6D" fillOpacity="0.6" />
  </svg>
);

export const EmptyCartIllustration: React.FC<{ className?: string }> = ({
  className = 'w-44 h-36',
}) => (
  <svg viewBox="0 0 200 156" fill="none" className={className} aria-hidden="true">
    {/* Soft organic backdrop */}
    <ellipse cx="100" cy="86" rx="76" ry="52" fill="#F5EBDD" />
    <path d="M28 52c8-18 32-24 50-16" stroke="#A8B99B" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
    {/* Little floating cloud & star */}
    <path d="M134 38h26c5.2 0 9.4-3.7 9.4-8.2 0-4.2-3.5-7.7-8.1-8.1-1.6-4.6-6.2-7.7-11.7-7.7-6.3 0-11.5 4.3-12.6 10-4.8.4-8.6 3.7-8.6 7.8s4.1 6.2 7.6 6.2Z" fill="#E8EDE4" />
    <path d="M52 24l2.4 5.2 5.7.8-4.1 4 1 5.7-5-2.7-5 2.7 1-5.7-4.1-4 5.7-.8L52 24Z" fill="#C89B6D" />
    {/* Pull cord */}
    <path d="M48 92c-10-4-16-12-16-24" stroke="#496B4A" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="32" cy="66" r="5" fill="#C89B6D" />
    {/* Wooden pull wagon */}
    <rect x="48" y="82" width="104" height="34" rx="8" fill="#C89B6D" />
    <rect x="56" y="88" width="88" height="20" rx="4" fill="#E8D8C3" />
    {/* Little block peeking out */}
    <rect x="82" y="64" width="24" height="20" rx="4" fill="#496B4A" transform="rotate(-6 82 64)" />
    <circle cx="116" cy="74" r="9" fill="#A8B99B" />
    {/* Wheels */}
    <circle cx="70" cy="122" r="14" fill="#343B32" />
    <circle cx="70" cy="122" r="6" fill="#F5EBDD" />
    <circle cx="130" cy="122" r="14" fill="#343B32" />
    <circle cx="130" cy="122" r="6" fill="#F5EBDD" />
    {/* Ground shadow */}
    <ellipse cx="100" cy="140" rx="56" ry="5" fill="#E0D3BF" />
  </svg>
);

export const EmptySearchIllustration: React.FC<{ className?: string }> = ({
  className = 'w-44 h-36',
}) => (
  <svg viewBox="0 0 200 156" fill="none" className={className} aria-hidden="true">
    <ellipse cx="100" cy="84" rx="74" ry="50" fill="#E8EDE4" />
    {/* Scattered wooden blocks */}
    <rect x="42" y="88" width="28" height="28" rx="6" fill="#C89B6D" transform="rotate(-10 42 88)" />
    <polygon points="142,84 162,118 122,118" fill="#A8B99B" />
    <circle cx="144" cy="48" r="8" fill="#E8D8C3" />
    <path d="M56 38l2 4.5 5 .7-3.6 3.5.9 4.9-4.3-2.3-4.3 2.3.9-4.9-3.6-3.5 5-.7L56 38Z" fill="#C89B6D" />
    {/* Magnifying glass */}
    <line x1="112" y1="96" x2="136" y2="122" stroke="#A67B4F" strokeWidth="10" strokeLinecap="round" />
    <circle cx="94" cy="74" r="28" fill="#FAF5EE" stroke="#496B4A" strokeWidth="7" />
    <path d="M82 62a16 16 0 0 1 16-2" stroke="#A8B99B" strokeWidth="3.5" strokeLinecap="round" />
    <ellipse cx="100" cy="134" rx="56" ry="5" fill="#D3DEC9" />
  </svg>
);

export const OrderCelebrationIllustration: React.FC<{ className?: string }> = ({
  className = 'w-48 h-36',
}) => (
  <svg viewBox="0 0 220 152" fill="none" className={className} aria-hidden="true">
    <ellipse cx="110" cy="88" rx="84" ry="54" fill="#F5EBDD" />
    {/* Wooden rainbow arch */}
    <path d="M46 112 A64 64 0 0 1 174 112" stroke="#496B4A" strokeWidth="12" strokeLinecap="round" />
    <path d="M62 112 A48 48 0 0 1 158 112" stroke="#A8B99B" strokeWidth="11" strokeLinecap="round" />
    <path d="M78 112 A32 32 0 0 1 142 112" stroke="#C89B6D" strokeWidth="11" strokeLinecap="round" />
    {/* Cheerful wooden stars & shapes */}
    <path d="M44 42l3.5 7.4 8.2 1.2-5.9 5.7 1.4 8.1-7.2-3.8-7.2 3.8 1.4-8.1-5.9-5.7 8.2-1.2L44 42Z" fill="#C89B6D" />
    <path d="M178 36l2.8 6 6.6.9-4.8 4.6 1.1 6.5-5.7-3-5.7 3 1.1-6.5-4.8-4.6 6.6-.9 2.8-6Z" fill="#496B4A" />
    <circle cx="110" cy="24" r="6" fill="#A8B99B" />
    <circle cx="76" cy="30" r="4.5" fill="#C89B6D" />
    <circle cx="146" cy="26" r="4" fill="#496B4A" />
    {/* Wooden gift box sitting inside the rainbow */}
    <rect x="88" y="96" width="44" height="32" rx="6" fill="#FAF5EE" stroke="#343B32" strokeWidth="2.5" />
    <rect x="84" y="88" width="52" height="10" rx="4" fill="#496B4A" />
    <rect x="107" y="88" width="6" height="40" fill="#C89B6D" />
    {/* Check circle badge on top */}
    <circle cx="110" cy="112" r="10" fill="#496B4A" />
    <path d="M105.5 112l3 3 6-6" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    {/* Tiny soft clouds */}
    <ellipse cx="48" cy="122" rx="18" ry="8" fill="#E8EDE4" />
    <ellipse cx="172" cy="122" rx="18" ry="8" fill="#E8EDE4" />
  </svg>
);

export const AgeRangeIllustration: React.FC<{ id: AgeRangeId; className?: string }> = ({
  id,
  className = 'w-12 h-12',
}) => {
  switch (id) {
    case '1-2':
      // Simple wooden stacking rings
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <rect x="25" y="10" width="6" height="34" rx="3" fill="#E8D8C3" />
          <rect x="11" y="34" width="34" height="10" rx="5" fill="#496B4A" />
          <rect x="15" y="25" width="26" height="9" rx="4.5" fill="#C89B6D" />
          <rect x="19" y="17" width="18" height="8" rx="4" fill="#A8B99B" />
          <circle cx="28" cy="12" r="5" fill="#496B4A" />
        </svg>
      );
    case '2-3':
      // Wooden shape sorter blocks
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="26" width="22" height="20" rx="4" fill="#C89B6D" />
          <circle cx="38" cy="36" r="10" fill="#A8B99B" />
          <polygon points="28,10 40,28 16,28" fill="#496B4A" />
          <circle cx="19" cy="36" r="3.5" fill="#F5EBDD" />
        </svg>
      );
    case '3-5':
      // Little wooden rainbow & star
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <path d="M8 42 A20 20 0 0 1 48 42" stroke="#496B4A" strokeWidth="6" strokeLinecap="round" />
          <path d="M15 42 A13 13 0 0 1 41 42" stroke="#A8B99B" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M22 42 A6 6 0 0 1 34 42" stroke="#C89B6D" strokeWidth="5" strokeLinecap="round" />
          <circle cx="42" cy="14" r="4" fill="#C89B6D" />
        </svg>
      );
    case '6-plus':
    default:
      // Wooden geometric tangram house
      return (
        <svg viewBox="0 0 56 56" fill="none" className={className} aria-hidden="true">
          <polygon points="28,8 46,24 10,24" fill="#C89B6D" />
          <rect x="14" y="24" width="28" height="22" rx="3" fill="#496B4A" />
          <polygon points="14,24 28,24 14,46" fill="#A8B99B" />
          <rect x="24" y="32" width="10" height="14" rx="2" fill="#F5EBDD" />
        </svg>
      );
  }
};

export const LearningGoalIllustration: React.FC<{ id: LearningGoalId; className?: string }> = ({
  id,
  className = 'w-9 h-9',
}) => {
  switch (id) {
    case 'fine-motor':
      // Wooden beads on string
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M6 26c6-12 22 4 28-12" stroke="#343B32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="20" r="5" fill="#C89B6D" />
          <rect x="18" y="18" width="9" height="9" rx="2.5" fill="#496B4A" />
          <polygon points="31,12 36,20 26,20" fill="#A8B99B" />
        </svg>
      );
    case 'logic':
      // Interlocking puzzle blocks
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="12" width="14" height="14" rx="3" fill="#496B4A" />
          <circle cx="20" cy="19" r="4" fill="#496B4A" />
          <rect x="21" y="14" width="13" height="14" rx="3" fill="#C89B6D" />
          <circle cx="21" cy="21" r="3" fill="#FAF5EE" />
        </svg>
      );
    case 'problem-solving':
      // Little wooden maze / arch block
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="24" height="24" rx="5" fill="#E8EDE4" stroke="#496B4A" strokeWidth="2.5" />
          <path d="M14 26v-6a6 6 0 0 1 12 0v2" stroke="#C89B6D" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="26" cy="25" r="3" fill="#496B4A" />
        </svg>
      );
    case 'creativity':
      // Wooden star & crescent
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 7l3.2 6.8 7.5 1.1-5.4 5.2 1.3 7.4L20 24l-6.6 3.5 1.3-7.4-5.4-5.2 7.5-1.1L20 7Z"
            fill="#C89B6D"
          />
          <circle cx="30" cy="29" r="3.5" fill="#A8B99B" />
          <circle cx="10" cy="28" r="2.8" fill="#496B4A" />
        </svg>
      );
    case 'color-shape':
      // Circle, square, triangle trio
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="25" r="7" fill="#A8B99B" />
          <rect x="19" y="18" width="13" height="13" rx="3" fill="#C89B6D" />
          <polygon points="20,7 28,20 12,20" fill="#496B4A" />
        </svg>
      );
    case 'early-math':
    default:
      // Tiny abacus rack
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="9" width="26" height="22" rx="4" fill="#F5EBDD" stroke="#C89B6D" strokeWidth="2.5" />
          <line x1="8" y1="16" x2="32" y2="16" stroke="#A67B4F" strokeWidth="1.8" />
          <line x1="8" y1="24" x2="32" y2="24" stroke="#A67B4F" strokeWidth="1.8" />
          <circle cx="14" cy="16" r="3" fill="#496B4A" />
          <circle cx="21" cy="16" r="3" fill="#496B4A" />
          <circle cx="15" cy="24" r="3" fill="#A8B99B" />
          <circle cx="25" cy="24" r="3" fill="#C89B6D" />
        </svg>
      );
  }
};
