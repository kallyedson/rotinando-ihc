import React, { useEffect, useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { ModalDialog } from '../components/ModalDialog';
import { AvatarRenderer } from '../components/MascotAvatar';

const WEEK_DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

/**
 * Notifications / Activity Feed screen adapted & translated from Figma 87:14 ("Feed — editável").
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
        <h1 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: 'var(--text-primary)' }}>
          Avisos e Atividades
        </h1>
      </div>

      <main className="screen-scroll">
        <div className="section-content">
          {/* Celebrate with Family Banner (matches 87:17) */}
          <div className="feed-banner">
            <div className="feed-banner-top">
              <h2>Comemore suas conquistas com a família!</h2>
              <AvatarRenderer config={state.avatar} size={68} showBackground />
            </div>
            <TactileButton variant="blue-white" onClick={() => setFamilyModalOpen(true)}>
              COMPARTILHAR COM A FAMÍLIA
            </TactileButton>
          </div>

          {/* Streak Card (matches 87:18) */}
          <div className="streak-card">
            <div className="streak-card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 30 }} aria-hidden="true">🔥</span>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 900 }}>
                    {state.streak > 0
                      ? `${state.streak} ${state.streak === 1 ? 'dia seguido!' : 'dias seguidos!'}`
                      : 'Comece sua sequência hoje!'}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.95 }}>
                    Rotina da semana
                  </div>
                </div>
              </div>

              <div className="streak-days-row">
                {WEEK_DAYS.map((day, idx) => {
                  const done = idx < activeDayIndex || (idx === 0 && state.completedIds.length > 0);
                  return (
                    <div key={day} className="streak-day-dot">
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
              <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: 'var(--text-primary)' }}>
                {state.completedIds.length > 0
                  ? `Incrível, ${state.childName}! Você já completou ${state.completedIds.length} conquistas na trilha.`
                  : `Hora de começar a primeira missão do dia, ${state.childName}!`}
              </p>
              <TactileButton variant="red-white" onClick={onGoToMission}>
                IR PARA A MISSÃO DO DIA
              </TactileButton>
            </div>
          </div>

          {/* Live Activity Feed List */}
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800 }}>
              Histórico recente
            </h2>
            <div className="quest-card">
              {state.feedItems.map((item) => (
                <div key={item.id} className="quest-row">
                  <div className="quest-icon-box" style={{ background: item.bg || '#F7F7F7' }}>
                    {item.icon}
                  </div>
                  <div className="quest-info">
                    <h3>{item.title}</h3>
                    <p style={{ margin: 0, fontSize: 13, color: '#666', fontWeight: 700 }}>
                      {item.detail}
                    </p>
                    <span style={{ fontSize: 11, color: '#999', fontWeight: 800 }}>
                      {item.timeLabel}
                    </span>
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
        title="Resumo para os Pais"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>
            <strong>{state.childName}</strong> já acumulou <strong>{state.coins} moedas</strong> e completou{' '}
            <strong>{state.completedIds.length}</strong> passos na rotina!
          </p>
          <div className="quest-card" style={{ background: '#F7FBFF', borderColor: '#BCE6FF', padding: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#005A8D' }}>
              💡 Sugestão de recompensa em casa: escolher a história de dormir ou um adesivo de estrela!
            </span>
          </div>
          <TactileButton variant="blue-white" onClick={() => setFamilyModalOpen(false)}>
            Fechar
          </TactileButton>
        </div>
      </ModalDialog>
    </>
  );
}
