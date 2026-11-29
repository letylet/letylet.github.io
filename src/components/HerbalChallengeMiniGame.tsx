import { useMemo, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Sparkles } from 'lucide-react';
import { HERBAL_PUZZLE_PAIRS, UI_TEXT } from '../data/experienceContent';
import type { Language } from '../types/game';

interface HerbalChallengeMiniGameProps {
  language: Language;
  disabled?: boolean;
  onCompleteStage: () => void;
}

export function HerbalChallengeMiniGame({
  language,
  disabled = false,
  onCompleteStage,
}: HerbalChallengeMiniGameProps) {
  const [selectedHerbId, setSelectedHerbId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchMessage, setMismatchMessage] = useState<boolean>(false);

  // Deterministic shuffled order for remedies so they don't align 1:1
  const shuffledRemedies = useMemo(() => {
    const order = ['pair-sage', 'pair-thyme', 'pair-olive', 'pair-oregano'];
    return order
      .map((id) => HERBAL_PUZZLE_PAIRS.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, []);

  const allMatched = matchedIds.length === HERBAL_PUZZLE_PAIRS.length;

  const handleSelectHerb = (id: string) => {
    if (matchedIds.includes(id)) return;
    setMismatchMessage(false);
    setSelectedHerbId((prev) => (prev === id ? null : id));
  };

  const handleSelectRemedy = (remedyId: string) => {
    if (!selectedHerbId || matchedIds.includes(remedyId)) return;

    if (selectedHerbId === remedyId) {
      setMatchedIds((prev) => [...prev, remedyId]);
      setSelectedHerbId(null);
      setMismatchMessage(false);
    } else {
      setMismatchMessage(true);
      setSelectedHerbId(null);
    }
  };

  return (
    <div className="animate-fade-in rounded-2xl bg-[#FBF8F2] border border-[#D8CEBC] p-4 sm:p-8 shadow-xs">
      <div className="mb-5 sm:mb-6 pb-4 sm:pb-5 border-b border-[#D8CEBC]">
        <h2 className="font-serif text-xl sm:text-3xl font-semibold text-[#1F1B16] mb-2">
          {UI_TEXT.minigameTitle[language]}
        </h2>
        <p className="text-sm sm:text-base text-[#5A5247] leading-relaxed">
          {UI_TEXT.minigameSubtitle[language]}
        </p>
      </div>

      {/* Feedback Banner */}
      {mismatchMessage && (
        <div
          role="alert"
          className="animate-soft-nudge mb-5 rounded-xl bg-[#A14A3B]/10 border border-[#A14A3B]/30 px-4 py-3 text-sm text-[#7D3529]"
        >
          {UI_TEXT.minigameMismatch[language]}
        </div>
      )}

      {allMatched && (
        <div
          role="status"
          className="animate-fade-in sheen-overlay mb-5 rounded-xl bg-[#354A34]/12 border border-[#354A34]/35 px-4 py-3 text-sm font-medium text-[#283A27] flex items-center gap-2.5"
        >
          <Sparkles className="w-4 h-4 text-[#354A34] shrink-0" strokeWidth={2} />
          <span>{UI_TEXT.minigameSolvedBanner[language]}</span>
        </div>
      )}

      {/* Interactive Herbal Matching Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {/* Left: Herbs */}
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#5A5247] mb-3">
            {UI_TEXT.minigameHerbsHeader[language]}
          </p>
          <div className="flex flex-col gap-2.5">
            {HERBAL_PUZZLE_PAIRS.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedHerbId === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectHerb(pair.id)}
                  className={`min-h-[48px] sm:min-h-[52px] w-full text-left px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border text-sm sm:text-base font-medium flex items-center justify-between gap-3 transition-all ${
                    isMatched
                      ? 'animate-match-glow bg-[#354A34]/12 border-[#354A34]/40 text-[#283A27] cursor-default'
                      : isSelected
                      ? 'bg-[#A14A3B]/10 border-[#A14A3B] text-[#1F1B16] ring-2 ring-[#A14A3B]/20 shadow-xs cursor-pointer'
                      : 'bg-[#F6F1E7] border-[#D8CEBC] text-[#1F1B16] hover:border-[#354A34] hover:shadow-xs cursor-pointer'
                  }`}
                >
                  <span className="min-w-0 break-words">{pair.herb[language]}</span>
                  {isMatched && <Check className="w-4 h-4 text-[#354A34] shrink-0" strokeWidth={2.25} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Remedies */}
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#5A5247] mb-3">
            {UI_TEXT.minigameRemediesHeader[language]}
          </p>
          <div className="flex flex-col gap-2.5">
            {shuffledRemedies.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isReadyTarget = Boolean(selectedHerbId) && !isMatched;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched || !selectedHerbId}
                  onClick={() => handleSelectRemedy(pair.id)}
                  className={`min-h-[48px] sm:min-h-[52px] w-full text-left px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border text-sm leading-snug flex items-center justify-between gap-3 transition-all ${
                    isMatched
                      ? 'animate-match-glow bg-[#354A34]/12 border-[#354A34]/40 text-[#283A27] cursor-default'
                      : isReadyTarget
                      ? 'bg-[#FBF8F2] border-[#354A34]/60 text-[#1F1B16] hover:bg-[#EDE5D5] hover:shadow-xs cursor-pointer'
                      : 'bg-[#EDE5D5]/55 border-[#D8CEBC] text-[#5A5247] cursor-not-allowed'
                  }`}
                >
                  <span className="min-w-0 break-words">{pair.remedy[language]}</span>
                  {isMatched && <Check className="w-4 h-4 text-[#354A34] shrink-0" strokeWidth={2.25} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {disabled && (
        <div
          role="status"
          className="animate-fade-in sheen-overlay mt-5 rounded-xl bg-[#354A34]/12 border border-[#354A34]/35 px-4 py-3 text-sm sm:text-base font-medium text-[#283A27] flex items-center gap-2.5"
        >
          <CheckCircle2 className="w-4 h-4 text-[#354A34] shrink-0" strokeWidth={2.25} />
          <span>{UI_TEXT.correctAnswerFeedback[language]}</span>
        </div>
      )}

      {/* Continue Button */}
      <div className="mt-7 pt-5 border-t border-[#D8CEBC] flex justify-end">
        <button
          type="button"
          disabled={!allMatched || disabled}
          onClick={onCompleteStage}
          className={`w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-xl text-[#FBF8F2] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm ${
            disabled
              ? 'bg-[#283A27] disabled:opacity-100 cursor-default'
              : !allMatched
              ? 'bg-[#354A34] opacity-45 cursor-not-allowed'
              : 'bg-[#354A34] hover:bg-[#283A27] cursor-pointer'
          }`}
        >
          {disabled ? (
            <>
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.25} />
              <span>{UI_TEXT.correctAnswerBadge[language]}</span>
            </>
          ) : (
            <>
              <span>{UI_TEXT.continueButton[language]}</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
