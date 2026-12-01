import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { ModalDialog } from '../components/ModalDialog';
import { AvatarRenderer } from '../components/MascotAvatar';

/**
 * Main home screen ("Início" & "Início - Retorno") featuring the Duolingo-inspired
 * winding routine path with concise, child-friendly labels and zero quiz clutter.
 */
export function HomePathScreen({
  state,
  units,
  onStartNode,
  onOpenChest,
  onOpenTab,
  unreadFeedCount,
  claimableQuestsCount,
}) {
  const [guideUnit, setGuideUnit] = useState(null);
  const [openedChestReward, setOpenedChestReward] = useState(null);

  const isNodeCompleted = (id) => state.completedIds.includes(id);
  const isNodeTriedToday = (id) => state.attemptedIds.includes(id);

  const allOrderedNodes = units.flatMap((u) => u.nodes);
  const firstActiveNode = allOrderedNodes.find(
    (n) => n.type === 'task' && !isNodeTriedToday(n.id)
  );

  const isUnit1Done = units[0].nodes
    .filter((n) => n.type === 'task')
    .every((n) => isNodeTriedToday(n.id));

  const getChestUnlocked = (unit, chestIdx) => {
    const priorTasks = unit.nodes
      .slice(0, chestIdx)
      .filter((n) => n.type === 'task');
    return priorTasks.every((n) => isNodeTriedToday(n.id));
  };

  const handleChestClick = (node) => {
    if (isNodeCompleted(node.id)) return;
    onOpenChest(node);
    setOpenedChestReward(node);
  };

  return (
    <>
      <StatusBar time="3:52" battery={57} />

      <div className="course-stats">
        <button
          type="button"
          className="stat-chip stat-chip--brand"
          onClick={() => onOpenTab('profile')}
          aria-label={`Perfil de ${state.childName}`}
        >
          <AvatarRenderer config={state.avatar} size={34} showBackground />
          <span>{state.childName}</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            className={`stat-chip stat-chip--streak ${state.streak === 0 ? 'is-zero' : ''}`}
            onClick={() => onOpenTab('feed')}
            aria-label={`Sequência de ${state.streak} dias`}
          >
            <span aria-hidden="true">🔥</span>
            <span>{state.streak}</span>
          </button>

          <button
            type="button"
            className="stat-chip stat-chip--coins"
            onClick={() => onOpenTab('quests')}
            aria-label={`${state.coins} moedas`}
          >
            <img src="./assets/figma/coin.png" alt="" width={26} height={26} />
            <span>{state.coins}</span>
          </button>
        </div>
      </div>

      <main className="screen-scroll" aria-label="Trilha de missões diárias">
        <h1 className="visually-hidden">Trilha de Rotina — Rotinando</h1>

        {units.map((unit, unitIndex) => {
          const isUnitLocked = unitIndex > 0 && !isUnit1Done;

          return (
            <section key={unit.id} aria-label={unit.code} style={{ marginBottom: 14 }}>
              {unitIndex > 0 && (
                <div className="unit-divider">
                  <span>{isUnitLocked ? 'Próxima missão' : 'Desbloqueada!'}</span>
                </div>
              )}

              <div className="unit-banner-wrap">
                <div className={`unit-banner unit-banner--${unit.theme}`}>
                  <div className="unit-banner-main">
                    <p className="unit-banner-code">{unit.code}</p>
                    <h2 className="unit-banner-title">{unit.title}</h2>
                  </div>
                  <button
                    type="button"
                    className="unit-banner-guide-btn"
                    onClick={() => setGuideUnit(unit)}
                    aria-label={`Ver lista da ${unit.code}`}
                  >
                    <img src="./assets/figma/unit-guide.svg" alt="" width={26} height={27} />
                  </button>
                </div>
              </div>

              <div className="lesson-path">
                {unit.nodes.map((node, idx) => {
                  if (node.type === 'chest') {
                    const claimed = isNodeCompleted(node.id);
                    const unlocked = !isUnitLocked && getChestUnlocked(unit, idx);
                    return (
                      <div
                        key={node.id}
                        className="path-node-slot"
                        style={{ transform: `translateX(${node.offset}px)` }}
                      >
                        <button
                          type="button"
                          className={`chest-btn ${unlocked && !claimed ? 'chest-btn--ready' : ''}`}
                          disabled={!unlocked || claimed}
                          onClick={() => handleChestClick(node)}
                          aria-label={
                            claimed
                              ? `${node.title} aberto`
                              : unlocked
                              ? `Abrir ${node.title} (+${node.coins} moedas)`
                              : `${node.title} trancado`
                          }
                        >
                          {unlocked ? (
                            <img
                              src="./assets/figma/nav-quests.svg"
                              alt=""
                              width={64}
                              height={60}
                              style={{ opacity: claimed ? 0.55 : 1 }}
                            />
                          ) : (
                            <img
                              src="./assets/figma/chest-locked.png"
                              alt=""
                              width={78}
                              height={65}
                            />
                          )}
                          <span
                            className={`path-node-caption ${
                              claimed ? 'is-done' : unlocked ? 'is-active' : ''
                            }`}
                          >
                            {claimed
                              ? 'Aberto ✓'
                              : unlocked
                              ? `+${node.coins} 🪙`
                              : 'Baú'}
                          </span>
                        </button>
                      </div>
                    );
                  }

                  const done = isNodeCompleted(node.id);
                  const tried = isNodeTriedToday(node.id);
                  const isInProgress = state.inProgressNodeId === node.id;
                  const isActive =
                    !isUnitLocked &&
                    (isInProgress ||
                      (firstActiveNode && firstActiveNode.id === node.id));
                  const isUnlocked = !isUnitLocked && (tried || isActive);

                  const btnTone = done
                    ? unit.theme === 'teal'
                      ? 'teal'
                      : 'gold'
                    : isActive || isInProgress
                    ? unit.theme === 'teal'
                      ? 'teal'
                      : 'red'
                    : isUnlocked
                    ? unit.theme === 'teal'
                      ? 'teal'
                      : 'red'
                    : 'locked';

                  const calloutLabel = isInProgress
                    ? 'VOLTAR'
                    : isActive
                    ? state.completedIds.length === 0 && !state.inProgressNodeId
                      ? 'INICIAR'
                      : 'JOGAR'
                    : null;

                  return (
                    <div
                      key={node.id}
                      className="path-node-slot"
                      style={{ transform: `translateX(${node.offset}px)` }}
                    >
                      {calloutLabel && (
                        <div
                          className={`start-callout ${
                            unit.theme === 'teal' ? 'start-callout--teal' : 'start-callout--red'
                          }`}
                        >
                          {calloutLabel}
                        </div>
                      )}

                      <div className={isActive ? 'node-ring-wrap' : ''}>
                        {isActive && (
                          <div
                            className="node-progress-ring node-progress-ring--active-red"
                            aria-hidden="true"
                          />
                        )}
                        <button
                          type="button"
                          className={`path-circle-btn path-circle-btn--${btnTone}`}
                          disabled={!isUnlocked}
                          onClick={() => onStartNode(node, unit)}
                          aria-label={`${node.title} — ${
                            done ? 'concluída' : isUnlocked ? 'disponível' : 'bloqueada'
                          }`}
                        >
                          <span className="path-circle-face">
                            {done ? (
                              <img
                                src="./assets/figma/check-white.svg"
                                alt=""
                                width={30}
                                height={30}
                              />
                            ) : (
                              <img
                                src="./assets/figma/check-circle.svg"
                                alt=""
                                width={30}
                                height={30}
                                style={{ opacity: isUnlocked ? 1 : 0.7 }}
                              />
                            )}
                          </span>
                        </button>
                      </div>

                      <span
                        className={`path-node-caption ${
                          done ? 'is-done' : isActive || isInProgress ? 'is-active' : ''
                        }`}
                      >
                        {node.shortLabel}
                        {done ? ' ✓' : tried && !done ? ' 🌙' : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      <BottomNav
        activeTab="home"
        onNavigate={onOpenTab}
        unreadFeedCount={unreadFeedCount}
        claimableQuestsCount={claimableQuestsCount}
      />
      <HomeIndicator />

      <ModalDialog
        open={Boolean(guideUnit)}
        onClose={() => setGuideUnit(null)}
        titleId="unit-guide-dialog-title"
        title={guideUnit ? guideUnit.code : 'Missão'}
      >
        {guideUnit && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <ul style={{ margin: 0, paddingInlineStart: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {guideUnit.nodes
                .filter((n) => n.type === 'task')
                .map((task) => (
                  <li key={task.id} style={{ fontSize: 17, fontWeight: 800 }}>
                    {task.shortLabel} (+{task.coins} 🪙)
                  </li>
                ))}
            </ul>
            <TactileButton variant="red-white" onClick={() => setGuideUnit(null)}>
              ENTENDI!
            </TactileButton>
          </div>
        )}
      </ModalDialog>

      <ModalDialog
        open={Boolean(openedChestReward)}
        onClose={() => setOpenedChestReward(null)}
        titleId="chest-dialog-title"
        title="Baú Aberto!"
      >
        {openedChestReward && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <img src="./assets/figma/nav-quests.svg" alt="" width={80} height={80} />
            <p style={{ margin: 0, fontSize: 22, fontWeight: 900, color: '#A87900' }}>
              +{openedChestReward.coins} moedas!
            </p>
            <TactileButton variant="gold" onClick={() => setOpenedChestReward(null)}>
              PEGAR MOEDAS
            </TactileButton>
          </div>
        )}
      </ModalDialog>
    </>
  );
}
