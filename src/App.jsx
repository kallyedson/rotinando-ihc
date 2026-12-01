import React, { useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_AVATAR,
  INITIAL_UNITS,
  QUICK_PRACTICE_CARDS,
  REMINDER_TIMES,
} from './data/gameData';
import { WelcomeScreen, OnboardingIntroScreen, OnboardingWizardScreen } from './screens/OnboardingScreens';
import { HomePathScreen } from './screens/HomePathScreen';
import {
  RewardScreen,
  StoryQuizScreen,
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

const STORAGE_KEY = 'rotinando_state_v1';

const DEFAULT_STATE = {
  childName: 'Lucas',
  ageGroup: '6-8',
  autoSpeak: true,
  soundEnabled: true,
  routineShift: 'completa',
  reminderTime: REMINDER_TIMES[0],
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
      detail: 'Escove os dentes, tome banho, alimente-se bem e descanse na hora certa.',
      timeLabel: 'Hoje • Agora',
    },
    {
      id: 'feed-tip',
      icon: '🔊',
      bg: '#DDF4FF',
      title: 'Dica de acessibilidade infantil',
      detail: 'Toque no botão azul com alto-falante para ouvir cada tarefa em voz alta.',
      timeLabel: 'Hoje • Rotinando',
    },
  ],
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed, avatar: { ...DEFAULT_AVATAR, ...(parsed.avatar || {}) } };
  } catch {
    return DEFAULT_STATE;
  }
}

const SCREEN_TITLES = {
  welcome: 'Boas-vindas | Rotinando',
  'onboarding-intro': 'Preparação | Rotinando',
  'onboarding-wizard': 'Configurações Iniciais | Rotinando',
  home: 'Início — Trilha de Rotina | Rotinando',
  'task-prompt': 'Tarefa da Rotina | Rotinando',
  'task-leave': 'Realizar Tarefa | Rotinando',
  'task-away': 'Modo Vida Real | Rotinando',
  'task-confirm': 'Confirmar Tarefa | Rotinando',
  'task-incomplete': 'Incentivo | Rotinando',
  reward: 'Recompensa! | Rotinando',
  story: 'História & Quiz | Rotinando',
  'quick-practice': 'Quiz dos Hábitos | Rotinando',
  quests: 'Missões & Medalhas | Rotinando',
  feed: 'Avisos & Sequência | Rotinando',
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
    subtitle: 'Você completou todas as tarefas!',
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

  const allNodes = useMemo(() => INITIAL_UNITS.flatMap((u) => u.nodes), []);
  const activeNode = useMemo(
    () => allNodes.find((n) => n.id === activeNodeId) || INITIAL_UNITS[0].nodes[0],
    [allNodes, activeNodeId]
  );

  const dailyTasksDone = ['u1-t1', 'u1-t2', 'u1-t3', 'u1-t4'].filter((id) =>
    state.completedIds.includes(id)
  ).length;
  const claimableQuestsCount = dailyTasksDone >= 4 && !state.dailyQuestClaimed ? 1 : 0;

  const pushFeedItem = (prev, item) => [
    { id: `feed-${Date.now()}-${Math.random()}`, timeLabel: 'Agora mesmo', ...item },
    ...prev.feedItems.slice(0, 14),
  ];

  const handleOpenTab = (tabId) => {
    stopSpeech();
    setScreen(tabId);
  };

  const handleStartNode = (node) => {
    setActiveNodeId(node.id);
    if (node.type === 'story') {
      setScreen('story');
      return;
    }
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
          title: `${chestNode.title} aberto!`,
          detail: `Você ganhou +${chestNode.coins} moedas surpresa na trilha.`,
        }),
      };
    });
  };

  const handleCompleteTaskResult = (didComplete) => {
    const unit = INITIAL_UNITS.find((u) => u.nodes.some((n) => n.id === activeNode.id)) || INITIAL_UNITS[0];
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
          title: didComplete
            ? `Tarefa concluída: ${activeNode.shortLabel}`
            : `Tentativa registrada: ${activeNode.shortLabel}`,
          detail: didComplete
            ? `Parabéns! +${coinDelta > 0 ? coinDelta : activeNode.coins} moedas adicionadas.`
            : 'Você foi muito bem! Tente novamente amanhã.',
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
        subtitle:
          unit.id === 'unit-1'
            ? 'Você completou todas as tarefas!'
            : 'Você concluiu a Missão Diária 2!',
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
              onFinishToAvatar={(cfg) => {
                setState((prev) => ({ ...prev, ...cfg }));
                setAvatarReturnScreen('home');
                setScreen('avatar');
              }}
              onFinishToHome={(cfg) => {
                setState((prev) => ({ ...prev, ...cfg }));
                setScreen('home');
              }}
            />
          )}

          {screen === 'home' && (
            <HomePathScreen
              state={state}
              units={INITIAL_UNITS}
              onStartNode={handleStartNode}
              onOpenChest={handleOpenChest}
              onOpenTab={handleOpenTab}
              onOpenQuickPractice={() => setScreen('quick-practice')}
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

          {screen === 'story' && activeNode.type === 'story' && (
            <StoryQuizScreen
              title={activeNode.title}
              questions={activeNode.questions}
              coinsReward={activeNode.coins}
              soundEnabled={state.soundEnabled}
              onClose={() => setScreen('home')}
              onComplete={(coinsEarned) => {
                setState((prev) => {
                  const already = prev.completedIds.includes(activeNode.id);
                  return {
                    ...prev,
                    coins: prev.coins + (already ? 0 : coinsEarned),
                    completedIds: already ? prev.completedIds : [...prev.completedIds, activeNode.id],
                    attemptedIds: prev.attemptedIds.includes(activeNode.id)
                      ? prev.attemptedIds
                      : [...prev.attemptedIds, activeNode.id],
                    feedItems: pushFeedItem(prev, {
                      icon: '📖',
                      bg: '#E6F9D6',
                      title: 'História dos Super-Hábitos!',
                      detail: `Você respondeu tudo e garantiu +${coinsEarned} moedas.`,
                    }),
                  };
                });
                setRewardInfo({
                  coins: coinsEarned,
                  accuracy: 100,
                  subtitle: 'Você concluiu a História dos Super-Hábitos!',
                });
                setScreen('reward');
              }}
            />
          )}

          {screen === 'quick-practice' && (
            <StoryQuizScreen
              title="Quiz Rápido dos Hábitos"
              questions={QUICK_PRACTICE_CARDS}
              coinsReward={5}
              soundEnabled={state.soundEnabled}
              onClose={() => setScreen('home')}
              onComplete={(coinsEarned) => {
                setState((prev) => ({
                  ...prev,
                  coins: prev.coins + coinsEarned,
                  feedItems: pushFeedItem(prev, {
                    icon: '🎯',
                    bg: '#DDF4FF',
                    title: 'Quiz dos Hábitos completo!',
                    detail: `Você revisou a rotina e ganhou +${coinsEarned} moedas.`,
                  }),
                }));
                setRewardInfo({
                  coins: coinsEarned,
                  accuracy: 100,
                  subtitle: 'Você arrasou no Quiz dos Hábitos!',
                });
                setScreen('reward');
              }}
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
                    title: 'Missão Diária resgatada!',
                    detail: 'Baú da missão concluída abriu +10 moedas.',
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
              onOpenQuickPractice={() => setScreen('quick-practice')}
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
                    title: 'Novo visual salvo!',
                    detail: `${prev.childName} personalizou o avatar no estúdio.`,
                  }),
                }));
                setScreen(avatarReturnScreen);
              }}
            />
          )}
        </div>
      </div>

      {/* Desktop IHC Navigation Sidebar */}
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
