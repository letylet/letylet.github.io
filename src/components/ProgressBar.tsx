import { useEffect, useRef, useState } from 'react';
import { Flower2, Gift, Lock, User } from 'lucide-react';
import { STAGES, UI_TEXT } from '../data/experienceContent';
import type { Language } from '../types/game';

interface ProgressBarProps {
  language: Language;
  currentStageIndex: number;
  completedStages: number[];
  isExperienceCompleted: boolean;
}

const iconClass = 'w-[18px] h-[18px] sm:w-5 sm:h-5';

function FountainIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className={iconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 14V7" />
      <path d="M12 7c-2-2.6-5.2-2.2-6 1.5" />
      <path d="M12 7c2-2.6 5.2-2.2 6 1.5" />
      <path d="M12 10c-1.4-1.4-3-.9-3.5 1.2" />
      <path d="M12 10c1.4-1.4 3-.9 3.5 1.2" />
      <path d="M4 14h16" />
      <path d="M5.5 14c.6 2.7 2.8 4 6.5 4s5.9-1.3 6.5-4" />
      <path d="M8.5 20.5h7" />
      <path d="M12 18v2.5" />
    </svg>
  );
}

function GreekTheatreIcon({ size = 'large' }: { size?: 'large' | 'small' }) {
  const sizeClass =
    size === 'large'
      ? 'w-[22px] h-[22px] sm:w-6 sm:h-6'
      : 'w-[15px] h-[15px] sm:w-4 sm:h-4';

  return (
    <svg
      viewBox="0 0 24 24"
      className={sizeClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={size === 'large' ? 1.7 : 1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18.5h18" />
      <path d="M9 18.5a3 3 0 0 1 6 0" />
      <path d="M6.5 18.5a5.5 5.5 0 0 1 11 0" />
      <path d="M4 18.5a8 8 0 0 1 16 0" />
      <path d="M2.5 18.5a9.5 10.5 0 0 1 19 0" />
      <path d="M7 10.5l3.5 5.5" />
      <path d="M17 10.5l-3.5 5.5" />
    </svg>
  );
}

function BridgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className={iconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 9.5h19" />
      <path d="M4 9.5v6.5" />
      <path d="M12 12.5v3.5" />
      <path d="M20 9.5v6.5" />
      <path d="M4 16a4 3.5 0 0 1 8 0" />
      <path d="M12 16a4 3.5 0 0 1 8 0" />
      <path d="M3 19.5c2 0 2.7-1 4.5-1s2.5 1 4.5 1 2.7-1 4.5-1 2.5 1 4.5 1" />
    </svg>
  );
}

function renderStagePlaceIcon(stageId: number) {
  switch (stageId) {
    case 1:
      return <FountainIcon />;
    case 2:
      return <GreekTheatreIcon size="large" />;
    case 3:
      return <GreekTheatreIcon size="small" />;
    case 4:
      return <BridgeIcon />;
    case 5:
      return <Flower2 className={iconClass} strokeWidth={1.85} />;
    case 6:
    default:
      return <User className={iconClass} strokeWidth={1.9} />;
  }
}

export function ProgressBar({
  language,
  currentStageIndex,
  completedStages,
  isExperienceCompleted,
}: ProgressBarProps) {
  const prevCompletedRef = useRef<number[]>(completedStages);
  const [recentStageId, setRecentStageId] = useState<number | null>(null);

  useEffect(() => {
    const newlyAdded = completedStages.find(
      (id) => !prevCompletedRef.current.includes(id)
    );
    prevCompletedRef.current = completedStages;

    if (newlyAdded !== undefined) {
      setRecentStageId(newlyAdded);
      const timer = window.setTimeout(() => {
        setRecentStageId((current) => (current === newlyAdded ? null : current));
      }, 1350);
      return () => window.clearTimeout(timer);
    }
  }, [completedStages]);

  return (
    <nav
      aria-label={UI_TEXT.progressLabel[language]}
      className="fixed bottom-0 left-0 right-0 z-30 h-16 bg-[#FBF8F2]/95 backdrop-blur-md border-t border-[#D8CEBC]"
    >
      <div className="max-w-3xl mx-auto h-full px-4 sm:px-8 flex items-center">
        <div className="relative w-full flex items-center justify-between">
          {/* Background horizontal connecting line */}
          <div
            className="absolute left-[18px] right-[18px] sm:left-5 sm:right-5 top-1/2 -translate-y-1/2 h-[2px] bg-[#D8CEBC]"
            aria-hidden="true"
          />

          {/* Filled progress track with smooth scaleX fill animation */}
          <div
            className="absolute left-[18px] right-[18px] sm:left-5 sm:right-5 top-1/2 -translate-y-1/2 h-[2px] bg-[#354A34] origin-left transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `scaleX(${
                isExperienceCompleted ? 1 : Math.min(currentStageIndex, 5) / 5
              })`,
            }}
            aria-hidden="true"
          />

          {STAGES.map((stage, idx) => {
            const isCompleted = completedStages.includes(stage.id);
            const isJustCompleted = recentStageId === stage.id;
            const isCurrent = !isExperienceCompleted && idx === currentStageIndex;
            const isFinalStage = idx === STAGES.length - 1;
            const statusText = isCompleted
              ? UI_TEXT.stageCompleted[language]
              : isCurrent
              ? UI_TEXT.stageCurrent[language]
              : UI_TEXT.stageLocked[language];
            const stageTitle = isCompleted
              ? stage.locationName[language]
              : `${UI_TEXT.stageWord[language]} ${stage.id}`;

            return (
              <div
                key={stage.id}
                className="relative z-10 flex flex-col items-center"
                title={`${stageTitle} — ${statusText}`}
              >
                {isJustCompleted && (
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#B8892B] bg-[#B8892B]/20 animate-stage-unlock-ring pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                {isCurrent && !isCompleted && (
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#A14A3B]/70 animate-stage-pulse pointer-events-none"
                    aria-hidden="true"
                  />
                )}
                <div
                  aria-label={`${UI_TEXT.stageWord[language]} ${stage.id}: ${stageTitle} (${statusText})`}
                  className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-semibold tabular-nums transition-all duration-500 border-2 ${
                    isCompleted
                      ? `bg-[#354A34] border-[#354A34] text-[#FBF8F2] ${
                          isJustCompleted ? 'animate-stage-complete' : ''
                        }`
                      : isCurrent
                      ? 'bg-[#FBF8F2] border-[#A14A3B] text-[#A14A3B] shadow-sm scale-105'
                      : 'bg-[#EDE5D5] border-[#D8CEBC] text-[#786E60]'
                  }`}
                >
                  {isCompleted ? (
                    <span className={isJustCompleted ? 'animate-sparkle-pop inline-flex' : 'inline-flex'}>
                      {renderStagePlaceIcon(stage.id)}
                    </span>
                  ) : isCurrent ? (
                    <span>{stage.id}</span>
                  ) : (
                    <Lock className="w-3.5 h-3.5 opacity-75" strokeWidth={2} />
                  )}

                  {/* Present icon attached close to the final milestone circle */}
                  {isFinalStage && (
                    <span
                      aria-hidden="true"
                      className={`absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 z-20 w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center border shadow-xs pointer-events-none transition-transform duration-300 ${
                        isCompleted
                          ? 'bg-[#354A34] border-[#FBF8F2] text-[#FBF8F2]'
                          : isCurrent
                          ? 'bg-[#B8892B] border-[#FBF8F2] text-[#FBF8F2] scale-105'
                          : 'bg-[#FBF8F2] border-[#B8892B] text-[#B8892B]'
                      }`}
                    >
                      <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={2.2} />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
