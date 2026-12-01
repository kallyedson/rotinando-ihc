import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { MascotIllustration } from '../components/MascotAvatar';
import { BADGES_DATA } from '../data/gameData';
import { playClickSound, playCoinSound } from '../utils/audio';

/**
 * Simplified Quests & Badges screen with large typography and minimal text.
 */
export function QuestsScreen({
  state,
  onOpenTab,
  onClaimDailyQuest,
  onGoToMission,
  unreadFeedCount,
  claimableQuestsCount,
}) {
  const [subTab, setSubTab] = useState('quests');

  const dailyTasksDone = ['u1-t1', 'u1-t2', 'u1-t3', 'u1-t4'].filter((id) =>
    state.completedIds.includes(id)
  ).length;
  const dailyGoal = 4;
  const dailyPercent = Math.min(100, Math.round((dailyTasksDone / dailyGoal) * 100));
  const canClaimDaily = dailyTasksDone >= dailyGoal && !state.dailyQuestClaimed;

  const coinGoal = 20;
  const coinProgress = Math.min(coinGoal, state.coins);
  const coinPercent = Math.min(100, Math.round((coinProgress / coinGoal) * 100));

  return (
    <>
      <StatusBar time="3:52" />

      <div className="underline-tablist" role="tablist" aria-label="Missões e medalhas">
        <button
          type="button"
          role="tab"
          id="tab-quests"
          className="underline-tab"
          aria-selected={subTab === 'quests'}
          onClick={() => {
            playClickSound(state.soundEnabled);
            setSubTab('quests');
          }}
        >
          MISSÕES
        </button>
        <button
          type="button"
          role="tab"
          id="tab-badges"
          className="underline-tab"
          aria-selected={subTab === 'badges'}
          onClick={() => {
            playClickSound(state.soundEnabled);
            setSubTab('badges');
          }}
        >
          MEDALHAS
        </button>
      </div>

      <main className="screen-scroll">
        {subTab === 'quests' ? (
          <div className="section-content" role="tabpanel" aria-labelledby="tab-quests">
            <div className="hero-welcome-card">
              <div>
                <h1>Missões</h1>
                <p>Ganhe baús e moedas!</p>
              </div>
              <MascotIllustration mood="welcome" className="" width={96} height={90} alt="" />
            </div>

            <div>
              <div className="section-heading-row" style={{ marginBottom: 10 }}>
                <h2>Hoje</h2>
                <span className="timer-badge">
                  <span aria-hidden="true">⏱</span> 8h
                </span>
              </div>

              <div className="quest-card">
                <div className="quest-row">
                  <div className="quest-icon-box" style={{ background: '#FFF6D1', borderColor: '#FFE066' }}>
                    ⚡
                  </div>
                  <div className="quest-info">
                    <h3>Fazer {dailyGoal} tarefas</h3>
                    <div className="quest-bar">
                      <div className="quest-bar-fill" style={{ width: `${dailyPercent}%` }} />
                      <span className="quest-bar-label">
                        {dailyTasksDone}/{dailyGoal}
                      </span>
                    </div>
                  </div>
                  <img
                    src="./assets/figma/nav-quests.svg"
                    alt="Baú"
                    width={38}
                    height={38}
                    style={{ opacity: state.dailyQuestClaimed ? 0.5 : 1 }}
                  />
                </div>

                {canClaimDaily ? (
                  <TactileButton
                    variant="gold"
                    onClick={() => {
                      playCoinSound(state.soundEnabled);
                      onClaimDailyQuest();
                    }}
                  >
                    ABRIR BAÚ (+10 🪙)
                  </TactileButton>
                ) : state.dailyQuestClaimed ? (
                  <p style={{ margin: 0, fontSize: 16, fontWeight: 900, color: 'var(--green-value)' }}>
                    ✓ Baú de hoje aberto!
                  </p>
                ) : (
                  <TactileButton variant="blue-white" onClick={onGoToMission}>
                    IR PARA TRILHA
                  </TactileButton>
                )}
              </div>
            </div>

            <div>
              <div className="section-heading-row" style={{ marginBottom: 10 }}>
                <h2>Desafios</h2>
              </div>

              <div className="quest-card">
                <div className="quest-row">
                  <div className="quest-icon-box" style={{ background: '#FFF6D1', borderColor: '#FFE066' }}>
                    <img src="./assets/figma/coin.png" alt="" width={28} height={28} />
                  </div>
                  <div className="quest-info">
                    <h3>Juntar {coinGoal} moedas</h3>
                    <div className="quest-bar">
                      <div
                        className="quest-bar-fill"
                        style={{ width: `${coinPercent}%`, background: '#58CC02' }}
                      />
                      <span className="quest-bar-label" style={{ color: '#1F4900' }}>
                        {coinProgress}/{coinGoal}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="quest-row">
                  <div className="quest-icon-box">🔒</div>
                  <div className="quest-info">
                    <h3>Semana Campeã</h3>
                    <p style={{ margin: 0, fontSize: 14, color: '#888', fontWeight: 800 }}>
                      Em 2 dias
                    </p>
                  </div>
                  <img src="./assets/figma/chest-locked.png" alt="" width={40} height={34} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="section-content" role="tabpanel" aria-labelledby="tab-badges">
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 900 }}>Medalhas</h1>

            <div className="badges-grid">
              {BADGES_DATA.map((badge) => {
                const earned = badge.requirement(state);
                return (
                  <article
                    key={badge.id}
                    className={`badge-card ${earned ? '' : 'is-locked'}`}
                  >
                    <div
                      className="badge-medal"
                      style={{
                        width: 64,
                        height: 64,
                        fontSize: 32,
                        background: earned ? badge.color : '#E5E5E5',
                      }}
                    >
                      <span aria-hidden="true">{earned ? badge.emoji : '🔒'}</span>
                    </div>
                    <h2 style={{ margin: 0, fontSize: 17, fontWeight: 900 }}>
                      {badge.title}
                    </h2>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 900,
                        color: earned ? '#3F8100' : '#999',
                      }}
                    >
                      {earned ? 'GANHA ✓' : 'BLOQUEADA'}
                    </span>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </main>

      <BottomNav
        activeTab="quests"
        onNavigate={onOpenTab}
        unreadFeedCount={unreadFeedCount}
        claimableQuestsCount={claimableQuestsCount}
      />
      <HomeIndicator />
    </>
  );
}
