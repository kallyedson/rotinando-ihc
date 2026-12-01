import React from 'react';

/**
 * Flat geometric Profile icon crafted to match the exact visual language,
 * proportions, and warm yellow/orange/blue palette of Home, Quests, and Bell.
 */
function ConsistentProfileIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="10" fill="#1CB0F6" />
      <circle cx="16" cy="12" r="5" fill="#FFC800" />
      <path
        d="M7.5 25.5C8.5 21 11.8 18.8 16 18.8C20.2 18.8 23.5 21 24.5 25.5"
        fill="#FFE365"
      />
      <circle cx="16" cy="12" r="2.2" fill="#FFE365" opacity="0.5" />
    </svg>
  );
}

const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Início',
    icon: './assets/figma/nav-home.svg',
    width: 32,
    height: 32,
  },
  {
    id: 'quests',
    label: 'Missões e Medalhas',
    icon: './assets/figma/nav-quests.svg',
    width: 28,
    height: 28,
  },
  {
    id: 'profile',
    label: 'Perfil e Avatar',
    customIcon: true,
  },
  {
    id: 'feed',
    label: 'Avisos e Sequência',
    icon: './assets/figma/nav-notifications.svg',
    width: 28,
    height: 28,
  },
];

/**
 * Unified 4-tab bottom navigation with consistent icon style across all 4 tabs (Heuristic 04).
 */
export function BottomNav({ activeTab, onNavigate, unreadFeedCount = 0, claimableQuestsCount = 0 }) {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      <ul className="bottom-nav-list">
        {NAV_ITEMS.map((item) => {
          const isCurrent = activeTab === item.id;
          const badge =
            item.id === 'feed'
              ? unreadFeedCount
              : item.id === 'quests'
              ? claimableQuestsCount
              : 0;

          return (
            <li key={item.id}>
              <button
                type="button"
                className="bottom-nav-btn"
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={item.label}
                onClick={() => onNavigate(item.id)}
              >
                {item.customIcon ? (
                  <ConsistentProfileIcon />
                ) : (
                  <img
                    src={item.icon}
                    alt=""
                    width={item.width}
                    height={item.height}
                  />
                )}
                {badge > 0 && (
                  <span className="nav-badge-dot" aria-label={`${badge} novidades`}>
                    {badge}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
