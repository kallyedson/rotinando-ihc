import React from 'react';
import { AVATAR_CONFIG_OPTIONS, DEFAULT_AVATAR } from '../data/gameData';

/**
 * Rotinando mascot:
 * - Uses the original Figma PNG cutout (`mascot-cutout.png`) for "welcome" / "original" screens
 *   so Boas-vindas and Intro match the original interface.
 * - Uses expressive SVG variations for task-flow states (Heuristic 01):
 *   - "go": energetic pointing/encouraging to go perform the real-world routine
 *   - "curious": curious thinking face + "?" badge when asking if the task was completed
 *   - "encourage": gentle comforting smile + star badge when trying again tomorrow
 *   - "celebrate": cheering raised arms + joyful eyes + confetti on Recompensa
 */
export function MascotIllustration({
  mood = 'original',
  className = 'mascot-figure',
  width = 250,
  height = 235,
  alt = 'Mascote do Rotinando com chapéu de barquinho de papel e capa vermelha',
}) {
  if (!mood || mood === 'original' || mood === 'welcome') {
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

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 260 250"
      role="img"
      aria-label={alt}
      className={className}
      style={{ objectFit: 'contain', flexShrink: 0, overflow: 'visible' }}
    >
      {/* Contextual Mood Badges / Sparkles */}
      {mood === 'go' && (
        <g>
          <circle cx="218" cy="58" r="22" fill="#E6F9D6" stroke="#58CC02" strokeWidth="3" />
          <text x="218" y="66" textAnchor="middle" fontSize="22">⏰</text>
          <path d="M36 92l5-10 5 10 10 5-10 5-5 10-5-10-10-5z" fill="#FFC800" />
        </g>
      )}

      {mood === 'curious' && (
        <g>
          <circle cx="216" cy="58" r="22" fill="#DDF4FF" stroke="#1CB0F6" strokeWidth="3" />
          <text
            x="216"
            y="68"
            textAnchor="middle"
            fontFamily="Nunito, sans-serif"
            fontWeight="900"
            fontSize="28"
            fill="#1899D6"
          >
            ?
          </text>
        </g>
      )}

      {mood === 'encourage' && (
        <g>
          <circle cx="216" cy="60" r="22" fill="#FFF6D1" stroke="#FFC800" strokeWidth="3" />
          <text x="216" y="68" textAnchor="middle" fontSize="22">⭐</text>
        </g>
      )}

      {mood === 'celebrate' && (
        <g>
          <path d="M34 56l5-10 5 10 10 5-10 5-5 10-5-10-10-5z" fill="#FFC800" />
          <path d="M222 50l4-8 4 8 8 4-8 4-4 8-4-8-8-4z" fill="#58CC02" />
          <circle cx="48" cy="112" r="5" fill="#1CB0F6" />
          <circle cx="214" cy="108" r="6" fill="#FF9600" />
          <circle cx="130" cy="16" r="5" fill="#CE82FF" />
        </g>
      )}

      {/* Back Cape */}
      <path
        d="M72 178c-10 20-18 44-22 66h160c-4-22-12-46-22-66z"
        fill="#D92D2D"
        stroke="#5D2D12"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Arms by Mood */}
      {mood === 'celebrate' ? (
        <g>
          <path
            d="M84 190L46 142c-6-7 3-17 12-11l36 42"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M176 190l38-48c6-7-3-17-12-11l-36 42"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : mood === 'go' ? (
        <g>
          <path
            d="M82 194l-14 48h20l10-42"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M176 190l36-26c8-5 15 6 7 13l-34 30"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : mood === 'curious' ? (
        <g>
          <path
            d="M82 194l-12 48h18l10-42"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Hand touching chin thoughtfully */}
          <path
            d="M172 196l10-32c2-7-9-11-14-5l-18 24"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <g>
          <path
            d="M82 194l-14 48h20l10-42"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M178 194l14 48h-20l-10-42"
            fill="#FF8E8E"
            stroke="#5D2D12"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Yellow Shirt */}
      <path
        d="M86 184c12-10 76-10 88 0l12 60H74l12-60z"
        fill="#FFD43B"
        stroke="#5D2D12"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Red Cape Collar & Bow Knot */}
      <path
        d="M90 176c20 14 60 14 80 0 8 4 14 12 16 20-20-6-38-12-56-10-18-2-36 4-56 10 2-8 8-16 16-20z"
        fill="#F03E3E"
        stroke="#5D2D12"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M126 186l-18 14 12 10 10-14 10 14 12-10-18-14z"
        fill="#F03E3E"
        stroke="#5D2D12"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="130" cy="186" r="7" fill="#F03E3E" stroke="#5D2D12" strokeWidth="2.8" />

      {/* Neck & Left/Right Ears */}
      <rect x="115" y="162" width="30" height="20" rx="8" fill="#EB7373" stroke="#5D2D12" strokeWidth="3" />
      <circle cx="182" cy="144" r="14" fill="#FF8E8E" stroke="#5D2D12" strokeWidth="3" />
      <path d="M178 144c3-4 8-3 8 2" stroke="#5D2D12" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Head Base (with slight tilt when curious!) */}
      <g transform={mood === 'curious' ? 'rotate(4 130 120)' : mood === 'celebrate' ? 'rotate(-3 130 120)' : undefined}>
        {/* Back curly hair */}
        <path
          d="M66 112c-16-14-14-36 4-40-10-18 8-36 28-28 18-14 58-6 74 16 18 10 22 36 8 52 10 10 4 22-8 20l-92-12c-8-2-12-6-14-8z"
          fill="#6E3412"
        />

        {/* Face */}
        <ellipse
          cx="126"
          cy="128"
          rx="54"
          ry="45"
          fill="#FF8E8E"
          stroke="#5D2D12"
          strokeWidth="3"
        />

        {/* Blush Cheeks */}
        <ellipse cx="92" cy="139" rx="9" ry="5.5" fill="#FA5252" opacity="0.28" />
        <ellipse cx="158" cy="139" rx="9" ry="5.5" fill="#FA5252" opacity="0.28" />

        {/* Front Hair Bangs */}
        <path
          d="M72 114c4-28 32-44 64-42 28 2 48 20 48 44-10-10-20-12-26-4-8-14-24-16-34-6-10-12-28-10-34 2-6-6-12-4-18 6z"
          fill="#6E3412"
        />

        {/* Eyes + Eyebrows + Mouth per Mood */}
        {mood === 'celebrate' && (
          <g>
            {/* Happy raised brows */}
            <path d="M95 103c5-5 12-5 17-1" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M138 103c5-5 12-5 17-1" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Joyful arc eyes */}
            <path d="M96 122c5-9 15-9 20 0" stroke="#5D2D12" strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <path d="M136 122c5-9 15-9 20 0" stroke="#5D2D12" strokeWidth="4.2" strokeLinecap="round" fill="none" />
            {/* Big cheering smile */}
            <path d="M108 138c6 18 32 18 38 0z" fill="#ffffff" stroke="#5D2D12" strokeWidth="3" strokeLinejoin="round" />
          </g>
        )}

        {mood === 'curious' && (
          <g>
            {/* One raised brow, one focused */}
            <path d="M94 106c5-2 11-2 16 0" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M137 97c5-6 13-6 18-1" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Big curious eyes looking straight/slightly right */}
            <ellipse cx="104" cy="122" rx="8.5" ry="10" fill="#5D2D12" />
            <ellipse cx="146" cy="122" rx="8.5" ry="10" fill="#5D2D12" />
            <circle cx="107" cy="118" r="3" fill="#ffffff" />
            <circle cx="149" cy="118" r="3" fill="#ffffff" />
            {/* Small inquisitive smile */}
            <path d="M118 144c6 4 14 2 18-3" stroke="#5D2D12" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        )}

        {mood === 'encourage' && (
          <g>
            {/* Soft gentle angled brows */}
            <path d="M94 106c5-4 12-4 16 1" stroke="#5D2D12" strokeWidth="3.8" strokeLinecap="round" fill="none" />
            <path d="M138 107c4-5 11-5 16-1" stroke="#5D2D12" strokeWidth="3.8" strokeLinecap="round" fill="none" />
            {/* Gentle warm eyes */}
            <ellipse cx="104" cy="122" rx="8" ry="9" fill="#5D2D12" />
            <ellipse cx="144" cy="122" rx="8" ry="9" fill="#5D2D12" />
            <circle cx="101" cy="119" r="3" fill="#ffffff" />
            <circle cx="141" cy="119" r="3" fill="#ffffff" />
            {/* Warm reassuring closed-mouth smile */}
            <path d="M112 141c8 8 22 8 28 0" stroke="#5D2D12" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          </g>
        )}

        {mood === 'go' && (
          <g>
            <path d="M93 102c5-5 13-5 17 0" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M137 104c5-4 12-4 17 0" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* One happy wink + bright eye */}
            <ellipse cx="103" cy="122" rx="8" ry="9.5" fill="#5D2D12" />
            <circle cx="100" cy="119" r="3" fill="#ffffff" />
            <path d="M136 122c5-6 14-6 19 0" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M112 138c6 14 26 14 32 0z" fill="#ffffff" stroke="#5D2D12" strokeWidth="2.8" strokeLinejoin="round" />
          </g>
        )}

        {mood === 'welcome' && (
          <g>
            <path d="M94 104c4-4 11-4 15 0" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M137 104c4-4 11-4 15 0" stroke="#5D2D12" strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="103" cy="121" rx="8" ry="9.5" fill="#5D2D12" />
            <ellipse cx="143" cy="121" rx="8" ry="9.5" fill="#5D2D12" />
            <circle cx="100" cy="118" r="2.8" fill="#ffffff" />
            <circle cx="140" cy="118" r="2.8" fill="#ffffff" />
            <path d="M112 139c5 11 22 11 26 0z" fill="#ffffff" stroke="#5D2D12" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        )}

        {/* Cute Button Nose */}
        <path d="M122 128c-3 2-3 6 2 6" stroke="#5D2D12" strokeWidth="2.8" strokeLinecap="round" fill="none" />

        {/* Iconic Paper Boat Hat (tilted slightly right, just like Figma!) */}
        <g transform="rotate(14 142 58)">
          <path
            d="M92 70L142 22l44 48-22 14h-52z"
            fill="#FFF3EA"
            stroke="#5D2D12"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M142 22l-8 46" stroke="#5D2D12" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M84 64l58 18 54-16-10 22-44 10-48-12z"
            fill="#FCE8DA"
            stroke="#5D2D12"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M142 82l-18-16M142 82l16-16" stroke="#5D2D12" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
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
              <circle cx="178" cy="148" r="6" fill="#58CC02" />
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

      <rect x="97" y="130" width="26" height="22" rx="10" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3" />
      <circle cx="62" cy="108" r="12" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3" />
      <circle cx="158" cy="108" r="12" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3" />

      <ellipse cx="110" cy="103" rx="48" ry="44" fill={avatar.skinTone} stroke="#4A2714" strokeWidth="3.5" />

      <ellipse cx="80" cy="115" rx="8" ry="4.5" fill="#FF6B6B" opacity="0.28" />
      <ellipse cx="140" cy="115" rx="8" ry="4.5" fill="#FF6B6B" opacity="0.28" />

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

      <path d="M81 84c4-3 11-3 16 0" stroke={avatar.hairColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M123 84c5-3 12-3 16 0" stroke={avatar.hairColor} strokeWidth="3.5" strokeLinecap="round" fill="none" />

      <path d="M108 107c-3 2-3 6 1 6" stroke="#4A2714" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {avatar.expression === 'grin' ? (
        <path d="M96 118c4 13 24 13 28 0z" fill="#ffffff" stroke="#4A2714" strokeWidth="3" strokeLinejoin="round" />
      ) : avatar.expression === 'surprised' ? (
        <ellipse cx="110" cy="123" rx="6" ry="7.5" fill="#D9480F" stroke="#4A2714" strokeWidth="2.8" />
      ) : (
        <path d="M98 119c4 7 20 7 24 0" stroke="#4A2714" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      )}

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
