import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { TactileButton } from '../components/TactileButton';
import { MascotIllustration } from '../components/MascotAvatar';
import { TaskEditorScreen } from './TaskEditorScreen';
import {
  AGE_GROUPS,
  EXTRA_OPTIONAL_TASKS,
  REMINDER_TIMES,
  ROUTINE_SHIFTS,
} from '../data/gameData';
import { playClickSound, speakPortuguese, stopSpeech } from '../utils/audio';

function BackArrowIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 12H5M5 12l6-6M5 12l6 6"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Welcome Splash ("tela-integracao-inicial" in Figma)
 */
export function WelcomeScreen({ soundEnabled, onStartSetup, onSkipToHome }) {
  return (
    <>
      <StatusBar time="3:24" />
      <main className="mascot-stage" style={{ justifyContent: 'space-between', paddingBlock: 28 }}>
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <p
            style={{
              margin: '0 0 8px',
              fontSize: 38,
              fontWeight: 900,
              color: 'var(--red-face)',
              letterSpacing: '-0.03em',
            }}
          >
            rotinando
          </p>
          <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800, color: 'var(--text-primary)' }}>
            Transforme a rotina do dia em missões divertidas!
          </h1>
        </div>

        <MascotIllustration mood="original" width={270} height={255} />

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TactileButton
            variant="red-white"
            onClick={() => {
              playClickSound(soundEnabled);
              onStartSetup();
            }}
          >
            COMEÇAR AGORA
          </TactileButton>
          <TactileButton
            variant="outline"
            onClick={() => {
              playClickSound(soundEnabled);
              onSkipToHome();
            }}
          >
            JÁ TENHO UMA ROTINA
          </TactileButton>
        </div>
      </main>
      <HomeIndicator />
    </>
  );
}

/**
 * Onboarding Intro (Directly faithful to mascot-sheet.png in Figma CONFIGURAÇÕES INICIAIS)
 */
export function OnboardingIntroScreen({ soundEnabled, onBack, onContinue }) {
  return (
    <>
      <StatusBar time="3:25" />
      <div className="feedback-top-bar">
        <button type="button" className="back-arrow-btn" onClick={onBack} aria-label="Voltar">
          <BackArrowIcon />
        </button>
      </div>

      <main className="mascot-stage mascot-stage--intro">
        <h1 className="visually-hidden">Introdução às configurações iniciais</h1>
        <div className="mascot-bubble mascot-bubble--pointer">
          <p>
            Apenas <strong>algumas perguntas rápidas</strong> antes de começarmos a sua primeira rotina!
          </p>
        </div>
        <MascotIllustration mood="original" className="" width={285} height={285} />
      </main>

      <div className="screen-footer-actions" style={{ paddingTop: 0 }}>
        <TactileButton
          variant="green"
          onClick={() => {
            playClickSound(soundEnabled);
            speakPortuguese('Vamos configurar a sua primeira rotina!', soundEnabled);
            onContinue();
          }}
        >
          CONTINUAR
        </TactileButton>
      </div>
      <HomeIndicator />
    </>
  );
}

/**
 * Minimal, big-font 3-Step Setup Wizard
 */
export function OnboardingWizardScreen({
  initialConfig,
  soundEnabled,
  onBackToIntro,
  onSyncTasks,
  onFinishToHome,
}) {
  const [step, setStep] = useState(1);
  const [childName, setChildName] = useState(initialConfig.childName || 'Lucas');
  const [ageGroup, setAgeGroup] = useState(initialConfig.ageGroup || '6-8');
  const [autoSpeak, setAutoSpeak] = useState(initialConfig.autoSpeak ?? true);
  const [routineShift, setRoutineShift] = useState(initialConfig.routineShift || 'completa');
  const [reminderOpen, setReminderOpen] = useState(false);
  const [reminderTime, setReminderTime] = useState(initialConfig.reminderTime || REMINDER_TIMES[0]);
  const [availableTasks, setAvailableTasks] = useState(
    initialConfig.availableExtraTasks?.length
      ? initialConfig.availableExtraTasks
      : EXTRA_OPTIONAL_TASKS
  );
  const [extraTasks, setExtraTasks] = useState(initialConfig.extraTasks || ['extra-hands']);
  const [editorState, setEditorState] = useState(null);

  const progress = step === 1 ? 33 : step === 2 ? 66 : 95;

  const toggleExtraTask = (id) => {
    playClickSound(soundEnabled);
    setExtraTasks((prev) => {
      const nextExtra = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      onSyncTasks?.({ availableExtraTasks: availableTasks, extraTasks: nextExtra });
      return nextExtra;
    });
  };

  const handleSaveTaskFromEditor = (savedTask) => {
    let nextAvailable;
    let nextExtra = extraTasks;

    if (editorState?.mode === 'edit') {
      nextAvailable = availableTasks.map((item) => (item.id === savedTask.id ? savedTask : item));
    } else {
      nextAvailable = [...availableTasks, savedTask];
      nextExtra = extraTasks.includes(savedTask.id) ? extraTasks : [...extraTasks, savedTask.id];
    }

    setAvailableTasks(nextAvailable);
    setExtraTasks(nextExtra);
    onSyncTasks?.({ availableExtraTasks: nextAvailable, extraTasks: nextExtra });
    setEditorState(null);
  };

  if (editorState) {
    return (
      <TaskEditorScreen
        mode={editorState.mode}
        initialTask={editorState.task}
        soundEnabled={soundEnabled}
        onCancel={() => setEditorState(null)}
        onSave={handleSaveTaskFromEditor}
      />
    );
  }

  const payload = {
    childName: childName.trim() || 'Lucas',
    ageGroup,
    autoSpeak,
    routineShift,
    reminderTime,
    availableExtraTasks: availableTasks,
    extraTasks,
  };

  return (
    <>
      <StatusBar showBrand time="3:25" />

      <div className="exercise-header">
        <button
          type="button"
          className="icon-close-btn"
          aria-label="Voltar"
          onClick={() => {
            stopSpeech();
            if (step === 1) onBackToIntro();
            else setStep((s) => s - 1);
          }}
        >
          <BackArrowIcon />
        </button>

        <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <main className="screen-scroll" style={{ padding: '6px 18px 20px' }}>
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ margin: 0, fontSize: 27, fontWeight: 900, color: 'var(--text-primary)' }}>
              Qual é o seu nome?
            </h1>

            <input
              id="child-name-input"
              aria-label="Nome da criança"
              type="text"
              className="text-input-field"
              value={childName}
              maxLength={24}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="Seu nome..."
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {AGE_GROUPS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`option-card ${ageGroup === item.id ? 'is-selected' : ''}`}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setAgeGroup(item.id);
                  }}
                >
                  <span style={{ fontSize: 19, fontWeight: 900 }}>{item.label}</span>
                  <span style={{ fontSize: 22 }} aria-hidden="true">{item.badge}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`option-card ${autoSpeak ? 'is-selected' : ''}`}
              onClick={() => {
                playClickSound(soundEnabled);
                setAutoSpeak((v) => !v);
              }}
            >
              <span style={{ fontSize: 18, fontWeight: 900 }}>🔊 Falar tarefas</span>
              <span style={{ fontSize: 16, fontWeight: 900, color: autoSpeak ? '#1899D6' : '#888' }}>
                {autoSpeak ? 'SIM' : 'NÃO'}
              </span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ margin: 0, fontSize: 27, fontWeight: 900, color: 'var(--text-primary)' }}>
              Qual horário?
            </h1>

            <button
              type="button"
              className={`option-card ${reminderOpen ? 'is-selected' : ''}`}
              aria-expanded={reminderOpen}
              onClick={() => {
                playClickSound(soundEnabled);
                setReminderOpen((o) => !o);
              }}
            >
              <span style={{ fontSize: 19, fontWeight: 900 }}>⏰ {reminderTime}</span>
              <span aria-hidden="true">{reminderOpen ? '▲' : '▼'}</span>
            </button>

            {reminderOpen && (
              <div className="quest-card" style={{ padding: 10, gap: 6 }}>
                {REMINDER_TIMES.map((timeOpt) => (
                  <button
                    key={timeOpt}
                    type="button"
                    className={`option-card ${reminderTime === timeOpt ? 'is-selected' : ''}`}
                    style={{ padding: '12px 14px', boxShadow: 'none' }}
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setReminderTime(timeOpt);
                      setReminderOpen(false);
                    }}
                  >
                    <span style={{ fontSize: 18, fontWeight: 900 }}>{timeOpt}</span>
                  </button>
                ))}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {ROUTINE_SHIFTS.map((shift) => (
                <button
                  key={shift.id}
                  type="button"
                  className={`option-card ${routineShift === shift.id ? 'is-selected' : ''}`}
                  style={{ flexDirection: 'column', textAlign: 'center', padding: 16 }}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setRoutineShift(shift.id);
                  }}
                >
                  <span style={{ fontSize: 28 }} aria-hidden="true">{shift.icon}</span>
                  <span style={{ fontSize: 17, fontWeight: 900 }}>{shift.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h1 style={{ margin: 0, fontSize: 27, fontWeight: 900, color: 'var(--text-primary)' }}>
              Tarefas extras
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {availableTasks.map((item) => {
                const selected = extraTasks.includes(item.id);
                return (
                  <div key={item.id} className="task-extra-row">
                    <button
                      type="button"
                      className={`option-card ${selected ? 'is-selected' : ''}`}
                      onClick={() => toggleExtraTask(item.id)}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                        {item.customImageUrl ? (
                          <img src={item.customImageUrl} alt="" className="task-extra-thumb" />
                        ) : (
                          <span style={{ fontSize: 26, flexShrink: 0 }} aria-hidden="true">
                            {item.emoji || '⭐'}
                          </span>
                        )}
                        <span
                          style={{
                            fontSize: 18,
                            fontWeight: 900,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.title}
                        </span>
                      </span>
                      <span
                        style={{
                          fontSize: 20,
                          fontWeight: 900,
                          color: selected ? '#1899D6' : '#999',
                          flexShrink: 0,
                        }}
                      >
                        {selected ? '✓' : '+'}
                      </span>
                    </button>

                    {selected && (
                      <button
                        type="button"
                        className="task-edit-pencil-btn"
                        aria-label={`Editar ${item.title}`}
                        title={`Editar ${item.title}`}
                        onClick={() => {
                          playClickSound(soundEnabled);
                          setEditorState({ mode: 'edit', task: item });
                        }}
                      >
                        ✏️
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {step < 3 ? (
        <div className="dual-footer-actions">
          <div style={{ flex: 1 }}>
            <TactileButton
              variant="outline"
              onClick={() => {
                playClickSound(soundEnabled);
                if (step === 1) onBackToIntro();
                else setStep((s) => s - 1);
              }}
            >
              VOLTAR
            </TactileButton>
          </div>
          <div style={{ flex: 1 }}>
            <TactileButton
              variant="green"
              onClick={() => {
                playClickSound(soundEnabled);
                setStep((s) => s + 1);
              }}
            >
              PRÓXIMO
            </TactileButton>
          </div>
        </div>
      ) : (
        <div className="screen-footer-actions">
          <TactileButton
            variant="blue-white"
            onClick={() => {
              playClickSound(soundEnabled);
              setEditorState({ mode: 'create', task: null });
            }}
          >
            CRIAR TAREFA
          </TactileButton>
          <TactileButton
            variant="green-white"
            onClick={() => {
              playClickSound(soundEnabled);
              onFinishToHome(payload);
            }}
          >
            COMEÇAR MISSÃO 1
          </TactileButton>
        </div>
      )}
      <HomeIndicator />
    </>
  );
}
