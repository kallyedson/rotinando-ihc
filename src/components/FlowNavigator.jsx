import React from 'react';

/**
 * Desktop IHC Prototype Navigator beside the 393x851 phone shell.
 * Lets evaluators inspect and jump directly to every existing & newly generated screen.
 */
export function FlowNavigator({
  currentScreen,
  activeTaskId,
  state,
  onJumpScreen,
  onJumpTask,
  onToggleSound,
  onReset,
}) {
  const isRoute = (name) => currentScreen === name;

  return (
    <aside className="ihc-navigator" aria-label="Navegador de telas do protótipo">
      <div className="ihc-nav-header">
        <div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 900,
              color: 'var(--red-face)',
              letterSpacing: '-0.02em',
            }}
          >
            rotinando
          </span>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#666' }}>
            Protótipo Navegável • Padrão Figma
          </div>
        </div>
        <button
          type="button"
          className="ihc-jump-btn"
          onClick={onToggleSound}
          title="Ativar ou silenciar áudio"
        >
          {state.soundEnabled ? '🔊 Som' : '🔇 Mudo'}
        </button>
      </div>

      {/* Live Status Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 6,
          background: '#F7F9FC',
          border: '1.5px solid #E5E5E5',
          borderRadius: 14,
          padding: 10,
          textAlign: 'center',
        }}
      >
        <div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#FFB300' }}>🪙 {state.coins}</div>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#777' }}>MOEDAS</div>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#FF9600' }}>🔥 {state.streak}</div>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#777' }}>SEQUÊNCIA</div>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#58CC02' }}>
            ✅ {state.completedIds.length}
          </div>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#777' }}>FEITAS</div>
        </div>
      </div>

      {/* Group 1: Configurações Iniciais */}
      <div className="ihc-nav-group">
        <p className="ihc-nav-group-title">1. Configurações Iniciais</p>
        <div className="ihc-jump-grid">
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('welcome') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('welcome')}
          >
            Boas-vindas
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('onboarding-intro') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('onboarding-intro')}
          >
            Intro Mascote
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('onboarding-wizard') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('onboarding-wizard')}
          >
            Perguntas (1–3)
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('avatar') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('avatar')}
          >
            Criar Avatar
          </button>
        </div>
      </div>

      {/* Group 2: Missão Diária (Padrão Principal) */}
      <div className="ihc-nav-group">
        <p className="ihc-nav-group-title">2. Missão Diária (Telas Prontas)</p>
        <div className="ihc-jump-grid">
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('home') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('home')}
          >
            Início (Trilha)
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('reward') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('reward')}
          >
            Recompensa
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-prompt') && activeTaskId === 'u1-t1' ? 'is-active' : ''}`}
            onClick={() => onJumpTask('u1-t1', 'task-prompt')}
          >
            Tarefa 1 • Dentes
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-prompt') && activeTaskId === 'u1-t2' ? 'is-active' : ''}`}
            onClick={() => onJumpTask('u1-t2', 'task-prompt')}
          >
            Tarefa 2 • Banho
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-prompt') && activeTaskId === 'u1-t3' ? 'is-active' : ''}`}
            onClick={() => onJumpTask('u1-t3', 'task-prompt')}
          >
            Tarefa 3 • Comer
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-prompt') && activeTaskId === 'u1-t4' ? 'is-active' : ''}`}
            onClick={() => onJumpTask('u1-t4', 'task-prompt')}
          >
            Tarefa 4 • Dormir
          </button>
        </div>
      </div>

      {/* Group 3: Fluxo de Feedback da Tarefa */}
      <div className="ihc-nav-group">
        <p className="ihc-nav-group-title">3. Feedbacks da Tarefa</p>
        <div className="ihc-jump-grid">
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-leave') ? 'is-active' : ''}`}
            onClick={() => onJumpTask(activeTaskId || 'u1-t1', 'task-leave')}
          >
            Feedback Sair
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-away') ? 'is-active' : ''}`}
            onClick={() => onJumpTask(activeTaskId || 'u1-t1', 'task-away')}
          >
            Modo Vida Real
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-confirm') ? 'is-active' : ''}`}
            onClick={() => onJumpTask(activeTaskId || 'u1-t1', 'task-confirm')}
          >
            Confirmar (Sim/Não)
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('task-incomplete') ? 'is-active' : ''}`}
            onClick={() => onJumpTask(activeTaskId || 'u1-t1', 'task-incomplete')}
          >
            Não Concluída
          </button>
        </div>
      </div>

      {/* Group 4: Novas Telas Geradas no Padrão */}
      <div className="ihc-nav-group">
        <p className="ihc-nav-group-title">4. Abas & Telas Geradas</p>
        <div className="ihc-jump-grid">
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('quests') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('quests')}
          >
            Missões & Medalhas
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('feed') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('feed')}
          >
            Avisos & Sequência
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('profile') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('profile')}
          >
            Perfil da Criança
          </button>
          <button
            type="button"
            className={`ihc-jump-btn ${isRoute('quick-practice') ? 'is-active' : ''}`}
            onClick={() => onJumpScreen('quick-practice')}
          >
            Quiz dos Hábitos
          </button>
        </div>
      </div>

      <button
        type="button"
        className="ihc-jump-btn"
        style={{ width: '100%', textAlign: 'center', color: '#C83336', borderColor: '#FFD1D2' }}
        onClick={onReset}
      >
        🔄 Reiniciar Demonstração
      </button>
    </aside>
  );
}
