import { useEffect, useRef, useState } from 'react';
import { CharacterSelectScreen } from './components/CharacterSelectScreen';
import { CharacterProfileScreen } from './components/CharacterProfileScreen';
import { CompletionScreen } from './components/CompletionScreen';
import { IntroClueScreen } from './components/IntroClueScreen';
import { LocationStageScreen } from './components/LocationStageScreen';
import { PlantCollectionView } from './components/PlantCollectionView';
import { PlantRewardModal } from './components/PlantRewardModal';
import { ProgressBar } from './components/ProgressBar';
import { QrAudioLandingPage } from './components/QrAudioLandingPage';
import { ResetConfirmModal } from './components/ResetConfirmModal';
import { TopBar } from './components/TopBar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { STAGES } from './data/experienceContent';
import {
  QR_AUDIO_ITEMS,
  isValidAudioKey,
  type ValidAudioKey,
} from './data/qrAudioData';
import type { GameState, Language, PlantIllustrationId, ScreenId } from './types/game';

const STORAGE_KEY = 'hippocrates_larissa_experience_v2';

interface PersistedState extends GameState {
  resumeScreen: Exclude<ScreenId, 'welcome' | 'characters'> | null;
}

const DEFAULT_STATE: PersistedState = {
  screen: 'welcome',
  resumeScreen: null,
  currentStageIndex: 0,
  stagePhase: 'narrative',
  narrativeStepIndex: 0,
  completedStages: [],
  unlockedPlantIds: [],
  selectedCharacterId: null,
  language: 'en',
  completedAt: null,
  completionCode: null,
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
      unlockedPlantIds: Array.isArray(parsed.unlockedPlantIds) ? parsed.unlockedPlantIds : [],
      language: parsed.language === 'el' ? 'el' : 'en',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function parseAndValidateAudioParam(): ValidAudioKey | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const audio = params.get('audio');
  if (audio !== null) {
    if (isValidAudioKey(audio)) {
      return audio;
    } else {
      // If URL has no valid parameter, redirect the user to the main homepage, at the beginning of the experience
      window.history.replaceState(null, '', window.location.pathname);
      return null;
    }
  }
  return null;
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [activeAudioKey, setActiveAudioKey] = useState<ValidAudioKey | null>(
    parseAndValidateAudioParam
  );
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);
  const [pendingRewardPlantId, setPendingRewardPlantId] = useState<PlantIllustrationId | null>(
    null
  );
  const [isUnlockingStage, setIsUnlockingStage] = useState(false);
  const [hasNewPlantHighlight, setHasNewPlantHighlight] = useState(false);
  const [newPlantPulseKey, setNewPlantPulseKey] = useState(0);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const unlockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const validKey = parseAndValidateAudioParam();
      setActiveAudioKey(validKey);
      if (validKey === null && window.location.search.includes('audio=')) {
        window.history.replaceState(null, '', window.location.pathname);
        setState((prev) => ({
          ...prev,
          screen: 'welcome',
          currentStageIndex: 0,
          stagePhase: 'narrative',
          narrativeStepIndex: 0,
        }));
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current);
      }
    };
  }, []);

  // Persist to localStorage and sync HTML lang attribute
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted browsing modes
    }
    document.documentElement.lang = state.language;
  }, [state]);

  const activeStage = STAGES[state.currentStageIndex] ?? STAGES[0];
  const hasEnteredFirstLocation =
    state.screen === 'stage' ||
    state.screen === 'completed' ||
    (isCollectionOpen &&
      (state.resumeScreen === 'stage' || state.resumeScreen === 'completed'));

  const showPlantCollectionButton =
    state.unlockedPlantIds.length > 0 && state.screen !== 'welcome';
  const hasSavedProgress = Boolean(
    state.resumeScreen &&
      (state.completedStages.length > 0 ||
        state.currentStageIndex > 0 ||
        state.resumeScreen === 'stage' ||
        state.resumeScreen === 'completed')
  );

  const handleLanguageChange = (language: Language) => {
    setState((prev) => ({ ...prev, language }));
  };

  const handleStartFreshExperience = () => {
    setIsCollectionOpen(false);
    setPendingRewardPlantId(null);
    setHasNewPlantHighlight(false);
    setState((prev) => ({
      ...DEFAULT_STATE,
      language: prev.language,
      selectedCharacterId: prev.selectedCharacterId,
      screen: 'intro',
      resumeScreen: 'intro',
    }));
  };

  const handleResumeExperience = () => {
    setIsCollectionOpen(false);
    setState((prev) => ({
      ...prev,
      screen: prev.resumeScreen ?? 'intro',
    }));
  };

  const handleOpenCharacterSelect = () => {
    setIsCollectionOpen(false);
    setState((prev) => ({ ...prev, screen: 'characters' }));
  };

  const handleConfirmCharacter = (characterId: string) => {
    setState((prev) => ({
      ...prev,
      selectedCharacterId: characterId,
    }));
  };

  const handleReturnWelcome = () => {
    setIsCollectionOpen(false);
    setState((prev) => ({
      ...prev,
      screen: 'welcome',
    }));
  };

  const handleArriveFirstLocation = () => {
    setState((prev) => ({
      ...prev,
      screen: 'stage',
      resumeScreen: 'stage',
      currentStageIndex: 0,
      stagePhase: 'narrative',
      narrativeStepIndex: 0,
    }));
  };

  const handleConfirmStageArrival = () => {
    setState((prev) => ({
      ...prev,
      stagePhase: 'narrative',
      narrativeStepIndex: 0,
    }));
  };

  const handleAdvanceNarrative = () => {
    const totalPages = activeStage.narrativeTurns.length;
    if (state.narrativeStepIndex + 1 < totalPages) {
      setState((prev) => ({
        ...prev,
        narrativeStepIndex: prev.narrativeStepIndex + 1,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        stagePhase: 'challenge',
      }));
    }
  };

  const handleQuizWrong = () => {
    setState((prev) => ({
      ...prev,
      stagePhase: 'retry',
    }));
  };

  const handleRetryReplay = () => {
    setState((prev) => ({
      ...prev,
      stagePhase: 'narrative',
      narrativeStepIndex: 0,
    }));
  };

  const handleStageCompleted = () => {
    if (isUnlockingStage || pendingRewardPlantId) return;
    const rewardId = activeStage.rewardPlantId;
    setState((prev) => {
      const completedStages = prev.completedStages.includes(activeStage.id)
        ? prev.completedStages
        : [...prev.completedStages, activeStage.id];

      const unlockedPlantIds = prev.unlockedPlantIds.includes(rewardId)
        ? prev.unlockedPlantIds
        : [...prev.unlockedPlantIds, rewardId];

      return {
        ...prev,
        completedStages,
        unlockedPlantIds,
      };
    });

    setIsUnlockingStage(true);
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
    }
    unlockTimerRef.current = window.setTimeout(() => {
      setIsUnlockingStage(false);
      setPendingRewardPlantId(rewardId);
      unlockTimerRef.current = null;
    }, 1300);
  };

  const handleClosePlantReward = () => {
    setPendingRewardPlantId(null);
    setHasNewPlantHighlight(true);
    setNewPlantPulseKey((prev) => prev + 1);

    if (state.currentStageIndex + 1 < STAGES.length) {
      setState((prev) => ({
        ...prev,
        currentStageIndex: prev.currentStageIndex + 1,
        stagePhase: 'clue',
        narrativeStepIndex: 0,
      }));
    } else {
      const codeSuffix = String(Math.floor(1000 + Math.random() * 9000));
      setState((prev) => ({
        ...prev,
        screen: 'completed',
        resumeScreen: 'completed',
        completedAt: prev.completedAt ?? new Date().toISOString(),
        completionCode: prev.completionCode ?? `HIPP-LAR-${codeSuffix}`,
      }));
    }
  };

  const handleToggleCollection = () => {
    setIsCollectionOpen((open) => {
      const nextOpen = !open;
      if (nextOpen) {
        setHasNewPlantHighlight(false);
      }
      return nextOpen;
    });
  };

  const handleConfirmReset = () => {
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
    setIsUnlockingStage(false);
    setIsResetModalOpen(false);
    setIsCollectionOpen(false);
    setPendingRewardPlantId(null);
    setHasNewPlantHighlight(false);
    setState((prev) => ({
      ...DEFAULT_STATE,
      language: prev.language,
    }));
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenAudioTest = (key: ValidAudioKey) => {
    window.history.pushState(null, '', `?audio=${key}`);
    setActiveAudioKey(key);
  };

  // If a valid QR audio parameter is present, render ONLY the standalone audio landing page
  if (activeAudioKey && QR_AUDIO_ITEMS[activeAudioKey]) {
    return <QrAudioLandingPage audioConfig={QR_AUDIO_ITEMS[activeAudioKey]} />;
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <TopBar
        language={state.language}
        onLanguageChange={handleLanguageChange}
        showPlantCollectionButton={showPlantCollectionButton}
        unlockedPlantCount={state.unlockedPlantIds.length}
        hasNewPlantHighlight={hasNewPlantHighlight}
        newPlantPulseKey={newPlantPulseKey}
        isCollectionOpen={isCollectionOpen}
        onToggleCollection={handleToggleCollection}
        showResetButton={state.screen !== 'welcome'}
        onRequestReset={() => setIsResetModalOpen(true)}
        onGoHome={handleReturnWelcome}
      />

      <main
        className={`flex-1 min-h-[calc(100dvh-3.5rem)] ${
          hasEnteredFirstLocation ? 'pb-24' : 'pb-10'
        }`}
      >
        {isCollectionOpen ? (
          <PlantCollectionView
            language={state.language}
            unlockedPlantIds={state.unlockedPlantIds}
            onClose={() => setIsCollectionOpen(false)}
          />
        ) : state.screen === 'welcome' ? (
          <WelcomeScreen
            language={state.language}
            selectedCharacterId={state.selectedCharacterId}
            hasSavedProgress={hasSavedProgress}
            onStartExperience={handleStartFreshExperience}
            onResumeExperience={handleResumeExperience}
            onOpenCharacterSelect={handleOpenCharacterSelect}
            onOpenAudioTest={handleOpenAudioTest}
          />
        ) : state.screen === 'characters' ? (
          state.selectedCharacterId !== null ? (
            <CharacterProfileScreen
              language={state.language}
              characterId={state.selectedCharacterId}
              onReturnWelcome={handleReturnWelcome}
            />
          ) : (
            <CharacterSelectScreen
              language={state.language}
              initialSelectedId={state.selectedCharacterId}
              onConfirmCharacter={handleConfirmCharacter}
              onReturnWelcome={handleReturnWelcome}
            />
          )
        ) : state.screen === 'intro' ? (
          <IntroClueScreen
            language={state.language}
            onArriveFirstLocation={handleArriveFirstLocation}
          />
        ) : state.screen === 'stage' ? (
          <LocationStageScreen
            language={state.language}
            stage={activeStage}
            stagePhase={state.stagePhase}
            narrativeStepIndex={state.narrativeStepIndex}
            isUnlockingStage={isUnlockingStage}
            onConfirmArrival={handleConfirmStageArrival}
            onAdvanceNarrative={handleAdvanceNarrative}
            onQuizWrong={handleQuizWrong}
            onRetryReplay={handleRetryReplay}
            onStageCompleted={handleStageCompleted}
          />
        ) : (
          <CompletionScreen
            language={state.language}
            completedAt={state.completedAt}
            completionCode={state.completionCode}
            selectedCharacterId={state.selectedCharacterId}
            unlockedPlantIds={state.unlockedPlantIds}
            onRestart={() => setIsResetModalOpen(true)}
          />
        )}
      </main>

      {hasEnteredFirstLocation && (
        <ProgressBar
          language={state.language}
          currentStageIndex={state.currentStageIndex}
          completedStages={state.completedStages}
          isExperienceCompleted={state.screen === 'completed'}
        />
      )}

      <PlantRewardModal
        language={state.language}
        plantId={pendingRewardPlantId}
        onContinue={handleClosePlantReward}
      />

      <ResetConfirmModal
        language={state.language}
        isOpen={isResetModalOpen}
        onCancel={() => setIsResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}
