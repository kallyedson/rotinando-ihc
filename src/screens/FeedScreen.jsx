import React, { useEffect, useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { ModalDialog } from '../components/ModalDialog';
import { AvatarRenderer } from '../components/MascotAvatar';

const WEEK_DAYS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];

/**
 * Simplified child-friendly Feed / Streak screen with large typography.
 */
export function FeedScreen({
  state,
  onOpenTab,
  onGoToMission,
  onMarkFeedRead,
  claimableQuestsCount,
}) {
  const [familyModalOpen, setFamilyModalOpen] = useState(false);

  useEffect(() => {
    onMarkFeedRead();
  }, []);

  const activeDayIndex = Math.min(6, Math.max(0, state.streak));

  return (
    <>
      <StatusBar time="3:52" battery={57} />

      <div
        style={{
          padding: '10px 17px 12px',
          borderBottom: '2px solid var(--border-light)',
          textAlign: 'center',
          background: '#fff',
        }}
      >
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>
          Avisos
        </h1>
      </div>

      <main className="screen-scroll">
        <div className="section-content">
          <div className="feed-banner">
            <div className="feed-banner-top">
              <h2 style={{ fontSize: 21 }}>Mostre para a família!</h2>
              <AvatarRenderer config={state.avatar} size={72} showBackground />
            </div>
            <TactileButton variant="blue-white" onClick={() => setFamilyModalOpen(true)}>
              VER RESUMO
            </TactileButton>
          </div>

          <div className="streak-card">
            <div className="streak-card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 34 }} aria-hidden="true">🔥</span>
                <div>
                  <div style={{ fontSize: 21, fontWeight: 900 }}>
                    {state.streak > 0
                      ? `${state.streak} ${state.streak === 1 ? 'dia seguido!' : 'dias seguidos!'}`
                      : 'Comece hoje!'}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, opacity: 0.95 }}>
                    Sua semana
                  </div>
                </div>
              </div>

              <div className="streak-days-row">
                {WEEK_DAYS.map((day, idx) => {
                  const done = idx < activeDayIndex || (idx === 0 && state.completedIds.length > 0);
                  return (
                    <div key={`${day}-${idx}`} className="streak-day-dot" style={{ fontSize: 13 }}>
                      <div className={`streak-day-circle ${done ? 'is-done' : ''}`}>
                        {done ? '✓' : '·'}
                      </div>
                      <span>{day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="streak-card-body">
              <TactileButton variant="red-white" onClick={onGoToMission}>
                FAZER TAREFA
              </TactileButton>
            </div>
          </div>

          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 900 }}>
              Últimas conquistas
            </h2>
            <div className="quest-card">
              {state.feedItems.slice(0, 4).map((item) => (
                <div key={item.id} className="quest-row">
                  <div className="quest-icon-box" style={{ background: item.bg || '#F7F7F7' }}>
                    {item.icon}
                  </div>
                  <div className="quest-info">
                    <h3>{item.title}</h3>
                    {item.detail && (
                      <p style={{ margin: 0, fontSize: 15, color: '#666', fontWeight: 700 }}>
                        {item.detail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <BottomNav
        activeTab="feed"
        onNavigate={onOpenTab}
        unreadFeedCount={0}
        claimableQuestsCount={claimableQuestsCount}
      />
      <HomeIndicator />

      <ModalDialog
        open={familyModalOpen}
        onClose={() => setFamilyModalOpen(false)}
        titleId="family-share-title"
        title={`Resumo • ${state.childName}`}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="badges-grid">
            <div className="quest-card" style={{ padding: 14, alignItems: 'center', gap: 4 }}>
              <img src="./assets/figma/coin.png" alt="" width={28} height={28} />
              <strong style={{ fontSize: 22 }}>{state.coins}</strong>
              <span style={{ fontSize: 14, fontWeight: 800 }}>Moedas</span>
            </div>
            <div className="quest-card" style={{ padding: 14, alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 24 }} aria-hidden="true">✅</span>
              <strong style={{ fontSize: 22 }}>{state.completedIds.length}</strong>
              <span style={{ fontSize: 14, fontWeight: 800 }}>Feitas</span>
            </div>
          </div>
          <TactileButton variant="blue-white" onClick={() => setFamilyModalOpen(false)}>
            FECHAR
          </TactileButton>
        </div>
      </ModalDialog>
    </>
  );
}
