import React from 'react';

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
    icon: './assets/figma/nav-profile.svg',
    width: 34,
    height: 29,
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
 * Unified 4-tab bottom navigation modeled directly after Figma Início (3:7).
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
                <img
                  src={item.icon}
                  alt=""
                  width={item.width}
                  height={item.height}
                />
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
