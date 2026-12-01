import React, { useEffect, useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { TactileButton } from '../components/TactileButton';
import { TASK_ICON_CHOICES, TASK_PRESET_SUGGESTIONS } from '../data/gameData';
import { playClickSound, playSuccessSound } from '../utils/audio';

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

function MicIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 15V4M12 4l-4 4M12 4l4 4M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Task Creation / Editing Screen modeled after the user's Editar Tarefa prototype
 * adapted to Rotinando's child-friendly Duolingo-style design tokens.
 */
export function TaskEditorScreen({
  mode = 'create',
  initialTask = null,
  soundEnabled,
  onCancel,
  onSave,
}) {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [selectedEmoji, setSelectedEmoji] = useState(initialTask?.emoji || '🧼');
  const [customImageUrl, setCustomImageUrl] = useState(initialTask?.customImageUrl || null);
  const [customImageName, setCustomImageName] = useState(initialTask?.customImageName || '');
  const [presetsOpen, setPresetsOpen] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [hasRecordedAudio, setHasRecordedAudio] = useState(Boolean(initialTask?.audioSimulated));
  const [showNameHint, setShowNameHint] = useState(false);

  useEffect(() => {
    if (!isRecording) return undefined;
    const interval = setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleSelectPreset = (preset) => {
    playClickSound(soundEnabled);
    setTitle(preset.title);
    setSelectedEmoji(preset.emoji);
    setCustomImageUrl(null);
    setCustomImageName('');
    setShowNameHint(false);
  };

  const handleSelectIcon = (emoji) => {
    playClickSound(soundEnabled);
    setSelectedEmoji(emoji);
    setCustomImageUrl(null);
    setCustomImageName('');
  };

  const handleUploadChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    playClickSound(soundEnabled);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImageUrl(reader.result);
        setCustomImageName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleToggleRecording = () => {
    playClickSound(soundEnabled);
    if (!isRecording) {
      setRecordSeconds(0);
      setIsRecording(true);
    } else {
      setIsRecording(false);
      setHasRecordedAudio(true);
    }
  };

  const handleSave = () => {
    const cleaned = title.trim();
    if (!cleaned) {
      setShowNameHint(true);
      return;
    }
    playSuccessSound(soundEnabled);
    onSave({
      id: initialTask?.id || `custom-${Date.now()}`,
      title: cleaned,
      emoji: selectedEmoji,
      customImageUrl,
      customImageName,
      audioSimulated: hasRecordedAudio,
    });
  };

  const formattedSecs = String(recordSeconds % 60).padStart(2, '0');
  const formattedMins = String(Math.floor(recordSeconds / 60)).padStart(2, '0');

  return (
    <>
      <StatusBar showBrand time="3:52" />

      <div className="feedback-top-bar">
        <button
          type="button"
          className="back-arrow-btn"
          onClick={() => {
            playClickSound(soundEnabled);
            onCancel();
          }}
          aria-label="Voltar para tarefas extras"
        >
          <BackArrowIcon />
        </button>
      </div>

      <main className="screen-scroll" style={{ padding: '4px 18px 20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 900, color: 'var(--text-primary)' }}>
            {mode === 'edit' ? 'Editar tarefa' : 'Criar tarefa'}
          </h1>

          {/* 1. Selecionar ou escrever uma tarefa */}
          <section className="task-editor-section" aria-label="Selecionar uma tarefa">
            <h2 className="task-editor-label">Selecionar uma tarefa</h2>

            <div className="task-editor-card">
              <div className="task-combo-row">
                <button
                  type="button"
                  className="task-dropdown-btn"
                  aria-expanded={presetsOpen}
                  aria-label={presetsOpen ? 'Recolher sugestões' : 'Mostrar sugestões'}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setPresetsOpen((prev) => !prev);
                  }}
                >
                  <span aria-hidden="true">{presetsOpen ? '▼' : '▶'}</span>
                </button>

                <input
                  type="text"
                  className="task-combo-input"
                  value={title}
                  maxLength={36}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (showNameHint && e.target.value.trim()) setShowNameHint(false);
                  }}
                  placeholder="Nome da tarefa"
                  aria-label="Nome da tarefa"
                />
              </div>

              {showNameHint && (
                <p style={{ margin: '6px 0 0', fontSize: 13, fontWeight: 800, color: '#D92D2D' }}>
                  Escreva ou escolha uma tarefa acima.
                </p>
              )}

              {presetsOpen && (
                <div className="task-preset-list" role="listbox" aria-label="Sugestões de tarefas">
                  {TASK_PRESET_SUGGESTIONS.map((preset) => {
                    const isMatch = title.trim().toLowerCase() === preset.title.toLowerCase();
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="option"
                        aria-selected={isMatch}
                        className={`task-preset-item ${isMatch ? 'is-selected' : ''}`}
                        onClick={() => handleSelectPreset(preset)}
                      >
                        <span style={{ fontSize: 20 }} aria-hidden="true">{preset.emoji}</span>
                        <span>{preset.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* 2. Escolha um ícone ou faça upload de imagem */}
          <section className="task-editor-section" aria-label="Escolha uma imagem">
            <h2 className="task-editor-label">Escolha um ícone ou imagem</h2>

            <div className="task-editor-card" style={{ gap: 12 }}>
              <div className="task-icon-grid" role="radiogroup" aria-label="Opções de ícones">
                {TASK_ICON_CHOICES.map((iconOpt) => {
                  const active = !customImageUrl && selectedEmoji === iconOpt.emoji;
                  return (
                    <button
                      key={iconOpt.emoji}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={iconOpt.label}
                      title={iconOpt.label}
                      className={`task-icon-choice ${active ? 'is-selected' : ''}`}
                      onClick={() => handleSelectIcon(iconOpt.emoji)}
                    >
                      <span aria-hidden="true">{iconOpt.emoji}</span>
                    </button>
                  );
                })}
              </div>

              <div className="task-upload-bar">
                <div className="task-preview-badge" aria-label="Ícone selecionado">
                  {customImageUrl ? (
                    <img src={customImageUrl} alt="" />
                  ) : (
                    <span style={{ fontSize: 24 }}>{selectedEmoji}</span>
                  )}
                </div>

                <label className="task-upload-trigger">
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {customImageName || 'Ou faça um upload'}
                  </span>
                  <UploadIcon />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadChange}
                    style={{ display: 'none' }}
                  />
                </label>

                {customImageUrl && (
                  <button
                    type="button"
                    className="task-clear-upload-btn"
                    onClick={() => {
                      setCustomImageUrl(null);
                      setCustomImageName('');
                    }}
                    aria-label="Remover imagem"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* 3. Simulação de gravação de áudio */}
          <section className="task-editor-section" aria-label="Grave um áudio com instruções">
            <h2 className="task-editor-label">Grave um áudio com instruções</h2>

            <button
              type="button"
              className={`audio-record-card ${
                isRecording ? 'is-recording' : hasRecordedAudio ? 'is-recorded' : ''
              }`}
              onClick={handleToggleRecording}
              aria-pressed={isRecording}
            >
              <span className="audio-record-icon-box">
                {isRecording ? <span className="recording-dot" aria-hidden="true" /> : <MicIcon />}
              </span>
              <span className="audio-record-text">
                <strong>
                  {isRecording
                    ? `Gravando... ${formattedMins}:${formattedSecs}`
                    : hasRecordedAudio
                    ? 'Áudio de instrução salvo ✓'
                    : 'Toque para gravar'}
                </strong>
                <small>
                  {isRecording
                    ? 'Toque novamente para parar'
                    : hasRecordedAudio
                    ? 'Simulação pronta • Toque para regravar'
                    : 'Simulação de voz para a criança'}
                </small>
              </span>
            </button>
          </section>
        </div>
      </main>

      <div className="dual-footer-actions">
        <div style={{ flex: 1 }}>
          <TactileButton
            variant="outline"
            onClick={() => {
              playClickSound(soundEnabled);
              onCancel();
            }}
          >
            CANCELAR
          </TactileButton>
        </div>
        <div style={{ flex: 1 }}>
          <TactileButton variant="green" onClick={handleSave}>
            CONCLUIR
          </TactileButton>
        </div>
      </div>
      <HomeIndicator />
    </>
  );
}
