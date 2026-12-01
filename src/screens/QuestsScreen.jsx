import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { MascotIllustration } from '../components/MascotAvatar';
import { BADGES_DATA } from '../data/gameData';
import { playClickSound, playCoinSound } from '../utils/audio';

/**
 * Quests & Badges screen adapted & translated from Figma 87:7 ("Quests — editável").
 */
export function QuestsScreen({
  state,
  onOpenTab,
  onClaimDailyQuest,
  onGoToMission,
  unreadFeedCount,
  claimableQuestsCount,
}) {
  const [subTab, setSubTab] = useState('quests'); // quests | badges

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
      <StatusBar time="3:52" battery={57} />

      {/* Accessible Underline Tablist */}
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
            {/* Welcome Banner (matches 87:10) */}
            <div className="hero-welcome-card">
              <div>
                <h1>Missões do Dia</h1>
                <p>
                  Complete tarefas da rotina para abrir baús e ganhar moedas extras!
                </p>
              </div>
              <MascotIllustration className="" width={96} height={90} alt="" />
            </div>

            {/* Daily Quest (matches 87:11) */}
            <div>
              <div className="section-heading-row" style={{ marginBottom: 10 }}>
                <h2>Missão Diária</h2>
                <span className="timer-badge">
                  <span aria-hidden="true">⏱</span> 8 HORAS
                </span>
              </div>

              <div className="quest-card">
                <div className="quest-row">
                  <div className="quest-icon-box" style={{ background: '#FFF6D1', borderColor: '#FFE066' }}>
                    ⚡
                  </div>
                  <div className="quest-info">
                    <h3>Conclua {dailyGoal} tarefas da rotina</h3>
                    <div className="quest-bar">
                      <div className="quest-bar-fill" style={{ width: `${dailyPercent}%` }} />
                      <span className="quest-bar-label">
                        {dailyTasksDone} de {dailyGoal}
                      </span>
                    </div>
                  </div>
                  <img
                    src="./assets/figma/nav-quests.svg"
                    alt="Baú de recompensa"
                    width={36}
                    height={36}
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
                    RESGATAR BAÚ (+10 MOEDAS)
                  </TactileButton>
                ) : state.dailyQuestClaimed ? (
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 800, color: 'var(--green-value)' }}>
                    ✓ Recompensa diária resgatada!
                  </p>
                ) : (
                  <TactileButton variant="blue-white" onClick={onGoToMission}>
                    CONTINUAR MISSÃO
                  </TactileButton>
                )}
              </div>
            </div>

            {/* Coin & Upcoming Quests (matches 87:12) */}
            <div>
              <div className="section-heading-row" style={{ marginBottom: 10 }}>
                <h2>Próximas Missões</h2>
              </div>

              <div className="quest-card">
                <div className="quest-row">
                  <div className="quest-icon-box" style={{ background: '#FFF6D1', borderColor: '#FFE066' }}>
                    <img src="./assets/figma/coin.png" alt="" width={26} height={26} />
                  </div>
                  <div className="quest-info">
                    <h3>Junte {coinGoal} moedas</h3>
                    <div className="quest-bar">
                      <div
                        className="quest-bar-fill"
                        style={{ width: `${coinPercent}%`, background: '#58CC02' }}
                      />
                      <span className="quest-bar-label" style={{ color: '#1F4900' }}>
                        {coinProgress} de {coinGoal}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="quest-row">
                  <div className="quest-icon-box">🔒</div>
                  <div className="quest-info">
                    <h3>Desbloqueia em 2 dias</h3>
                    <p style={{ margin: 0, fontSize: 13, color: '#888', fontWeight: 700 }}>
                      Semana da Higiene Campeã
                    </p>
                  </div>
                  <img src="./assets/figma/chest-locked.png" alt="" width={38} height={32} />
                </div>

                <div className="quest-row">
                  <div className="quest-icon-box">🔒</div>
                  <div className="quest-info">
                    <h3>Desbloqueia em 4 dias</h3>
                    <p style={{ margin: 0, fontSize: 13, color: '#888', fontWeight: 700 }}>
                      Super Guardião do Sono
                    </p>
                  </div>
                  <img src="./assets/figma/chest-locked.png" alt="" width={38} height={32} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="section-content" role="tabpanel" aria-labelledby="tab-badges">
            <div>
              <h1 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 800 }}>
                Suas Medalhas
              </h1>
              <p style={{ margin: 0, fontSize: 14, color: '#777', fontWeight: 700 }}>
                Conquiste todas completando sua rotina todos os dias!
              </p>
            </div>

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
                        background: earned ? badge.color : '#E5E5E5',
                      }}
                    >
                      <span aria-hidden="true">{earned ? badge.emoji : '🔒'}</span>
                    </div>
                    <h2 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>
                      {badge.title}
                    </h2>
                    <p style={{ margin: 0, fontSize: 12, color: '#666', fontWeight: 700 }}>
                      {badge.desc}
                    </p>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 900,
                        color: earned ? '#3F8100' : '#999',
                      }}
                    >
                      {earned ? 'CONQUISTADA ✓' : 'BLOQUEADA'}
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
