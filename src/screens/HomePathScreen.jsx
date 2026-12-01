import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { ModalDialog } from '../components/ModalDialog';
import { AvatarRenderer } from '../components/MascotAvatar';

/**
 * Main home screen ("Início" & "Início - Retorno 1..4") featuring the Duolingo-inspired
 * winding routine path, Unit 1 & Unit 2 banners, chest rewards, and interactive guide.
 */
export function HomePathScreen({
  state,
  units,
  onStartNode,
  onOpenChest,
  onOpenTab,
  onOpenQuickPractice,
  unreadFeedCount,
  claimableQuestsCount,
}) {
  const [guideUnit, setGuideUnit] = useState(null);
  const [openedChestReward, setOpenedChestReward] = useState(null);

  const isNodeCompleted = (id) => state.completedIds.includes(id);
  const isNodeTriedToday = (id) => state.attemptedIds.includes(id);

  // Determine the first uncompleted/unattempted active task across units
  const allOrderedNodes = units.flatMap((u) => u.nodes);
  const firstActiveNode =
    allOrderedNodes.find((n) => n.type !== 'chest' && !isNodeTriedToday(n.id)) ||
    allOrderedNodes.find((n) => n.type === 'story');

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

      {/* Top Stats Row (unified from Figma 3:4 + ICONES) */}
      <div className="course-stats">
        <button
          type="button"
          className="stat-chip stat-chip--brand"
          onClick={() => onOpenTab('profile')}
          aria-label={`Perfil de ${state.childName}`}
        >
          <AvatarRenderer config={state.avatar} size={30} showBackground />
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
            aria-label={`${state.coins} moedas acumuladas`}
          >
            <img src="./assets/figma/coin.png" alt="" width={24} height={24} />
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
                  <span>{isUnitLocked ? 'Próxima Missão (Desbloqueia ao concluir a 1)' : 'Missão Desbloqueada!'}</span>
                </div>
              )}

              {/* Unit Banner */}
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
                    aria-label={`Abrir guia da ${unit.code}`}
                  >
                    <img src="./assets/figma/unit-guide.svg" alt="" width={24} height={25} />
                  </button>
                </div>
              </div>

              {/* Winding Path */}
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
                              ? `${node.title} já resgatado`
                              : unlocked
                              ? `Abrir ${node.title} para ganhar ${node.coins} moedas`
                              : `${node.title} bloqueado`
                          }
                        >
                          {unlocked ? (
                            <img
                              src="./assets/figma/nav-quests.svg"
                              alt=""
                              width={62}
                              height={58}
                              style={{ opacity: claimed ? 0.55 : 1 }}
                            />
                          ) : (
                            <img
                              src="./assets/figma/chest-locked.png"
                              alt=""
                              width={76}
                              height={63}
                            />
                          )}
                          <span
                            className={`path-node-caption ${
                              claimed ? 'is-done' : unlocked ? 'is-active' : ''
                            }`}
                          >
                            {claimed
                              ? 'Baú aberto ✓'
                              : unlocked
                              ? `Abrir +${node.coins} 🪙`
                              : 'Baú trancado'}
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
                      : 'PRÓXIMA'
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
                            done ? 'concluída' : isUnlocked ? 'disponível para iniciar' : 'bloqueada'
                          }`}
                        >
                          <span className="path-circle-face">
                            {node.type === 'story' ? (
                              <span style={{ fontSize: 26 }} aria-hidden="true">
                                📖
                              </span>
                            ) : done ? (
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
                        {done ? ' ✓' : tried && !done ? ' (amanhã)' : ''}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Quick Practice Card at bottom of path */}
        <div style={{ padding: '0 17px 26px' }}>
          <div className="quest-card" style={{ background: '#F7FBFF', borderColor: '#BCE6FF' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 32 }} aria-hidden="true">🎯</span>
              <div>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
                  Quiz Rápido dos Hábitos
                </h3>
                <p style={{ margin: '2px 0 0', fontSize: 13, color: '#5F6C7B', fontWeight: 700 }}>
                  Revise o que aprendeu e ganhe +5 moedas extras!
                </p>
              </div>
            </div>
            <TactileButton variant="blue-white" onClick={onOpenQuickPractice}>
              Praticar Agora
            </TactileButton>
          </div>
        </div>
      </main>

      <BottomNav
        activeTab="home"
        onNavigate={onOpenTab}
        unreadFeedCount={unreadFeedCount}
        claimableQuestsCount={claimableQuestsCount}
      />
      <HomeIndicator />

      {/* Native <dialog> — Unit Guide (from clicking book icon on Unit Banner) */}
      <ModalDialog
        open={Boolean(guideUnit)}
        onClose={() => setGuideUnit(null)}
        titleId="unit-guide-dialog-title"
        title={guideUnit ? `Guia · ${guideUnit.code}` : 'Guia'}
      >
        {guideUnit && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#555' }}>
              {guideUnit.description}
            </p>
            <ul style={{ margin: 0, paddingInlineStart: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {guideUnit.nodes
                .filter((n) => n.type === 'task')
                .map((task) => (
                  <li key={task.id} style={{ fontSize: 14, fontWeight: 700 }}>
                    <strong>{task.title}</strong> ({task.shift} • +{task.coins} moedas)
                  </li>
                ))}
            </ul>
            <p style={{ margin: 0, fontSize: 13, color: '#777', fontWeight: 600 }}>
              Como funciona: a criança ouve a tarefa, realiza na vida real fora do celular e confirma quando terminar!
            </p>
            <TactileButton variant="red-white" onClick={() => setGuideUnit(null)}>
              Entendi!
            </TactileButton>
          </div>
        )}
      </ModalDialog>

      {/* Native <dialog> — Chest Reward */}
      <ModalDialog
        open={Boolean(openedChestReward)}
        onClose={() => setOpenedChestReward(null)}
        titleId="chest-dialog-title"
        title="Baú Desbloqueado!"
      >
        {openedChestReward && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center' }}>
            <img src="./assets/figma/nav-quests.svg" alt="" width={74} height={74} />
            <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#A87900' }}>
              Você ganhou +{openedChestReward.coins} moedas!
            </p>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#666' }}>
              Parabéns por manter sua rotina em dia! Continue assim para desbloquear novas medalhas.
            </p>
            <TactileButton variant="gold" onClick={() => setOpenedChestReward(null)}>
              Pegar Moedas
            </TactileButton>
          </div>
        )}
      </ModalDialog>
    </>
  );
}
