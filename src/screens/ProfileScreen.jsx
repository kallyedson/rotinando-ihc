import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { AvatarRenderer } from '../components/MascotAvatar';
import { ModalDialog } from '../components/ModalDialog';
import { AGE_GROUPS, BADGES_DATA } from '../data/gameData';
import { playClickSound } from '../utils/audio';

/**
 * Simplified Child Profile & Parent Routine Settings screen (zero quiz clutter, larger text).
 */
export function ProfileScreen({
  state,
  onOpenTab,
  onOpenAvatarEditor,
  onOpenOnboarding,
  onToggleSound,
  onToggleAutoSpeak,
  onUpdateChildName,
  onResetProgress,
  unreadFeedCount,
  claimableQuestsCount,
}) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(state.childName);

  const ageLabel = AGE_GROUPS.find((a) => a.id === state.ageGroup)?.label || '6 a 8 anos';
  const earnedBadgesCount = BADGES_DATA.filter((b) => b.requirement(state)).length;

  return (
    <>
      <StatusBar time="3:52" battery={57} />

      <div
        style={{
          padding: '10px 17px 12px',
          borderBottom: '2px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#fff',
        }}
      >
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 900, color: 'var(--text-primary)' }}>
          Perfil
        </h1>
        <button
          type="button"
          className="option-card"
          style={{ width: 'auto', padding: '8px 14px', boxShadow: 'none' }}
          onClick={() => {
            setNameDraft(state.childName);
            setSettingsOpen(true);
          }}
          aria-label="Abrir ajustes"
        >
          <span style={{ fontSize: 16, fontWeight: 900 }}>⚙️ Ajustes</span>
        </button>
      </div>

      <main className="screen-scroll">
        <div className="section-content">
          <div
            className="quest-card"
            style={{
              alignItems: 'center',
              textAlign: 'center',
              background: 'linear-gradient(180deg, #F4FBFF 0%, #FFFFFF 100%)',
            }}
          >
            <AvatarRenderer config={state.avatar} size={156} showBackground />
            <div>
              <h2 style={{ margin: '0 0 4px', fontSize: 26, fontWeight: 900, color: 'var(--text-strong)' }}>
                {state.childName}
              </h2>
              <p style={{ margin: 0, fontSize: 16, color: '#666', fontWeight: 800 }}>
                {ageLabel}
              </p>
            </div>
            <TactileButton
              variant="blue-white"
              onClick={() => {
                playClickSound(state.soundEnabled);
                onOpenAvatarEditor();
              }}
            >
              🎨 MUDAR AVATAR
            </TactileButton>
          </div>

          <div className="badges-grid">
            <div className="quest-card" style={{ padding: 14, alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 26 }} aria-hidden="true">🔥</span>
              <strong style={{ fontSize: 24 }}>{state.streak}</strong>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#777' }}>Dias</span>
            </div>
            <div className="quest-card" style={{ padding: 14, alignItems: 'center', gap: 4 }}>
              <img src="./assets/figma/coin.png" alt="" width={28} height={28} />
              <strong style={{ fontSize: 24 }}>{state.coins}</strong>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#777' }}>Moedas</span>
            </div>
            <div className="quest-card" style={{ padding: 14, alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 26 }} aria-hidden="true">✅</span>
              <strong style={{ fontSize: 24 }}>{state.completedIds.length}</strong>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#777' }}>Feitas</span>
            </div>
            <div className="quest-card" style={{ padding: 14, alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 26 }} aria-hidden="true">🏅</span>
              <strong style={{ fontSize: 24 }}>
                {earnedBadgesCount}/{BADGES_DATA.length}
              </strong>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#777' }}>Medalhas</span>
            </div>
          </div>

          <TactileButton variant="outline" onClick={onOpenOnboarding}>
            🧩 EDITAR ROTINA INICIAL
          </TactileButton>
        </div>
      </main>

      <BottomNav
        activeTab="profile"
        onNavigate={onOpenTab}
        unreadFeedCount={unreadFeedCount}
        claimableQuestsCount={claimableQuestsCount}
      />
      <HomeIndicator />

      <ModalDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        titleId="parent-settings-title"
        title="Ajustes"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label htmlFor="edit-child-name" style={{ display: 'block', marginBottom: 4, fontWeight: 800, fontSize: 15 }}>
              Nome
            </label>
            <input
              id="edit-child-name"
              type="text"
              className="text-input-field"
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
            />
          </div>

          <button
            type="button"
            className={`option-card ${state.soundEnabled ? 'is-selected' : ''}`}
            onClick={onToggleSound}
          >
            <span style={{ fontWeight: 800, fontSize: 17 }}>🔊 Som</span>
            <span style={{ fontWeight: 900, fontSize: 16 }}>{state.soundEnabled ? 'SIM' : 'NÃO'}</span>
          </button>

          <button
            type="button"
            className={`option-card ${state.autoSpeak ? 'is-selected' : ''}`}
            onClick={onToggleAutoSpeak}
          >
            <span style={{ fontWeight: 800, fontSize: 17 }}>🗣️ Falar</span>
            <span style={{ fontWeight: 900, fontSize: 16 }}>{state.autoSpeak ? 'SIM' : 'NÃO'}</span>
          </button>

          <TactileButton
            variant="blue-white"
            onClick={() => {
              onUpdateChildName(nameDraft.trim() || 'Lucas');
              setSettingsOpen(false);
            }}
          >
            SALVAR
          </TactileButton>

          <TactileButton
            variant="outline"
            onClick={() => {
              setSettingsOpen(false);
              onResetProgress();
            }}
          >
            REINICIAR DIA
          </TactileButton>
        </div>
      </ModalDialog>
    </>
  );
}
