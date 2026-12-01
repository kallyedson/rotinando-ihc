import React from 'react';
import { AVATAR_CONFIG_OPTIONS, DEFAULT_AVATAR } from '../data/gameData';

/**
 * Official Rotinando mascot cutout from Figma (boy with paper boat hat & red cape).
 */
export function MascotIllustration({
  className = 'mascot-figure',
  width = 260,
  height = 245,
  alt = 'Mascote do Rotinando com chapéu de barquinho de papel e capa vermelha',
}) {
  return (
    <img
      src="./assets/figma/mascot-cutout.png"
      alt={alt}
      className={className}
      width={width}
      height={height}
      style={{ objectFit: 'contain', flexShrink: 0 }}
    />
  );
}

/**
 * Layered, live-customizable SVG Avatar supporting all categories from Figma CUSTOMIZAÇÃO
 * (Corpo & Pele, Cabelo, Expressão & Olhos, Óculos, Chapéus, Fundo).
 */
export function AvatarRenderer({ config = DEFAULT_AVATAR, size = 190, showBackground = true }) {
  const avatar = { ...DEFAULT_AVATAR, ...config };
  const bodyOption =
    AVATAR_CONFIG_OPTIONS.bodies.find((b) => b.id === avatar.body) ||
    AVATAR_CONFIG_OPTIONS.bodies[0];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      role="img"
      aria-label="Avatar personalizado da criança"
      style={{ display: 'block', borderRadius: showBackground ? '24px' : '0' }}
    >
      {/* Background Layer */}
      {showBackground && (
        <g>
          <rect x="0" y="0" width="220" height="220" rx="28" fill={avatar.bgColor} />
          {avatar.bgPattern === 'clouds' && (
            <g fill="#ffffff" opacity="0.65">
              <circle cx="42" cy="52" r="16" />
              <circle cx="58" cy="48" r="20" />
              <circle cx="76" cy="54" r="14" />
              <circle cx="158" cy="70" r="14" />
              <circle cx="174" cy="66" r="18" />
              <circle cx="190" cy="72" r="12" />
            </g>
          )}
          {avatar.bgPattern === 'stars' && (
            <g fill="#FFB300" opacity="0.6">
              <path d="M36 42l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" />
              <path d="M180 48l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" />
              <circle cx="48" cy="146" r="5" fill="#1CB0F6" />
              <circle cx="178" cy="148" r="6" fill="#FF383C" />
            </g>
          )}
          {avatar.bgPattern === 'dots' && (
            <g fill="#ffffff" opacity="0.55">
              <circle cx="32" cy="42" r="7" />
              <circle cx="185" cy="44" r="9" />
              <circle cx="40" cy="164" r="8" />
              <circle cx="184" cy="158" r="7" />
              <circle cx="110" cy="24" r="6" />
            </g>
          )}
          {avatar.bgPattern === 'rays' && (
            <g stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.45">
              <line x1="110" y1="110" x2="20" y2="20" />
              <line x1="110" y1="110" x2="200" y2="20" />
              <line x1="110" y1="110" x2="20" y2="195" />
              <line x1="110" y1="110" x2="200" y2="195" />
            </g>
          )}
          {avatar.bgPattern === 'hearts' && (
            <g fill="#FF383C" opacity="0.35">
              <path d="M40 58c-8-7-14-12-14-18 0-5 4-9 9-9 3 0 5 2 5 4 0-2 2-4 5-4 5 0 9 4 9 9 0 6-6 11-14 18z" />
              <path d="M182 64c-7-6-12-10-12-15 0-4 3-7 7-7 2 0 4 1 5 3 1-2 3-3 5-3 4 0 7 3 7 7 0 5-5 9-12 15z" />
            </g>
          )}
        </g>
      )}

      {/* Back Hair Layer (for long hair) */}
      {avatar.hairStyle === 'long' && (
        <path
          d="M52 104c0-38 26-66 58-66s58 28 58 66v62c0 10-10 16-22 14H74c-12 2-22-4-22-14v-62z"
          fill={avatar.hairColor}
        />
      )}
      {avatar.hairStyle === 'puffs' && (
        <g fill={avatar.hairColor}>
          <circle cx="54" cy="64" r="24" />
          <circle cx="166" cy="64" r="24" />
        </g>
      )}

      {/* Body & Outfit */}
      <g>
        {avatar.body === 'hero' && (
          <path d="M52 158c8-18 28-24 58-24s50 6 58 24l14 58H38l14-58z" fill="#FF383C" />
        )}
        <path
          d="M64 166c4-20 20-30 46-30s42 10 46 30l8 50H56l8-50z"
          fill={avatar.body === 'hero' ? '#FFC800' : bodyOption.shirt}
          stroke="#4A2714"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Outfit details */}
        {avatar.body === 'hero' && (
          <g>
            <path d="M84 142c12 12 40 12 52 0l-14 16H98l-14-16z" fill="#FF383C" stroke="#4A2714" strokeWidth="2.5" />
            <circle cx="110" cy="153" r="6.5" fill="#FF383C" stroke="#4A2714" strokeWidth="2.5" />
          </g>
        )}
        {avatar.body === 'star' && (
          <path
            d="M110 158l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"
            fill="#FFC800"
            stroke="#4A2714"
            strokeWidth="2"
          />
        )}
        {avatar.body === 'overalls' && (
          <g>
            <rect x="78" y="146" width="12" height="28" rx="4" fill="#1CB0F6" stroke="#4A2714" strokeWidth="2.5" />
            <rect x="130" y="146" width="12" height="28" rx="4" fill="#1CB0F6" stroke="#4A2714" strokeWidth="2.5" />
            <rect x="78" y="168" width="64" height="48" rx="6" fill="#1CB0F6" stroke="#4A2714" strokeWidth="2.5" />
          </g>
        )}
        {avatar.body === 'dino' && (
          <g fill="#FFC800">
            <path d="M98 164l12-10 12 10z" />
            <path d="M98 184l12-10 12 10z" />
          </g>
        )}
        {avatar.body === 'rainbow' && (
          <g fill="none" strokeWidth="5" strokeLinecap="round">
            <path d="M86 186a24 24 0 0 1 48 0" stroke="#FF383C" />
            <path d="M92 186a18 18 0 0 1 36 0" stroke="#FFC800" />
            <path d="M98 186a12 12 0 0 1 24 0" stroke="#58CC02" />
          </g>
        )}
        {avatar.body === 'pajama' && (
          <g fill="#FFF3BF">
            <circle cx="88" cy="172" r="4" />
            <circle cx="132" cy="176" r="4" />
            <circle cx="110" cy="192" r="5" />
          </g>
        )}
      </g>

      {/* Neck & Ears */}
      <rect x="97" y="130" width="26" height="22" rx="10" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3" />
      <circle cx="62" cy="108" r="12" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3" />
      <circle cx="158" cy="108" r="12" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3" />

      {/* Face */}
      <ellipse cx="110" cy="103" rx="48" ry="44" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3.5" />

      {/* Cheeks */}
      <ellipse cx="80" cy="115" rx="8" ry="4.5" fill="#FF6B6B" opacity="0.28" />
      <ellipse cx="140" cy="115" rx="8" ry="4.5" fill="#FF6B6B" opacity="0.28" />

      {/* Eyes & Expression */}
      {avatar.expression === 'relaxed' ? (
        <g stroke="#4A2714" strokeWidth="3.5" strokeLinecap="round" fill="none">
          <path d="M82 100c5-5 13-5 18 0" />
          <path d="M120 100c5-5 13-5 18 0" />
        </g>
      ) : avatar.expression === 'starry' ? (
        <g fill="#FFB300" stroke="#4A2714" strokeWidth="1.5">
          <path d="M91 90l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
          <path d="M129 90l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
        </g>
      ) : (
        <g>
          <ellipse cx="91" cy="99" rx="7.5" ry={avatar.expression === 'surprised' ? 9.5 : 8.5} fill={avatar.eyeColor} />
          <ellipse cx="129" cy="99" rx="7.5" ry={avatar.expression === 'surprised' ? 9.5 : 8.5} fill={avatar.eyeColor} />
          <circle cx="88.5" cy="96" r="2.7" fill="#ffffff" />
          <circle cx="126.5" cy="96" r="2.7" fill="#ffffff" />
          {avatar.expression === 'sparkle' && (
            <>
              <circle cx="93.5" cy="102" r="1.5" fill="#ffffff" />
              <circle cx="131.5" cy="102" r="1.5" fill="#ffffff" />
            </>
          )}
        </g>
      )}

      {/* Eyebrows */}
      <path d="M81 84c4-3 11-3 16 0" stroke={avatar.hairColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M123 84c5-3 12-3 16 0" stroke={avatar.hairColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Nose */}
      <path d="M108 107c-3 2-3 6 1 6" stroke="#4A2714" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Mouth */}
      {avatar.expression === 'grin' ? (
        <path d="M96 118c4 13 24 13 28 0z" fill="#ffffff" stroke="#4A2714" strokeWidth="3" strokeLinejoin="round" />
      ) : avatar.expression === 'surprised' ? (
        <ellipse cx="110" cy="123" rx="6" ry="7.5" fill="#D9480F" stroke="#4A2714" strokeWidth="2.8" />
      ) : (
        <path d="M98 119c4 7 20 7 24 0" stroke="#4A2714" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      )}

      {/* Front Hair Styles */}
      {avatar.hairStyle === 'curly' && (
        <path
          d="M58 95c-10-16-2-36 14-38-4-16 14-30 30-20 12-12 36-8 44 8 18-2 28 18 16 34 6 12-2 20-12 16-6-14-18-20-32-16-12 4-24 2-30-6-12 12-22 18-30 22z"
          fill={avatar.hairColor}
        />
      )}
      {avatar.hairStyle === 'spiky' && (
        <path
          d="M60 92l-6-26 22 8 6-26 20 14 14-24 14 24 20-14 6 26 20-8-8 26c-12-12-32-18-54-18s-42 6-54 18z"
          fill={avatar.hairColor}
        />
      )}
      {(avatar.hairStyle === 'bob' || avatar.hairStyle === 'puffs' || avatar.hairStyle === 'long') && (
        <path
          d="M60 95c2-26 22-46 50-46s48 20 50 46c-12-14-28-20-50-20s-38 6-50 20z"
          fill={avatar.hairColor}
        />
      )}
      {avatar.hairStyle === 'bangs' && (
        <path
          d="M60 94c2-26 22-46 50-46s48 20 50 46l-16-10-12 10-14-10-14 10-14-10-16 10-14-10z"
          fill={avatar.hairColor}
        />
      )}

      {/* Glasses */}
      {avatar.glassesStyle === 'round' && (
        <g fill="rgba(255,255,255,0.22)" stroke={avatar.glassesColor} strokeWidth="3.5">
          <circle cx="91" cy="99" r="14" />
          <circle cx="129" cy="99" r="14" />
          <line x1="105" y1="99" x2="115" y2="99" />
        </g>
      )}
      {avatar.glassesStyle === 'square' && (
        <g fill="rgba(255,255,255,0.22)" stroke={avatar.glassesColor} strokeWidth="3.5">
          <rect x="76" y="87" width="29" height="23" rx="6" />
          <rect x="115" y="87" width="29" height="23" rx="6" />
          <line x1="105" y1="98" x2="115" y2="98" />
        </g>
      )}
      {avatar.glassesStyle === 'sun' && (
        <g stroke={avatar.glassesColor} strokeWidth="3">
          <rect x="75" y="88" width="31" height="21" rx="7" fill="#1F242D" />
          <rect x="114" y="88" width="31" height="21" rx="7" fill="#1F242D" />
          <line x1="106" y1="96" x2="114" y2="96" strokeWidth="4" />
        </g>
      )}
      {avatar.glassesStyle === 'star' && (
        <g fill="rgba(255,200,0,0.25)" stroke={avatar.glassesColor} strokeWidth="2.5">
          <path d="M91 82l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" />
          <path d="M129 82l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" />
          <line x1="104" y1="97" x2="116" y2="97" />
        </g>
      )}
      {avatar.glassesStyle === 'heart' && (
        <g fill="rgba(255,56,60,0.2)" stroke={avatar.glassesColor} strokeWidth="2.8">
          <path d="M91 112c-10-8-16-14-16-20 0-5 4-9 9-9 3 0 5 2 7 5 2-3 4-5 7-5 5 0 9 4 9 9 0 6-6 12-16 20z" />
          <path d="M129 112c-10-8-16-14-16-20 0-5 4-9 9-9 3 0 5 2 7 5 2-3 4-5 7-5 5 0 9 4 9 9 0 6-6 12-16 20z" />
        </g>
      )}

      {/* Headwear */}
      {avatar.headwearStyle === 'paperboat' && (
        <g transform="translate(0, -6)">
          <path
            d="M72 60L110 20l38 40-16 14H88z"
            fill={avatar.headwearColor}
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M64 56l46 16 46-16-10 18-36 10-36-10z"
            fill={avatar.headwearColor}
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <line x1="110" y1="20" x2="110" y2="72" stroke="#5D2D12" strokeWidth="2.5" />
        </g>
      )}
      {avatar.headwearStyle === 'cap' && (
        <g>
          <path d="M64 68c4-24 22-36 46-36s42 12 46 36z" fill={avatar.headwearColor} stroke="#4A2714" strokeWidth="3" />
          <path d="M62 66h104c4 0 6 8-6 10H64z" fill={avatar.headwearColor} stroke="#4A2714" strokeWidth="3" />
        </g>
      )}
      {avatar.headwearStyle === 'beanie' && (
        <g>
          <circle cx="110" cy="24" r="10" fill={avatar.headwearColor} stroke="#4A2714" strokeWidth="3" />
          <path d="M64 68c4-24 22-38 46-38s42 14 46 38z" fill={avatar.headwearColor} stroke="#4A2714" strokeWidth="3" />
          <rect x="60" y="58" width="100" height="14" rx="7" fill={avatar.headwearColor} stroke="#4A2714" strokeWidth="3" />
        </g>
      )}
      {avatar.headwearStyle === 'crown' && (
        <path
          d="M74 62L66 32l24 14 20-22 20 22 24-14-8 30z"
          fill={avatar.headwearColor === '#FFF4EB' ? '#FFC800' : avatar.headwearColor}
          stroke="#4A2714"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {avatar.headwearStyle === 'bow' && (
        <g transform="translate(132, 42)">
          <path d="M0 12L-18 0v24z" fill={avatar.headwearColor === '#FFF4EB' ? '#FF383C' : avatar.headwearColor} stroke="#4A2714" strokeWidth="2.5" />
          <path d="M0 12L18 0v24z" fill={avatar.headwearColor === '#FFF4EB' ? '#FF383C' : avatar.headwearColor} stroke="#4A2714" strokeWidth="2.5" />
          <circle cx="0" cy="12" r="5" fill="#FFC800" stroke="#4A2714" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
}
