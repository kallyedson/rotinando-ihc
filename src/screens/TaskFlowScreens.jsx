import React, { useEffect, useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { TactileButton } from '../components/TactileButton';
import { MascotIllustration } from '../components/MascotAvatar';
import { ModalDialog } from '../components/ModalDialog';
import {
  playCelebrationSound,
  playClickSound,
  playCoinSound,
  playGentleRetrySound,
  playSuccessSound,
  speakPortuguese,
  stopSpeech,
} from '../utils/audio';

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
 * 1) Task Prompt Screen (Matches Figma Tarefa 1..4: clean visual focus + large font + audio)
 */
export function TaskPromptScreen({
  task,
  soundEnabled,
  autoSpeak,
  onVerify,
  onCloseToHome,
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  const handleSpeak = () => {
    speakPortuguese(
      task.speechText || task.title,
      soundEnabled,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  useEffect(() => {
    if (autoSpeak && soundEnabled) {
      const timer = setTimeout(() => {
        handleSpeak();
      }, 250);
      return () => {
        clearTimeout(timer);
        stopSpeech();
      };
    }
    return () => stopSpeech();
  }, [task.id]);

  return (
    <>
      <StatusBar showBrand time="3:26" />

      <div className="exercise-header">
        <button
          type="button"
          className="icon-close-btn"
          aria-label="Fechar tarefa"
          onClick={() => setConfirmExitOpen(true)}
        >
          <img src="./assets/figma/close.svg" alt="" width={24} height={24} />
        </button>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={task.progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso da missão"
        >
          <div className="progress-fill" style={{ width: `${task.progressPercent}%` }} />
        </div>
      </div>

      <main className="task-body">
        <h1 className="task-prompt-title">{task.title}</h1>

        <div className="audio-btn-center">
          <button
            type="button"
            className={`audio-square-btn ${isSpeaking ? 'is-speaking' : ''}`}
            onClick={handleSpeak}
            aria-label={`Ouvir: ${task.title}`}
          >
            <img src="./assets/figma/speaker.svg" alt="" width={72} height={54} />
          </button>
          <span className="audio-caption">
            {isSpeaking ? 'Ouvindo...' : 'Toque para ouvir'}
          </span>
        </div>

        <div className="organic-illustration-card">
          {task.image ? (
            <img src={task.image} alt={task.imageAlt} />
          ) : (
            <span className="organic-emoji-art" role="img" aria-label={task.title}>
              {task.emoji || '⭐'}
            </span>
          )}
        </div>
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="green"
          onClick={() => {
            stopSpeech();
            playClickSound(soundEnabled);
            onVerify();
          }}
        >
          VERIFICAR
        </TactileButton>
      </div>
      <HomeIndicator />

      <ModalDialog
        open={confirmExitOpen}
        onClose={() => setConfirmExitOpen(false)}
        titleId="exit-task-dialog-title"
        title="Sair agora?"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TactileButton variant="blue-white" onClick={() => setConfirmExitOpen(false)} autoFocus>
            FICAR NA TAREFA
          </TactileButton>
          <TactileButton
            variant="outline"
            onClick={() => {
              setConfirmExitOpen(false);
              stopSpeech();
              onCloseToHome();
            }}
          >
            VOLTAR AO INÍCIO
          </TactileButton>
        </div>
      </ModalDialog>
    </>
  );
}

/**
 * 2) Feedback: Leave App to Do Real-World Routine (Matches Figma 45:23)
 */
export function TaskLeaveFeedbackScreen({ task, soundEnabled, onBack, onLeaveApp }) {
  useEffect(() => {
    if (soundEnabled) {
      speakPortuguese('Saia do aplicativo e retorne quando completar a tarefa!', soundEnabled);
    }
    return () => stopSpeech();
  }, [task.id]);

  const leaveProgress = Math.min(90, (task.progressPercent || 25) + 15);

  return (
    <>
      <StatusBar showBrand time="3:26" />

      <div className="feedback-top-bar">
        <button
          type="button"
          className="back-arrow-btn"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          aria-label="Voltar"
        >
          <BackArrowIcon />
        </button>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={leaveProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Status da tarefa"
        >
          <div className="progress-fill" style={{ width: `${leaveProgress}%` }} />
        </div>
      </div>

      <div className="task-status-banner" aria-label="Status da missão atual">
        <div className="task-status-left">
          <div className="task-status-thumb">
            {task.image ? (
              <img src={task.image} alt="" />
            ) : (
              <span style={{ fontSize: 22 }} aria-hidden="true">
                {task.emoji || '⭐'}
              </span>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <p className="task-status-name">{task.shortLabel}</p>
            <p className="task-status-sub">+{task.coins} moedas 🪙</p>
          </div>
        </div>
        <span className="task-status-pill">⏳ Fazendo</span>
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Instrução para fazer a tarefa</h1>
        <div className="mascot-bubble">
          <p>Saia do aplicativo e retorne quando completar a tarefa!</p>
        </div>
        <MascotIllustration mood="go" />
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="green"
          onClick={() => {
            stopSpeech();
            playClickSound(soundEnabled);
            onLeaveApp();
          }}
        >
          SAIR
        </TactileButton>
      </div>
      <HomeIndicator />
    </>
  );
}

/**
 * 2.5) Simplified Child-Friendly Real-World Timer Screen
 */
export function TaskAwaySimScreen({ task, soundEnabled, onReturnToConfirm, onReturnToHome }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <>
      <StatusBar time="3:28" />
      <main
        className="mascot-stage"
        style={{ background: 'linear-gradient(180deg, #F4F7FB 0%, #FFFFFF 100%)' }}
      >
        <div className="away-sim-card" style={{ alignItems: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: 16, fontWeight: 900, color: '#FFD43B' }}>
            ⏱ {mins}:{secs}
          </span>

          {task.image ? (
            <img
              src={task.image}
              alt={task.imageAlt}
              style={{
                width: 112,
                height: 88,
                objectFit: 'contain',
                background: '#fff',
                borderRadius: 18,
                padding: 8,
              }}
            />
          ) : (
            <span style={{ fontSize: 64 }} aria-hidden="true">{task.emoji || '⭐'}</span>
          )}

          <h1 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>
            {task.shortLabel}
          </h1>
          <p style={{ margin: 0, fontSize: 16, opacity: 0.9, fontWeight: 700 }}>
            Volte aqui quando terminar!
          </p>
        </div>

        <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TactileButton
            variant="green-white"
            onClick={() => {
              playClickSound(soundEnabled);
              onReturnToConfirm();
            }}
          >
            TERMINEI!
          </TactileButton>
          <TactileButton
            variant="outline"
            onClick={() => {
              playClickSound(soundEnabled);
              onReturnToHome();
            }}
          >
            VER TRILHA
          </TactileButton>
        </div>
      </main>
      <HomeIndicator />
    </>
  );
}

/**
 * 3) Feedback: Confirm Task Completion (Matches Figma 45:286)
 */
export function TaskConfirmScreen({ task, soundEnabled, onBack, onYes, onNo }) {
  useEffect(() => {
    if (soundEnabled) {
      speakPortuguese('Conseguiu concluir a tarefa?', soundEnabled);
    }
    return () => stopSpeech();
  }, [task.id]);

  const confirmProgress = Math.min(100, (task.progressPercent || 25) + 35);

  return (
    <>
      <StatusBar showBrand time="3:26" />

      <div className="feedback-top-bar">
        <button
          type="button"
          className="back-arrow-btn"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          aria-label="Voltar"
        >
          <BackArrowIcon />
        </button>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={confirmProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Etapa de confirmação"
        >
          <div className="progress-fill" style={{ width: `${confirmProgress}%` }} />
        </div>
      </div>

      <div className="task-status-banner task-status-banner--blue" aria-label="Tarefa para confirmar">
        <div className="task-status-left">
          <div className="task-status-thumb">
            {task.image ? (
              <img src={task.image} alt="" />
            ) : (
              <span style={{ fontSize: 22 }} aria-hidden="true">
                {task.emoji || '⭐'}
              </span>
            )}
          </div>
          <div style={{ minWidth: 0 }}>
            <p className="task-status-name">{task.shortLabel}</p>
            <p className="task-status-sub">Pronto para ganhar +{task.coins} 🪙</p>
          </div>
        </div>
        <span className="task-status-pill">❓ Conferindo</span>
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Confirmação da tarefa</h1>
        <div className="mascot-bubble">
          <p>Conseguiu concluir a tarefa?</p>
          <p className="mascot-bubble-sub">+{task.coins} moedas 🪙</p>
        </div>
        <MascotIllustration mood="curious" />
      </main>

      <div className="dual-footer-actions">
        <div style={{ flex: 1 }}>
          <TactileButton
            variant="green"
            icon={<img src="./assets/figma/check-white.svg" alt="" width={24} height={24} />}
            onClick={() => {
              stopSpeech();
              playSuccessSound(soundEnabled);
              onYes();
            }}
          >
            SIM
          </TactileButton>
        </div>

        <div style={{ flex: 1 }}>
          <TactileButton
            variant="cyan"
            icon={<img src="./assets/figma/retry-icon.png" alt="" width={24} height={24} />}
            onClick={() => {
              stopSpeech();
              playGentleRetrySound(soundEnabled);
              onNo();
            }}
          >
            NÃO
          </TactileButton>
        </div>
      </div>
      <HomeIndicator />
    </>
  );
}

/**
 * 4) Feedback: Gentle Encouragement When Not Completed (Matches Figma 51:7)
 */
export function TaskIncompleteScreen({ soundEnabled, onBack, onContinue }) {
  useEffect(() => {
    if (soundEnabled) {
      speakPortuguese('Você foi muito bem, tente novamente amanhã.', soundEnabled);
    }
    return () => stopSpeech();
  }, []);

  return (
    <>
      <StatusBar showBrand time="3:26" />

      <div className="feedback-top-bar">
        <button
          type="button"
          className="back-arrow-btn"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          aria-label="Voltar"
        >
          <BackArrowIcon />
        </button>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={50}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Incentivo"
        >
          <div className="progress-fill progress-fill--blue" style={{ width: '50%' }} />
        </div>
      </div>

      <div className="task-status-banner task-status-banner--soft" aria-label="Status de incentivo">
        <div className="task-status-left">
          <div className="task-status-thumb">
            <span style={{ fontSize: 22 }} aria-hidden="true">
              🌱
            </span>
          </div>
          <div style={{ minWidth: 0 }}>
            <p className="task-status-name">Tudo bem!</p>
            <p className="task-status-sub">A tarefa volta amanhã na trilha</p>
          </div>
        </div>
        <span className="task-status-pill">💛 Ânimo</span>
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Incentivo positivo</h1>
        <div className="mascot-bubble">
          <p>Você foi muito bem, tente novamente amanhã.</p>
        </div>
        <MascotIllustration mood="encourage" />
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="green"
          onClick={() => {
            stopSpeech();
            playClickSound(soundEnabled);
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
 * 5) Recompensa Screen (Matches Figma 41:230 with big readable metrics)
 */
export function RewardScreen({
  earnedCoins = 14,
  accuracyPercent = 100,
  unitTitle = 'Missão concluída!',
  soundEnabled,
  onContinue,
}) {
  useEffect(() => {
    playCelebrationSound(soundEnabled);
    if (soundEnabled) {
      speakPortuguese(`Parabéns! ${unitTitle}`, soundEnabled);
    }
    return () => stopSpeech();
  }, []);

  return (
    <>
      <StatusBar time="3:27" />

      <main className="screen-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="reward-hero">
          <div className="reward-celebration-badge">
            <div className="reward-glow" aria-hidden="true" />
            <MascotIllustration mood="celebrate" className="mascot-figure" />
          </div>

          <h1 className="reward-title">Parabéns!</h1>
          <p className="reward-subtitle">{unitTitle}</p>
        </div>

        <div className="metrics-row">
          <div className="metric-card metric-card--gold">
            <div className="metric-card-header">MOEDAS</div>
            <div className="metric-card-body">
              <img src="./assets/figma/coin.png" alt="" width={28} height={28} />
              <span>{earnedCoins}</span>
            </div>
          </div>

          <div className="metric-card metric-card--green">
            <div className="metric-card-header">CONCLUÍDO</div>
            <div className="metric-card-body">
              <img src="./assets/figma/accuracy-target.svg" alt="" width={28} height={26} />
              <span>{accuracyPercent}%</span>
            </div>
          </div>
        </div>
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="blue"
          onClick={() => {
            stopSpeech();
            playCoinSound(soundEnabled);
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
