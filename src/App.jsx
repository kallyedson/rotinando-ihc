import React, { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_AVATAR,
  EXTRA_OPTIONAL_TASKS,
  INITIAL_UNITS,
  REMINDER_TIMES,
} from './data/gameData';
import { WelcomeScreen, OnboardingIntroScreen, OnboardingWizardScreen } from './screens/OnboardingScreens';
import { HomePathScreen } from './screens/HomePathScreen';
import {
  RewardScreen,
  TaskAwaySimScreen,
  TaskConfirmScreen,
  TaskIncompleteScreen,
  TaskLeaveFeedbackScreen,
  TaskPromptScreen,
} from './screens/TaskFlowScreens';
import { AvatarEditorScreen } from './screens/AvatarEditorScreen';
import { QuestsScreen } from './screens/QuestsScreen';
import { FeedScreen } from './screens/FeedScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { FlowNavigator } from './components/FlowNavigator';
import { stopSpeech } from './utils/audio';

const STORAGE_KEY = 'rotinando_state_v2';

const DEFAULT_STATE = {
  childName: 'Lucas',
  ageGroup: '6-8',
  autoSpeak: true,
  soundEnabled: true,
  routineShift: 'completa',
  reminderTime: REMINDER_TIMES[0],
  availableExtraTasks: EXTRA_OPTIONAL_TASKS,
  extraTasks: ['extra-hands'],
  avatar: DEFAULT_AVATAR,
  coins: 5,
  streak: 1,
  completedIds: [],
  attemptedIds: [],
  inProgressNodeId: null,
  sessionCoins: 0,
  sessionCompletedCount: 0,
  sessionTotalTried: 0,
  dailyQuestClaimed: false,
  unreadFeedCount: 1,
  feedItems: [
    {
      id: 'feed-welcome',
      icon: '🎉',
      bg: '#FFE5E6',
      title: 'Missão Diária 1 pronta!',
      detail: 'Toque no botão INICIAR.',
    },
  ],
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      availableExtraTasks:
        Array.isArray(parsed.availableExtraTasks) && parsed.availableExtraTasks.length > 0
          ? parsed.availableExtraTasks
          : EXTRA_OPTIONAL_TASKS,
      avatar: { ...DEFAULT_AVATAR, ...(parsed.avatar || {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const SCREEN_TITLES = {
  welcome: 'Boas-vindas | Rotinando',
  'onboarding-intro': 'Preparação | Rotinando',
  'onboarding-wizard': 'Configurações Iniciais | Rotinando',
  home: 'Início — Trilha | Rotinando',
  'task-prompt': 'Tarefa | Rotinando',
  'task-leave': 'Fazer Tarefa | Rotinando',
  'task-away': 'Modo Vida Real | Rotinando',
  'task-confirm': 'Confirmar Tarefa | Rotinando',
  'task-incomplete': 'Incentivo | Rotinando',
  reward: 'Parabéns! | Rotinando',
  quests: 'Missões & Medalhas | Rotinando',
  feed: 'Avisos | Rotinando',
  profile: 'Perfil | Rotinando',
  avatar: 'Criar Avatar | Rotinando',
};

export function App() {
  const [state, setState] = useState(loadInitialState);
  const [screen, setScreen] = useState('home');
  const [activeNodeId, setActiveNodeId] = useState('u1-t1');
  const [avatarReturnScreen, setAvatarReturnScreen] = useState('profile');
  const [rewardInfo, setRewardInfo] = useState({
    coins: 14,
    accuracy: 100,
    subtitle: 'Missão concluída!',
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  useEffect(() => {
    document.title = SCREEN_TITLES[screen] || 'Rotinando — Jogo de Rotina para Crianças';
  }, [screen]);

  const units = useMemo(() => {
    const unit2Template = INITIAL_UNITS[1];
    const catalog =
      Array.isArray(state.availableExtraTasks) && state.availableExtraTasks.length > 0
        ? state.availableExtraTasks
        : EXTRA_OPTIONAL_TASKS;
    const selectedDefs = catalog.filter((item) => (state.extraTasks || []).includes(item.id));
    const offsets = [0, -45, -20, 25];

    const customNodes = selectedDefs.map((item, idx) => ({
      id: `u2-${item.id}`,
      type: 'task',
      title: item.title,
      shortLabel: item.title.split(' ').slice(0, 2).join(' '),
      speechText: item.title,
      image: item.customImageUrl || null,
      imageAlt: item.title,
      emoji: item.emoji || '⭐',
      progressPercent: 25,
      coins: 4,
      shift: 'Extra',
      offset: offsets[idx % offsets.length],
    }));

    const defaultTasks = unit2Template.nodes.filter((n) => n.type === 'task');
    const chosenTitles = new Set(customNodes.map((n) => n.title.toLowerCase()));
    const combinedTasks = [...customNodes];
    for (const defNode of defaultTasks) {
      if (combinedTasks.length >= 4) break;
      const cleanDefName = defNode.title.replace(/!$/, '').toLowerCase();
      if (!chosenTitles.has(cleanDefName) && !chosenTitles.has(defNode.title.toLowerCase())) {
        combinedTasks.push(defNode);
      }
    }

    const chestNode = unit2Template.nodes.find((n) => n.type === 'chest');
    const unit2Nodes = [];
    combinedTasks.forEach((taskNode, idx) => {
      unit2Nodes.push({
        ...taskNode,
        progressPercent: Math.round(((idx + 1) / combinedTasks.length) * 95),
        offset: offsets[idx % offsets.length],
      });
      if (idx === 1 && chestNode) {
        unit2Nodes.push(chestNode);
      }
    });

    return [
      INITIAL_UNITS[0],
      {
        ...unit2Template,
        nodes: unit2Nodes,
      },
    ];
  }, [state.availableExtraTasks, state.extraTasks]);

  const allNodes = useMemo(() => units.flatMap((u) => u.nodes), [units]);
  const activeNode = useMemo(
    () => allNodes.find((n) => n.id === activeNodeId) || units[0].nodes[0],
    [allNodes, activeNodeId, units]
  );

  const dailyTasksDone = ['u1-t1', 'u1-t2', 'u1-t3', 'u1-t4'].filter((id) =>
    state.completedIds.includes(id)
  ).length;
  const claimableQuestsCount = dailyTasksDone >= 4 && !state.dailyQuestClaimed ? 1 : 0;

  const pushFeedItem = (prev, item) => [
    { id: `feed-${Date.now()}-${Math.random()}`, ...item },
    ...prev.feedItems.slice(0, 10),
  ];

  const handleOpenTab = (tabId) => {
    stopSpeech();
    setScreen(tabId);
  };

  const handleStartNode = (node) => {
    setActiveNodeId(node.id);
    if (state.inProgressNodeId === node.id) {
      setScreen('task-confirm');
    } else {
      setScreen('task-prompt');
    }
  };

  const handleOpenChest = (chestNode) => {
    setState((prev) => {
      if (prev.completedIds.includes(chestNode.id)) return prev;
      return {
        ...prev,
        coins: prev.coins + chestNode.coins,
        completedIds: [...prev.completedIds, chestNode.id],
        unreadFeedCount: prev.unreadFeedCount + 1,
        feedItems: pushFeedItem(prev, {
          icon: '🧰',
          bg: '#FFF6D1',
          title: `${chestNode.title}`,
          detail: `+${chestNode.coins} moedas!`,
        }),
      };
    });
  };

  const handleCompleteTaskResult = (didComplete) => {
    const unit = units.find((u) => u.nodes.some((n) => n.id === activeNode.id)) || units[0];
    const unitTasks = unit.nodes.filter((n) => n.type === 'task');
    const isLastTaskInUnit = unitTasks[unitTasks.length - 1]?.id === activeNode.id;

    let nextSessionCoins = state.sessionCoins;
    let nextSessionCompleted = state.sessionCompletedCount;
    let nextSessionTotal = state.sessionTotalTried + 1;

    setState((prev) => {
      const alreadyDone = prev.completedIds.includes(activeNode.id);
      const alreadyTried = prev.attemptedIds.includes(activeNode.id);
      const coinDelta = didComplete && !alreadyDone ? activeNode.coins : 0;

      nextSessionCoins = prev.sessionCoins + (didComplete ? activeNode.coins : 0);
      nextSessionCompleted = prev.sessionCompletedCount + (didComplete ? 1 : 0);
      nextSessionTotal = prev.sessionTotalTried + 1;

      const updatedCompleted =
        didComplete && !alreadyDone ? [...prev.completedIds, activeNode.id] : prev.completedIds;
      const updatedAttempted = !alreadyTried
        ? [...prev.attemptedIds, activeNode.id]
        : prev.attemptedIds;

      return {
        ...prev,
        coins: prev.coins + coinDelta,
        streak: didComplete ? Math.max(1, prev.streak) : prev.streak,
        completedIds: updatedCompleted,
        attemptedIds: updatedAttempted,
        inProgressNodeId: null,
        sessionCoins: isLastTaskInUnit ? 0 : nextSessionCoins,
        sessionCompletedCount: isLastTaskInUnit ? 0 : nextSessionCompleted,
        sessionTotalTried: isLastTaskInUnit ? 0 : nextSessionTotal,
        unreadFeedCount: prev.unreadFeedCount + 1,
        feedItems: pushFeedItem(prev, {
          icon: didComplete ? '✅' : '🌱',
          bg: didComplete ? '#E6F9D6' : '#FFE5E6',
          title: didComplete ? `${activeNode.shortLabel} ✓` : `${activeNode.shortLabel}`,
          detail: didComplete
            ? `+${coinDelta > 0 ? coinDelta : activeNode.coins} moedas!`
            : 'Tente amanhã!',
        }),
      };
    });

    if (!didComplete) {
      setScreen('task-incomplete');
      return;
    }

    if (isLastTaskInUnit) {
      const pct = nextSessionTotal > 0 ? Math.round((nextSessionCompleted / nextSessionTotal) * 100) : 100;
      setRewardInfo({
        coins: nextSessionCoins > 0 ? nextSessionCoins : 14,
        accuracy: Math.max(50, pct),
        subtitle: unit.id === 'unit-1' ? 'Missão 1 concluída!' : 'Missão 2 concluída!',
      });
      setScreen('reward');
    } else {
      setScreen('home');
    }
  };

  const handleJumpTask = (taskId, targetScreen) => {
    stopSpeech();
    setActiveNodeId(taskId);
    setScreen(targetScreen);
  };

  const handleResetDemo = () => {
    stopSpeech();
    window.localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    setActiveNodeId('u1-t1');
    setScreen('home');
  };

  return (
    <div className="prototype-stage">
      <div className="phone-frame">
        <div className="phone-viewport">
          {screen === 'welcome' && (
            <WelcomeScreen
              soundEnabled={state.soundEnabled}
              onStartSetup={() => setScreen('onboarding-intro')}
              onSkipToHome={() => setScreen('home')}
            />
          )}

          {screen === 'onboarding-intro' && (
            <OnboardingIntroScreen
              soundEnabled={state.soundEnabled}
              onBack={() => setScreen('welcome')}
              onContinue={() => setScreen('onboarding-wizard')}
            />
          )}

          {screen === 'onboarding-wizard' && (
            <OnboardingWizardScreen
              initialConfig={state}
              soundEnabled={state.soundEnabled}
              onBackToIntro={() => setScreen('onboarding-intro')}
              onSyncTasks={(partial) => setState((prev) => ({ ...prev, ...partial }))}
              onFinishToHome={(cfg) => {
                setState((prev) => ({ ...prev, ...cfg }));
                setScreen('home');
              }}
            />
          )}

          {screen === 'home' && (
            <HomePathScreen
              state={state}
              units={units}
              onStartNode={handleStartNode}
              onOpenChest={handleOpenChest}
              onOpenTab={handleOpenTab}
              unreadFeedCount={state.unreadFeedCount}
              claimableQuestsCount={claimableQuestsCount}
            />
          )}

          {screen === 'task-prompt' && (
            <TaskPromptScreen
              task={activeNode}
              soundEnabled={state.soundEnabled}
              autoSpeak={state.autoSpeak}
              onVerify={() => setScreen('task-leave')}
              onCloseToHome={() => setScreen('home')}
            />
          )}

          {screen === 'task-leave' && (
            <TaskLeaveFeedbackScreen
              task={activeNode}
              soundEnabled={state.soundEnabled}
              onBack={() => setScreen('task-prompt')}
              onLeaveApp={() => {
                setState((prev) => ({ ...prev, inProgressNodeId: activeNode.id }));
                setScreen('task-away');
              }}
            />
          )}

          {screen === 'task-away' && (
            <TaskAwaySimScreen
              task={activeNode}
              soundEnabled={state.soundEnabled}
              onReturnToConfirm={() => setScreen('task-confirm')}
              onReturnToHome={() => setScreen('home')}
            />
          )}

          {screen === 'task-confirm' && (
            <TaskConfirmScreen
              task={activeNode}
              soundEnabled={state.soundEnabled}
              onBack={() => setScreen('task-leave')}
              onYes={() => handleCompleteTaskResult(true)}
              onNo={() => handleCompleteTaskResult(false)}
            />
          )}

          {screen === 'task-incomplete' && (
            <TaskIncompleteScreen
              soundEnabled={state.soundEnabled}
              onBack={() => setScreen('task-confirm')}
              onContinue={() => setScreen('home')}
            />
          )}

          {screen === 'reward' && (
            <RewardScreen
              earnedCoins={rewardInfo.coins}
              accuracyPercent={rewardInfo.accuracy}
              unitTitle={rewardInfo.subtitle}
              soundEnabled={state.soundEnabled}
              onContinue={() => setScreen('home')}
            />
          )}

          {screen === 'quests' && (
            <QuestsScreen
              state={state}
              onOpenTab={handleOpenTab}
              onGoToMission={() => setScreen('home')}
              onClaimDailyQuest={() => {
                setState((prev) => ({
                  ...prev,
                  coins: prev.coins + 10,
                  dailyQuestClaimed: true,
                  feedItems: pushFeedItem(prev, {
                    icon: '🏆',
                    bg: '#FFF6D1',
                    title: 'Baú Diário!',
                    detail: '+10 moedas!',
                  }),
                }));
              }}
              unreadFeedCount={state.unreadFeedCount}
              claimableQuestsCount={claimableQuestsCount}
            />
          )}

          {screen === 'feed' && (
            <FeedScreen
              state={state}
              onOpenTab={handleOpenTab}
              onGoToMission={() => setScreen('home')}
              onMarkFeedRead={() =>
                setState((prev) => (prev.unreadFeedCount === 0 ? prev : { ...prev, unreadFeedCount: 0 }))
              }
              claimableQuestsCount={claimableQuestsCount}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              state={state}
              onOpenTab={handleOpenTab}
              onOpenAvatarEditor={() => {
                setAvatarReturnScreen('profile');
                setScreen('avatar');
              }}
              onOpenOnboarding={() => setScreen('onboarding-intro')}
              onToggleSound={() => setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
              onToggleAutoSpeak={() => setState((prev) => ({ ...prev, autoSpeak: !prev.autoSpeak }))}
              onUpdateChildName={(childName) => setState((prev) => ({ ...prev, childName }))}
              onResetProgress={handleResetDemo}
              unreadFeedCount={state.unreadFeedCount}
              claimableQuestsCount={claimableQuestsCount}
            />
          )}

          {screen === 'avatar' && (
            <AvatarEditorScreen
              initialAvatar={state.avatar}
              soundEnabled={state.soundEnabled}
              onCancel={() => setScreen(avatarReturnScreen)}
              onSave={(newAvatar) => {
                setState((prev) => ({
                  ...prev,
                  avatar: newAvatar,
                  feedItems: pushFeedItem(prev, {
                    icon: '🎨',
                    bg: '#F3E8FF',
                    title: 'Novo visual!',
                    detail: 'Avatar salvo.',
                  }),
                }));
                setScreen(avatarReturnScreen);
              }}
            />
          )}
        </div>
      </div>

      <FlowNavigator
        currentScreen={screen}
        activeTaskId={activeNodeId}
        state={state}
        onJumpScreen={(target) => {
          stopSpeech();
          setScreen(target);
        }}
        onJumpTask={handleJumpTask}
        onToggleSound={() => setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))}
        onReset={handleResetDemo}
      />
    </div>
  );
}

export default App;
