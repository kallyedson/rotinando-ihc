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
 * 1) Task Prompt Screen (Matches Figma Tarefa 1..4: 6:2, 41:92, 41:140, 41:185)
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
      <StatusBar showBrand time="3:26" battery={64} />

      <div className="exercise-header">
        <button
          type="button"
          className="icon-close-btn"
          aria-label="Fechar tarefa e voltar para o início"
          onClick={() => setConfirmExitOpen(true)}
        >
          <img src="./assets/figma/close.svg" alt="" width={22} height={22} />
        </button>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={task.progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progresso da missão diária"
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
            aria-label={`Ouvir instrução: ${task.title}`}
          >
            <img src="./assets/figma/speaker.svg" alt="" width={68} height={52} />
          </button>
          <span className="audio-caption">
            {isSpeaking ? 'Falando...' : 'Toque para ouvir a tarefa'}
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

        {task.tip && <div className="task-tip-pill">{task.tip}</div>}
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="red"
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
        title="Sair desta tarefa?"
      >
        <p style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700, color: '#666' }}>
          Você pode voltar para o início e tentar fazer esta tarefa mais tarde!
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <TactileButton variant="blue-white" onClick={() => setConfirmExitOpen(false)} autoFocus>
            Continuar na Tarefa
          </TactileButton>
          <TactileButton
            variant="outline"
            onClick={() => {
              setConfirmExitOpen(false);
              stopSpeech();
              onCloseToHome();
            }}
          >
            Voltar ao Início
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

  return (
    <>
      <StatusBar showBrand time="3:26" battery={64} />

      <div className="feedback-top-bar">
        <button
          type="button"
          className="back-arrow-btn"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
          aria-label="Voltar para a tarefa"
        >
          <BackArrowIcon />
        </button>
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Instrução para sair do aplicativo</h1>
        <div className="mascot-bubble">
          <p>Saia do aplicativo e retorne quando completar a tarefa!</p>
          <p className="mascot-bubble-sub">Tarefa atual: {task.title}</p>
        </div>
        <MascotIllustration />
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="red"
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
 * 2.5) Interactive Prototype Simulator: Child Doing Real-World Task & Returning to App
 * Bridges the Figma "SAIR" -> "Início - Retorno" -> "Conseguiu concluir a tarefa?" flow seamlessly!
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
      <StatusBar time="3:28" battery={63} />
      <main
        className="mascot-stage"
        style={{ background: 'linear-gradient(180deg, #F4F7FB 0%, #FFFFFF 100%)' }}
      >
        <div className="away-sim-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, fontWeight: 800, opacity: 0.8, letterSpacing: 0.6 }}>
              MODO VIDA REAL
            </span>
            <span style={{ fontSize: 13, fontWeight: 800, color: '#FFD43B' }}>
              ⏱ {mins}:{secs}
            </span>
          </div>

          <h1 style={{ margin: 0, fontSize: 21, fontWeight: 800 }}>
            Hora de fazer na vida real!
          </h1>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.4, opacity: 0.9, fontWeight: 600 }}>
            No celular real, a criança minimiza o Rotinando para{' '}
            <strong>{task.shortLabel.toLowerCase()}</strong>. Quando voltar, o aplicativo pergunta se ela conseguiu!
          </p>

          <div className="away-sim-notif">
            <span style={{ fontSize: 28 }} aria-hidden="true">🔔</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 900 }}>Rotinando • Lembrete</div>
              <div style={{ fontSize: 12, opacity: 0.9, fontWeight: 600 }}>
                Terminou de {task.shortLabel.toLowerCase()}? Toque para responder!
              </div>
            </div>
          </div>
        </div>

        <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <TactileButton
            variant="green-white"
            onClick={() => {
              playClickSound(soundEnabled);
              onReturnToConfirm();
            }}
          >
            Voltei! Responder agora
          </TactileButton>
          <TactileButton
            variant="outline"
            onClick={() => {
              playClickSound(soundEnabled);
              onReturnToHome();
            }}
          >
            Ir para Tela Início (Retorno)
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

  return (
    <>
      <StatusBar showBrand time="3:26" battery={64} />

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
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Confirmação da tarefa</h1>
        <div className="mascot-bubble">
          <p>Conseguiu concluir a tarefa?</p>
          <p className="mascot-bubble-sub">
            {task.title} (+{task.coins} moedas)
          </p>
        </div>
        <MascotIllustration />
      </main>

      <div className="dual-footer-actions">
        <div style={{ flex: 1 }}>
          <TactileButton
            variant="green"
            icon={<img src="./assets/figma/check-white.svg" alt="" width={22} height={22} />}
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
      <StatusBar showBrand time="3:26" battery={64} />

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
      </div>

      <main className="mascot-stage">
        <h1 className="visually-hidden">Incentivo positivo</h1>
        <div className="mascot-bubble">
          <p>Você foi muito bem, tente novamente amanhã.</p>
          <p className="mascot-bubble-sub">Cada passo conta na sua rotina!</p>
        </div>
        <MascotIllustration />
      </main>

      <div className="screen-footer-actions">
        <TactileButton
          variant="red"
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
 * 5) Recompensa Screen (Matches Figma 41:230 with fixed celebration hero & "CONCLUÍDO" metric)
 */
export function RewardScreen({
  earnedCoins = 14,
  accuracyPercent = 100,
  unitTitle = 'Você completou todas as tarefas!',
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
      <StatusBar time="3:27" battery={63} />

      <main className="screen-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="reward-hero">
          <div className="reward-celebration-badge">
            <div className="reward-glow" aria-hidden="true" />
            <MascotIllustration className="mascot-figure" />
          </div>

          <h1 className="reward-title">Parabéns!</h1>
          <p className="reward-subtitle">{unitTitle}</p>
        </div>

        <div className="metrics-row">
          <div className="metric-card metric-card--gold">
            <div className="metric-card-header">MOEDAS</div>
            <div className="metric-card-body">
              <img src="./assets/figma/coin.png" alt="" width={27} height={27} />
              <span>{earnedCoins}</span>
            </div>
          </div>

          <div className="metric-card metric-card--green">
            <div className="metric-card-header">CONCLUÍDO</div>
            <div className="metric-card-body">
              <img src="./assets/figma/accuracy-target.svg" alt="" width={27} height={25} />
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

/**
 * 6) Interactive Story / Quick Quiz Screen (Adapted from Figma OUTRAS TELAS 3:130 & 3:131)
 */
export function StoryQuizScreen({
  title = 'Desafio dos Super-Hábitos',
  questions,
  coinsReward = 6,
  soundEnabled,
  onClose,
  onComplete,
}) {
  const [idx, setIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | correct | wrong

  const current = questions[idx];
  const progress = Math.round(((idx + (status === 'correct' ? 1 : 0)) / questions.length) * 100);

  const handleCheck = () => {
    if (!selectedId) return;
    const chosen = current.options.find((o) => o.id === selectedId);
    if (chosen?.correct) {
      setStatus('correct');
      playSuccessSound(soundEnabled);
    } else {
      setStatus('wrong');
      playGentleRetrySound(soundEnabled);
    }
  };

  const handleNext = () => {
    if (status === 'wrong') {
      setStatus('idle');
      setSelectedId(null);
      return;
    }
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelectedId(null);
      setStatus('idle');
    } else {
      onComplete(coinsReward);
    }
  };

  return (
    <>
      <StatusBar showBrand time="3:27" battery={63} />

      <div className="exercise-header">
        <button
          type="button"
          className="icon-close-btn"
          onClick={() => {
            stopSpeech();
            onClose();
          }}
          aria-label="Fechar quiz"
        >
          <img src="./assets/figma/close.svg" alt="" width={22} height={22} />
        </button>

        <div className="progress-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill progress-fill--blue" style={{ width: `${Math.max(15, progress)}%` }} />
        </div>
      </div>

      <main className="task-body" style={{ overflowY: 'auto' }}>
        <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 900, color: '#1899D6', letterSpacing: 0.7 }}>
          {title.toUpperCase()} • {idx + 1}/{questions.length}
        </p>
        <h1 className="task-prompt-title" style={{ fontSize: 22, marginBottom: 14 }}>
          {current.prompt}
        </h1>

        <button
          type="button"
          className="option-card"
          style={{ marginBottom: 18, background: '#F4FBFF', borderColor: '#BCE6FF' }}
          onClick={() => speakPortuguese(current.speechText || current.prompt, soundEnabled)}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, color: '#005A8D' }}>
            <span aria-hidden="true">🔊</span> Ouvir pergunta em voz alta
          </span>
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {current.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            const stateClass =
              status === 'correct' && isSelected
                ? 'is-correct'
                : status === 'wrong' && isSelected
                ? 'is-wrong'
                : isSelected
                ? 'is-selected'
                : '';

            return (
              <button
                key={opt.id}
                type="button"
                disabled={status === 'correct'}
                className={`option-card ${stateClass}`}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setSelectedId(opt.id);
                }}
              >
                <span style={{ fontSize: 16, fontWeight: 800 }}>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </main>

      {status === 'idle' ? (
        <div className="screen-footer-actions">
          <TactileButton
            variant="green-white"
            disabled={!selectedId}
            onClick={handleCheck}
          >
            VERIFICAR RESPOSTA
          </TactileButton>
        </div>
      ) : (
        <div className={`quiz-feedback-sheet ${status === 'correct' ? 'is-correct' : 'is-wrong'}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 22 }} aria-hidden="true">
              {status === 'correct' ? '✅' : '💡'}
            </span>
            <strong style={{ fontSize: 19 }}>
              {status === 'correct' ? 'Muito bem!' : 'Quase lá! Tente de novo.'}
            </strong>
          </div>
          <p style={{ margin: '0 0 14px', fontSize: 14, fontWeight: 700 }}>
            {status === 'correct' ? current.explanation : current.hint}
          </p>
          <TactileButton
            variant={status === 'correct' ? 'green-white' : 'red-white'}
            onClick={handleNext}
          >
            {status === 'correct'
              ? idx + 1 < questions.length
                ? 'CONTINUAR'
                : `GANHAR +${coinsReward} MOEDAS`
              : 'TENTAR NOVAMENTE'}
          </TactileButton>
        </div>
      )}
      <HomeIndicator />
    </>
  );
}
