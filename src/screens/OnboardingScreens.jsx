import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { TactileButton } from '../components/TactileButton';
import { MascotIllustration } from '../components/MascotAvatar';
import {
  AGE_GROUPS,
  EXTRA_OPTIONAL_TASKS,
  REMINDER_TIMES,
  ROUTINE_SHIFTS,
} from '../data/gameData';
import { playClickSound, speakPortuguese, stopSpeech } from '../utils/audio';

function BackArrowIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
      <StatusBar time="3:24" battery={65} />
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

        <MascotIllustration />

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
      <StatusBar time="3:25" battery={65} />
      <div className="feedback-top-bar">
        <button type="button" className="back-arrow-btn" onClick={onBack} aria-label="Voltar">
          <BackArrowIcon />
        </button>
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Introdução às configurações iniciais</h1>
        <div className="mascot-bubble">
          <p>
            Apenas <strong>algumas perguntas rápidas</strong> antes de começarmos a sua primeira rotina!
          </p>
        </div>
        <MascotIllustration />
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="red-white"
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
 * 3-Step Configurações Iniciais Wizard (rebuilds Figma 68:141, 89:121, 3:129 into real PT-BR UX)
 */
export function OnboardingWizardScreen({
  initialConfig,
  soundEnabled,
  onBackToIntro,
  onFinishToAvatar,
  onFinishToHome,
}) {
  const [step, setStep] = useState(1);
  const [childName, setChildName] = useState(initialConfig.childName || 'Lucas');
  const [ageGroup, setAgeGroup] = useState(initialConfig.ageGroup || '6-8');
  const [autoSpeak, setAutoSpeak] = useState(initialConfig.autoSpeak ?? true);
  const [routineShift, setRoutineShift] = useState(initialConfig.routineShift || 'completa');
  const [reminderOpen, setReminderOpen] = useState(false);
  const [reminderTime, setReminderTime] = useState(initialConfig.reminderTime || REMINDER_TIMES[0]);
  const [extraTasks, setExtraTasks] = useState(initialConfig.extraTasks || ['extra-hands']);

  const progress = step === 1 ? 33 : step === 2 ? 66 : 95;

  const toggleExtraTask = (id) => {
    playClickSound(soundEnabled);
    setExtraTasks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const payload = {
    childName: childName.trim() || 'Lucas',
    ageGroup,
    autoSpeak,
    routineShift,
    reminderTime,
    extraTasks,
  };

  return (
    <>
      <StatusBar showBrand time="3:25" battery={65} />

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
            <h1 style={{ margin: 0, fontSize: 23, fontWeight: 800, color: 'var(--text-primary)' }}>
              Quem vai fazer a rotina?
            </h1>

            <div>
              <label
                htmlFor="child-name-input"
                style={{ display: 'block', marginBottom: 6, fontWeight: 800, fontSize: 14 }}
              >
                Nome ou apelido da criança
              </label>
              <input
                id="child-name-input"
                type="text"
                className="text-input-field"
                value={childName}
                maxLength={24}
                onChange={(e) => setChildName(e.target.value)}
                placeholder="Ex: Lucas, Maria..."
              />
            </div>

            <div>
              <p style={{ margin: '0 0 8px', fontWeight: 800, fontSize: 14 }}>Faixa etária</p>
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
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 800 }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: '#666', fontWeight: 700 }}>{item.subtitle}</div>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 800 }}>{item.badge}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className={`option-card ${autoSpeak ? 'is-selected' : ''}`}
              onClick={() => {
                playClickSound(soundEnabled);
                setAutoSpeak((v) => !v);
              }}
            >
              <div>
                <div style={{ fontSize: 15, fontWeight: 800 }}>🔊 Leitura em voz alta</div>
                <div style={{ fontSize: 12, color: '#666', fontWeight: 700 }}>
                  Ideal para crianças em fase de alfabetização
                </div>
              </div>
              <span style={{ fontWeight: 900, color: autoSpeak ? '#1899D6' : '#888' }}>
                {autoSpeak ? 'ATIVO' : 'DESLIGADO'}
              </span>
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ margin: 0, fontSize: 23, fontWeight: 800, color: 'var(--text-primary)' }}>
              Quando acontecem as tarefas?
            </h1>

            <div>
              <p style={{ margin: '0 0 8px', fontWeight: 800, fontSize: 14 }}>
                Horário principal do lembrete
              </p>
              <button
                type="button"
                className={`option-card ${reminderOpen ? 'is-selected' : ''}`}
                aria-expanded={reminderOpen}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setReminderOpen((o) => !o);
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 800 }}>⏰ {reminderTime}</span>
                <span aria-hidden="true">{reminderOpen ? '▲' : '▼'}</span>
              </button>

              {reminderOpen && (
                <div
                  className="quest-card"
                  style={{ marginTop: 8, padding: 10, gap: 6 }}
                >
                  {REMINDER_TIMES.map((timeOpt) => (
                    <button
                      key={timeOpt}
                      type="button"
                      className={`option-card ${reminderTime === timeOpt ? 'is-selected' : ''}`}
                      style={{ padding: '10px 12px', boxShadow: 'none' }}
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setReminderTime(timeOpt);
                        setReminderOpen(false);
                      }}
                    >
                      <span style={{ fontSize: 14, fontWeight: 800 }}>{timeOpt}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p style={{ margin: '0 0 8px', fontWeight: 800, fontSize: 14 }}>Turno da rotina</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {ROUTINE_SHIFTS.map((shift) => (
                  <button
                    key={shift.id}
                    type="button"
                    className={`option-card ${routineShift === shift.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setRoutineShift(shift.id);
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 800 }}>{shift.label}</div>
                      <div style={{ fontSize: 12, color: '#666', fontWeight: 700 }}>{shift.detail}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h1 style={{ margin: 0, fontSize: 23, fontWeight: 800, color: 'var(--text-primary)' }}>
              Monte a Missão Diária
            </h1>
            <p style={{ margin: 0, fontSize: 14, color: '#666', fontWeight: 700 }}>
              As 4 tarefas principais já estão prontas no seu caminho. Quer adicionar extras na Missão 2?
            </p>

            <div className="quest-card" style={{ padding: 12, background: '#FFF5F5', borderColor: '#FFD1D2' }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: '#C83336', letterSpacing: 0.5 }}>
                INCLUÍDO NA MISSÃO DIÁRIA 1
              </div>
              <div style={{ fontSize: 14, fontWeight: 800 }}>
                🪥 Escovar os dentes • 🚿 Banhar • 🍝 Se alimentar • 🌙 Dormir
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {EXTRA_OPTIONAL_TASKS.map((item) => {
                const selected = extraTasks.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`option-card ${selected ? 'is-selected' : ''}`}
                    onClick={() => toggleExtraTask(item.id)}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: 22 }} aria-hidden="true">{item.emoji}</span>
                      <span style={{ fontSize: 15, fontWeight: 800 }}>{item.title}</span>
                    </span>
                    <span style={{ fontWeight: 900, color: selected ? '#1899D6' : '#999' }}>
                      {selected ? '✓' : '+'}
                    </span>
                  </button>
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
              variant="red-white"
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
              onFinishToAvatar(payload);
            }}
          >
            PERSONALIZAR AVATAR
          </TactileButton>
          <TactileButton
            variant="green-white"
            onClick={() => {
              playClickSound(soundEnabled);
              onFinishToHome(payload);
            }}
          >
            IR PARA MISSÃO DIÁRIA 1
          </TactileButton>
        </div>
      )}
      <HomeIndicator />
    </>
  );
}
