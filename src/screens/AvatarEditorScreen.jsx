import React, { useRef, useState } from 'react';
import { StatusBar, HomeIndicator } from '../components/StatusBar';
import { AvatarRenderer } from '../components/MascotAvatar';
import { AVATAR_CONFIG_OPTIONS } from '../data/gameData';
import { playClickSound, playSuccessSound } from '../utils/audio';

const AVATAR_TABS = [
  { id: 'body', label: 'Corpo', icon: '👕' },
  { id: 'hair', label: 'Cabelo', icon: '💇' },
  { id: 'expression', label: 'Rosto', icon: '😄' },
  { id: 'glasses', label: 'Óculos', icon: '🕶️' },
  { id: 'headwear', label: 'Chapéu', icon: '⛵' },
  { id: 'background', label: 'Fundo', icon: '✨' },
];

/**
 * Full Avatar Studio matching Figma CUSTOMIZAÇÃO with larger, kid-friendly labels.
 */
export function AvatarEditorScreen({ initialAvatar, soundEnabled, onCancel, onSave }) {
  const [draft, setDraft] = useState(initialAvatar);
  const [activeTab, setActiveTab] = useState('body');
  const tabRefs = useRef([]);

  const updateField = (key, value) => {
    playClickSound(soundEnabled);
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleTabSelect = (tabId, index) => {
    playClickSound(soundEnabled);
    setActiveTab(tabId);
    tabRefs.current[index]?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: 'smooth',
    });
  };

  const handleTabKeyDown = (e, index) => {
    let next = index;
    if (e.key === 'ArrowRight') next = (index + 1) % AVATAR_TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + AVATAR_TABS.length) % AVATAR_TABS.length;
    else return;
    e.preventDefault();
    tabRefs.current[next]?.focus();
    handleTabSelect(AVATAR_TABS[next].id, next);
  };

  const getTabSpec = () => {
    switch (activeTab) {
      case 'body':
        return {
          colorHeading: 'Pele',
          colors: AVATAR_CONFIG_OPTIONS.skinTones,
          colorKey: 'skinTone',
          itemHeading: 'Roupa',
          items: AVATAR_CONFIG_OPTIONS.bodies,
          itemKey: 'body',
        };
      case 'hair':
        return {
          colorHeading: 'Cor',
          colors: AVATAR_CONFIG_OPTIONS.hairColors,
          colorKey: 'hairColor',
          itemHeading: 'Cabelo',
          items: AVATAR_CONFIG_OPTIONS.hairStyles,
          itemKey: 'hairStyle',
        };
      case 'expression':
        return {
          colorHeading: 'Olhos',
          colors: AVATAR_CONFIG_OPTIONS.eyeColors,
          colorKey: 'eyeColor',
          itemHeading: 'Rosto',
          items: AVATAR_CONFIG_OPTIONS.expressions,
          itemKey: 'expression',
        };
      case 'glasses':
        return {
          colorHeading: 'Cor',
          colors: AVATAR_CONFIG_OPTIONS.glassesColors,
          colorKey: 'glassesColor',
          itemHeading: 'Óculos',
          items: AVATAR_CONFIG_OPTIONS.glassesStyles,
          itemKey: 'glassesStyle',
        };
      case 'headwear':
        return {
          colorHeading: 'Cor',
          colors: AVATAR_CONFIG_OPTIONS.headwearColors,
          colorKey: 'headwearColor',
          itemHeading: 'Chapéu',
          items: AVATAR_CONFIG_OPTIONS.headwearStyles,
          itemKey: 'headwearStyle',
        };
      case 'background':
      default:
        return {
          colorHeading: 'Cor',
          colors: AVATAR_CONFIG_OPTIONS.bgColors,
          colorKey: 'bgColor',
          itemHeading: 'Fundo',
          items: AVATAR_CONFIG_OPTIONS.bgPatterns,
          itemKey: 'bgPattern',
        };
    }
  };

  const spec = getTabSpec();

  return (
    <>
      <StatusBar time="3:52" battery={58} />

      <div className="avatar-editor-header">
        <button
          type="button"
          className="icon-close-btn"
          aria-label="Cancelar"
          onClick={onCancel}
        >
          <img src="./assets/figma/close.svg" alt="" width={22} height={22} />
        </button>

        <h1 style={{ margin: 0, fontSize: 21, fontWeight: 900, color: 'var(--text-primary)' }}>
          Criar Avatar
        </h1>

        <button
          type="button"
          onClick={() => {
            playSuccessSound(soundEnabled);
            onSave(draft);
          }}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'var(--blue-face)',
            fontFamily: 'var(--font-display)',
            fontSize: 18,
            fontWeight: 900,
            cursor: 'pointer',
            padding: '6px 8px',
          }}
        >
          SALVAR
        </button>
      </div>

      <div className="avatar-stage" style={{ background: draft.bgColor }}>
        <AvatarRenderer config={draft} size={214} showBackground />
      </div>

      <div className="avatar-cat-tablist" role="tablist" aria-label="Categorias do avatar">
        {AVATAR_TABS.map((tab, idx) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={`avatar-tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className="avatar-cat-tab"
            onClick={() => handleTabSelect(tab.id, idx)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
          >
            <span style={{ fontSize: 22 }} aria-hidden="true">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <main
        className="screen-scroll"
        role="tabpanel"
        aria-labelledby={`avatar-tab-${activeTab}`}
        style={{ padding: '14px 16px 22px' }}
      >
        <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 900, color: 'var(--text-primary)' }}>
          {spec.colorHeading}
        </h2>

        <div className="swatch-row">
          {spec.colors.map((hex, i) => {
            const selected = draft[spec.colorKey] === hex;
            return (
              <button
                key={hex}
                type="button"
                className={`swatch-btn ${selected ? 'is-selected' : ''}`}
                aria-label={`${spec.colorHeading} opção ${i + 1}`}
                aria-pressed={selected}
                onClick={() => updateField(spec.colorKey, hex)}
              >
                <span className="swatch-dot" style={{ backgroundColor: hex }} />
              </button>
            );
          })}
        </div>

        <h2 style={{ margin: '14px 0 10px', fontSize: 18, fontWeight: 900, color: 'var(--text-primary)' }}>
          {spec.itemHeading}
        </h2>

        <div className="avatar-grid">
          {spec.items.map((item) => {
            const selected = draft[spec.itemKey] === item.id;
            const previewConfig = { ...draft, [spec.itemKey]: item.id };
            return (
              <button
                key={item.id}
                type="button"
                className={`avatar-tile ${selected ? 'is-selected' : ''}`}
                aria-pressed={selected}
                onClick={() => updateField(spec.itemKey, item.id)}
              >
                <AvatarRenderer config={previewConfig} size={54} showBackground={activeTab === 'background'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </main>
      <HomeIndicator />
    </>
  );
}
