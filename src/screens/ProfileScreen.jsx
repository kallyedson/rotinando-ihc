import React, { useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { BottomNav } from '../components/BottomNav';
import { TactileButton } from '../components/TactileButton';
import { AvatarRenderer } from '../components/MascotAvatar';
import { ModalDialog } from '../components/ModalDialog';
import { AGE_GROUPS, BADGES_DATA } from '../data/gameData';
import { playClickSound } from '../utils/audio';

/**
 * Child Profile & Parent Routine Settings screen connecting CUSTOMIZAÇÃO + CONFIGURAÇÕES INICIAIS.
 */
export function ProfileScreen({
  state,
  onOpenTab,
  onOpenAvatarEditor,
  onOpenOnboarding,
  onOpenQuickPractice,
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
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: 'var(--text-primary)' }}>
          Perfil
        </h1>
        <button
          type="button"
          className="option-card"
          style={{ width: 'auto', padding: '7px 12px', boxShadow: 'none' }}
          onClick={() => {
            setNameDraft(state.childName);
            setSettingsOpen(true);
          }}
          aria-label="Abrir configurações da rotina e dos pais"
        >
          <span style={{ fontSize: 14, fontWeight: 800 }}>⚙️ Ajustes</span>
        </button>
      </div>

      <main className="screen-scroll">
        <div className="section-content">
          {/* Avatar Hero Card */}
          <div
            className="quest-card"
            style={{
              alignItems: 'center',
              textAlign: 'center',
              background: 'linear-gradient(180deg, #F4FBFF 0%, #FFFFFF 100%)',
            }}
          >
            <AvatarRenderer config={state.avatar} size={146} showBackground />
            <div>
              <h2 style={{ margin: '0 0 2px', fontSize: 23, fontWeight: 900, color: 'var(--text-strong)' }}>
                {state.childName}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: '#666', fontWeight: 700 }}>
                {ageLabel} • Lembrete: {state.reminderTime.split('—')[0].trim()}
              </p>
            </div>
            <TactileButton
              variant="blue-white"
              onClick={() => {
                playClickSound(state.soundEnabled);
                onOpenAvatarEditor();
              }}
            >
              🎨 PERSONALIZAR AVATAR
            </TactileButton>
          </div>

          {/* Stats 2x2 Grid */}
          <div>
            <h2 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 800 }}>Resumo</h2>
            <div className="badges-grid">
              <div className="quest-card" style={{ padding: 14, gap: 4 }}>
                <span style={{ fontSize: 22 }} aria-hidden="true">🔥</span>
                <strong style={{ fontSize: 20 }}>{state.streak}</strong>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#777' }}>Dias seguidos</span>
              </div>
              <div className="quest-card" style={{ padding: 14, gap: 4 }}>
                <img src="./assets/figma/coin.png" alt="" width={24} height={24} />
                <strong style={{ fontSize: 20 }}>{state.coins}</strong>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#777' }}>Moedas ganhas</span>
              </div>
              <div className="quest-card" style={{ padding: 14, gap: 4 }}>
                <span style={{ fontSize: 22 }} aria-hidden="true">✅</span>
                <strong style={{ fontSize: 20 }}>{state.completedIds.length}</strong>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#777' }}>Etapas completas</span>
              </div>
              <div className="quest-card" style={{ padding: 14, gap: 4 }}>
                <span style={{ fontSize: 22 }} aria-hidden="true">🏅</span>
                <strong style={{ fontSize: 20 }}>
                  {earnedBadgesCount}/{BADGES_DATA.length}
                </strong>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#777' }}>Medalhas</span>
              </div>
            </div>
          </div>

          {/* Shortcuts to Extra & Parent Setup Flows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <TactileButton variant="green-white" onClick={onOpenQuickPractice}>
              🎯 JOGAR QUIZ DOS HÁBITOS
            </TactileButton>
            <TactileButton variant="outline" onClick={onOpenOnboarding}>
              🧩 REFAZER CONFIGURAÇÕES INICIAIS
            </TactileButton>
          </div>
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
        title="Ajustes da Rotina"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label htmlFor="edit-child-name" style={{ display: 'block', marginBottom: 4, fontWeight: 800, fontSize: 13 }}>
              Nome da criança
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
            <span style={{ fontWeight: 800, fontSize: 14 }}>🔊 Sons e efeitos</span>
            <span style={{ fontWeight: 900 }}>{state.soundEnabled ? 'LIGADO' : 'MUDO'}</span>
          </button>

          <button
            type="button"
            className={`option-card ${state.autoSpeak ? 'is-selected' : ''}`}
            onClick={onToggleAutoSpeak}
          >
            <span style={{ fontWeight: 800, fontSize: 14 }}>🗣️ Narração automática</span>
            <span style={{ fontWeight: 900 }}>{state.autoSpeak ? 'SIM' : 'NÃO'}</span>
          </button>

          <TactileButton
            variant="blue-white"
            onClick={() => {
              onUpdateChildName(nameDraft.trim() || 'Lucas');
              setSettingsOpen(false);
            }}
          >
            Salvar Alterações
          </TactileButton>

          <TactileButton
            variant="outline"
            onClick={() => {
              setSettingsOpen(false);
              onResetProgress();
            }}
          >
            Reiniciar Progresso do Dia
          </TactileButton>
        </div>
      </ModalDialog>
    </>
  );
}
