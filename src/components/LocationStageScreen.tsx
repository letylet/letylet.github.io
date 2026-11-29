import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  HelpCircle,
  MapPin,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ASSETS, UI_TEXT } from '../data/experienceContent';
import type { AssistantExpression, Language, Stage, StagePhase } from '../types/game';
import { HerbalChallengeMiniGame } from './HerbalChallengeMiniGame';
import { HealthCommitmentChallenge } from './HealthCommitmentChallenge';
import { PortraitImage } from './PortraitImage';

interface LocationStageScreenProps {
  language: Language;
  stage: Stage;
  stagePhase: StagePhase;
  narrativeStepIndex: number;
  isUnlockingStage?: boolean;
  onConfirmArrival: () => void;
  onAdvanceNarrative: () => void;
  onQuizWrong: () => void;
  onRetryReplay: () => void;
  onStageCompleted: () => void;
}

export function LocationStageScreen({
  language,
  stage,
  stagePhase,
  narrativeStepIndex,
  isUnlockingStage = false,
  onConfirmArrival,
  onAdvanceNarrative,
  onQuizWrong,
  onRetryReplay,
  onStageCompleted,
}: LocationStageScreenProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [exactPlaceShown, setExactPlaceShown] = useState<boolean>(false);

  useEffect(() => {
    Object.values(ASSETS.assistantPortraits).forEach((url) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = url;
    });
  }, []);

  // Reset per-stage transient UI state when stage or phase changes
  useEffect(() => {
    setSelectedOption(null);
    if (stagePhase === 'clue') {
      setExactPlaceShown(false);
    }
  }, [stage.id, stagePhase]);

  const handleSubmitQuiz = () => {
    if (isUnlockingStage || selectedOption === null || !stage.quiz) return;
    if (selectedOption === stage.quiz.correctIndex) {
      onStageCompleted();
    } else {
      onQuizWrong();
    }
  };

  const totalNarrativeTurns = stage.narrativeTurns.length;
  const currentTurn =
    stage.narrativeTurns[Math.min(narrativeStepIndex, totalNarrativeTurns - 1)];

  const assistantExpression: AssistantExpression = isUnlockingStage
    ? 'happy'
    : stagePhase === 'clue'
    ? stage.clueExpression ?? 'confused'
    : stagePhase === 'narrative'
    ? currentTurn?.expression ?? 'normal'
    : stagePhase === 'retry'
    ? 'confused'
    : 'normal';

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
      <div className="flex flex-col items-center">
        {/* Centered Frameless Assistant Portrait & Name */}
        <div className="flex flex-col items-center text-center mb-5 sm:mb-6">
          <div className="w-36 sm:w-44 md:w-48 shrink-0">
            <PortraitImage
              src={ASSETS.assistantPortraits[assistantExpression]}
              alt={UI_TEXT.introSpeakerName[language]}
              aspectClassName="aspect-square w-full"
              frameless
            />
          </div>
          <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B16] leading-snug mt-1">
            {UI_TEXT.introSpeakerName[language]}
          </p>
        </div>

        {/* Centered Interaction Card */}
        <div className="w-full max-w-2xl min-h-[260px] sm:min-h-[300px] flex flex-col gap-4 sm:gap-5">
          {/* PHASE 1: CLUE TO NEXT DESTINATION + EXACT-PLACE HELPER */}
          {stagePhase === 'clue' && (
            <div
              key={`${stage.id}-clue`}
              className="animate-chat-box rounded-2xl bg-[#EDE5D5]/75 border border-[#A14A3B]/45 p-5 sm:p-7 shadow-xs space-y-4"
            >
              <p className="font-serif text-lg sm:text-2xl text-[#1F1B16] leading-relaxed">
                “{stage.clueText[language]}”
              </p>

              {exactPlaceShown && (
                <div className="animate-chat-box rounded-xl bg-[#FBF8F2] border border-[#354A34]/35 px-4 py-3">
                  <p className="text-[11px] uppercase tracking-wider font-semibold text-[#354A34]">
                    {UI_TEXT.exactPlaceLabel[language]}
                  </p>
                  <p className="font-serif text-base sm:text-lg font-semibold text-[#1F1B16] mt-0.5">
                    {stage.exactPlaceHint[language]}
                  </p>
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {!exactPlaceShown ? (
                  <button
                    type="button"
                    onClick={() => setExactPlaceShown(true)}
                    className="min-h-[40px] px-3 py-2 rounded-lg border border-[#D8CEBC] bg-[#FBF8F2] hover:border-[#A14A3B] text-xs font-medium text-[#5A5247] hover:text-[#1F1B16] inline-flex items-center justify-center sm:justify-start gap-1.5 transition-colors cursor-pointer"
                  >
                    <HelpCircle
                      className="w-3.5 h-3.5 text-[#A14A3B] shrink-0"
                      strokeWidth={1.85}
                    />
                    <span>{UI_TEXT.showExactPlaceBtn[language]}</span>
                  </button>
                ) : (
                  <span className="hidden sm:block" aria-hidden="true" />
                )}

                <button
                  type="button"
                  onClick={onConfirmArrival}
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <MapPin className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>{UI_TEXT.iveArrived[language]}</span>
                </button>
              </div>
            </div>
          )}

          {/* PHASE 2: SINGLE-BOX DIALOGUE WITH SPECIAL CURIOSITY BOX WHEN PRESENT */}
          {stagePhase === 'narrative' && currentTurn && (
            <div
              key={`${stage.id}-turn-${narrativeStepIndex}`}
              className="animate-chat-box rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-5 sm:p-8 shadow-xs"
            >
              <div className="space-y-4 sm:space-y-5 mb-6">
                {/* Special Curiosity Box for About This Stop (together with speech) */}
                {currentTurn.placeCuriosity && (
                  <div className="rounded-xl bg-[#EDE5D5]/80 border border-[#354A34]/35 p-4 sm:p-5">
                    <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#354A34] mb-1.5">
                      <Sparkles className="w-4 h-4 shrink-0" strokeWidth={2} />
                      <span>{UI_TEXT.aboutThisStopLabel[language]}</span>
                    </div>
                    <p className="font-serif text-base sm:text-lg text-[#1F1B16] leading-relaxed">
                      {currentTurn.placeCuriosity[language]}
                    </p>
                  </div>
                )}

                {/* Character Speech directly inside the dialogue box (no repeated name label) */}
                <p className="font-serif text-lg sm:text-xl text-[#1F1B16] leading-relaxed">
                  “{currentTurn.assistant[language]}”
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onAdvanceNarrative}
                  className="w-full sm:w-auto min-h-[50px] px-6 sm:px-7 py-3 rounded-xl bg-[#354A34] hover:bg-[#283A27] text-[#FBF8F2] text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <span>
                    {currentTurn.nextButtonLabel
                      ? currentTurn.nextButtonLabel[language]
                      : narrativeStepIndex + 1 < totalNarrativeTurns
                      ? UI_TEXT.nextButton[language]
                      : UI_TEXT.proceedToChallenge[language]}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>
              </div>
            </div>
          )}

          {/* PHASE 3A: STAGE 5 MINI-GAME */}
          {stagePhase === 'challenge' && stage.challengeType === 'minigame' && (
            <HerbalChallengeMiniGame
              language={language}
              disabled={isUnlockingStage}
              onCompleteStage={onStageCompleted}
            />
          )}

          {/* PHASE 3C: HEALTH COMMITMENT SCREEN */}
          {stagePhase === 'challenge' && stage.challengeType === 'commitment' && (
            <HealthCommitmentChallenge
              language={language}
              disabled={isUnlockingStage}
              onCompleteStage={onStageCompleted}
            />
          )}

          {/* PHASE 3B: MULTIPLE CHOICE QUIZ */}
          {stagePhase === 'challenge' && stage.challengeType === 'quiz' && stage.quiz && (
            <div
              key={`${stage.id}-quiz`}
              className="animate-fade-in rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-4 sm:p-8 shadow-xs"
            >
              <h2 className="font-serif text-xl sm:text-3xl font-semibold text-[#1F1B16] leading-snug mb-2">
                {stage.quiz.question[language]}
              </h2>
              <p className="text-sm text-[#5A5247] mb-5 sm:mb-6">
                {UI_TEXT.quizInstruction[language]}
              </p>

              <div
                className="flex flex-col gap-2.5 sm:gap-3"
                role="radiogroup"
                aria-label={stage.quiz.question[language]}
              >
                {stage.quiz.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isConfirmedCorrect = isUnlockingStage && isSelected;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isUnlockingStage}
                      onClick={() => !isUnlockingStage && setSelectedOption(idx)}
                      className={`min-h-[52px] w-full text-left px-3.5 sm:px-5 py-3 rounded-xl border text-sm sm:text-base leading-snug flex items-center gap-3 transition-all ${
                        isConfirmedCorrect
                          ? 'animate-match-glow bg-[#354A34]/16 border-[#354A34] text-[#1F1B16] ring-2 ring-[#354A34]/35 font-semibold shadow-xs cursor-default'
                          : isSelected
                          ? 'bg-[#354A34]/10 border-[#354A34] text-[#1F1B16] ring-2 ring-[#354A34]/20 font-medium shadow-xs cursor-pointer'
                          : isUnlockingStage
                          ? 'bg-[#F6F1E7]/50 border-[#D8CEBC]/70 text-[#5A5247] opacity-65 cursor-default'
                          : 'bg-[#F6F1E7]/75 border-[#D8CEBC] text-[#1F1B16] hover:border-[#A14A3B]/60 hover:bg-[#FBF8F2] cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-semibold tabular-nums transition-all ${
                          isConfirmedCorrect
                            ? 'border-[#354A34] bg-[#354A34] text-[#FBF8F2] scale-110'
                            : isSelected
                            ? 'border-[#354A34] bg-[#354A34] text-[#FBF8F2] scale-105'
                            : 'border-[#B6AA96] text-[#5A5247]'
                        }`}
                      >
                        {isConfirmedCorrect ? (
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        ) : (
                          String.fromCharCode(65 + idx)
                        )}
                      </span>
                      <span className="min-w-0 break-words">{option[language]}</span>
                    </button>
                  );
                })}
              </div>

              {isUnlockingStage && (
                <div
                  role="status"
                  className="animate-fade-in sheen-overlay mt-4 sm:mt-5 rounded-xl bg-[#354A34]/12 border border-[#354A34]/35 px-4 py-3 text-sm sm:text-base font-medium text-[#283A27] flex items-center gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#354A34] shrink-0" strokeWidth={2.25} />
                  <span>{UI_TEXT.correctAnswerFeedback[language]}</span>
                </div>
              )}

              <div className="mt-6 sm:mt-7 flex justify-end">
                <button
                  type="button"
                  disabled={selectedOption === null || isUnlockingStage}
                  onClick={handleSubmitQuiz}
                  className={`w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-xl text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm ${
                    isUnlockingStage
                      ? 'bg-[#283A27] disabled:opacity-100 cursor-default'
                      : 'bg-[#354A34] hover:bg-[#283A27] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer'
                  }`}
                >
                  {isUnlockingStage ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.25} />
                      <span>{UI_TEXT.correctAnswerBadge[language]}</span>
                    </>
                  ) : (
                    <>
                      <span>{UI_TEXT.submitAnswer[language]}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* PHASE 4: INCORRECT ANSWER RETRY STATE */}
          {stagePhase === 'retry' && (
            <div
              key={`${stage.id}-retry`}
              role="alert"
              className="animate-fade-in rounded-2xl bg-[#FBF8F2] border border-[#A14A3B]/50 p-4 sm:p-8 shadow-xs"
            >
              <div className="flex items-start gap-3 sm:gap-3.5 mb-5 sm:mb-6">
                <div className="animate-soft-nudge w-10 h-10 rounded-full bg-[#A14A3B]/15 text-[#A14A3B] flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B16] leading-snug">
                    {UI_TEXT.wrongAnswerMessage[language]}
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onRetryReplay}
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-xl bg-[#A14A3B] hover:bg-[#893C2F] text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" strokeWidth={2} />
                  <span>{UI_TEXT.tryAgain[language]}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
