export type Language = 'en' | 'el';

export interface LocalizedText {
  en: string;
  el: string;
}

export type PlantIllustrationId =
  | 'olive'
  | 'sage'
  | 'oregano'
  | 'stjohnswort'
  | 'thyme'
  | 'lemonbalm';

export interface Character {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  portraitUrl: string;
  description: LocalizedText;
  specialAbilityLabel: LocalizedText;
  specialAbility: LocalizedText;
}

export interface Plant {
  id: PlantIllustrationId;
  name: LocalizedText;
  botanicalName: string;
  shortDescription: LocalizedText;
  historicalContext: LocalizedText;
  traditionalUses: LocalizedText;
}

export interface QuizQuestion {
  question: LocalizedText;
  options: [LocalizedText, LocalizedText, LocalizedText];
  correctIndex: 0 | 1 | 2;
}

export interface HerbalPair {
  id: string;
  herb: LocalizedText;
  remedy: LocalizedText;
}

export type AssistantExpression = 'confused' | 'happy' | 'surprised' | 'normal';

export interface DialogueTurn {
  expression: AssistantExpression;
  placeCuriosity?: LocalizedText;
  assistant: LocalizedText;
  nextButtonLabel?: LocalizedText;
}

export interface Stage {
  id: number;
  locationName: LocalizedText;
  locationDistrict: LocalizedText;
  diaryPageLabel: LocalizedText;
  clueExpression?: AssistantExpression;
  clueText: LocalizedText;
  exactPlaceHint: LocalizedText;
  narrativeTurns: DialogueTurn[];
  challengeType: 'quiz' | 'minigame' | 'commitment';
  quiz?: QuizQuestion;
  historicalFact: LocalizedText;
  rewardPlantId: PlantIllustrationId;
}

export interface PickupLocation {
  id: string;
  title: LocalizedText;
  address: LocalizedText;
  hours: LocalizedText;
}

export type ScreenId = 'welcome' | 'characters' | 'intro' | 'stage' | 'completed';

export type StagePhase = 'clue' | 'narrative' | 'challenge' | 'retry';

export interface GameState {
  screen: ScreenId;
  currentStageIndex: number; // 0 to 5
  stagePhase: StagePhase;
  narrativeStepIndex: number;
  completedStages: number[]; // stage IDs (1..6)
  unlockedPlantIds: PlantIllustrationId[];
  selectedCharacterId: string | null;
  language: Language;
  completedAt: string | null;
  completionCode: string | null;
}
